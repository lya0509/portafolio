/**
 * SPIDEY_OS Application Controller (Juan Laya Portfolio)
 */
document.addEventListener("DOMContentLoaded", () => {
  initRecruiterMode();
  initTelemetryClock();
  initNavigation();
  initAudioToggle();
  initFullscreenToggle();
  renderProjects("all");
  initProjectFilters();
  renderArsenal();
  window.addEventListener("portfolio:langchange", () => {
    const activeChip = document.querySelector(".filter-chip.active");
    const cat = activeChip ? activeChip.getAttribute("data-category") || "all" : "all";
    renderProjects(cat);
    renderArsenal();
  });
  initCommsTerminal();
  initCopyEmail();
  initModalInspector();
  initInitiateScanBtn();
  initDeepLinking();
});

/* ==========================================================================
   0. REUSABLE FOCUS TRAP HELPER
   ========================================================================== */
window.trapFocus = function (container, event) {
  if (!container || event.key !== "Tab") return;
  const focusables = Array.from(
    container.querySelectorAll(
      'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])'
    )
  ).filter((el) => el.offsetParent !== null);
  if (!focusables.length) return;
  const first = focusables[0];
  const last = focusables[focusables.length - 1];
  if (event.shiftKey) {
    if (document.activeElement === first || !container.contains(document.activeElement)) {
      event.preventDefault();
      last.focus();
    }
  } else {
    if (document.activeElement === last || !container.contains(document.activeElement)) {
      event.preventDefault();
      first.focus();
    }
  }
};

/* ==========================================================================
   1. RECRUITER VIEW / HUD MODE TOGGLE (persisted in localStorage)
   ========================================================================== */
function initRecruiterMode() {
  const btn = document.getElementById("recruiterModeBtn");
  const label = document.getElementById("recruiterModeLabel");
  const STORAGE_KEY = "spidey_recruiter_mode";

  function applyMode(isRecruiter) {
    document.body.classList.toggle("recruiter-mode", isRecruiter);
    if (btn) {
      btn.classList.toggle("active", isRecruiter);
      btn.setAttribute("aria-pressed", String(isRecruiter));
      btn.setAttribute(
        "title",
        isRecruiter ? "Volver a HUD Mode" : "Cambiar a Recruiter View"
      );
    }
    if (label) {
      label.textContent = isRecruiter ? "HUD Mode" : "Recruiter View";
    }
    const brandLogoText = document.getElementById("brandLogoText");
    const brandBadge = document.getElementById("brandBadge");
    const footerBrandText = document.getElementById("footerBrandText");
    const footerSysId = document.getElementById("footerSysId");
    const t = window.i18n ? (k) => window.i18n.t(k) : (k) => k;
    if (brandLogoText) brandLogoText.textContent = t("brandLogo");
    if (brandBadge) brandBadge.textContent = t("brandBadge");
    if (footerBrandText) footerBrandText.textContent = t("footerBrand");
    if (footerSysId) footerSysId.textContent = t("footerSysId");
    localStorage.setItem(STORAGE_KEY, isRecruiter ? "1" : "0");
  }

  const saved = localStorage.getItem(STORAGE_KEY) === "1";
  applyMode(saved);

  window.toggleRecruiterMode = function () {
    applyMode(!document.body.classList.contains("recruiter-mode"));
    if (window.hudAudio) window.hudAudio.playClick();
  };

  if (btn) {
    btn.addEventListener("click", window.toggleRecruiterMode);
  }
}

/* ==========================================================================
   2. TELEMETRY CLOCK
   ========================================================================== */
function initTelemetryClock() {
  const clockEl = document.getElementById("hudClock");

  function update() {
    if (!clockEl) return;
    const now = new Date();
    const hours = String(now.getHours()).padStart(2, "0");
    const mins = String(now.getMinutes()).padStart(2, "0");
    const secs = String(now.getSeconds()).padStart(2, "0");
    clockEl.textContent = `${hours}:${mins}:${secs}`;
  }

  update();
  setInterval(update, 1000);
}

/* ==========================================================================
   3. MODULE NAVIGATION & TABS
   ========================================================================== */
