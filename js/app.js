/**
 * STARK_OS Application Controller (Juan Laya Portfolio)
 */
document.addEventListener("DOMContentLoaded", () => {
  initTelemetryClock();
  initNavigation();
  initAudioToggle();
  initFullscreenToggle();
  renderProjects("all");
  initProjectFilters();
  renderArsenal();
  initCommsTerminal();
  initModalInspector();
  initInitiateScanBtn();
});

/* ==========================================================================
   1. TELEMETRY CLOCK & LIVE STATS
   ========================================================================== */
function initTelemetryClock() {
  const clockEl = document.getElementById("hudClock");
  const latencyEl = document.getElementById("hudLatency");

  function update() {
    const now = new Date();
    const hours = String(now.getHours()).padStart(2, "0");
    const mins = String(now.getMinutes()).padStart(2, "0");
    const secs = String(now.getSeconds()).padStart(2, "0");
    
    if (clockEl) {
      clockEl.textContent = `${hours}:${mins}:${secs} LOC`;
    }

    // Variación sutil de latencia simulada
    if (latencyEl && Math.random() < 0.15) {
      const lat = Math.floor(18 + Math.random() * 12);
      latencyEl.textContent = `${lat}ms`;
    }
  }

  update();
  setInterval(update, 1000);
}

/* ==========================================================================
   2. MODULE NAVIGATION & TABS
   ========================================================================== */
function initNavigation() {
  const tabs = document.querySelectorAll(".nav-tab");
  const modules = document.querySelectorAll(".hud-module");

  function switchTab(targetId) {
    tabs.forEach(t => t.classList.remove("active"));
    modules.forEach(m => m.classList.remove("active"));

    const activeTab = document.querySelector(`.nav-tab[data-target="${targetId}"]`);
    const activeModule = document.getElementById(targetId);

    if (activeTab && activeModule) {
      activeTab.classList.add("active");
      activeModule.classList.add("active");
      if (window.hudAudio) window.hudAudio.playTabSwitch();
    }
  }

  tabs.forEach(tab => {
    tab.addEventListener("click", () => {
      const targetId = tab.getAttribute("data-target");
      switchTab(targetId);
      window.location.hash = targetId.replace("module-", "");
    });
    tab.addEventListener("mouseenter", () => {
      if (window.hudAudio) window.hudAudio.playHover();
    });
  });

  // Manejar Hash inicial en la URL
  const hash = window.location.hash.replace("#", "");
  if (hash) {
    const targetModule = `module-${hash}`;
    if (document.getElementById(targetModule)) {
      switchTab(targetModule);
    }
  }
}

// Botón de navegación rápida global
window.goToModule = function(moduleId) {
  const tab = document.querySelector(`.nav-tab[data-target="${moduleId}"]`);
  if (tab) tab.click();
};

/* ==========================================================================
   3. AUDIO TOGGLE
   ========================================================================== */
function initAudioToggle() {
  const btn = document.getElementById("audioToggleBtn");
  const icon = document.getElementById("audioIcon");
  if (!btn || !window.hudAudio) return;

  function updateUI() {
    if (window.hudAudio.enabled) {
      btn.classList.remove("muted");
      if (icon) icon.textContent = "🔊";
      btn.setAttribute("title", "Audio HUD: ACTIVO");
    } else {
      btn.classList.add("muted");
      if (icon) icon.textContent = "🔇";
      btn.setAttribute("title", "Audio HUD: MUTED");
    }
  }

  updateUI();

  btn.addEventListener("click", () => {
    window.hudAudio.toggle();
    updateUI();
  });
}

/* ==========================================================================
   4. FULLSCREEN TOGGLE
   ========================================================================== */
function initFullscreenToggle() {
  const btn = document.getElementById("fullscreenBtn");
  if (!btn) return;

  btn.addEventListener("click", () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch(() => {});
    } else {
      document.exitFullscreen().catch(() => {});
    }
    if (window.hudAudio) window.hudAudio.playClick();
  });
}

/* ==========================================================================
   5. PROJECTS GRID & FILTERING
   ========================================================================== */
window.currentProjectFilter = "all";

