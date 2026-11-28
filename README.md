# 🚆 ¡Próxima Parada: Alacant! · El Tren del Civil (para Marta)

Juego web móvil (optimizado para **Safari en iPhone** y listo para **GitHub Pages**) diseñado para que **Marta** domine la asignatura **Práctica Civil y Mercantil** (Código `46728`, 10 ECTS) del **Máster Universitario en Abogacía y Procura de la Universitat de València (UV–ICAV–ICPV)**.

---

## 🗺️ La Historia del Juego

Marta sale desde la **Estación del Norte de València** rumbo a **Alacant-Terminal** en un tren Renfe Media Distancia con su camiseta del perro salchicha y su Código Civil. A mitad de trayecto (entre Xàtiva y Villena), el tren se detiene en mitad de la huerta. Para reanudar la marcha, deberá avanzar vagón por vagón superando **200 preguntas tipo test sin sesgos** y **40 retos dinámicos extra**:

| Vagón | Escenario | Bloque del Temario | Contenido |
|---|---|---|---|
| **Vagón 1** | Clase Turista (Inicial) | Civil Patrimonial (Reales, LPH, Hipotecas, Garantías, Opción, Agrarios CV, Nulidad) | 40 test + 8 retos |
| **Vagón 2** | Vagón Cafetería (Cocina) | Arrendamientos LAU 2026, Compraventa, Cláusulas Abusivas y Permuta | 40 test + 8 retos |
| **Vagón 3** | Primera Clase (Preferente) | Derecho de Familia (20 alertas de examen), Gananciales y Herencias | 40 test + 8 retos |
| **Vagón 4** | Vagón PSOE (Parodia VIP) | Mercantil Societario (Velo, Pactos Reservados, Juntas, Administradores, RDL 5/2023) | 40 test + 8 retos |
| **Vagón 5** | Cabina del Maquinista | Litigación Civil (MASC LO 1/2025, Cautelares, Demanda, AP, Juicio) + Palanca START | 40 test + 8 retos |

---

## ✨ Características Clave

- **200 preguntas tipo test sin sesgos**, auditadas automáticamente:
  - Distribución exacta **50 A / 50 B / 50 C / 50 D** (10/10/10/10 por vagón, sin rachas >2 seguidas).
  - Longitud equilibrada entre respuesta correcta y distractores (ratio global `~1.02`, cero sesgo de "la larga es la buena").
  - Estilo fiel al examen real de la UV (micro-casos prácticos + matrices 2×2 + etiquetado por profesor y base legal + **~85 curiosidades y trucos de examen**).
- **40 retos dinámicos extra:** Relámpago Verdadero/Falso, Radar de Plazos y Mayorías, y Casos Exprés interactivos (*"¡Actúa como abogada!"*).
- **Simulacro Oficial UV:** 40 preguntas ponderadas según el peso real de cada profesor, con opción de reloj (60 min) y desglose por profesor.
- **Cuaderno de Marta:** Bolsa automática de fallos, preguntas favoritas ⭐, acceso directo a las leyes consolidadas en el **BOE** y chuleta de **Profesores y Sesgos**.
- **Estética cuidada y móvil-first:** Ilustraciones originales en estilo europeo editorial (Estació del Nord, Alacant-Terminal, tren Renfe, los 5 vagones y el avatar de Marta con su perro salchicha), sonido sintetizado opcional compatible con iOS Safari y guardado local automático (`localStorage`).

---

## 📂 Estructura del Repositorio

- `index.html`, `css/styles.css`, `js/app.js`, `js/game-data.js`, `manifest.webmanifest`, `assets/` — Aplicación web estática lista para GitHub Pages.
- `docs/` — Documentación completa de contexto previo (9 archivos `.md`: temario íntegro de los 33 PDFs, profesores y sesgos, análisis forense del examen de ejemplo y enlaces al BOE).
- `src/data/vagon1.json` … `vagon5.json` — Fuentes JSON editables de las 200 preguntas y 40 retos.
- `scripts/build_and_validate_data.py` — Script de validación estadística anti-sesgo y compilación de `js/game-data.js`.

---

## 🚀 Publicar en GitHub Pages (en 30 segundos)

1. Sube este repositorio a GitHub.
2. Ve a **Settings → Pages → Build and deployment**.
3. Selecciona **Source: Deploy from a branch**, **Branch: `main`** y carpeta **`/ (root)`**.
4. Guarda y abre la URL desde **Safari en el iPhone** (puedes pulsar *Compartir → Añadir a pantalla de inicio* para jugarlo como app nativa a pantalla completa).