function initNavigation() {
  const tabs = document.querySelectorAll(".nav-tab");
  const modules = document.querySelectorAll(".hud-module");

  function switchTab(targetId) {
    tabs.forEach((t) => t.classList.remove("active"));
    modules.forEach((m) => m.classList.remove("active"));

    const activeTab = document.querySelector(`.nav-tab[data-target="${targetId}"]`);
    const activeModule = document.getElementById(targetId);

    if (activeTab && activeModule) {
      activeTab.classList.add("active");
      activeModule.classList.add("active");
      if (window.matchMedia("(max-width: 900px)").matches && typeof activeTab.scrollIntoView === "function") {
        activeTab.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
      }
      if (window.hudAudio) window.hudAudio.playTabSwitch();
    }
  }

  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const targetId = tab.getAttribute("data-target");
      switchTab(targetId);
      window.location.hash = targetId.replace("module-", "");
    });
  });

  const hash = window.location.hash.replace("#", "");
  if (hash) {
    const targetModule = `module-${hash}`;
    if (document.getElementById(targetModule)) {
      switchTab(targetModule);
    }
  }
}

window.goToModule = function (moduleId) {
  const tab = document.querySelector(`.nav-tab[data-target="${moduleId}"]`);
  if (tab) tab.click();
};

/* ==========================================================================
   4. AUDIO TOGGLE
   ========================================================================== */
function initAudioToggle() {
  const btn = document.getElementById("audioToggleBtn");
  const icon = document.getElementById("audioIcon");
  if (!btn || !window.hudAudio) return;

  function updateUI() {
    if (window.hudAudio.enabled) {
      btn.classList.remove("muted");
      if (icon && window.getHudIcon) icon.innerHTML = window.getHudIcon("audio", 16);
      btn.setAttribute("title", "Audio HUD: ACTIVO");
    } else {
      btn.classList.add("muted");
      if (icon && window.getHudIcon) icon.innerHTML = window.getHudIcon("audioOff", 16);
      btn.setAttribute("title", "Audio HUD: SILENCIADO");
    }
  }

  updateUI();

  btn.addEventListener("click", () => {
    window.hudAudio.toggle();
    updateUI();
  });
}

/* ==========================================================================
   5. FULLSCREEN TOGGLE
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
   6. PROJECTS GRID & FILTERING (with tech search from Command Palette)
   ========================================================================== */
window.currentProjectFilter = "all";
window.currentProjectSearch = "";

function renderProjects(filterCategory = "all", searchTerm = "") {
  window.currentProjectFilter = filterCategory;
  window.currentProjectSearch = searchTerm;

  const container = document.getElementById("projectsGrid");
  const banner = document.getElementById("projectSearchBanner");
  const bannerText = document.getElementById("projectSearchText");
  if (!container || typeof PROJECTS_DATA === "undefined") return;

  let filtered =
    filterCategory === "all"
      ? PROJECTS_DATA
      : PROJECTS_DATA.filter((p) => p.category === filterCategory);

  if (searchTerm) {
    const q = searchTerm.toLowerCase();
    filtered = filtered.filter((p) => {
      const hay = `${p.title} ${p.subtitle} ${p.summary} ${(p.techStack || []).join(" ")}`.toLowerCase();
      return hay.includes(q);
    });
  }

  if (banner && bannerText) {
    if (searchTerm) {
      banner.classList.add("visible");
      bannerText.textContent = `Filtrando por "${searchTerm}" — ${filtered.length} resultado(s)`;
    } else {
      banner.classList.remove("visible");
    }
  }

  const lockIcon = window.getHudIcon ? window.getHudIcon("lock", 12) : "";
  const ghIcon = window.getHudIcon ? window.getHudIcon("github", 12) : "";

  const isEn = window.i18n && window.i18n.currentLang === "en";
  container.innerHTML = filtered
    .map((rawProj) => {
      const proj = window.getLocalizedProject ? window.getLocalizedProject(rawProj) : rawProj;
      const isPrivate = proj.repoStatus === "private";
      const envText = proj.environment || (isEn ? "Project" : "Proyecto");
      const flagshipTag = proj.caseStudy
        ? `<span class="flagship-chip">${isEn ? "CASE STUDY" : "CASO DE ESTUDIO"}</span>`
        : "";
      const repoMeta = isPrivate
        ? `<span class="project-env-badge">${lockIcon} ${envText} · ${isEn ? "Private" : "Privado"}</span>`
        : `<span class="project-env-badge">${ghIcon} ${envText} · ${isEn ? "Public" : "Público"}</span>`;

      return `
        <button type="button" class="hud-card project-card project-card-btn" onclick="openProjectModal('${proj.id}')" data-id="${proj.id}">
          <div>
            <div class="project-header">
              <span class="project-category-tag">${proj.categoryLabel}</span>
              <span class="project-status-pill ${proj.statusColor === "orange" ? "orange" : ""}">
                ${proj.status}
              </span>
            </div>
            <h3 class="project-title">${proj.title}</h3>
            <p class="project-subtitle">${proj.subtitle}</p>
            <p class="project-summary">${proj.summary}</p>
          </div>

          <div>
            <div class="project-tech-pills">
              ${(proj.techStack || []).map((t) => `<span class="tech-pill">${t}</span>`).join("")}
            </div>
            <div class="project-footer">
              ${repoMeta}
              <span class="inspect-link">${flagshipTag || (isEn ? "View details ↗" : "Ver detalle ↗")}</span>
            </div>
          </div>
        </button>
      `;
    })
    .join("");
}