function renderProjects(filterCategory = "all") {
  window.currentProjectFilter = filterCategory;
  const container = document.getElementById("projectsGrid");
  if (!container || !PROJECTS_DATA) return;

  const filtered = filterCategory === "all" 
    ? PROJECTS_DATA 
    : PROJECTS_DATA.filter(p => p.category === filterCategory);

  const inspectText = window.i18n ? window.i18n.t("btnInspect") : "INSPECCIONAR ARQUITECTURA";

  container.innerHTML = filtered.map(proj => `
    <div class="hud-card project-card" onclick="openProjectModal('${proj.id}')" data-id="${proj.id}">
      <div>
        <div class="project-header">
          <span class="project-category-tag">[ ${proj.categoryLabel} ]</span>
          <span class="project-status-pill ${proj.statusColor === 'orange' ? 'orange' : ''}">
            ● ${proj.status}
          </span>
        </div>
        <h3 class="project-title">${proj.title}</h3>
        <p class="project-subtitle">${proj.subtitle}</p>
        <p class="project-summary">${proj.summary}</p>
      </div>

      <div>
        <div class="project-tech-pills">
          ${proj.techStack.map(t => `<span class="tech-pill">${t}</span>`).join("")}
        </div>
        <div class="project-footer">
          <span class="project-path">${proj.localPath}</span>
          <span class="inspect-link">${inspectText} ↗</span>
        </div>
      </div>
    </div>
  `).join("");
}

window.renderProjectsGrid = function() {
  renderProjects(window.currentProjectFilter);
  renderArsenal();
};

function initProjectFilters() {
  const filterChips = document.querySelectorAll(".filter-chip");
  filterChips.forEach(chip => {
    chip.addEventListener("click", () => {
      filterChips.forEach(c => c.classList.remove("active"));
      chip.classList.add("active");
      const category = chip.getAttribute("data-category");
      renderProjects(category);
      if (window.hudAudio) window.hudAudio.playClick();
    });
  });
}

/* ==========================================================================
   6. ARSENAL (SKILLS) RENDERING WITH SEGMENTED HUD BARS
   ========================================================================== */
function renderArsenal() {
  const grid = document.getElementById("arsenalGrid");
  if (!grid || !ARSENAL_DATA) return;

  grid.innerHTML = Object.entries(ARSENAL_DATA).map(([key, section]) => {
    // Generar 10 segmentos de barra de energía estilo Stark OS
    const activeSegments = Math.round((section.powerPercent / 100) * 10);
    const segmentsHtml = Array.from({ length: 10 }).map((_, idx) => 
      `<div class="power-segment ${idx < activeSegments ? 'active' : ''}"></div>`
    ).join("");

    return `
      <div class="hud-card arsenal-card">
        <div class="hud-card-header">
          <h3 class="hud-card-title">${section.title}</h3>
          <span class="hud-sys-tag">${section.tag}</span>
        </div>

        <div class="power-meter-container">
          <span style="font-family: var(--font-hud-mono); font-size: 0.72rem; color: var(--hud-cyan);">LOAD_CTRL:</span>
          <div class="power-meter-bar">
            ${segmentsHtml}
          </div>
          <span style="font-family: var(--font-hud-mono); font-size: 0.75rem; color: #fff; font-weight: 700;">${section.powerPercent}%</span>
        </div>

        <div class="skills-list">
          ${section.skills.map(s => `
            <div class="skill-row">
              <div class="skill-row-top">
                <span class="skill-name">
                  <span>${s.icon}</span> ${s.name}
                </span>
                <span class="skill-pct">[ PWR: ${s.level}% ]</span>
              </div>
              <p class="skill-desc">${s.desc}</p>
            </div>
          `).join("")}
        </div>
      </div>
    `;
  }).join("");
}

/* ==========================================================================
   7. MODAL INSPECTOR FOR PROJECTS
   ========================================================================== */
function initModalInspector() {
  const overlay = document.getElementById("projectModalOverlay");
  const closeBtn = document.getElementById("modalCloseBtn");

  if (!overlay) return;

  function closeModal() {
    overlay.classList.remove("open");
    if (window.hudAudio) window.hudAudio.playCloseModal();
  }

  if (closeBtn) closeBtn.addEventListener("click", closeModal);

  overlay.addEventListener("click", (e) => {
    if (e.target === overlay) closeModal();
  });

  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && overlay.classList.contains("open")) {
      closeModal();
    }
  });

  window.openProjectModal = function(projectId) {
    const proj = PROJECTS_DATA.find(p => p.id === projectId);
    if (!proj) return;

    document.getElementById("modalProjectCategory").textContent = `[ ${proj.categoryLabel} // SYS_ID: ${proj.id} ]`;
    document.getElementById("modalProjectTitle").textContent = proj.title;
    document.getElementById("modalProjectSubtitle").textContent = proj.subtitle;
    document.getElementById("modalProjectSummary").textContent = proj.summary;
    document.getElementById("modalProjectPath").textContent = proj.localPath;

    // Renderizar Highlights
    const highlightsEl = document.getElementById("modalProjectHighlights");
    highlightsEl.innerHTML = proj.highlights.map(h => `
      <li style="margin-bottom: 0.4rem; color: var(--text-main); font-size: 0.92rem;">
        <span style="color: var(--hud-cyan);">▹</span> ${h}
      </li>
    `).join("");

    // Renderizar Tech Stack
    const techEl = document.getElementById("modalProjectTech");
    techEl.innerHTML = proj.techStack.map(t => `<span class="tech-pill">${t}</span>`).join("");

    // Renderizar Arquitectura
    const archEl = document.getElementById("modalProjectArch");
    let archHtml = "";
    if (proj.architecture.frontend) archHtml += `<p><strong>FRONTEND:</strong> ${proj.architecture.frontend}</p>`;
    if (proj.architecture.backend) archHtml += `<p><strong>BACKEND:</strong> ${proj.architecture.backend}</p>`;
    if (proj.architecture.infrastructure) archHtml += `<p><strong>INFRAESTRUCTURA:</strong> ${proj.architecture.infrastructure}</p>`;
    if (proj.architecture.modules) archHtml += `<p><strong>SUBSISTEMAS:</strong> ${proj.architecture.modules.join(" • ")}</p>`;
    archEl.innerHTML = archHtml;

    // Enlace GitHub
    const ghBtn = document.getElementById("modalGithubBtn");
    if (ghBtn) ghBtn.setAttribute("href", proj.github);

    overlay.classList.add("open");
    if (window.hudAudio) window.hudAudio.playOpenModal();
  };
}

