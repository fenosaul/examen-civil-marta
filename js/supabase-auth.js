/* =====================================================================
   SUPABASE CLOUD AUTH & PROFILE SYNC — OPCIÓN B (USUARIO + CONTRASEÑA)
   Sin emails falsos · RPC SECURITY DEFINER con bcrypt (pgcrypto)
   ===================================================================== */
(function () {
  'use strict';

  const SUPABASE_URL = 'https://ohhebnagbljzpmxbtblw.supabase.co';
  const SUPABASE_PUBLISHABLE_KEY = 'sb_publishable_aCvUsyFbbJkmrEN2dmw3Ng_PLF-aFo5';
  const TOKEN_KEY = 'tren_civil_session_token_v1';

  let client = null;
  if (window.supabase && typeof window.supabase.createClient === 'function') {
    client = window.supabase.createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY, {
      auth: { persistSession: false, autoRefreshToken: false }
    });
  }

  function getSavedToken() {
    try { return localStorage.getItem(TOKEN_KEY) || ''; } catch (e) { return ''; }
  }

  function setSavedToken(tok) {
    try {
      if (tok) localStorage.setItem(TOKEN_KEY, tok);
      else localStorage.removeItem(TOKEN_KEY);
    } catch (e) { /* Safari private mode */ }
  }

  function translateError(err) {
    const msg = String((err && (err.message || err.details)) || err || '');
    if (msg.includes('USERNAME_TAKEN')) return 'Ese nombre de usuario ya existe. Prueba a iniciar sesión.';
    if (msg.includes('USERNAME_INVALID')) return 'El usuario debe tener entre 2 y 32 caracteres.';
    if (msg.includes('PASSWORD_TOO_SHORT')) return 'La contraseña debe tener al menos 6 caracteres.';
    if (msg.includes('INVALID_CREDENTIALS')) return 'Usuario o contraseña incorrectos.';
    if (msg.toLowerCase().includes('could not find the function')) {
      return 'Falta ejecutar el script SQL (scripts/supabase_option_b.sql) en Supabase.';
    }
    if (msg.toLowerCase().includes('fetch') || msg.toLowerCase().includes('network')) {
      return 'Sin conexión a internet. Puedes seguir en modo local.';
    }
    return msg || 'No se pudo completar la operación.';
  }

  function toUserObj(payload) {
    if (!payload || !payload.user_id) return null;
    return {
      id: payload.user_id,
      username: payload.username,
      displayName: payload.display_name || payload.username,
      initialCloudState: payload.state || null
    };
  }

  function extractDisplayName(user) {
    if (!user) return '';
    return user.displayName || user.username || 'Estudiante';
  }

  async function getSessionUser() {
    if (!client) return null;
    const tok = getSavedToken();
    if (!tok) return null;
    try {
      const { data, error } = await client.rpc('app_get_me', { p_token: tok });
      if (error || !data) {
        if (!error) setSavedToken('');
        return null;
      }
      return toUserObj(data);
    } catch (e) {
      return null;
    }
  }

  async function signUp(rawUsername, password) {
    if (!client) throw new Error('Sin conexión con el servidor.');
    const username = String(rawUsername || '').trim();
    if (username.length < 2) throw new Error('Escribe un usuario de al menos 2 caracteres.');
    if (!password || password.length < 6) throw new Error('La contraseña debe tener al menos 6 caracteres.');

    const { data, error } = await client.rpc('app_register', {
      p_username: username,
      p_password: password
    });
    if (error) throw new Error(translateError(error));
    if (!data || !data.token) throw new Error('No se recibió sesión del servidor.');
    setSavedToken(data.token);
    return toUserObj(data);
  }

  async function signIn(rawUsername, password) {
    if (!client) throw new Error('Sin conexión con el servidor.');
    const username = String(rawUsername || '').trim();
    if (!username) throw new Error('Introduce tu nombre de usuario.');
    if (!password) throw new Error('Introduce tu contraseña.');

    const { data, error } = await client.rpc('app_login', {
      p_username: username,
      p_password: password
    });
    if (error) throw new Error(translateError(error));
    if (!data || !data.token) throw new Error('No se recibió sesión del servidor.');
    setSavedToken(data.token);
    return toUserObj(data);
  }

  async function signOut() {
    const tok = getSavedToken();
    setSavedToken('');
    if (!client || !tok) return;
    try {
      await client.rpc('app_logout', { p_token: tok });
    } catch (e) { /* ignore offline signout */ }
  }

  async function loadCloudProgress(userId) {
    if (!client) return null;
    const tok = getSavedToken();
    if (!tok) return null;
    const { data, error } = await client.rpc('app_get_me', { p_token: tok });
    if (error || !data) return null;
    return { username: data.display_name || data.username, state: data.state };
  }

  async function saveCloudProgress(user, stateObj) {
    if (!client || !user) return false;
    const tok = getSavedToken();
    if (!tok) return false;
    const { data, error } = await client.rpc('app_save_state', {
      p_token: tok,
      p_state: stateObj
    });
    if (error || data !== true) {
      console.warn('Cloud save error:', error ? error.message : 'invalid session');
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
