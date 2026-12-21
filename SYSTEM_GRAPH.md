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
    JS_I18N["js/i18n.js<br/>(Oculto en v1; listo para v2)"]

    ASSET_CV["assets/CV-Juan-Laya.pdf"]
    ASSET_OG["assets/og-image.png (1200x630)"]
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
- **2026-12-20 — Gemini Helium:** Cierre de producción para GitHub Pages:
  - Copia de `assets/CV-Juan-Laya.pdf` desde `CV_Juan_Luis_Laya_Rojas.pdf` (78 KB).
  - Generación de `assets/og-image.png` (`1200x630`) + actualización de `og:url`, `og:image`, `twitter:image` y `<link rel="canonical">`.
  - Creación de `robots.txt` y `sitemap.xml` apuntando a `https://lya0509.github.io/portafolio/`.
  - Integración completa de **Web3Forms** en `#secureChannelForm` (`index.html` + `js/app.js`) con validación, honeypot (`botcheck`), estados `loading` / `success` / `error` y fallback `mailto:` si aún no se pega la `access_key`.
  - Auditoría estática de rutas (0 rutas raíz `/assets/`, 0 `C:\`, 0 `localhost`, 100% `rel="noopener noreferrer"` en enlaces externos).
  - `js/i18n.js` se mantiene oculto limpiamente para v2 (v1 sale 100% en español).
