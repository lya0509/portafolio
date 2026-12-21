/**
 * SPIDEY_OS BILINGUAL ENGINE (ES / EN) — v2
 * Persists in localStorage, supports ?lang=en|es (whitelist), preserves ?project=<slug>.
 */
const I18N_DATA = {
  es: {
    pageTitle: "Juan Laya — Full-Stack & Software Developer (Web & Mobile)",
    navCore: "INICIO",
    navProjects: "PROYECTOS",
    navArsenal: "ARSENAL",
    navDiagnostics: "DIAGNÓSTICO",
    navComms: "CONTACTO",
    heroBadge: "ID_SIS: #06-ALPHA // DISPONIBLE PARA PROYECTOS Y EMPLEO",
    heroTitle: "Full-Stack & Software Developer (Web & Mobile)",
    heroBio: "Estudiante de Ingeniería de Sistemas (6to semestre) enfocado en arquitectura de software, aplicaciones web de alto rendimiento, apps móviles multiplataforma (React Native / Flutter) y bases de datos relacionales. En formación continua en <strong>Data Science, Machine Learning &amp; IA</strong>.",
    btnProjects: "Ver Proyectos",
    btnCV: "Descargar CV (PDF)",
    btnContact: "Contacto",
    rhProjects: "14 proyectos",
    rhProjectsSub: "Web, Mobile, APIs y SQL en producción y open source",
    rhRecords: "+55,000 registros",
    rhRecordsSub: "Curriculares en Plan Progresivo Scout",
    rhCases: "4 casos de estudio",
    rhCasesSub: "Arquitectura detallada en Docker, SAP y Supabase",
    langBtnTitle: "Switch language to English",
    modalProblem: "// Problema",
    modalDemo: "// Evidencia interactiva",
    modalArch: "// Arquitectura del sistema",
    modalDecisions: "// Decisiones técnicas",
    modalImpact: "// Impacto",
    modalSummary: "// Descripción del sistema",
    modalHighlights: "// Capacidades clave",
    modalTech: "// Tech Stack",
    btnWalkthrough: "Solicitar walkthrough / demo",
    repoPrivate: "Repo privado — arquitectura bajo solicitud",
    repoPublic: "Ver repo en GitHub ↗",
    copyEmail: "Copiar correo",
    copiedEmail: "¡Copiado!",
    cmdPlaceholder: "Buscar proyecto o tech (ej. Supabase, Flutter)...",
    cmdGroupFilter: "Filtrar por tecnología",
    cmdHintNav: "↑↓ navegar",
    cmdHintRun: "↵ ejecutar",
    cmdHintToggle: "Ctrl+K abrir/cerrar",
    formMissing: "Completa todos los campos antes de enviar.",
    formInvalidEmail: "Ingresa un correo electrónico válido.",
    formSending: "Enviando mensaje...",
    formSent: "Mensaje enviado correctamente. Gracias por escribir.",
    formError: "No se pudo enviar por el formulario. Escribe directo a juanluislaya@gmail.com."
  },
  en: {
    pageTitle: "Juan Laya — Full-Stack & Software Developer (Web & Mobile)",
    navCore: "HOME",
    navProjects: "PROJECTS",
    navArsenal: "ARSENAL",
    navDiagnostics: "BACKGROUND",
    navComms: "CONTACT",
    heroBadge: "SYS_ID: #06-ALPHA // AVAILABLE FOR WORK & PROJECTS",
    heroTitle: "Full-Stack & Software Developer (Web & Mobile)",
    heroBio: "Systems Engineering student (6th semester) focused on software architecture, high-performance web applications, cross-platform mobile apps (React Native / Flutter), and relational databases. Continuously learning <strong>Data Science, Machine Learning &amp; AI</strong>.",
    btnProjects: "View Projects",
    btnCV: "Download CV (PDF · ES)",
    btnContact: "Contact",
    rhProjects: "14 projects",
    rhProjectsSub: "Web, Mobile, APIs & SQL in production and open source",
    rhRecords: "+55,000 records",
    rhRecordsSub: "Curriculum records in Plan Progresivo Scout",
    rhCases: "4 case studies",
    rhCasesSub: "Detailed architecture in Docker, SAP & Supabase",
    langBtnTitle: "Cambiar idioma a Español",
    modalProblem: "// Problem",
    modalDemo: "// Interactive evidence",
    modalArch: "// System architecture",
    modalDecisions: "// Technical decisions",
    modalImpact: "// Impact",
    modalSummary: "// System overview",
    modalHighlights: "// Key capabilities",
    modalTech: "// Tech Stack",
    btnWalkthrough: "Request walkthrough / demo",
    repoPrivate: "Private repo — architecture on request",
    repoPublic: "View repo on GitHub ↗",
    copyEmail: "Copy email",
    copiedEmail: "Copied!",
    cmdPlaceholder: "Search project or tech (e.g. Supabase, Flutter)...",
    cmdGroupFilter: "Filter by technology",
    cmdHintNav: "↑↓ navigate",
    cmdHintRun: "↵ run",
    cmdHintToggle: "Ctrl+K open/close",
    formMissing: "Please complete all fields before sending.",
    formInvalidEmail: "Please enter a valid email address.",
    formSending: "Sending message...",
    formSent: "Message sent successfully. Thanks for reaching out.",
    formError: "Could not submit the form. Write directly to juanluislaya@gmail.com."
  }
};