window.filterProjectsBySearch = function (term) {
  document.querySelectorAll(".filter-chip").forEach((c) => c.classList.remove("active"));
  const allChip = document.querySelector('.filter-chip[data-category="all"]');
  if (allChip) allChip.classList.add("active");
  renderProjects("all", term);
};

function initProjectFilters() {
  const filterChips = document.querySelectorAll(".filter-chip");
  filterChips.forEach((chip) => {
    chip.addEventListener("click", () => {
      filterChips.forEach((c) => c.classList.remove("active"));
      chip.classList.add("active");
      const category = chip.getAttribute("data-category");
      renderProjects(category, "");
      if (window.hudAudio) window.hudAudio.playClick();
    });
  });

  const clearBtn = document.getElementById("clearProjectSearchBtn");
  if (clearBtn) {
    clearBtn.addEventListener("click", () => {
      renderProjects("all", "");
    });
  }
}

/* ==========================================================================
   7. ARSENAL (EVIDENCE TIERS LINKED TO REAL PROJECTS)
   ========================================================================== */
function renderArsenal() {
  const grid = document.getElementById("arsenalGrid");
  if (!grid || typeof ARSENAL_DATA === "undefined") return;

  const projectNameById = {};
  if (typeof PROJECTS_DATA !== "undefined") {
    PROJECTS_DATA.forEach((rawP) => {
      const p = window.getLocalizedProject ? window.getLocalizedProject(rawP) : rawP;
      projectNameById[p.id] = p.title;
    });
  }

  const arsenalSource = window.getLocalizedArsenal ? window.getLocalizedArsenal() : ARSENAL_DATA;
  grid.innerHTML = Object.values(arsenalSource)
    .map((section) => {
      const iconSvg = window.getHudIcon ? window.getHudIcon(section.icon || "code", 16) : "";
      return `
        <div class="hud-card arsenal-card">
          <div class="hud-card-header">
            <h3 class="hud-card-title">${iconSvg} ${section.title}</h3>
            <span class="hud-sys-tag">${section.tag}</span>
          </div>

          <div class="skills-list">
            ${section.skills
              .map((s) => {
                const links = (s.projects || [])
                  .filter((id) => projectNameById[id])
                  .map(
                    (id) =>
                      `<button type="button" class="evidence-project-link" onclick="openProjectModal('${id}')">${projectNameById[id]}</button>`
                  )
                  .join("");

                return `
                  <div class="skill-row">
                    <div class="skill-row-top">
                      <span class="skill-name">${s.name}</span>
                      <span class="arsenal-tier-badge tier-${s.tierKey}">${s.tier}</span>
                    </div>
                    <p class="skill-desc">${s.desc}</p>
                    ${links ? `<div class="evidence-links-row">${links}</div>` : ""}
                  </div>
                `;
              })
              .join("")}
          </div>
        </div>
      `;
    })
    .join("");
}

