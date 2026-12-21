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
    const base = [
      { group: "Navegación", label: "Ir a Inicio", meta: "INICIO", icon: icon("radar"), run: () => window.goToModule && window.goToModule("module-core") },
      { group: "Navegación", label: "Ir a Proyectos (14)", meta: "PROYECTOS", icon: icon("projects"), run: () => window.goToModule && window.goToModule("module-projects") },
      { group: "Navegación", label: "Ir a Arsenal Técnico", meta: "ARSENAL", icon: icon("layers"), run: () => window.goToModule && window.goToModule("module-arsenal") },
      { group: "Navegación", label: "Ir a Diagnóstico y Trayectoria", meta: "DIAGNÓSTICO", icon: icon("cpu"), run: () => window.goToModule && window.goToModule("module-diagnostics") },
      { group: "Navegación", label: "Ir a Contacto", meta: "CONTACTO", icon: icon("comms"), run: () => window.goToModule && window.goToModule("module-comms") },
      {
        group: "Acciones rápidas",
        label: document.body.classList.contains("recruiter-mode") ? "Cambiar a HUD Mode" : "Cambiar a Recruiter View",
        meta: "VISTA",
        icon: icon("briefcase"),
        run: () => window.toggleRecruiterMode && window.toggleRecruiterMode()
      },
      {
        group: "Acciones rápidas",
        label: "Copiar correo (juanluislaya@gmail.com)",
        meta: "COPIAR",
        icon: icon("copy"),
        run: () => window.copyPortfolioEmail && window.copyPortfolioEmail()
      },
      {
        group: "Acciones rápidas",
        label: "Descargar CV (PDF)",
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
      { group: "Filtrar por tecnología", label: "Filtrar: React / TypeScript", meta: "WEB", icon: icon("code"), run: () => filterByTech("React") },
      { group: "Filtrar por tecnología", label: "Filtrar: Python / FastAPI", meta: "BACKEND", icon: icon("database"), run: () => filterByTech("Python") },
      { group: "Filtrar por tecnología", label: "Filtrar: Flutter / Dart", meta: "MÓVIL", icon: icon("smartphone"), run: () => filterByTech("Flutter") },
      { group: "Filtrar por tecnología", label: "Filtrar: Supabase / PostgreSQL", meta: "DATA", icon: icon("database"), run: () => filterByTech("Supabase") }
    ];

    if (typeof PROJECTS_DATA !== "undefined" && Array.isArray(PROJECTS_DATA)) {
      PROJECTS_DATA.forEach((p) => {
        base.push({
          group: "Proyectos",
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
