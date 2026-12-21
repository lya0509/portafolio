# TASKS.md — Bloque Fix v1.1 + Deep-linking + Pulido (`SPIDEY_OS`)

> **Estado:** `FASE 4 — COMPLETADA LOCALMENTE (Listo para commit/push y re-auditoría post-deploy)`
> **Último commit base:** `14a2319` (`main`)
> **Producción:** `https://lya0509.github.io/portafolio/` (`200 OK`)
> **Grafo de arquitectura:** `SYSTEM_GRAPH.md` (se sincronizará en Fase 4 con `graphy`)
> **Argon:** BLOQUEADO (comodín semanal)
> **Alcance confirmado:** Opción B — Fix v1.1 (`🔴` + `🟠` + `🟡`) + Deep-linking (`?project=<slug>` / `#<seccion>`). `ES/EN` y micro-demos visuales quedan para **v2**.

---

## Fase 2 — Ejecución en Paralelo (Pendiente de confirmación)

### 2.1 Críticos (`🔴`)
- [ ] **T1.1** **Recruiter View en Mobile (`390x844`):** En `css/recruiter-mode.css`, apilar `body.recruiter-mode .core-layout` en 1 columna dentro de `@media (max-width: 768px)` para que hero y KPI cards no se aplasten ni recorten texto. — **Agente:** `[HELIUM]`
- [ ] **T1.2** **Overlays post-cierre (`#projectModalOverlay` y `#commandPaletteOverlay`):** Asegurar `pointer-events: none; visibility: hidden;` por defecto y activarlos únicamente con `.open` para evitar intercepción de clics tras cerrar. — **Agente:** `[HELIUM]`
- [ ] **T1.3** **Focus trap y `Escape` global:** Implementar helper `trapFocus(container)` reutilizable en `js/app.js` / `js/command-palette.js`, devolver foco al elemento disparador al cerrar y escuchar `Escape` en `document` (no solo en el input de `Ctrl+K`). — **Agente:** `[NEON]`

### 2.2 Importantes (`🟠`)
- [ ] **T2.1** **Diagramas SVG sin overflow:** Ajustar `viewBox` / `<rect>` (mín. `210px` con padding) o `font-size`/copy en `YV - Control de Horas & SAP Connector` (`"Servicios aislados y red interna"`) y `Plan Progresivo Scout` (`"+55,000 registros curriculares"`). — **Agente:** `[QWEN-CODE]`
- [ ] **T2.2** **Links de proyectos públicos y Case Studies privados:**
  - Actualizar los `github:` genéricos en `js/projects-data.js` con los slugs exactos confirmados en Fase 1 (sin inventar URLs).
  - En los 4 Case Studies privados (`links: []`), añadir CTA `"Solicitar walkthrough / demo"` que haga scroll a `#secureChannelForm` precargando el asunto con el nombre del proyecto. — **Agente:** `[QWEN-CODE]` + `[QWEN-TEXT]`
- [ ] **T2.3** **Radar `<canvas>` y áreas táctiles (`44x44px`):** En `js/spidey-tracker.js`, unificar `mouseenter` y `focus` para que los `14/14` hotspots muestren tooltip por teclado; ampliar `.radar-pin-hotspot` y `button.brand-logo` en móvil a mínimo `44x44px`; en táctil aplicar `1er tap = tooltip, 2do tap = abrir Case Study`. — **Agente:** `[HELIUM]`
- [ ] **T2.4** **Accesibilidad del formulario (`#secureChannelForm`):** En `js/app.js`, asignar `aria-invalid="true"` y `aria-describedby="formStatus"` en campos con error y limpiarlos al corregir. — **Agente:** `[QWEN-CODE]`

### 2.3 Pulido (`🟡`)
- [ ] **T3.1** **Recruiter View Desktop (`1440x900`):** Eliminar el vacío vertical de `250–300px` en `#module-core` (`grid-template-columns: 1.4fr 1fr` o resumen compacto de 3 logros bajo el hero), unificar el fondo gris de las 3 tarjetas de `#projectModalOverlay` y suavizar las etiquetas HUD (`SPIDEY_OS`, `MARK_06`, `SYS_READY`) en `body.recruiter-mode`. — **Agente:** `[HELIUM]`
- [ ] **T3.2** **Clipping en `Ctrl+K`:** Acortar el placeholder (`"Buscar proyecto o tech..."`) y añadir `padding-bottom` al contenedor scrolleable para que `"FILTRAR POR TECNOLOGÍA"` no quede tapado por la barra inferior de atajos. — **Agente:** `[QWEN-TEXT]` + `[QWEN-CODE]`
- [ ] **T3.3** **`.hud-nav` en móvil (`390x844`):** Añadir *fade mask* a la derecha o ajustar `font-size`/`gap` para indicar scroll horizontal sin que `"DIAGNÓSTICO"` se sienta roto. — **Agente:** `[HELIUM]`
- [ ] **T3.4** **Hero Desktop (`1440x900`):** Aplicar `white-space: nowrap` en el reloj del header y compactar ligeramente el padding vertical del hero para que el footer entre dentro de `900px` sin desbordar ~`25px`. — **Agente:** `[HYDROGEN]`

### 2.4 Feature Incluida (`Deep-linking`)
- [ ] **T4.1** **Soporte `?project=<slug>` y `#<seccion>`:** Al cargar la página, abrir automáticamente el Case Study Drawer correspondiente si existe `?project=<slug>` válido y saltar al módulo si existe `#<seccion>`. Actualizar la URL con `history.replaceState` al abrir/cerrar sin romper el botón atrás. — **Agente:** `[NEON]`

---

## Fase 3 — Re-auditoría Cruzada Automática
- [ ] **T5.1** QA en vivo (`qa-playwright`) en Desktop (`1440x900`) y Mobile (`390x844`), ambos modos (HUD y Recruiter View), verificando: 0 errores de consola, 0 overflow, Recruiter mobile apilado, overlays sin oclusión, focus trap + `Escape` global, SVG sin overflow, 14/14 tooltips de radar por focus, `44x44px` táctil, `aria-invalid`, deep-linking (`?project=...` y `#...`) y nuevo puntaje con criterios `emil-design-eng`, `impeccable` y `design-taste-frontend`. — **Agente:** `qa-playwright` (`[HELIUM]`)
- [ ] **T5.2** Auditoría de seguridad (`security-reviewer`): validación segura de `?project=<slug>` (whitelist contra `PROJECTS_DATA` sin DOM XSS), sanitización de `#secureChannelForm` y `rel="noopener noreferrer"` en todos los enlaces externos. — **Agente:** `security-reviewer` (`[NEON]`)

---

## Fase 4 — Cierre
- [ ] **T6.1** Sincronizar `SYSTEM_GRAPH.md` con `graphy` (deep-linking, focus trap y CTA de walkthrough en Case Studies). — **Agente:** `[HYDROGEN]`
- [ ] **T6.2** Ejecutar `checkpoint` con resumen PASS/FAIL, nuevo puntaje de auditoría y estado git listo para commit/push. — **Agente:** `[HYDROGEN]`