/* ==========================================================================
   8. SECURE CHANNEL TERMINAL (COMMS / CONTACT)
   ========================================================================== */
function initCommsTerminal() {
  const form = document.getElementById("secureChannelForm");
  const statusEl = document.getElementById("transmissionStatus");
  const loader = document.getElementById("terminalLoader");
  const progressBar = document.getElementById("terminalProgressBar");

  if (!form) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("commName").value.trim();
    const email = document.getElementById("commEmail").value.trim();
    const message = document.getElementById("commMessage").value.trim();

    if (!name || !email || !message) {
      if (statusEl) statusEl.innerHTML = `<span style="color: var(--hud-amber);">⚠ ERROR: TODOS LOS CAMPOS SON REQUERIDOS</span>`;
      if (window.hudAudio) window.hudAudio.playBeep(250, 0.2, "sawtooth");
      return;
    }

    // Iniciar simulación de encriptación y transmisión
    if (loader) loader.classList.add("active");
    if (progressBar) progressBar.style.width = "0%";
    if (statusEl) statusEl.innerHTML = `<span class="telemetry-live-dot"></span> ENCRIPTANDO PAQUETE (AES-256)...`;
    if (window.hudAudio) window.hudAudio.playScanPulse();

    let progress = 0;
    const interval = setInterval(() => {
      progress += 20;
      if (progressBar) progressBar.style.width = `${progress}%`;
      
      if (progress === 40) {
        if (statusEl) statusEl.innerHTML = `<span class="telemetry-live-dot"></span> ESTABLECIENDO ENLACE SEGURO...`;
      } else if (progress === 80) {
        if (statusEl) statusEl.innerHTML = `<span class="telemetry-live-dot"></span> TRANSMITIENDO PAYLOAD...`;
      } else if (progress >= 100) {
        clearInterval(interval);
        if (loader) loader.classList.remove("active");
        if (statusEl) {
          statusEl.innerHTML = `<span style="color: #10ac84;">✔ TRANSMISIÓN COMPLETADA EXITOSAMENTE</span>`;
        }
        if (window.hudAudio) window.hudAudio.playTransmissionSuccess();

        // Preparar opciones de contacto directo
        const mailSubject = encodeURIComponent(`[CONTACTO PORTAFOLIO] - ${name}`);
        const mailBody = encodeURIComponent(`Nombre: ${name}\nEmail: ${email}\n\nMensaje:\n${message}`);
        
        // Abrir cliente de correo o WhatsApp
        setTimeout(() => {
          window.location.href = `mailto:juanluislaya@gmail.com?subject=${mailSubject}&body=${mailBody}`;
        }, 1200);

        form.reset();
      }
    }, 250);
  });
}

/* ==========================================================================
   9. INITIATE SCAN & SPIDEY TRACKER BUTTONS
   ========================================================================== */
function initInitiateScanBtn() {
  const scanBtn = document.getElementById("initiateScanBtn");
  const trackerThwipBtn = document.getElementById("trackerThwipBtn");

  function triggerSpideyScan() {
    if (window.randomizeTrackerRadar) {
      window.randomizeTrackerRadar();
    } else if (window.spideyTracker) {
      window.spideyTracker.triggerSpiderSense();
      window.spideyTracker.spidey.angleVel += (Math.random() - 0.5) * 0.12;
    }
    if (window.spiderNetwork) {
      window.spiderNetwork.shootWebBurst(window.innerWidth / 2, window.innerHeight * 0.35);
    }
    if (window.hudAudio) {
      window.hudAudio.playThwip();
    }
  }

  if (scanBtn) scanBtn.addEventListener("click", triggerSpideyScan);
  if (trackerThwipBtn) trackerThwipBtn.addEventListener("click", triggerSpideyScan);
}

