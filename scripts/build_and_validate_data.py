import json, os, sys
from collections import Counter

ROOT = r'C:\Users\fenos\Desktop\civil_mercantil_examen'
DATA_DIR = os.path.join(ROOT, 'src', 'data')
OUT_JS = os.path.join(ROOT, 'js', 'game-data.js')

def normalize_question(q, vagon_num):
    pregunta = q.get('pregunta') or q.get('enunciado') or ''
    return {
        'id': q['id'],
        'vagon': vagon_num,
        'tema': q.get('tema', ''),
        'profesor': q.get('profesor', ''),
        'dificultad': (q.get('dificultad') or 'examen').lower(),
        'pregunta': pregunta.strip(),
        'opciones': [o.strip() for o in q.get('opciones', [])],
        'correcta': q.get('correcta'),
        'baseLegal': q.get('baseLegal', '').strip(),
        'explicacion': q.get('explicacion', '').strip(),
        'curiosidad': (q.get('curiosidad') or '').strip() or None,
    }

def normalize_extra(e):
    tipo = e.get('tipo')
    if tipo == 'vf':
        corr = e.get('correcta')
        if corr is None:
            corr = e.get('respuesta')
        if isinstance(corr, str):
            corr = corr.strip().lower() in ('true', 'verdadero', 'v', 'sí', 'si')
        return {
            'tipo': 'vf',
            'afirmacion': (e.get('afirmacion') or e.get('enunciado') or e.get('pregunta') or '').strip(),
            'correcta': bool(corr),
            'explicacion': (e.get('explicacion') or '').strip(),
            'baseLegal': (e.get('baseLegal') or '').strip(),
        }
    elif tipo == 'plazo':
        return {
            'tipo': 'plazo',
            'enunciado': (e.get('enunciado') or e.get('pregunta') or '').strip(),
            'opciones': [o.strip() for o in e.get('opciones', [])],
            'correcta': int(e.get('correcta')),
            'explicacion': (e.get('explicacion') or '').strip(),
            'baseLegal': (e.get('baseLegal') or '').strip(),
        }
    elif tipo == 'caso_expres':
        sit = (e.get('situacion') or e.get('escenario') or e.get('caso') or e.get('enunciado') or '').strip()
        preg = (e.get('pregunta') or e.get('titulo') or '¿Cómo debe actuar la abogada en este caso?').strip()
        resp = (e.get('respuestaModelo') or e.get('solucion') or e.get('respuesta') or '').strip()
        clave = (e.get('claveExamen') or e.get('claveRapida') or e.get('pista') or e.get('titulo') or '').strip()
        return {
            'tipo': 'caso_expres',
            'situacion': sit,
            'pregunta': preg,
            'respuestaModelo': resp,
            'claveExamen': clave,
            'baseLegal': (e.get('baseLegal') or '').strip(),
        }
    raise ValueError(f'Unknown extra tipo: {tipo}')

vagones = []
all_questions = []
all_ids = set()
errors = []

for num in range(1, 6):
    fp = os.path.join(DATA_DIR, f'vagon{num}.json')
    if not os.path.exists(fp):
        errors.append(f'MISSING: {fp}')
        continue
    with open(fp, 'r', encoding='utf-8') as f:
        raw = json.load(f)

    qs = [normalize_question(q, num) for q in raw.get('preguntas', [])]
    ex = [normalize_extra(e) for e in raw.get('extras', [])]

    if len(qs) != 40:
        errors.append(f'Vagon {num}: expected 40 preguntas, got {len(qs)}')
    if len(ex) != 8:
        errors.append(f'Vagon {num}: expected 8 extras, got {len(ex)}')

    counts = Counter()
    corr_lens = []
    dist_lens = []
    streak = 0
    prev_c = None
    max_streak = 0
    curios_count = 0

    for q in qs:
        qid = q['id']
        if qid in all_ids:
            errors.append(f'Duplicate ID {qid}')
        all_ids.add(qid)
        opts = q['opciones']
        c = q['correcta']
        if len(opts) != 4 or c not in (0, 1, 2, 3):
            errors.append(f'{qid}: invalid opciones/correcta')
            continue
        counts[c] += 1
        if c == prev_c:
            streak += 1
        else:
            streak = 1
            prev_c = c
        max_streak = max(max_streak, streak)
        corr_lens.append(len(opts[c]))
        dist_lens.append(sum(len(opts[j]) for j in range(4) if j != c) / 3.0)
        if q['curiosidad']:
            curios_count += 1
        for k in ('pregunta', 'baseLegal', 'explicacion', 'tema', 'profesor'):
            if not q[k]:
                errors.append(f'{qid}: missing field {k}')

    for idx, e in enumerate(ex):
        if e['tipo'] == 'vf' and not e['afirmacion']:
            errors.append(f'Vagon {num} extra {idx}: empty afirmacion')
        if e['tipo'] == 'plazo' and (not e['enunciado'] or len(e['opciones']) != 4):
            errors.append(f'Vagon {num} extra {idx}: invalid plazo')
        if e['tipo'] == 'caso_expres' and (not e['situacion'] or not e['respuestaModelo']):
            errors.append(f'Vagon {num} extra {idx}: invalid caso_expres')

    ratio = (sum(corr_lens) / len(corr_lens)) / (sum(dist_lens) / len(dist_lens)) if corr_lens else 0
    print(f'Vagon {num}: {len(qs)} Qs | {len(ex)} extras | dist={dict(sorted(counts.items()))} | max_run={max_streak} | len_ratio={ratio:.4f} | curiosidades={curios_count}')
    if any(counts[k] != 10 for k in range(4)):
        errors.append(f'Vagon {num}: unbalanced correcta counts {dict(counts)}')
    if max_streak > 2:
        errors.append(f'Vagon {num}: max consecutive same answer = {max_streak}')
    if not (0.94 <= ratio <= 1.06):
        errors.append(f'Vagon {num}: length bias ratio {ratio:.4f} outside [0.94, 1.06]')

    norm_v = {
        'vagon': num,
        'titulo': raw.get('titulo', f'Vagón {num}'),
        'subtitulo': raw.get('subtitulo', ''),
        'profesorPrincipal': raw.get('profesorPrincipal', ''),
        'preguntas': qs,
        'extras': ex,
    }
    vagones.append(norm_v)
    all_questions.extend(qs)

