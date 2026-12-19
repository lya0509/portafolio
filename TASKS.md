# TASKS.md — Refactorización e Innovación del Portafolio (`SPIDEY_OS`)

> **Estado:** `FASE 1 — PLAN GENERADO (Esperando confirmación para Fase 2)`
> **Orquestador:** Agente Principal (solo coordina, no edita código directo)
> **Argon:** BLOQUEADO (comodín semanal)
> **Preflight obligatorio antes de Fase 2:** ejecutar `orquesta_status`

---

## Recomendación sobre `ES/EN` (`i18n.js`)
**Recomendación:** En el **Bloque 1**, **ocultar/desactivar temporalmente el toggle `ES/EN`** y dejar el sitio 100% pulido en **español**. Así evitamos traducir dos veces el copy que cambiará en el Bloque 2 (Casos de Estudio, `Recruiter View` y `Command Palette`). En un paso final posterior (opcional), `[QWEN-TEXT]` puede generar el diccionario `EN` completo una sola vez sobre los textos ya congelados.

---

## Inventario Actual del Repositorio
| Archivo | Líneas | Rol |
| --- | ---: | --- |
| `index.html` | 511 | Estructura HUD, 5 módulos, modal, header y footer |
| `css/main.css` | 425 | Variables, tipografía, layout base |
| `css/hud-components.css` | 1115 | Header, tarjetas, filtros, arsenal, modal, responsive |
| `css/animations.css` | 93 | Animaciones y transiciones |
| `js/app.js` | 398 | Navegación, filtros, modal, formulario, reloj, `Tab` |
| `js/projects-data.js` | 400 | 14 proyectos (`C:\...` incluidos) y `ARSENAL_DATA` |
| `js/i18n.js` | 285 | Diccionario ES/EN incompleto |
| `js/spidey-tracker.js` | 601 | Canvas del radar central con 14 etiquetas fijas |
| `js/spider-network.js` | 211 | Canvas de fondo neuronal |
| `js/radar-canvas.js` | 335 | Script auxiliar de radar (sin uso en `index.html`) |
| `js/audio-engine.js` | 187 | Motor de audio HUD |

---

## Reglas de Orquestación Estricta (Fase 2)
- **`[QWEN-CODE]` (`orquesta_worker`):** **SOLO** archivos nuevos pequeños o módulos aislados (`assets/favicon.svg`, `js/icons.js`, `js/command-palette.js`, `css/recruiter-mode.css`). **PROHIBIDO** enviarle ediciones `SEARCH/REPLACE` sobre archivos grandes existentes (`index.html`, `hud-components.css`, `spidey-tracker.js`, `app.js`).
- **`[QWEN-TEXT]` (`orquesta_worker`):** **SOLO** generación de copy técnico/narrativa (*Problema → Decisiones → Impacto*) para los 4 proyectos estrella en salida limpia. **PROHIBIDO** editar `index.html`.
- **`frontend-figma` (`Gemini Helium`):** Refactor de `index.html`, `css/main.css`, `css/hud-components.css`, `js/app.js`, `js/projects-data.js`, `js/spidey-tracker.js`, Case Study Drawer y `Recruiter View`.
- **`qa-playwright` (`Gemini Helium`):** Verificación en vivo en `1440x900` y `390x844` (0 overflow, `Tab` limpio, áreas táctiles `>= 44x44px`, consola/red 0 errores, tooltip del radar, `Ctrl+K`, drawer y `Recruiter View`).

---

## Bloque 1 — Críticos + Credibilidad + Responsive & A11y

### 1.1 Assets y módulos nuevos aislados (`[QWEN-CODE]`)
- [ ] **T1.1** Crear `assets/favicon.svg` minimalista acorde a la paleta (`#05080e`, `#00d2ff`, `#ff1744`). — **Agente:** `[QWEN-CODE]`
- [ ] **T1.2** Crear `js/icons.js` con diccionario ligero de iconos SVG monocromáticos (brand, projects, comms, audio, fullscreen, github, external, download, copy, search, close, check, linkedin, mail, whatsapp) para reemplazar emojis de UI. — **Agente:** `[QWEN-CODE]`

### 1.2 Header, Responsive y Accesibilidad (`frontend-figma` / `Gemini Helium`)
- [ ] **T1.3** Reparar `.hud-header` en `1440x900`: evitar que `#audioToggleBtn` y `#fullscreenBtn` salgan del viewport, compactar o mover telemetría secundaria, evitar que `MARK_06` se parta en 5 líneas y prevenir scroll horizontal al usar `Tab`. — **Agente:** `frontend-figma`
- [ ] **T1.4** Mobile `390x844`: subir todas las áreas táctiles a `>= 44x44px` (tabs `<nav>`, botones de utilidad, filtros de `PROYECTOS`, CTAs del Hero/Radar, cerrar modal `✕`, submit), ocultar scrollbar nativo del `<nav>` con indicador sutil de degradado y corregir wrapping de badges en `ARSENAL` (`white-space: nowrap`). — **Agente:** `frontend-figma`
- [ ] **T1.5** Accesibilidad semántica: reemplazar `div`/`span` interactivos con `onclick` (`.brand-logo`, `.spidey-pixel-badge`, `.telemetry-box`, links del footer) por `<button>`/`<a>`, y añadir estilos `:focus-visible` de alto contraste. — **Agente:** `frontend-figma`

