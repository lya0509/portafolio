/**
 * Command Palette (Ctrl+K / Cmd+K) for SPIDEY_OS Portfolio.
 */
(function () {
  let overlay = null;
  let input = null;
  let listEl = null;
  let activeIndex = 0;
  let currentItems = [];
  let lastTriggerEl = null;

  function buildActions() {
    const icon = (name) => (window.getHudIcon ? window.getHudIcon(name, 15) : "");
    const en = window.i18n && window.i18n.currentLang === "en";
    const t = (es, eng) => (en ? eng : es);
    const gNav = t("Navegación", "Navigation");
    const gQuick = t("Acciones rápidas", "Quick actions");
    const gFilter = t("Filtrar por tecnología", "Filter by technology");
    const gProj = t("Proyectos", "Projects");
    const base = [
      { group: gNav, label: t("Ir a Inicio", "Go to Home"), meta: t("INICIO", "HOME"), icon: icon("radar"), run: () => window.goToModule && window.goToModule("module-core") },
      { group: gNav, label: t("Ir a Proyectos (14)", "Go to Projects (14)"), meta: t("PROYECTOS", "PROJECTS"), icon: icon("projects"), run: () => window.goToModule && window.goToModule("module-projects") },
      { group: gNav, label: t("Ir a Arsenal Técnico", "Go to Tech Arsenal"), meta: "ARSENAL", icon: icon("layers"), run: () => window.goToModule && window.goToModule("module-arsenal") },
      { group: gNav, label: t("Ir a Diagnóstico y Trayectoria", "Go to Background"), meta: t("DIAGNÓSTICO", "BACKGROUND"), icon: icon("cpu"), run: () => window.goToModule && window.goToModule("module-diagnostics") },
      { group: gNav, label: t("Ir a Contacto", "Go to Contact"), meta: t("CONTACTO", "CONTACT"), icon: icon("comms"), run: () => window.goToModule && window.goToModule("module-comms") },
      {
        group: gQuick,
        label: document.body.classList.contains("recruiter-mode")
          ? t("Cambiar a HUD Mode", "Switch to HUD Mode")
          : t("Cambiar a Recruiter View", "Switch to Recruiter View"),
        meta: t("VISTA", "VIEW"),
        icon: icon("briefcase"),
        run: () => window.toggleRecruiterMode && window.toggleRecruiterMode()
      },
      {
        group: gQuick,
        label: t("Copiar correo (juanluislaya@gmail.com)", "Copy email (juanluislaya@gmail.com)"),
        meta: t("COPIAR", "COPY"),
        icon: icon("copy"),
        run: () => window.copyPortfolioEmail && window.copyPortfolioEmail()
      },
      {
        group: gQuick,
        label: t("Descargar CV (PDF)", "Download CV (PDF · ES)"),
        meta: "CV",
        icon: icon("download"),
        run: () => {
          const a = document.createElement("a");
          a.href = "assets/CV-Juan-Laya.pdf";
          a.download = "CV-Juan-Laya.pdf";
          document.body.appendChild(a);
          a.click();
          a.remove();
        }
      },
      { group: gFilter, label: t("Filtrar: React / TypeScript", "Filter: React / TypeScript"), meta: "WEB", icon: icon("code"), run: () => filterByTech("React") },
      { group: gFilter, label: t("Filtrar: Python / FastAPI", "Filter: Python / FastAPI"), meta: "BACKEND", icon: icon("database"), run: () => filterByTech("Python") },
      { group: gFilter, label: t("Filtrar: Flutter / Dart", "Filter: Flutter / Dart"), meta: t("MÓVIL", "MOBILE"), icon: icon("smartphone"), run: () => filterByTech("Flutter") },
      { group: gFilter, label: t("Filtrar: Supabase / PostgreSQL", "Filter: Supabase / PostgreSQL"), meta: "DATA", icon: icon("database"), run: () => filterByTech("Supabase") }
    ];

    if (typeof PROJECTS_DATA !== "undefined" && Array.isArray(PROJECTS_DATA)) {
      PROJECTS_DATA.forEach((p) => {
        base.push({
          group: gProj,
          label: `${p.title} — ${p.subtitle}`,
          meta: p.environment || p.categoryLabel,
          searchExtra: (p.techStack || []).join(" "),
          icon: icon(p.caseStudy ? "shield" : "projects"),
          run: () => {
            if (window.openProjectModal) window.openProjectModal(p.id);
          }
        });
      });
    }

    return base;
  }

  function filterByTech(tech) {
    if (window.goToModule) window.goToModule("module-projects");
    if (window.filterProjectsBySearch) {
      window.filterProjectsBySearch(tech);
    }
  }

  function createPaletteDOM() {
    if (overlay) return;
    overlay = document.createElement("div");
    overlay.id = "commandPaletteOverlay";
    overlay.className = "cmd-palette-overlay";
    overlay.setAttribute("role", "dialog");
    overlay.setAttribute("aria-modal", "true");
    overlay.setAttribute("aria-label", "Paleta de comandos");

    overlay.innerHTML = `
      <div class="cmd-palette-dialog">
        <div class="cmd-palette-search-row">
          <span class="cmd-palette-icon">${window.getHudIcon ? window.getHudIcon("search", 16) : ""}</span>
          <input id="cmdPaletteInput" class="cmd-palette-input" type="text" placeholder="Buscar proyecto o tech (ej. Supabase, Flutter)..." autocomplete="off" />
          <kbd class="cmd-kbd">ESC</kbd>
        </div>
        <div id="cmdPaletteList" class="cmd-palette-list" role="listbox"></div>
        <div class="cmd-palette-footer">
          <span>↑↓ navegar</span>
          <span>↵ ejecutar</span>
          <span>Ctrl+K abrir/cerrar</span>
        </div>
      </div>
    `;

    document.body.appendChild(overlay);
    input = overlay.querySelector("#cmdPaletteInput");
    listEl = overlay.querySelector("#cmdPaletteList");

    overlay.addEventListener("click", (e) => {
      if (e.target === overlay) closePalette();
    });

    input.addEventListener("input", () => {
      activeIndex = 0;
      renderList(input.value.trim().toLowerCase());
    });

    input.addEventListener("keydown", (e) => {
      if (e.key === "ArrowDown") {
        e.preventDefault();
        activeIndex = (activeIndex + 1) % Math.max(currentItems.length, 1);
        updateSelection();
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        activeIndex = (activeIndex - 1 + Math.max(currentItems.length, 1)) % Math.max(currentItems.length, 1);
        updateSelection();
      } else if (e.key === "Enter") {
        e.preventDefault();
        executeIndex(activeIndex);
      } else if (e.key === "Escape") {
        e.preventDefault();
        closePalette();
      }
    });
  }

  function renderList(query) {
    const all = buildActions();
    currentItems = query
      ? all.filter((item) => {
          const hay = `${item.label} ${item.meta} ${item.group} ${item.searchExtra || ""}`.toLowerCase();
          return hay.includes(query);
        })
      : all;

    if (!currentItems.length) {
      listEl.innerHTML = `<div class="cmd-palette-empty">Sin resultados para "${query}"</div>`;
      return;
    }

    let lastGroup = "";
    listEl.innerHTML = currentItems
      .map((item, idx) => {
        const groupHeader =
          item.group !== lastGroup
            ? `<div class="cmd-palette-group">${item.group}</div>`
            : "";
        lastGroup = item.group;
        return `
          ${groupHeader}
          <button type="button" class="cmd-palette-item ${idx === activeIndex ? "selected" : ""}" data-index="${idx}" role="option">
            <span class="cmd-item-left">${item.icon}<span>${item.label}</span></span>
            <span class="cmd-item-meta">${item.meta}</span>
          </button>
        `;
      })
      .join("");

    listEl.querySelectorAll(".cmd-palette-item").forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = Number(btn.getAttribute("data-index"));
        executeIndex(idx);
      });
    });
  }

  function updateSelection() {
    const buttons = listEl.querySelectorAll(".cmd-palette-item");
    buttons.forEach((btn, idx) => {
      const sel = idx === activeIndex;
      btn.classList.toggle("selected", sel);
      if (sel) btn.scrollIntoView({ block: "nearest" });
    });
  }

  function executeIndex(idx) {
    const item = currentItems[idx];
    if (!item) return;
    closePalette();
    item.run();
  }

  function openPalette() {
    createPaletteDOM();
    lastTriggerEl = document.activeElement;
    activeIndex = 0;
    input.value = "";
    if (window.i18n) input.setAttribute("placeholder", window.i18n.t("cmdPlaceholder"));
    renderList("");
    overlay.classList.add("open");
    setTimeout(() => input.focus(), 20);
  }

  function closePalette() {
    if (!overlay || !overlay.classList.contains("open")) return;
    overlay.classList.remove("open");
    if (lastTriggerEl && typeof lastTriggerEl.focus === "function") {
      lastTriggerEl.focus();
      lastTriggerEl = null;
    }
  }

  window.openCommandPalette = openPalette;
  window.closeCommandPalette = closePalette;

  document.addEventListener("DOMContentLoaded", () => {
    const trigger = document.getElementById("cmdPaletteBtn");
    if (trigger) trigger.addEventListener("click", openPalette);

    document.addEventListener("keydown", (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        if (overlay && overlay.classList.contains("open")) {
          closePalette();
        } else {
          openPalette();
        }
        return;
      }
      if (!overlay || !overlay.classList.contains("open")) return;
      if (e.key === "Escape") {
        e.preventDefault();
        closePalette();
      } else if (e.key === "Tab" && window.trapFocus) {
        window.trapFocus(overlay, e);
      }
    });
  });
})();
