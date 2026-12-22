/**
 * PORTAFOLIO BILINGUAL ENGINE (ES / EN) — v2.1
 * Persists in localStorage, supports ?lang=en|es (whitelist), preserves ?project=<slug>.
 */
const I18N_DATA = {
  es: {
    pageTitle: "Juan Laya — Full-Stack & Software Developer (Web & Mobile)",
    brandLogo: "PORTAFOLIO",
    brandBadge: "JUAN LAYA",
    brandAria: "Ir al inicio PORTAFOLIO",
    navCore: "INICIO",
    navProjects: "PROYECTOS",
    navArsenal: "ARSENAL",
    navDiagnostics: "DIAGNÓSTICO",
    navComms: "CONTACTO",
    heroBadge: "● DISPONIBLE · REMOTO / VENEZUELA",
    heroTitle: "Full-Stack & Software Developer (Web & Mobile)",
    heroBio: "Estudiante de Ingeniería de Sistemas (7mo semestre) enfocado en arquitectura de software, aplicaciones web de alto rendimiento, apps móviles multiplataforma (React Native / Flutter) y bases de datos relacionales. En formación continua en <strong>Data Science, Machine Learning &amp; IA</strong>.",
    metaLocation: "<strong>UBICACIÓN:</strong> Venezuela (Caracas / Guarenas · Remoto)",
    metaStudies: "<strong>ESTUDIOS:</strong> Ingeniería de Sistemas (7mo semestre)",
    metaEcosystem: "<strong>ECOSISTEMA:</strong> Web Full-Stack • Mobile (React Native / Flutter) • APIs &amp; SQL",
    metaLanguages: "<strong>IDIOMAS:</strong> Español (Nativo) • Inglés Técnico (B1)",
    btnProjects: "Ver Proyectos",
    btnCV: "Descargar CV (PDF)",
    btnContact: "Contacto",
    radarBadgeLeft: "PROYECTOS",
    radarBadgeRight: "REALES",
    radarWelcome: "Pasa el cursor, enfoca con Tab o toca un pin para inspeccionar el stack y abrir su caso de estudio.",
    rhProjects: "14 proyectos",
    rhProjectsSub: "Web, Mobile, APIs y SQL en producción y open source",
    rhRecords: "+55,000 registros",
    rhRecordsSub: "Curriculares en Plan Progresivo Scout",
    rhCases: "4 casos de estudio",
    rhCasesSub: "Arquitectura detallada en Docker, SAP y Supabase",
    projHeading: "DESPLIEGUES Y REPOS",
    projSubtitle: "// Selección de sistemas reales en producción, proyectos de cliente y código open source.",
    filterAll: "Todos (14)",
    filterWeb: "Web &amp; Full-Stack",
    filterMobile: "Móvil",
    filterBackend: "Backend &amp; APIs",
    filterData: "Data &amp; APIs",
    clearFilter: "Limpiar filtro",
    arsenalHeading: "ARSENAL TÉCNICO // EVIDENCIA POR PROYECTO",
    arsenalSubtitle: "// Clasificado por nivel de experiencia real (Producción, Proyectos reales, En aprendizaje) con enlace directo a cada proyecto.",
    diagQuote: "\"No te conformes con el qué, sino que logra saber el porqué y el cómo.\"",
    diagEduHeading: "FORMACIÓN ACADÉMICA",
    diagEduTag: "REGISTRO_ACADÉMICO",
    diagEduDate1: "2023 – EN CURSO (7MO SEMESTRE)",
    diagEduTitle1: "Ingeniería de Sistemas",
    diagEduBody1: "Formación en algoritmos y estructuras de datos, diseño de sistemas, ingeniería de software, arquitectura de bases de datos relacionales y gestión de proyectos.",
    diagEduDate2: "ESPECIALIZACIÓN CONTINUA",
    diagEduTitle2: "Data Science, Machine Learning &amp; IA",
    diagEduBody2: "Análisis exploratorio de datos, pipelines con Python (Pandas, NumPy), PostgreSQL/SQL y modelado de datos aplicado a soluciones reales.",
    diagLeadHeading: "LIDERAZGO Y PARTICIPACIÓN DESTACADA",
    diagLeadTag: "EVENTOS_Y_ROLES",
    diagLeadDate1: "EVENTO INTERNACIONAL · PORTUGAL",
    diagLeadTitle1: "Moot Portugal — Líder de equipo (30 personas)",
    diagLeadBody1: "Liderazgo y coordinación de un equipo de 30 personas en el área/contingente internacional.",
    diagLeadDate2: "COMPETENCIA INTERNACIONAL · PSM",
    diagLeadTitle2: "Rally Latinoamericano de Innovación",
    diagLeadBody2: "Líder de grupo representando a la PSM (I.U.P.S.M. \"Santiago Mariño\").",
    diagLeadDate3: "HACKATHON NACIONAL · MINCYT",
    diagLeadTitle3: "Hackathon Venezuela INNOVA 2026",
    diagLeadBody3: "Líder de grupo en el desarrollo colaborativo de soluciones bajo presión y plazos ajustados.",
    diagOtherHeading: "OPTIMIZACIÓN Y TRAYECTORIA",
    diagOtherTag: "RESULTADOS_VERIFICADOS",
    diagOtherDate1: "OPTIMIZACIÓN DE SISTEMAS",
    diagOtherTitle1: "Tuning de Software y Hardware",
    diagOtherBody1: "Auditorías, actualizaciones y optimizaciones de hardware y software orientadas a extender la vida útil y el rendimiento operativo.",
    commsHeading: "CANAL DE CONTACTO // ACCESO DIRECTO",
    commsSubtitle: "// Escríbeme directamente mediante el formulario, copia mi correo o conéctate por WhatsApp, LinkedIn o GitHub.",
    commsFormHeader: "CONTACTO_DIRECTO // ENVÍO WEB",
    labelName: "&gt; NOMBRE / EMPRESA:",
    placeholderName: "Tu nombre o empresa...",
    labelEmail: "&gt; CORREO DE RETORNO:",
    placeholderEmail: "tu_correo@ejemplo.com",
    labelMessage: "&gt; MENSAJE:",
    placeholderMessage: "Cuéntame sobre la vacante, proyecto o consulta...",
    formReady: "Formulario listo para enviar.",
    btnSend: "Enviar mensaje",
    channelEmailTitle: "EMAIL DIRECTO",
    footerBrand: "© 2026 JUAN LAYA // PORTAFOLIO",
    footerSysId: "DISPONIBLE · REMOTO / VENEZUELA",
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
    brandLogo: "PORTFOLIO",
    brandBadge: "JUAN LAYA",
    brandAria: "Go to PORTFOLIO home",
    navCore: "HOME",
    navProjects: "PROJECTS",
    navArsenal: "ARSENAL",
    navDiagnostics: "BACKGROUND",
    navComms: "CONTACT",
    heroBadge: "● AVAILABLE · REMOTE / VENEZUELA",
    heroTitle: "Full-Stack & Software Developer (Web & Mobile)",
    heroBio: "Systems Engineering student (7th semester) building software since 2024 and shipping production web, mobile (React Native / Flutter), and relational database solutions. Continuously growing in <strong>Data Science, Machine Learning &amp; AI</strong>.",
    metaLocation: "<strong>LOCATION:</strong> Venezuela (Caracas / Guarenas · Remote)",
    metaStudies: "<strong>EDUCATION:</strong> Systems Engineering (7th semester)",
    metaEcosystem: "<strong>ECOSYSTEM:</strong> Web Full-Stack • Mobile (React Native / Flutter) • APIs &amp; SQL",
    metaLanguages: "<strong>LANGUAGES:</strong> Spanish (Native) • Technical English (B1)",
    btnProjects: "View Projects",
    btnCV: "Download CV (PDF · ES)",
    btnContact: "Contact",
    radarBadgeLeft: "LIVE",
    radarBadgeRight: "PROJECTS",
    radarWelcome: "Hover, focus with Tab, or tap a pin to inspect the stack and open its case study.",
    rhProjects: "14 projects",
    rhProjectsSub: "Web, Mobile, APIs & SQL in production and open source",
    rhRecords: "+55,000 records",
    rhRecordsSub: "Curriculum records in Plan Progresivo Scout",
    rhCases: "4 case studies",
    rhCasesSub: "Detailed architecture in Docker, SAP & Supabase",
    projHeading: "DEPLOYMENTS & REPOS",
    projSubtitle: "// Curated selection of production systems, client projects, and open source repositories.",
    filterAll: "All (14)",
    filterWeb: "Web &amp; Full-Stack",
    filterMobile: "Mobile",
    filterBackend: "Backend &amp; APIs",
    filterData: "Data &amp; APIs",
    clearFilter: "Clear filter",
    arsenalHeading: "TECH ARSENAL // EVIDENCE BY PROJECT",
    arsenalSubtitle: "// Grouped by real experience tier (Production, Real Projects, Learning) with direct links to each project.",
    diagQuote: "\"Don't settle for knowing what; strive to understand why and how.\"",
    diagEduHeading: "EDUCATION",
    diagEduTag: "ACADEMIC_RECORD",
    diagEduDate1: "2023 – PRESENT (7TH SEMESTER)",
    diagEduTitle1: "Systems Engineering",
    diagEduBody1: "Coursework in algorithms and data structures, systems design, software engineering, relational database architecture, and project management.",
    diagEduDate2: "CONTINUOUS SPECIALIZATION",
    diagEduTitle2: "Data Science, Machine Learning &amp; AI",
    diagEduBody2: "Exploratory data analysis, Python pipelines (Pandas, NumPy), PostgreSQL/SQL, and data modeling applied to real-world solutions.",
    diagLeadHeading: "LEADERSHIP & KEY EVENTS",
    diagLeadTag: "EVENTS_AND_ROLES",
    diagLeadDate1: "INTERNATIONAL EVENT · PORTUGAL",
    diagLeadTitle1: "Moot Portugal — Team Leader (30 people)",
    diagLeadBody1: "Led and coordinated a 30-person team within the international contingent/area.",
    diagLeadDate2: "INTERNATIONAL COMPETITION · PSM",
    diagLeadTitle2: "Latin American Innovation Rally",
    diagLeadBody2: "Team leader representing PSM (I.U.P.S.M. \"Santiago Mariño\").",
    diagLeadDate3: "NATIONAL HACKATHON · MINCYT",
    diagLeadTitle3: "Hackathon Venezuela INNOVA 2026",
    diagLeadBody3: "Team leader driving collaborative software delivery under tight deadlines.",
    diagOtherHeading: "SYSTEM OPTIMIZATION & TRACK RECORD",
    diagOtherTag: "VERIFIED_RESULTS",
    diagOtherDate1: "SYSTEMS OPTIMIZATION",
    diagOtherTitle1: "Software & Hardware Tuning",
    diagOtherBody1: "Audits, upgrades, and software/hardware optimizations aimed at extending lifespan and operational performance.",
    commsHeading: "CONTACT CHANNEL // DIRECT ACCESS",
    commsSubtitle: "// Send a message through the form, copy my email, or connect via WhatsApp, LinkedIn, or GitHub.",
    commsFormHeader: "DIRECT_CONTACT // WEB FORM",
    labelName: "&gt; NAME / COMPANY:",
    placeholderName: "Your name or company...",
    labelEmail: "&gt; RETURN EMAIL:",
    placeholderEmail: "you@example.com",
    labelMessage: "&gt; MESSAGE:",
    placeholderMessage: "Tell me about the role, project, or inquiry...",
    formReady: "Form ready to submit.",
    btnSend: "Send message",
    channelEmailTitle: "DIRECT EMAIL",
    footerBrand: "© 2026 JUAN LAYA // PORTFOLIO",
    footerSysId: "AVAILABLE · REMOTE / VENEZUELA",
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
      const saved = localStorage.getItem("portfolio_lang");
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
    localStorage.setItem("portfolio_lang", lang);
    const url = new URL(window.location.href);
    url.searchParams.set("lang", lang);
    window.history.replaceState({}, "", url.pathname + url.search + url.hash);
    this.applyLanguage(lang);
    window.dispatchEvent(new CustomEvent("portfolio:langchange", { detail: { lang } }));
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

    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
      const key = el.getAttribute("data-i18n-placeholder");
      if (dict[key]) el.setAttribute("placeholder", dict[key]);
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