### 1.3 Credibilidad Técnica y SEO (`frontend-figma` / `Gemini Helium`)
- [ ] **T1.6** `js/projects-data.js`: eliminar todas las rutas locales `C:\...` (`localPath`), reemplazar por `repoStatus` (`public` / `private`) y `environment` (`Production`, `Client`, `Open Source`, `Academic`). Quitar barras de porcentaje de `ARSENAL_DATA` y sustituirlas por niveles de evidencia (`Producción`, `Proyectos reales`, `En aprendizaje`) vinculados a IDs de proyectos. — **Agente:** `frontend-figma`
- [ ] **T1.7** `index.html`: cambiar titular a **Full-Stack & Software Developer (Web & Mobile)**, añadir CTA **Descargar CV (PDF)** en Hero y Contacto (`/assets/CV-Juan-Laya.pdf`), reducir Google Fonts de 6 a 2 (`Space Grotesk` o `Orbitron` + `JetBrains Mono`), añadir Open Graph (`og:*`, `twitter:card`) y enlazar `assets/favicon.svg`. — **Agente:** `frontend-figma`
- [ ] **T1.8** `#secureChannelForm` en `index.html` y `js/app.js`: eliminar el copy falso de `AES-256`, conectar envío real a endpoint configurable (Formspree/Web3Forms con fallback claro si no hay endpoint configurado) y añadir botón de **copiar correo** (`juanluislaya@gmail.com`) con feedback visual real (`¡Copiado!`). — **Agente:** `frontend-figma`
- [ ] **T1.9** Desactivar/ocultar temporalmente el toggle `ES/EN` hasta completar traducción 100% sobre el copy final. — **Agente:** `frontend-figma`

---

## Bloque 2 — Innovación de Alto Impacto

### 2.1 Copy de Casos de Estudio (`[QWEN-TEXT]`)
- [ ] **T2.1** Redactar narrativa técnica limpia (**Problema → Decisiones Técnicas → Impacto/Métricas**) para los 4 proyectos estrella:
  1. `condominio-parcela28` (Condominio Parcela 28)
  2. `yv-control-horas` (YV - Control de Horas & SAP Connector)
  3. `plan-progresivo-scout` (Plan Progresivo Scout)
  4. `runner-scout-2026` (Runner Scout 2026)
  — **Agente:** `[QWEN-TEXT]`

### 2.2 Módulos nuevos aislados (`[QWEN-CODE]`)
- [ ] **T2.2** Crear `js/command-palette.js`: Command Palette (`Ctrl+K` / `Cmd+K` / botón discreto en header) con búsqueda en vivo para navegar entre secciones, filtrar proyectos por tecnología, copiar email, descargar CV y alternar `HUD Mode` / `Recruiter View`. — **Agente:** `[QWEN-CODE]`
- [ ] **T2.3** Crear `css/recruiter-mode.css`: hoja de estilos para el modo limpio y escaneable (`body.recruiter-mode`) que reduce animaciones/efectos HUD y prioriza lectura rápida en 15 segundos. — **Agente:** `[QWEN-CODE]`

### 2.3 Integración Visual e Interactiva (`frontend-figma` / `Gemini Helium`)
- [ ] **T2.4** Radar `<canvas>` (`js/spidey-tracker.js` + `css/hud-components.css`): eliminar las 14 etiquetas fijas superpuestas/recortadas y reemplazarlas por un tooltip HTML dinámico (clampado a los bordes del contenedor) activado en hover/focus/tap que permita abrir el caso de estudio directo. — **Agente:** `frontend-figma`
- [ ] **T2.5** Case Study Drawer (`index.html` + `js/app.js` + `js/projects-data.js`): enriquecer el modal para los 4 proyectos estrella con secciones *Problema → Arquitectura (diagrama SVG limpio) → Decisiones técnicas → Impacto* y badge explícito de *"Repo privado — arquitectura bajo solicitud"* o enlace real si es público. — **Agente:** `frontend-figma`
- [ ] **T2.6** Toggle `HUD Mode` / `Recruiter View` en header: conectar `css/recruiter-mode.css` y persistir preferencia en `localStorage`, integrando también `js/command-palette.js`. — **Agente:** `frontend-figma`

---

## Verificación Final (`qa-playwright` / `Gemini Helium`)
- [ ] **T3.1** Auditoría en vivo en **Desktop `1440x900`**:
  - Header sin overflow, `#audioToggleBtn` y `#fullscreenBtn` 100% visibles.
  - `Tab` no provoca scroll horizontal; `:focus-visible` visible en todos los controles.
  - Radar sin colisiones ni recortes; tooltip dinámico funcional.
  - `Ctrl+K` abre/cierra y ejecuta acciones.
  - Case Study Drawer muestra diagrama SVG y narrativa en los 4 proyectos estrella.
  - Toggle `Recruiter View` cambia a vista limpia sin errores.
- [ ] **T3.2** Auditoría en vivo en **Mobile `390x844`**:
  - 0 `overflow-x`, `<nav>` limpio sin scrollbar nativo feo.
  - Áreas táctiles `>= 44x44px`.
  - Sin wrapping roto en `ARSENAL`.
- [ ] **T3.3** Consola, red y validación: 0 errores JS, 0 HTTP 404, 0 referencias a `C:\` o `AES-256`, Open Graph y `favicon.svg` verificados.