class I18nManager {
  constructor() {
    const params = new URLSearchParams(window.location.search);
    const qLang = params.get("lang");
    if (qLang === "en" || qLang === "es") {
      this.currentLang = qLang;
    } else {
      const saved = localStorage.getItem("spidey_portfolio_lang");
      this.currentLang = saved === "en" ? "en" : "es";
    }
  }

  init() {
    this.applyLanguage(this.currentLang);
    const langBtn = document.getElementById("langToggleBtn");
    if (langBtn) {
      langBtn.addEventListener("click", () => {
        const nextLang = this.currentLang === "es" ? "en" : "es";
        this.setLanguage(nextLang);
        if (window.hudAudio) window.hudAudio.playClick();
      });
    }
  }

  setLanguage(lang) {
    if (lang !== "es" && lang !== "en") return;
    this.currentLang = lang;
    localStorage.setItem("spidey_portfolio_lang", lang);
    const url = new URL(window.location.href);
    url.searchParams.set("lang", lang);
    window.history.replaceState({}, "", url.pathname + url.search + url.hash);
    this.applyLanguage(lang);
  }

  applyLanguage(lang) {
    const dict = I18N_DATA[lang] || I18N_DATA.es;
    document.documentElement.lang = lang;
    document.title = dict.pageTitle;

    const langLabel = document.getElementById("langLabel");
    const langBtn = document.getElementById("langToggleBtn");
    if (langLabel) langLabel.textContent = lang === "es" ? "EN" : "ES";
    if (langBtn) {
      langBtn.setAttribute("title", dict.langBtnTitle);
      langBtn.setAttribute("aria-label", dict.langBtnTitle);
    }

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (dict[key]) el.innerHTML = dict[key];
    });

    const copyLabel = document.getElementById("copyEmailLabel");
    if (copyLabel && copyLabel.textContent !== "¡Copiado!" && copyLabel.textContent !== "Copied!") {
      copyLabel.textContent = dict.copyEmail;
    }

    const cmdInput = document.getElementById("cmdPaletteInput");
    if (cmdInput) cmdInput.setAttribute("placeholder", dict.cmdPlaceholder);
  }

  t(key) {
    const dict = I18N_DATA[this.currentLang] || I18N_DATA.es;
    return dict[key] || key;
  }
}

window.i18n = new I18nManager();
document.addEventListener("DOMContentLoaded", () => {
  window.i18n.init();
});