/* ==========================================================================
   8. CASE STUDY DRAWER / MODAL INSPECTOR
   ========================================================================== */
function buildArchSvg(diagram) {
  if (!diagram) return "";
  return `
    <svg viewBox="0 0 680 124" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Diagrama de arquitectura: ${diagram.frontend} hacia ${diagram.api} hacia ${diagram.db}">
      <defs>
        <marker id="archArrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="#00d2ff" />
        </marker>
      </defs>
      <rect x="8" y="20" width="204" height="84" rx="8" fill="#091524" stroke="#00d2ff" stroke-width="1.5"/>
      <text x="110" y="45" text-anchor="middle" fill="#00f2fe" font-family="JetBrains Mono, monospace" font-size="10" font-weight="700">FRONTEND</text>
      <text x="110" y="67" text-anchor="middle" fill="#ffffff" font-family="system-ui, sans-serif" font-size="12" font-weight="700">${diagram.frontend}</text>
      <text x="110" y="86" text-anchor="middle" fill="#93b0ca" font-family="JetBrains Mono, monospace" font-size="8.5">${diagram.frontendSub || ""}</text>

      <line x1="212" y1="62" x2="236" y2="62" stroke="#00d2ff" stroke-width="1.8" marker-end="url(#archArrow)"/>

      <rect x="238" y="20" width="204" height="84" rx="8" fill="#091524" stroke="#ff1744" stroke-width="1.5"/>
      <text x="340" y="45" text-anchor="middle" fill="#ff6b81" font-family="JetBrains Mono, monospace" font-size="10" font-weight="700">API / BaaS</text>
      <text x="340" y="67" text-anchor="middle" fill="#ffffff" font-family="system-ui, sans-serif" font-size="12" font-weight="700">${diagram.api}</text>
      <text x="340" y="86" text-anchor="middle" fill="#93b0ca" font-family="JetBrains Mono, monospace" font-size="8.5">${diagram.apiSub || ""}</text>

      <line x1="442" y1="62" x2="466" y2="62" stroke="#00d2ff" stroke-width="1.8" marker-end="url(#archArrow)"/>

      <rect x="468" y="20" width="204" height="84" rx="8" fill="#091524" stroke="#10ac84" stroke-width="1.5"/>
      <text x="570" y="45" text-anchor="middle" fill="#4ade80" font-family="JetBrains Mono, monospace" font-size="10" font-weight="700">DB / INFRA</text>
      <text x="570" y="67" text-anchor="middle" fill="#ffffff" font-family="system-ui, sans-serif" font-size="12" font-weight="700">${diagram.db}</text>
      <text x="570" y="86" text-anchor="middle" fill="#93b0ca" font-family="JetBrains Mono, monospace" font-size="8.5">${diagram.dbSub || ""}</text>
    </svg>
  `;
}