g_counts = Counter(q['correcta'] for q in all_questions)
g_corr = [len(q['opciones'][q['correcta']]) for q in all_questions]
g_dist = [sum(len(q['opciones'][j]) for j in range(4) if j != q['correcta']) / 3.0 for q in all_questions]
g_ratio = (sum(g_corr) / len(g_corr)) / (sum(g_dist) / len(g_dist)) if g_corr else 0
g_curios = sum(1 for q in all_questions if q['curiosidad'])
g_profs = Counter(q['profesor'] for q in all_questions)

print('================================================')
print(f'TOTAL: {len(all_questions)} questions | {sum(len(v["extras"]) for v in vagones)} extras')
print(f'GLOBAL BALANCE (0=A,1=B,2=C,3=D): {dict(sorted(g_counts.items()))}')
print(f'GLOBAL LENGTH RATIO (correct/distractors): {g_ratio:.4f}')
print(f'CURIOSIDADES: {g_curios} / {len(all_questions)} ({g_curios/len(all_questions)*100:.1f}%)')
print('BY PROFESSOR:', dict(g_profs))
print(f'ERRORS: {len(errors)}')
for e in errors:
    print('  ERROR:', e)

if errors:
    sys.exit(1)

# Optional Especial Elecciones 40-question ballot
elecciones_data = None
elec_fp = os.path.join(DATA_DIR, 'elecciones.json')
if os.path.exists(elec_fp):
    with open(elec_fp, 'r', encoding='utf-8') as f:
        eraw = json.load(f)
    eqs = []
    ecounts = Counter()
    eparties = Counter()
    ecorr, edist = [], []
    ecurios = 0
    for q in eraw.get('preguntas', []):
        nq = normalize_question(q, 0)
        nq['partido'] = q.get('partido', '')
        nq['bloque'] = q.get('bloque', 0)
        eqs.append(nq)
        c = nq['correcta']
        ecounts[c] += 1
        eparties[nq['partido']] += 1
        ecorr.append(len(nq['opciones'][c]))
        edist.append(sum(len(nq['opciones'][j]) for j in range(4) if j != c) / 3.0)
        if nq['curiosidad']:
            ecurios += 1
    eratio = (sum(ecorr) / len(ecorr)) / (sum(edist) / len(edist)) if ecorr else 0
    print(f'ELECCIONES: {len(eqs)} Qs | dist={dict(sorted(ecounts.items()))} | parties={dict(eparties)} | len_ratio={eratio:.4f} | curiosidades={ecurios}')
    if len(eqs) != 40 or any(ecounts[k] != 10 for k in range(4)) or not (0.94 <= eratio <= 1.06):
        print('ERROR: Especial Elecciones failed balance/length validation!')
        sys.exit(1)
    elecciones_data = {
        'titulo': eraw.get('titulo', 'Especial Elecciones'),
        'subtitulo': eraw.get('subtitulo', ''),
        'preguntas': eqs
    }

os.makedirs(os.path.dirname(OUT_JS), exist_ok=True)
payload = {
    'generated': '2026-11-28',
    'vagones': vagones,
    'allQuestions': all_questions,
    'elecciones': elecciones_data,
}
with open(OUT_JS, 'w', encoding='utf-8') as f:
    f.write('window.GAME_DATA = ')
    json.dump(payload, f, ensure_ascii=False)
    f.write(';\n')
print(f'SUCCESS -> {OUT_JS} ({os.path.getsize(OUT_JS)//1024} KB)')
