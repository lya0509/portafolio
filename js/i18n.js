/**
 * SPIDEY_OS BILINGUAL INTERNATIONALIZATION (i18n Engine)
 * Soporte completo Español (ES) / Inglés (EN) para todo el portafolio
 */

const I18N_DATA = {
  es: {
    // TOPBAR & CABECERA
    brandBadge: "TRAJE_HUD // JUAN_LAYA // MARK_06",
    navCore: "INICIO",
    navProjects: "PROYECTOS",
    navArsenal: "ARSENAL",
    navDiagnostics: "DIAGNÓSTICO",
    navComms: "CONTACTO",
    telemetrySense: "SENTIDO_ARÁCNIDO",
    telemetrySenseVal: "100% ACTIVO",
    telemetryTime: "HORA_SISTEMA",
    telemetryPing: "PING_RED",
    audioTitleActive: "Audio HUD: ACTIVO",
    audioTitleMuted: "Audio HUD: SILENCIADO",
    fullscreenTitle: "Pantalla Completa",
    langBtnTitle: "Cambiar Idioma a Inglés",

    // HERO IDENTITY
    heroSysId: "ID_SIS: #06-ALPHA // SINCRONIZACIÓN NEURAL DEL TRAJE",
    heroRole: "DESARROLLADOR FULL-STACK // DATA SCIENCE & MACHINE LEARNING",
    heroDesc: "Estudiante de Ingeniería de Sistemas (6to semestre). Especializado en desarrollo de software robusto, aplicaciones móviles multiplataforma, sistemas escalables e inteligencia de datos con mentalidad de liderazgo scout.",
    heroLocation: "Venezuela (Caracas / Guarenas)",
    heroStatus: "ACTIVO // LISTO PARA DESPLIEGUE",
    heroScoutTitle: "LIDERAZGO SCOUT",
    heroScoutVal: "Coordinación Logística y Eventos Internacionales",
    heroPhilosophyTitle: "FILOSOFÍA",
    heroPhilosophyVal: '"No te conformes con el qué, sino que logra saber el porqué y el cómo." — Robert Baden-Powell',
    btnProjects: "VER PROYECTOS",
    btnContact: "CANAL SEGURO",

    // SPIDEY TRACKER CONSOLE
    trackerWelcome: "BIENVENIDO A PROYECTOS SPIDEY.<br />INTERACTÚA CON EL RADAR PARA VER PROYECTOS Y SISTEMAS DE JUAN LAYA EN TIEMPO REAL.",
    trackerBtnThwip: "🕸 SENTIDO ARÁCNIDO",
    trackerBtnAll: "📂 PROYECTOS (14)",

    // TARJETAS DE TELEMETRÍA LATERAL
    cardDeployments: "DESPLIEGUES ACTIVOS",
    cardDeploymentsSub: "14 Módulos Web, Móvil, Backend & Datos",
    cardDataScience: "CIENCIA DE DATOS & IA",
    cardDataScienceDesc: "Python, NumPy, Pandas, Scikit-Learn, Redes Neuronales",
    cardScouts: "EXPEDICIONES SCOUT",
    cardScoutsDesc: "Dirección de Logística en Eventos Globales",
    cardSuit: "TRAJE SPIDEY_OS",
    cardSuitDesc: "Detección de Amenazas y Radar Activo",

    // SECCIÓN PROYECTOS
    projectsTitle: "REGISTRO DE PROYECTOS // MISIÓN ACTIVA",
    projectsDesc: "14 Módulos de software analizados e inspeccionados directamente desde la raíz del sistema.",
    filterAll: "TODOS (14)",
    filterMobile: "MÓVIL (REACT NATIVE / FLUTTER)",
    filterWeb: "WEB & FULL-STACK",
    filterBackend: "BACKEND & APIS",
    filterData: "DATA & AUTOMATIZACIÓN",
    filterScout: "SCOUTS & COMUNIDAD",
    btnInspect: "INSPECCIONAR ARQUITECTURA",
    btnLiveDemo: "PROBAR DEMO",
    btnGitHub: "VER REPOSITORIO",

    // SECCIÓN ARSENAL
    arsenalTitle: "ARSENAL TÉCNICO // CAPACIDADES DE COMBATE DIGITAL",
    arsenalDesc: "Lenguajes, frameworks, bases de datos y herramientas dominadas con métricas de carga operativa.",
    arsenalCatLanguages: "LENGUAJES CORE",
    arsenalCatFrontend: "FRAMEWORKS & FRONTEND",
    arsenalCatBackend: "BACKEND & BASES DE DATOS",
    arsenalCatData: "DATA SCIENCE & HERRAMIENTAS",

    // SECCIÓN DIAGNÓSTICO
    diagTitle: "DIAGNÓSTICO BIOGRÁFICO // TELEMETRÍA DE JUAN LAYA",
    diagDesc: "Trayectoria académica, liderazgo en el movimiento Scout y metas de desarrollo profesional.",
    diagEducationTitle: "FORMACIÓN ACADÉMICA",
    diagEduCareer: "Ingeniería de Sistemas",
    diagEduPeriod: "2023 – Presente (6to Semestre)",
    diagEduDesc: "Enfoque en arquitectura de software, estructuras de datos, algoritmos, bases de datos relacionales y análisis numérico.",
    diagScoutTitle: "TRAYECTORIA SCOUT & LIDERAZGO",
    diagScoutDesc: "Más de una década en el movimiento Scout con responsabilidades de coordinación logística en eventos nacionales e internacionales.",
    diagDataGoalsTitle: "VISIÓN EN DATA SCIENCE & IA",
    diagDataGoalsDesc: "Especialización continua en modelos de Machine Learning, visualización analítica de datos e integración de LLMs en soluciones reales.",

    // SECCIÓN CONTACTO / COMUNICACIÓN
    commsTitle: "CANAL DE COMUNICACIÓN ENCRIPTADO // ACCESO DIRECTO",
    commsDesc: "Envía una transmisión directa cifrada con AES-256 a Juan Laya o conéctate vía WhatsApp/LinkedIn.",
    formNameLabel: "IDENTIFICADOR / NOMBRE",
    formNamePlaceholder: "Ej: Peter Parker",
    formEmailLabel: "DIRECCIÓN DE TRANSMISIÓN / EMAIL",
    formEmailPlaceholder: "Ej: peter.parker@dailybugle.com",
    formMsgLabel: "MENSAJE ENCRIPTADO",
    formMsgPlaceholder: "Escribe tu propuesta o mensaje técnico...",
    btnTransmit: "TRANSMITIR MENSAJE",
    btnWhatsApp: "CHAT DIRECTO (WHATSAPP)",
    btnLinkedIn: "PERFIL LINKEDIN",
    btnGitHubProfile: "PERFIL GITHUB",

    // MODAL INSPECTOR
    modalClose: "CERRAR",
    modalTechStack: "PILA TECNOLÓGICA",
    modalHighlights: "CARACTERÍSTICAS TÉCNICAS",
    modalArchitecture: "ARQUITECTURA & DETALLES",
    modalActionGitHub: "VER CÓDIGO EN GITHUB",
    modalActionClose: "VOLVER AL HUD"
  },

  en: {
    // TOPBAR & CABECERA
    brandBadge: "SUIT_HUD // JUAN_LAYA // MARK_06",
    navCore: "CORE",
    navProjects: "PROJECTS",
    navArsenal: "ARSENAL",
    navDiagnostics: "DIAGNOSTICS",
    navComms: "COMMS",
    telemetrySense: "SPIDER_SENSE",
    telemetrySenseVal: "100% ACTIVE",
    telemetryTime: "SYSTEM_TIME",
    telemetryPing: "WEB_PING",
    audioTitleActive: "HUD Audio: ACTIVE",
    audioTitleMuted: "HUD Audio: MUTED",
    fullscreenTitle: "Fullscreen Mode",
    langBtnTitle: "Cambiar Idioma a Español",

    // HERO IDENTITY
    heroSysId: "SYS_ID: #06-ALPHA // SPIDER-SUIT NEURAL SYNC",
    heroRole: "FULL-STACK DEVELOPER // DATA SCIENCE & MACHINE LEARNING",
    heroDesc: "Systems Engineering Student (6th semester). Specialized in robust software development, cross-platform mobile apps, scalable backend architectures, and data science driven by a scout leadership mindset.",
    heroLocation: "Venezuela (Caracas / Guarenas)",
    heroStatus: "ACTIVE // READY FOR DEPLOYMENT",
    heroScoutTitle: "SCOUT LEADERSHIP",
    heroScoutVal: "International Logistics & Event Coordination",
    heroPhilosophyTitle: "PHILOSOPHY",
    heroPhilosophyVal: '"Do not be satisfied with the what, but get to know the why and how." — Robert Baden-Powell',
    btnProjects: "EXPLORE PROJECTS",
    btnContact: "SECURE CHANNEL",

    // SPIDEY TRACKER CONSOLE
    trackerWelcome: "WELCOME TO PROYECTOS SPIDEY.<br />INTERACT WITH THE RADAR TO INSPECT JUAN LAYA'S SYSTEMS IN REAL TIME.",
    trackerBtnThwip: "🕸 THWIP SENSE",
    trackerBtnAll: "📂 ALL PROJECTS (14)",

    // TARJETAS DE TELEMETRÍA LATERAL
    cardDeployments: "ACTIVE DEPLOYMENTS",
    cardDeploymentsSub: "14 Web, Mobile, Backend & Data Modules",
    cardDataScience: "DATA SCIENCE & AI",
    cardDataScienceDesc: "Python, NumPy, Pandas, Scikit-Learn, Neural Nets",
    cardScouts: "SCOUT EXPEDITIONS",
    cardScoutsDesc: "Logistics Leadership in Global Events",
    cardSuit: "SPIDEY_OS SUIT",
    cardSuitDesc: "Threat Detection & Active Radar",

    // SECCIÓN PROYECTOS
    projectsTitle: "PROJECT REGISTRY // ACTIVE MISSION",
    projectsDesc: "14 Software modules analyzed and inspected directly from system root.",
    filterAll: "ALL (14)",
    filterMobile: "MOBILE (REACT NATIVE / FLUTTER)",
    filterWeb: "WEB & FULL-STACK",
    filterBackend: "BACKEND & APIS",
    filterData: "DATA & AUTOMATION",
    filterScout: "SCOUTS & COMMUNITY",
    btnInspect: "INSPECT ARCHITECTURE",
    btnLiveDemo: "LIVE DEMO",
    btnGitHub: "VIEW REPOSITORY",

    // SECCIÓN ARSENAL
    arsenalTitle: "TECHNICAL ARSENAL // DIGITAL COMBAT SUITE",
    arsenalDesc: "Languages, frameworks, databases, and core technologies mastered with operational load metrics.",
    arsenalCatLanguages: "CORE LANGUAGES",
    arsenalCatFrontend: "FRAMEWORKS & FRONTEND",
    arsenalCatBackend: "BACKEND & DATABASES",
    arsenalCatData: "DATA SCIENCE & TOOLS",

    // SECCIÓN DIAGNÓSTICO
    diagTitle: "BIOGRAPHICAL DIAGNOSTICS // JUAN LAYA TELEMETRY",
    diagDesc: "Academic background, Scouting movement leadership, and engineering trajectory.",
    diagEducationTitle: "ACADEMIC EDUCATION",
    diagEduCareer: "Systems Engineering Degree",
    diagEduPeriod: "2023 – Present (6th Semester)",
    diagEduDesc: "Focus on software architecture, data structures, algorithms, relational databases, and numerical analysis.",
    diagScoutTitle: "SCOUTING LEADERSHIP",
    diagScoutDesc: "Over a decade in the Scout movement with international logistics and team coordination responsibilities.",
    diagDataGoalsTitle: "DATA SCIENCE & AI GOALS",
    diagDataGoalsDesc: "Continuous specialization in Machine Learning models, analytical visualization, and LLM integrations.",

    // SECCIÓN CONTACTO / COMUNICACIÓN
    commsTitle: "ENCRYPTED COMMS CHANNEL // DIRECT ACCESS",
    commsDesc: "Send a direct encrypted AES-256 transmission to Juan Laya or connect via WhatsApp/LinkedIn.",
    formNameLabel: "IDENTIFIER / NAME",
    formNamePlaceholder: "Ex: Peter Parker",
    formEmailLabel: "TRANSMISSION ADDRESS / EMAIL",
    formEmailPlaceholder: "Ex: peter.parker@dailybugle.com",
    formMsgLabel: "ENCRYPTED PAYLOAD",
    formMsgPlaceholder: "Write your technical inquiry or proposal...",
    btnTransmit: "TRANSMIT MESSAGE",
    btnWhatsApp: "DIRECT CHAT (WHATSAPP)",
    btnLinkedIn: "LINKEDIN PROFILE",
    btnGitHubProfile: "GITHUB PROFILE",

    // MODAL INSPECTOR
    modalClose: "CLOSE",
    modalTechStack: "TECH STACK",
    modalHighlights: "TECHNICAL HIGHLIGHTS",
    modalArchitecture: "ARCHITECTURE & DETAILS",
    modalActionGitHub: "VIEW ON GITHUB",
    modalActionClose: "RETURN TO HUD"
  }
};

