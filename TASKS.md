# TASKS.md — Portafolio v2 (`ES/EN`, Micro-demos Interactivas y Pulido `Ctrl+K`)

> **Estado:** `FASE 2 — EN EJECUCIÓN`
> **Commit base:** `4db6867` (`main`)
> **Producción actual:** `https://lya0509.github.io/portafolio/` (`v1.1`, `8.5 / 10`)
> **Grafo de arquitectura:** `SYSTEM_GRAPH.md`
> **Argon:** BLOQUEADO (comodín semanal)
> **Decisiones confirmadas:**
> - Evidencia visual: **Opción A** — 4 micro-simuladores interactivos en JS puro (datos 100% sintéticos, `ES/EN`, `CLS = 0`).
> - CV en `EN`: mismo `assets/CV-Juan-Laya.pdf` con etiqueta `"Download CV (PDF · ES)"`.
> - `assets/og-image.jpg`: **intacto** (`1200x630`, `59.5 KB`, zona segura centrada).

---

## Fase 2 — Ejecución
- [x] **T1.1** `ARSENAL_DATA`: añadir `"inventario-app-py"` en `PostgreSQL & Supabase` y en `Python / Flet / FastAPI`. — **Agente:** `[QWEN-CODE]`
- [ ] **T1.2** Crear `js/case-study-demos.js` con los 4 micro-simuladores sintéticos (`condominio-parcela28`, `yv-control-horas`, `plan-progresivo-scout`, `runner-scout-2026`), etiqueta visible `"Demo interactiva (datos ficticios)"` / `"Interactive demo (synthetic data)"` y soporte `ES/EN` + teclado. — **Agente:** `[HELIUM]`
- [ ] **T1.3** Actualizar `js/i18n.js` con soporte completo `ES/EN`, `?lang=en` compatible con `?project=<slug>`, `localStorage`, `<html lang>`, `<title>` y helper `window.i18n.t()`. — **Agente:** `[NEON]` / `[QWEN-TEXT]`
- [ ] **T1.4** Reactivar toggle `ES / EN` en `index.html` (`>= 44x44px` en móvil, `0` overflow en `1440x900`) y conectar `data-i18n` en Header, Hero, `.recruiter-highlights`, Footer, Secciones, `Ctrl+K`, Radar, Form y Modales. — **Agente:** `[HELIUM]`
- [ ] **T1.5** Pulido `#commandPaletteOverlay` (`Ctrl+K`): ampliar `max-height` / `padding-bottom` para evitar recorte de `~13px` en `"FILTRAR POR TECNOLOGÍA"` / `"FILTER BY TECHNOLOGY"`. — **Agente:** `[HYDROGEN]`

## Fase 3 — Auditoría Cruzada
- [ ] **T2.1** Validación sintáctica (`node --check`) de todos los archivos JS modificados. — **Agente:** `[QWEN-CODE]`
- [ ] **T2.2** Auditoría de seguridad (`security-reviewer`): sin DOM XSS en `i18n`/demos, whitelist estricta en `?lang=` y `?project=`, cero datos reales en demos sintéticas. — **Agente:** `security-reviewer` (`[NEON]`)
- [ ] **T2.3** QA local / post-deploy (`qa-playwright`) en Desktop `1440x900` y Mobile `390x844`, ambos modos (HUD y Recruiter), **ES** y **EN**. — **Agente:** `qa-playwright` (`[HELIUM]`)

## Fase 4 — Cierre
- [ ] **T3.1** Sincronizar `SYSTEM_GRAPH.md` con `graphy` (módulo `js/case-study-demos.js` y `js/i18n.js` activo). — **Agente:** `[HYDROGEN]`
- [ ] **T3.2** Checkpoint con tabla comparativa `v1.1` vs `v2` y cambios listos para commit/push. — **Agente:** `[HYDROGEN]`
