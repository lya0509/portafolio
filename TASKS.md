# TASKS.md — Portafolio v2.1 (Escaneo CVs, Branding Unificado, `i18n` Total y Header Móvil)

> **Estado:** `FASE 1 — PLAN GENERADO (Esperando confirmación para Fase 2)`
> **Commit base:** `0b81be6` (`main`)
> **Producción actual:** `https://lya0509.github.io/portafolio/`
> **Grafo de arquitectura:** `SYSTEM_GRAPH.md`
> **Argon:** BLOQUEADO (comodín semanal)

---

## Hallazgos de Fase 1 (Solo Lectura)
1. **CVs (`/home/lya/.gemini/antigravity/scratch/cv-juan-laya/`):**
   - **Discrepancia real:** los 5 PDFs dicen **7mo semestre** (`7th semester`), mientras `js/i18n.js` dice `6to semestre` / `6th semester`.
   - **URL faltante:** ninguno de los 5 PDFs incluye todavía `https://lya0509.github.io/portafolio/`.
   - **Ubicación:** `Guarenas, Venezuela` (`Remoto LATAM` / `Remote LATAM` en CVs de IA).
2. **Branding `SPIDEY_OS` / `Spidey 05`:**
   - `SPIDEY<span>_OS</span>` (`index.html:58`, `js/app.js:71`) se lee visualmente como `Spidey 05` con la fuente `Orbitron`.
   - Otras referencias: `JUAN_LAYA // MARK_06`, `ID_SIS: #06-ALPHA`, badge `SPIDEY` en radar (`index.html:179`), footer `SPIDEY_OS` y `SPIDEY_HUD // SYS_READY`.
3. **Causa raíz de `i18n` incompleto:**
   - `js/i18n.js` no tiene claves para los encabezados/tarjetas/filtros de `PROYECTOS`, `ARSENAL`, `DIAGNÓSTICO`, `CONTACTO`, ni re-renderiza `renderProjects()`, `renderArsenal()` o el radar al pulsar `#langToggleBtn`.

---

## Fase 2 — Ejecución (Pendiente de confirmación)
- [ ] **T1.1** Unificar marca a `PORTAFOLIO` (`ES`) / `PORTFOLIO` (`EN`) en Desktop/Mobile y HUD/Recruiter View; limpiar `MARK_06`, `#06-ALPHA`, `SPIDEY_HUD` y referencias visibles según decisión de Fase 1. — **Agente:** `[HELIUM]`
- [ ] **T1.2** Actualizar `heroBio` a **7mo semestre** (`7th semester`), badge profesional del Hero (ubicando `Guarenas, Venezuela · Remoto`) y alinear vocabulario EN con `CV_Juan_Luis_Laya_Rojas_IA_EN.pdf`. — **Agente:** `[QWEN-TEXT]`
- [ ] **T1.3** Completar diccionario `ES/EN` en `js/i18n.js` (paridad 1:1) cubriendo `PROYECTOS`, `ARSENAL`, `DIAGNÓSTICO`, `CONTACTO`, formulario, `Ctrl+K`, radar y Case Studies, con re-render inmediato al pulsar `#langToggleBtn`. — **Agente:** `[NEON]` / `[QWEN-TEXT]`
- [ ] **T1.4** Verificar/ajustar `buildArchSvg()` (cajas de `204px`) para textos en inglés sin overflow. — **Agente:** `[QWEN-CODE]`
- [ ] **T1.5** Refactor CSS del header móvil (`360x800`, `390x844`, `412x915`): centrar ícono del maletín, alinear fila de utilidades (`align-items: center`, `justify-content`, `gap`), `>= 44x44px`, sin saltos ni recortes en HUD y Recruiter View. — **Agente:** `[HELIUM]`

## Fase 3 — Auditoría Cruzada
- [ ] **T2.1** QA local (`qa-playwright`) en las **5 pestañas** (`INICIO`, `PROYECTOS`, `ARSENAL`, `DIAGNÓSTICO`, `CONTACTO`), `ES` y `EN`, **HUD Mode** y **Recruiter View**, en `1440x900`, `412x915`, `390x844` y `360x800` (0 cadenas ES en EN, 0 console errors, 0 4xx/5xx, 0 overflow). — **Agente:** `qa-playwright` (`[HELIUM]`)
- [ ] **T2.2** Auditoría de seguridad (`security-reviewer`): sin XSS en re-renders `i18n` (`innerHTML` con datos escapados) ni filtración de datos de CVs. — **Agente:** `security-reviewer` (`[NEON]`)

## Fase 4 — Cierre
- [ ] **T3.1** `node --check` en todos los JS modificados + script de paridad 1:1 de claves `i18n` (`ES` vs `EN`). — **Agente:** `[QWEN-CODE]`
- [ ] **T3.2** Sincronizar `SYSTEM_GRAPH.md` con `graphy` y mostrar resumen `PASS/FAIL` esperando OK antes de `git commit` + `git push origin main`. — **Agente:** `[HYDROGEN]`