class I18nManager {
  constructor() {
    this.currentLang = localStorage.getItem("spidey_portfolio_lang") || "es";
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
    if (!I18N_DATA[lang]) return;
    this.currentLang = lang;
    localStorage.setItem("spidey_portfolio_lang", lang);
    this.applyLanguage(lang);

    // Re-renderizar proyectos y filtros si existen
    if (typeof window.renderProjectsGrid === "function") {
      window.renderProjectsGrid();
    }
  }

  applyLanguage(lang) {
    const dict = I18N_DATA[lang] || I18N_DATA.es;

    // Actualizar botón de idioma
    const langLabel = document.getElementById("langLabel");
    const langBtn = document.getElementById("langToggleBtn");
    if (langLabel) langLabel.textContent = lang.toUpperCase();
    if (langBtn) langBtn.setAttribute("title", dict.langBtnTitle);

    // Actualizar elementos con data-i18n
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (dict[key]) {
        el.innerHTML = dict[key];
      }
    });

    // Actualizar placeholders
    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
      const key = el.getAttribute("data-i18n-placeholder");
      if (dict[key]) {
        el.setAttribute("placeholder", dict[key]);
      }
    });

    // Actualizar títulos
    document.querySelectorAll("[data-i18n-title]").forEach((el) => {
      const key = el.getAttribute("data-i18n-title");
      if (dict[key]) {
        el.setAttribute("title", dict[key]);
      }
    });

    document.documentElement.lang = lang;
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