function initModalInspector() {
  const overlay = document.getElementById("projectModalOverlay");
  const closeBtn = document.getElementById("modalCloseBtn");
  if (!overlay) return;
  let lastTriggerEl = null;

  function closeModal() {
    if (!overlay.classList.contains("open")) return;
    overlay.classList.remove("open");
    if (window.hudAudio) window.hudAudio.playCloseModal();
    const url = new URL(window.location.href);
    if (url.searchParams.has("project")) {
      url.searchParams.delete("project");
      window.history.replaceState({}, "", url.pathname + url.search + url.hash);
    }
    if (lastTriggerEl && typeof lastTriggerEl.focus === "function") {
      lastTriggerEl.focus();
      lastTriggerEl = null;
    }
  }

  window.closeProjectModal = closeModal;
  window.requestWalkthrough = function (projectTitle) {
    closeModal();
    if (window.goToModule) window.goToModule("module-comms");
    const msgInput = document.getElementById("commMessage");
    if (msgInput) {
      const isEn = window.i18n && window.i18n.currentLang === "en";
      msgInput.value = isEn
        ? `Hi Juan, I would like to request a walkthrough / demo of "${projectTitle}".`
        : `Hola Juan, me interesa solicitar un walkthrough / demo del proyecto "${projectTitle}".`;
      setTimeout(() => msgInput.focus(), 120);
    }
  };

  if (closeBtn) closeBtn.addEventListener("click", closeModal);
  overlay.addEventListener("click", (e) => {
    if (e.target === overlay) closeModal();
  });
  document.addEventListener("keydown", (e) => {
    if (!overlay.classList.contains("open")) return;
    if (e.key === "Escape") {
      e.preventDefault();
      closeModal();
    } else if (e.key === "Tab" && window.trapFocus) {
      window.trapFocus(overlay, e);
    }
  });

  window.openProjectModal = function (projectId) {
    const rawProj = PROJECTS_DATA.find((p) => p.id === projectId);
    if (!rawProj) return;
    const proj = window.getLocalizedProject ? window.getLocalizedProject(rawProj) : rawProj;

    document.getElementById("modalProjectCategory").textContent = `${proj.categoryLabel} // ${proj.environment || proj.status}`;
    document.getElementById("modalProjectTitle").textContent = proj.title;
    document.getElementById("modalProjectSubtitle").textContent = proj.subtitle;

    const caseWrap = document.getElementById("modalCaseStudyContainer");
    const stdWrap = document.getElementById("modalStandardContainer");

    if (proj.caseStudy) {
      caseWrap.style.display = "block";
      stdWrap.style.display = "none";

      document.getElementById("modalProblemText").textContent = proj.caseStudy.problem;
      const demoSection = document.getElementById("modalDemoSection");
      const demoContainer = document.getElementById("modalDemoContainer");
      if (demoSection && demoContainer && window.renderCaseStudyDemo) {
        window.renderCaseStudyDemo(proj.id, demoContainer);
        demoSection.style.display = demoContainer.style.display;
      }
      document.getElementById("modalArchSvgWrap").innerHTML = buildArchSvg(proj.caseStudy.architectureDiagram);
      document.getElementById("modalDecisionsList").innerHTML = (proj.caseStudy.decisions || [])
        .map((d) => `<li>${d}</li>`)
        .join("");
      document.getElementById("modalImpactList").innerHTML = (proj.caseStudy.impact || [])
        .map((i) => `<li>${i}</li>`)
        .join("");
    } else {
      caseWrap.style.display = "none";
      stdWrap.style.display = "block";

      document.getElementById("modalProjectSummary").textContent = proj.summary;
      document.getElementById("modalProjectHighlights").innerHTML = (proj.highlights || [])
        .map((h) => `<li>${h}</li>`)
        .join("");

      const archEl = document.getElementById("modalProjectArch");
      const lines = [];
      if (proj.architecture.frontend) lines.push(`<p><strong>FRONTEND:</strong> ${proj.architecture.frontend}</p>`);
      if (proj.architecture.backend) lines.push(`<p><strong>BACKEND:</strong> ${proj.architecture.backend}</p>`);
      if (proj.architecture.bot) lines.push(`<p><strong>BOT:</strong> ${proj.architecture.bot}</p>`);
      if (proj.architecture.infrastructure) lines.push(`<p><strong>INFRA:</strong> ${proj.architecture.infrastructure}</p>`);
      if (proj.architecture.modules) lines.push(`<p><strong>MÓDULOS:</strong> ${proj.architecture.modules.join(" • ")}</p>`);
      archEl.innerHTML = lines.join("");
    }

    document.getElementById("modalProjectTech").innerHTML = (proj.techStack || [])
      .map((t) => `<span class="tech-pill">${t}</span>`)
      .join("");

    document.getElementById("modalProjectEnv").textContent = `Entorno: ${proj.environment || "Proyecto"} · Estado: ${proj.status}`;

    const repoArea = document.getElementById("modalRepoStatusArea");
    const safeTitle = String(proj.title || "").replace(/'/g, "\\'");
    const t = (k, fallback) => (window.i18n ? window.i18n.t(k) : fallback);
    if (proj.github && proj.github.startsWith("https://github.com/lya0509/")) {
      const ghIcon = window.getHudIcon ? window.getHudIcon("github", 14) : "";
      repoArea.innerHTML = `
        <a href="${proj.github}" target="_blank" rel="noopener noreferrer" class="hud-btn hud-btn-outline" style="font-size: 0.75rem; padding: 0.45rem 1rem;">
          ${ghIcon} ${t("repoPublic", "Ver repo en GitHub ↗")}
        </a>
      `;
    } else {
      const lockIcon = window.getHudIcon ? window.getHudIcon("lock", 14) : "";
      repoArea.innerHTML = `
        <div style="display:flex;flex-wrap:wrap;gap:0.5rem;align-items:center;">
          <span class="repo-private-badge">${lockIcon} ${t("repoPrivate", "Repo privado — arquitectura bajo solicitud")}</span>
          <button type="button" class="hud-btn hud-btn-outline" style="font-size: 0.74rem; padding: 0.45rem 0.9rem;" onclick="window.requestWalkthrough('${safeTitle}')">
            ${t("btnWalkthrough", "Solicitar walkthrough / demo")}
          </button>
        </div>
      `;
    }

    lastTriggerEl = document.activeElement;
    overlay.classList.add("open");
    const url = new URL(window.location.href);
    url.searchParams.set("project", proj.id);
    window.history.replaceState({}, "", url.pathname + url.search + url.hash);
    if (window.hudAudio) window.hudAudio.playOpenModal();
    if (closeBtn) setTimeout(() => closeBtn.focus(), 40);
  };
}

/* ==========================================================================
   9. CONTACT FORM (Web3Forms + validation + honeypot) & COPY EMAIL
   ========================================================================== */
function initCommsTerminal() {
  const form = document.getElementById("secureChannelForm");
  const statusEl = document.getElementById("transmissionStatus");
  const loader = document.getElementById("terminalLoader");
  const progressBar = document.getElementById("terminalProgressBar");
  const submitBtn = document.getElementById("commSubmitBtn");
  if (!form) return;

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const nameInput = document.getElementById("commName");
    const emailInput = document.getElementById("commEmail");
    const messageInput = document.getElementById("commMessage");
    const botcheck = document.getElementById("commBotcheck");
    const accessKeyInput = form.querySelector('input[name="access_key"]');

    // Anti-spam honeypot: silent ignore if triggered
    if (botcheck && botcheck.checked) return;

    const name = nameInput.value.trim();
    const email = emailInput.value.trim();
    const message = messageInput.value.trim();

    [nameInput, emailInput, messageInput].forEach((el) => {
      el.removeAttribute("aria-invalid");
      el.removeAttribute("aria-describedby");
    });

    if (!name || !email || !message) {
      if (!name) {
        nameInput.setAttribute("aria-invalid", "true");
        nameInput.setAttribute("aria-describedby", "transmissionStatus");
      }
      if (!email) {
        emailInput.setAttribute("aria-invalid", "true");
        emailInput.setAttribute("aria-describedby", "transmissionStatus");
      }
      if (!message) {
        messageInput.setAttribute("aria-invalid", "true");
        messageInput.setAttribute("aria-describedby", "transmissionStatus");
      }
      if (statusEl) {
        const msg = window.i18n ? window.i18n.t("formMissing") : "Completa todos los campos antes de enviar.";
        statusEl.innerHTML = `<span style="color: var(--hud-amber);">${msg}</span>`;
      }
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      emailInput.setAttribute("aria-invalid", "true");
      emailInput.setAttribute("aria-describedby", "transmissionStatus");
      if (statusEl) {
        const msg = window.i18n ? window.i18n.t("formInvalidEmail") : "Ingresa un correo electrónico válido.";
        statusEl.innerHTML = `<span style="color: var(--hud-amber);">${msg}</span>`;
      }
      emailInput.focus();
      return;
    }

    const endpoint = (form.getAttribute("data-endpoint") || "").trim();
    const accessKey = accessKeyInput ? accessKeyInput.value.trim() : "";

    if (!endpoint || !accessKey || accessKey === "YOUR_WEB3FORMS_ACCESS_KEY") {
      if (statusEl) {
        statusEl.innerHTML = `<span style="color: var(--hud-amber);">Falta configurar tu access key de Web3Forms. Usa "Copiar correo" o abre tu cliente de correo.</span>`;
      }
      const mailSubject = encodeURIComponent(`[Portafolio] Contacto de ${name}`);
      const mailBody = encodeURIComponent(`Nombre: ${name}\nEmail: ${email}\n\n${message}`);
      window.location.href = `mailto:juanluislaya@gmail.com?subject=${mailSubject}&body=${mailBody}`;
      return;
    }

    const originalBtnHTML = submitBtn ? submitBtn.innerHTML : "";
    try {
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = "Enviando...";
      }
      if (loader) loader.classList.add("active");
      if (progressBar) progressBar.style.width = "60%";
      if (statusEl) statusEl.textContent = "Enviando mensaje...";

      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: accessKey,
          subject: `[Portafolio] Contacto de ${name}`,
          from_name: "Portafolio Juan Laya",
          name,
          email,
          message,
          botcheck: ""
        })
      });

      const data = await res.json().catch(() => ({}));
      if (!res.ok || data.success === false) {
        throw new Error(data.message || "Error HTTP al enviar");
      }

      if (progressBar) progressBar.style.width = "100%";
      if (statusEl) {
        statusEl.innerHTML = `<span style="color: #4ade80;">Mensaje enviado correctamente. Gracias por escribir.</span>`;
      }
      if (window.hudAudio) window.hudAudio.playTransmissionSuccess();
      form.reset();
    } catch {
      if (statusEl) {
        statusEl.innerHTML = `<span style="color: var(--hud-spidey-red);">No se pudo enviar por el formulario. Escribe directo a juanluislaya@gmail.com.</span>`;
      }
    } finally {
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalBtnHTML;
      }
      setTimeout(() => {
        if (loader) loader.classList.remove("active");
        if (progressBar) progressBar.style.width = "0%";
      }, 600);
    }
  });
}

