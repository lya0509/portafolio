# SYSTEM_GRAPH.md — Grafo de Arquitectura del Portafolio (`SPIDEY_OS`)

> **Última actualización:** 2026-12-20
> **Modelo:** Gemini Helium
> **Commit base:** `28810b4` (`main`)
> **Despliegue destino:** GitHub Pages (`https://lya0509.github.io/portafolio/`)

---

## Mapa de Nodos y Conexiones

```mermaid
flowchart TD
    HTML["index.html<br/>(HUD + 5 módulos + Case Study Drawer + Web3Forms)"]
    CSS_MAIN["css/main.css"]
    CSS_HUD["css/hud-components.css"]
    CSS_ANIM["css/animations.css"]
    CSS_REC["css/recruiter-mode.css<br/>(Recruiter View)"]

    JS_APP["js/app.js<br/>(Navegación, Drawer, Web3Forms, Copy Email)"]
    JS_DATA["js/projects-data.js<br/>(14 proyectos + ARSENAL_DATA)"]
    JS_RADAR["js/spidey-tracker.js<br/>(Radar canvas + tooltips dinámicos)"]
    JS_NET["js/spider-network.js"]
    JS_CMD["js/command-palette.js<br/>(Ctrl+K / Cmd+K)"]
    JS_ICONS["js/icons.js"]
    JS_AUDIO["js/audio-engine.js"]
    JS_DEMOS["js/case-study-demos.js<br/>(4 micro-simuladores sintéticos ES/EN)"]
    JS_I18N["js/i18n.js<br/>(Motor bilingüe ES/EN activo en v2)"]

    ASSET_CV["assets/CV-Juan-Laya.pdf"]
    ASSET_OG["assets/og-image.jpg (1200x630)"]
    ASSET_FAV["assets/favicon.svg"]
    SEO["robots.txt + sitemap.xml"]
    WEB3["Web3Forms API<br/>(https://api.web3forms.com/submit)"]

    HTML --> CSS_MAIN
    HTML --> CSS_HUD
    HTML --> CSS_ANIM
    HTML --> CSS_REC
    HTML --> JS_APP
    HTML --> JS_DATA
    HTML --> JS_RADAR
    HTML --> JS_NET
    HTML --> JS_CMD
    HTML --> JS_ICONS
    HTML --> JS_AUDIO
    HTML --> ASSET_FAV
    HTML --> ASSET_CV
    HTML --> ASSET_OG
    JS_APP --> JS_DATA
    JS_APP --> WEB3
    JS_RADAR --> JS_DATA
    JS_CMD --> JS_APP
    SEO --> HTML
```

---

## Registro de Avances
- **2026-12-21 — Gemini Helium (v2.1 — Branding Unificado, `i18n` 101/101, Liderazgo y Header Móvil):**
  - Unificación total de marca a `PORTAFOLIO` (`ES`) / `PORTFOLIO` (`EN`) y `JUAN LAYA` en HUD Mode y Recruiter View (eliminando `SPIDEY_OS`, `MARK_06`, `#06-ALPHA`, `SPIDEY` del badge del radar y `SPIDEY_HUD`).
  - Hero badge actualizado a `● DISPONIBLE · REMOTO / VENEZUELA` (`ES`) / `● AVAILABLE · REMOTE / VENEZUELA` (`EN`) y `heroBio` corregido a **7mo semestre** (`7th semester`) para coincidir con los 5 CVs.
  - Nuevo bloque en `DIAGNÓSTICO`: **Liderazgo y Participación Destacada / Leadership & Key Events** (Moot Portugal*, Rally Latinoamericano de Innovación / PSM, Hackathon Venezuela INNOVA 2026 / MINCYT).
  - `js/i18n.js`: diccionario ampliado con paridad **101/101** `ES/EN`, soporte `data-i18n-placeholder` y evento `portfolio:langchange`.
  - `js/projects-data.js`: overlay bilingüe `PROJECTS_EN` / `ARSENAL_EN` + `window.getLocalizedProject()` / `window.getLocalizedArsenal()` cubriendo los 14 proyectos, 4 Case Studies, 4 categorías, 3 tiers y 14 descripciones de `ARSENAL`.
  - Header móvil (`css/main.css`): utilidades centradas (`width: 44px; height: 44px; padding: 0; gap: 0; inline-flex`) y fila `.header-telemetry` centrada en `<= 540px` para alineación simétrica.
- **2026-12-21 — Gemini Helium (Fix v1.1 + Deep-linking + Pulido):**
  - **Críticos (`🔴`):** Recruiter View móvil apilado en 1 columna (`css/recruiter-mode.css`); `pointer-events: none` por defecto y `auto` en `.open` para `#projectModalOverlay` y `#commandPaletteOverlay`; helper reutilizable `window.trapFocus(container, e)` + `Escape` global en `document` + retorno de foco al trigger.
  - **Importantes (`🟠`):** Diagrama SVG ampliado (`viewBox="0 0 680 124"`, cajas de `204px`) sin overflow de texto; `domino-score` enlazado a su repo público real (`https://github.com/lya0509/domino`) y CTA `"Solicitar walkthrough / demo"` (precargando `#commMessage`) en proyectos sin repo público dedicado; `14/14` hotspots del radar con tooltip unificado en `focus`, área táctil `44x44px` y flujo `1er tap = tooltip, 2do tap = abrir modal`; `aria-invalid` + `aria-describedby` en `#secureChannelForm`.
  - **Pulido (`🟡`):** Bloque `.recruiter-highlights` de 3 logros reales en Recruiter View Desktop; tarjetas unificadas en `#projectModalOverlay`; etiquetas neutras (`PORTAFOLIO`, `JUAN LAYA`, `DISPONIBLE`) solo en `body.recruiter-mode`; placeholder corto y `padding-bottom` en `Ctrl+K`; *fade mask* en `.hud-nav-wrap` móvil; `white-space: nowrap` en reloj del header y hero más compacto en `1440x900`.
  - **Deep-linking:** `initDeepLinking()` con `?project=<slug>` (whitelist contra `PROJECTS_DATA`) y `history.replaceState` al abrir/cerrar el drawer.
- **2026-12-20 — Gemini Helium:** Cierre de producción para GitHub Pages:
  - Copia de `assets/CV-Juan-Laya.pdf` desde `CV_Juan_Luis_Laya_Rojas.pdf` (78 KB).
  - Generación de `assets/og-image.png` (`1200x630`) + actualización de `og:url`, `og:image`, `twitter:image` y `<link rel="canonical">`.
  - Creación de `robots.txt` y `sitemap.xml` apuntando a `https://lya0509.github.io/portafolio/`.
  - Integración completa de **Web3Forms** en `#secureChannelForm` (`index.html` + `js/app.js`) con validación, honeypot (`botcheck`), estados `loading` / `success` / `error` y fallback `mailto:` si aún no se pega la `access_key`.
  - Auditoría estática de rutas (0 rutas raíz `/assets/`, 0 `C:\`, 0 `localhost`, 100% `rel="noopener noreferrer"` en enlaces externos).
  - `js/i18n.js` se mantiene oculto limpiamente para v2 (v1 sale 100% en español).
