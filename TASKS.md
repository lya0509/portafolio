# TASKS.md — Cierre, Pulido Visual y Salida a Producción (`SPIDEY_OS`)

> **Estado:** `FASE 1 — PLAN GENERADO (Esperando confirmación para Fase 2)`
> **Último commit base:** `28810b4` (`main`)
> **Grafo de arquitectura:** `SYSTEM_GRAPH.md` (se creará/sincronizará en Fase 4 con `graphy`)
> **Argon:** BLOQUEADO (comodín semanal)
> **CV fuente encontrado:** `/home/lya/.gemini/antigravity/scratch/cv-juan-laya/` (`CV_Juan_Luis_Laya_Rojas.pdf`, `CV_Juan_Luis_Laya_Rojas_Backend.pdf`, `CV_Juan_Luis_Laya_Rojas_IA.pdf`, `CV_Juan_Luis_Laya_Rojas_IA_EN.pdf`, `CV_Juan_Luis_Laya_Rojas_QA.pdf`)

---

## Inventario Actual del Repositorio
- `index.html` (31 KB) — Estructura HUD, 5 módulos, Case Study Drawer, formulario `#secureChannelForm`, header y footer
- `css/main.css`, `css/hud-components.css`, `css/recruiter-mode.css`, `css/animations.css`
- `js/app.js`, `js/projects-data.js`, `js/spidey-tracker.js`, `js/command-palette.js`, `js/icons.js`, `js/i18n.js`, `js/audio-engine.js`, `js/spider-network.js`, `js/radar-canvas.js`
- `assets/favicon.svg`, `assets/spidey/`
- **Pendientes detectados:** no existe `assets/CV-Juan-Laya.pdf`, no existe `assets/og-image.png`, no existen `robots.txt` / `sitemap.xml`, falta crear `SYSTEM_GRAPH.md`.

---

## Fase 2 — Ejecución en Paralelo (Pendiente de confirmación)

### 2.1 Assets, SEO y Limpieza (`$0` / Local)
- [ ] **T1.1** Copiar el PDF de CV seleccionado desde `/home/lya/.gemini/antigravity/scratch/cv-juan-laya/` hacia `assets/CV-Juan-Laya.pdf` y verificar que el enlace `Descargar CV (PDF)` funcione sin 404. — **Agente:** `[QWEN-CODE]`
- [ ] **T1.2** Crear `robots.txt` y `sitemap.xml` apuntando al dominio/URL final de despliegue. — **Agente:** `[QWEN-CODE]`
- [ ] **T1.3** Auditar los 14 proyectos en `js/projects-data.js` (links rotos, genéricos, rutas locales residuales y `rel="noopener noreferrer"`). — **Agente:** `[QWEN-CODE]`
- [ ] **T1.4** Generar imagen Open Graph `assets/og-image.png` (`1200x630`) alineada al estilo del portafolio y enlazarla en `og:image` / `twitter:image`. — **Agente:** `image-generator` (`[NEON]`)
- [ ] **T1.5** *(Condicional a Fase 1)* Completar diccionario `ES/EN` en `js/i18n.js` o mantener el toggle oculto de forma limpia en v1. — **Agente:** `[QWEN-TEXT]`

### 2.2 Formulario Real y Pulido Visual (`frontend-figma`)
- [ ] **T2.1** Conectar `#secureChannelForm` con el endpoint real (`data-endpoint` de Web3Forms / Formspree), incluyendo estados `loading` / `success` / `error`, validación de campos y honeypot anti-spam acorde a HUD Mode y Recruiter View. — **Agente:** `[HELIUM]` / `[NEON]`
- [ ] **T2.2** Pulido visual integral: jerarquía tipográfica (`Orbitron` + `JetBrains Mono`), espaciados, bordes, transiciones, `:hover` y `:focus-visible`. — **Agente:** `[HELIUM]`
- [ ] **T2.3** Verificar coherencia y cero saltos de layout al alternar entre **HUD Mode** y **Recruiter View** (`css/recruiter-mode.css`). — **Agente:** `[HELIUM]`
- [ ] **T2.4** Revisar y ajustar `.comms-layout` en Mobile (`390x844`), comportamiento táctil de tooltips del Radar `<canvas>`, Case Study Drawers y Command Palette (`Ctrl+K` / `Cmd+K`). — **Agente:** `[HYDROGEN]` / `[HELIUM]`

---

## Fase 3 — Auditoría Cruzada Automática
- [ ] **T3.1** QA en vivo (`qa-playwright`) en Desktop (`1440x900`) y Mobile (`390x844`): 0 errores de consola, 0 HTTP 404 (incluyendo `assets/CV-Juan-Laya.pdf` y `assets/og-image.png`), 0 overflow horizontal (incluyendo `.comms-layout`), Drawer, Command Palette, Radar tooltips y toggle HUD/Recruiter. — **Agente:** `qa-playwright` (`[HELIUM]`)
- [ ] **T3.2** Auditoría de seguridad (`security-reviewer`): sin secretos expuestos en frontend, sanitización del formulario, `rel="noopener noreferrer"` en enlaces externos y configuración segura para despliegue. — **Agente:** `security-reviewer` (`[NEON]`)

---

## Fase 4 — Cierre
- [ ] **T4.1** Crear/sincronizar `SYSTEM_GRAPH.md` con `graphy` reflejando assets, endpoint de contacto y estado final de módulos. — **Agente:** `[HYDROGEN]`
- [ ] **T4.2** Ejecutar `checkpoint` con resumen PASS/FAIL de QA y seguridad, estado de git listo para commit/push y checklist final de despliegue. — **Agente:** `[HYDROGEN]`