function initCopyEmail() {
  const btn = document.getElementById("copyEmailBtn");
  const iconEl = document.getElementById("copyEmailIcon");
  const labelEl = document.getElementById("copyEmailLabel");
  const EMAIL = "juanluislaya@gmail.com";

  window.copyPortfolioEmail = async function () {
    try {
      await navigator.clipboard.writeText(EMAIL);
    } catch {
      const temp = document.createElement("textarea");
      temp.value = EMAIL;
      temp.style.position = "fixed";
      temp.style.opacity = "0";
      document.body.appendChild(temp);
      temp.select();
      document.execCommand("copy");
      temp.remove();
    }

    if (btn) btn.classList.add("copied");
    if (iconEl && window.getHudIcon) iconEl.innerHTML = window.getHudIcon("check", 15);
    if (labelEl) labelEl.textContent = "¡Copiado!";
    if (window.hudAudio) window.hudAudio.playClick();

    setTimeout(() => {
      if (btn) btn.classList.remove("copied");
      if (iconEl && window.getHudIcon) iconEl.innerHTML = window.getHudIcon("copy", 15);
      if (labelEl) labelEl.textContent = "Copiar correo";
    }, 2200);
  };

  if (btn) btn.addEventListener("click", window.copyPortfolioEmail);
}

function initDeepLinking() {
  const params = new URLSearchParams(window.location.search);
  const projectSlug = params.get("project");
  if (projectSlug && typeof PROJECTS_DATA !== "undefined") {
    const exists = PROJECTS_DATA.some((p) => p.id === projectSlug);
    if (exists && window.openProjectModal) {
      window.openProjectModal(projectSlug);
    }
  }
}

/* ==========================================================================
   10. RADAR RESCAN BUTTON
   ========================================================================== */
function initInitiateScanBtn() {
  const trackerThwipBtn = document.getElementById("trackerThwipBtn");
  if (!trackerThwipBtn) return;

  trackerThwipBtn.addEventListener("click", () => {
    if (window.randomizeTrackerRadar) {
      window.randomizeTrackerRadar();
    }
    if (window.spiderNetwork) {
      window.spiderNetwork.shootWebBurst(window.innerWidth / 2, window.innerHeight * 0.35);
    }
    if (window.hudAudio) {
      window.hudAudio.playThwip();
    }
  });
}
