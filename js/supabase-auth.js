/* =====================================================================
   SUPABASE CLOUD AUTH & PROFILE SYNC (EL TREN DEL CIVIL)
   Works natively on GitHub Pages + Mobile Safari with local cache fallback
   ===================================================================== */
(function () {
  'use strict';

  const SUPABASE_URL = 'https://ohhebnagbljzpmxbtblw.supabase.co';
  const SUPABASE_PUBLISHABLE_KEY = 'sb_publishable_aCvUsyFbbJkmrEN2dmw3Ng_PLF-aFo5';
  const SYNTHETIC_PREFIX = 'trencivil.';
  const SYNTHETIC_DOMAIN = 'gmail.com';

  let client = null;
  if (window.supabase && typeof window.supabase.createClient === 'function') {
    client = window.supabase.createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY, {
      auth: {
        persistSession: true,
        autoRefreshToken: true,
        detectSessionInUrl: false,
        storageKey: 'tren_civil_supabase_auth'
      }
    });
  }

  function normalizeIdentity(rawInput) {
    const trimmed = String(rawInput || '').trim();
    if (!trimmed) return { email: '', username: '' };
    if (trimmed.includes('@')) {
      const email = trimmed.toLowerCase();
      const username = email.split('@')[0];
      return { email, username };
    }
    const cleanUser = trimmed
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9._-]/g, '');
    return {
      email: cleanUser ? `${SYNTHETIC_PREFIX}${cleanUser}@${SYNTHETIC_DOMAIN}` : '',
      username: trimmed
    };
  }

  function translateError(err) {
    const msg = String((err && (err.message || err.error_description)) || err || '').toLowerCase();
    if (msg.includes('invalid login credentials')) return 'Usuario o contraseña incorrectos.';
    if (msg.includes('user already registered') || msg.includes('already been registered')) return 'Ese usuario ya existe. Prueba a iniciar sesión.';
    if (msg.includes('password should be at least') || msg.includes('weak_password')) return 'La contraseña debe tener al menos 6 caracteres.';
    if (msg.includes('email not confirmed')) return 'Tu cuenta necesita confirmación de email (revisa que "Confirm email" esté desactivado en Supabase).';
    if (msg.includes('rate limit') || msg.includes('too many requests')) return 'Demasiados intentos seguidos. Espera un minuto y vuelve a probar.';
    if (msg.includes('invalid email') || msg.includes('unable to validate email') || msg.includes('is invalid')) return 'Usa solo letras o números en el nombre de usuario (ej. marta o saul).';
    if (msg.includes('network') || msg.includes('fetch')) return 'Sin conexión a internet. Puedes seguir jugando en local y se sincronizará luego.';
    return (err && err.message) || 'No se pudo completar la operación. Inténtalo de nuevo.';
  }

  function extractDisplayName(user) {
    if (!user) return '';
    if (user.user_metadata && user.user_metadata.username) return user.user_metadata.username;
    if (user.email) {
      const local = user.email.split('@')[0];
      if (local.startsWith(SYNTHETIC_PREFIX)) return local.slice(SYNTHETIC_PREFIX.length);
      return local;
    }
    return 'Estudiante';
  }

  async function getSessionUser() {
    if (!client) return null;
    try {
      const { data, error } = await client.auth.getSession();
      if (error || !data || !data.session) return null;
      return data.session.user;
    } catch (e) {
      return null;
    }
  }

  async function signUp(rawUsername, password) {
    if (!client) throw new Error('Supabase no está disponible sin conexión.');
    const { email, username } = normalizeIdentity(rawUsername);
    if (!email || email.startsWith('@') || username.length < 2) {
      throw new Error('Escribe un nombre de usuario válido (mínimo 2 letras/números).');
    }
    if (!password || password.length < 6) {
      throw new Error('La contraseña debe tener al menos 6 caracteres.');
    }
    const { data, error } = await client.auth.signUp({
      email,
      password,
      options: { data: { username } }
    });
    if (error) throw new Error(translateError(error));
    if (!data.session && data.user) {
      // Fallback: if Confirm email is still enabled on Supabase dashboard
      throw new Error('Cuenta creada, pero Supabase exige confirmar correo. Desactiva "Confirm email" en Authentication > Providers > Email.');
    }
    return data.user;
  }

  async function signIn(rawUsername, password) {
    if (!client) throw new Error('Supabase no está disponible sin conexión.');
    const { email } = normalizeIdentity(rawUsername);
    if (!email) throw new Error('Introduce tu usuario o correo.');
    if (!password) throw new Error('Introduce tu contraseña.');
    const { data, error } = await client.auth.signInWithPassword({ email, password });
    if (error) throw new Error(translateError(error));
    return data.user;
  }

  async function signOut() {
    if (!client) return;
    try {
      await client.auth.signOut();
    } catch (e) { /* ignore offline signout errors */ }
  }

  async function loadCloudProgress(userId) {
    if (!client || !userId) return null;
    const { data, error } = await client
      .from('user_progress')
      .select('username, state, updated_at')
      .eq('user_id', userId)
      .maybeSingle();
    if (error) {
      console.warn('Cloud load error:', error.message);
      return null;
    }
    return data;
  }

  async function saveCloudProgress(user, stateObj) {
    if (!client || !user || !user.id) return false;
    const username = extractDisplayName(user);
    const { error } = await client
      .from('user_progress')
      .upsert(
        {
          user_id: user.id,
          username,
          state: stateObj,
          updated_at: new Date().toISOString()
        },
        { onConflict: 'user_id' }
      );
    if (error) {
      console.warn('Cloud save error:', error.message);
      return false;
    }
    return true;
  }

  window.CLOUD_AUTH = {
    isAvailable: () => Boolean(client),
    getSessionUser,
    signUp,
    signIn,
    signOut,
    loadCloudProgress,
    saveCloudProgress,
    extractDisplayName
  };
})();
