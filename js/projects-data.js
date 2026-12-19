/**
 * Base de datos técnica de proyectos para el portafolio de Juan Laya (SPIDEY_OS)
 * Sin rutas locales ni métricas ficticias. Incluye casos de estudio estructurados.
 */
const PROJECTS_DATA = [
  {
    id: "condominio-parcela28",
    title: "Condominio Parcela 28",
    subtitle: "Sistema de Gestión Residencial & Financiera",
    category: "web",
    categoryLabel: "WEB & FULL-STACK",
    status: "DEPLOYED",
    statusColor: "cyan",
    environment: "Producción",
    repoStatus: "private",
    techStack: ["React 18", "Vite", "TypeScript", "Supabase", "jsPDF", "XLSX"],
    summary: "Plataforma web para administración de condominios con cálculo automático de alícuotas, emisión de recibos PDF, balances financieros y control de residentes.",
    highlights: [
      "Generación automática de recibos y balances en PDF con jsPDF y AutoTable.",
      "Importación y exportación masiva de registros en Excel (XLSX).",
      "Persistencia en la nube con PostgreSQL y políticas RLS en Supabase.",
      "Panel de control con seguimiento de solvencia y estado de cuenta por unidad."
    ],
    architecture: {
      frontend: "React 18 + Vite + TypeScript (SPA)",
      backend: "Supabase BaaS / PostgreSQL / Políticas RLS",
      modules: ["Gestión Propietarios", "Cálculo Alícuotas", "Generador PDF", "Balances"]
    },
    caseStudy: {
      problem: "La junta de condominio gestionaba cuotas, recibos y morosidad en hojas de cálculo manuales, generando errores de redondeo, retrasos en cierres mensuales y poca trazabilidad ante los propietarios.",
      architectureDiagram: {
        frontend: "React 18 + Vite + TS",
        frontendSub: "SPA + jsPDF / XLSX",
        api: "Supabase Client / Auth",
        apiSub: "RLS por rol y unidad",
        db: "PostgreSQL (Cloud)",
        dbSub: "Alícuotas, recibos y pagos"
      },
      decisions: [
        "Se eligió Supabase + PostgreSQL con Row Level Security (RLS) para separar permisos de administración y consulta sin mantener un servidor propio.",
        "La emisión de PDF se ejecutó en cliente con jsPDF + AutoTable para entregar recibos instantáneos sin sobrecargar el backend.",
        "El soporte XLSX permitió migrar históricos existentes sin reingreso manual."
      ],
      impact: [
        "Centralización del control financiero y de solvencia en una única fuente de verdad.",
        "Generación estandarizada de recibos descargables y reportes listos para asamblea.",
        "Reducción de errores manuales en el prorrateo de gastos por alícuota."
      ]
    },
    github: ""
  },
  {
    id: "domino-score",
    title: "Domino Match & Rankings",
    subtitle: "App Móvil de Anotación y Rankings en Vivo",
    category: "mobile",
    categoryLabel: "MOBILE ECOSYSTEM",
    status: "ACTIVE",
    statusColor: "cyan",
    environment: "Open Source",
    repoStatus: "public",
    techStack: ["React Native", "Expo 54", "React 19", "TypeScript", "Supabase", "Audio/Haptics"],
    summary: "Aplicación móvil para seguimiento de partidas de dominó, puntuación en tiempo real, efectos hápticos, captura de resultados y tabla de posiciones global.",
    highlights: [
      "Persistencia y sincronización de puntajes en tiempo real con Supabase.",
      "Feedback háptico y efectos de sonido en vivo durante las partidas.",
      "Captura de pantalla automática de victorias para compartir en redes.",
      "Interfaz adaptativa optimizada para iOS, Android y versión Web."
    ],
    architecture: {
      frontend: "React Native + Expo SDK 54 + React 19",
      backend: "Supabase Cloud Database & Storage",
      modules: ["Live Scoreboard", "Audio FX Engine", "Rankings Matrix", "Social Share"]
    },
    github: "https://github.com/lya0509"
  },
  {
    id: "yv-control-horas",
    title: "YV - Control de Horas & SAP Connector",
    subtitle: "Sistema Corporativo con Docker & Conexión SAP",
    category: "web",
    categoryLabel: "WEB & FULL-STACK",
    status: "STABLE",
    statusColor: "cyan",
    environment: "Cliente privado",
    repoStatus: "private",
    techStack: ["Docker", "Python (FastAPI)", "SAP Mock API", "React", "TypeScript", "Vite"],
    summary: "Sistema empresarial para control y reportería de horas laborales con arquitectura contenedorizada en Docker y simulación de conectores SAP.",
    highlights: [
      "Entorno contenedorizado con Docker Compose para backend y frontend.",
      "Módulo de integración y simulación de protocolos SAP (SAP Mock Gateway).",
      "API REST construida con Python FastAPI y validación estricta de payloads.",
      "Frontend en React + TypeScript con vistas y rutas protegidas."
    ],
    architecture: {
      frontend: "React + Vite + TypeScript",
      backend: "Python FastAPI + Uvicorn + SAP Mock Gateway",
      infrastructure: "Docker Compose / Microservicios en contenedores"
    },
    caseStudy: {
      problem: "El registro de horas por proyecto requería validar cargas contra estructuras tipo SAP sin exponer ni depender del ERP productivo durante pruebas y desarrollo.",
      architectureDiagram: {
        frontend: "React + Vite + TS",
        frontendSub: "Control de horas y reportes",
        api: "FastAPI + Uvicorn",
        apiSub: "SAP Mock Gateway REST",
        db: "Docker Compose",
        dbSub: "Servicios aislados y red interna"
      },
      decisions: [
        "Se desacopló la integración ERP detrás de un gateway SAP Mock para desarrollar y probar contratos sin bloquear al equipo por credenciales corporativas.",
        "Se contenedorizó toda la pila con Docker Compose para garantizar reproducibilidad entre desarrollo, staging y despliegue.",
        "FastAPI aportó documentación OpenAPI automática y validación tipada desde el primer día."
      ],
      impact: [
        "Entorno reproducible de un solo comando para frontend, API y conector SAP simulado.",
        "Contratos REST estables listos para conectar al endpoint SAP definitivo.",
        "Trazabilidad clara de imputación de horas antes de enviarlas al ERP."
      ]
    },
    github: ""
  },
  {
    id: "plan-progresivo-scout",
    title: "Plan Progresivo Scout",
    subtitle: "Gestión de Progresión Técnica & Calendario",
    category: "mobile",
    categoryLabel: "MOBILE ECOSYSTEM",
    status: "ACTIVE",
    statusColor: "cyan",
    environment: "Producción",
    repoStatus: "private",
    techStack: ["React Native (Expo 56)", "TypeScript", "Supabase", "Calendars", "Data JSON/Excel"],
    summary: "App móvil para el registro de objetivos, insignias, competencias scout y calendario de campamentos con procesamiento masivo de datos curriculares.",
    highlights: [
      "Mapeo de más de 55,000 registros y columnas curriculares desde Excel.",
      "Integración de calendario interactivo para planificación de actividades.",
      "Navegación tipo Drawer y Stack nativo optimizado con Reanimated.",
      "Sincronización en la nube con Supabase para múltiples dirigentes."
    ],
    architecture: {
      frontend: "React Native + Expo 56 + Reanimated 4",
      backend: "Supabase DB + Pipeline de normalización JSON",
      modules: ["Matriz Progresión", "Calendario Campamentos", "Expediente Scout"]
    },
    caseStudy: {
      problem: "El seguimiento de progresión técnica y especialidades dependía de matrices extensas en Excel difíciles de consultar en campo desde teléfonos móviles.",
      architectureDiagram: {
        frontend: "React Native + Expo 56",
        frontendSub: "Drawer/Stack + Calendario",
        api: "Supabase SDK / Pipeline",
        apiSub: "Normalización JSON/Excel",
        db: "Supabase PostgreSQL",
        dbSub: "+55,000 registros curriculares"
      },
      decisions: [
        "Se pre-procesaron las hojas curriculares en estructuras JSON indexables para mantener búsqueda y filtrado fluidos en dispositivos móviles.",
        "Se usó React Native con Expo y Reanimated para ofrecer navegación nativa ágil sin duplicar código entre iOS y Android.",
        "Supabase permitió sincronizar avances entre múltiples dirigentes en tiempo real."
      ],
      impact: [
        "Consulta móvil inmediata de más de 55,000 celdas/registros curriculares.",
        "Seguimiento unificado de insignias, objetivos y fechas de campamento.",
        "Eliminación de versiones desactualizadas de Excel circulando por mensajería."
      ]
    },
    github: ""
  },
  {
    id: "app-qr-scout",
    title: "QR Check-in & Event Access",
    subtitle: "Acreditación y Escaneo QR de Alta Velocidad",
    category: "mobile",
    categoryLabel: "MOBILE ECOSYSTEM",
    status: "OPERATIONAL",
    statusColor: "cyan",
    environment: "Producción",
    repoStatus: "private",
    techStack: ["Flutter", "Dart", "QR Scanner Core", "Android Studio", "iOS Deployment"],
    summary: "Aplicación móvil multiplataforma para control de acceso en eventos masivos mediante escaneo de códigos QR y validación instantánea.",
    highlights: [
      "Escaneo rápido de códigos QR con respuesta en milisegundos.",
      "Despliegue nativo multiplataforma en iOS y Android.",
      "Validación de credenciales y prevención de entradas duplicadas.",
      "Modo offline con sincronización diferida para eventos de campo."
    ],
    architecture: {
      frontend: "Flutter (Dart) / Material & Cupertino UI",
      backend: "SQLite Local Cache + REST Sync Gateway",
      modules: ["QR Code Engine", "Credential Validator", "Access Analytics"]
    },
    github: ""
  },
  {
    id: "app-maria-contable",
    title: "APPMARIACONTABLE",
    subtitle: "Software Contable & Facturación Empresarial",
    category: "backend",
    categoryLabel: "BACKEND & DATA",
    status: "DEPLOYED",
    statusColor: "cyan",
    environment: "Cliente privado",
    repoStatus: "private",
    techStack: ["Python", "PyInstaller", "MySQL", "SQLite", "Client-Server Architecture"],
    summary: "Aplicación de escritorio para la administración contable, facturación, cuentas por cobrar y emisión de balances con arquitectura cliente-servidor.",
    highlights: [
      "Configuración dual para bases de datos locales (SQLite) o servidor MySQL remoto.",
      "Generación de reportes de auditoría y estados de cuenta detallados.",
      "Empaquetado en ejecutable autónomo con PyInstaller.",
      "Módulos para cuentas por pagar, clientes, catálogo y caja chica."
    ],
    architecture: {
      frontend: "Python UI / Custom Widgets",
      backend: "Python Core Engine + MySQL / SQLite",
      modules: ["Facturación", "Libro Mayor", "Proveedores", "Configurador Servidor"]
    },
    github: ""
  },
  {
    id: "event-platform",
    title: "eVENt Platform",
    subtitle: "Gestor Integral de Eventos & Puntuaciones",
    category: "web",
    categoryLabel: "WEB & FULL-STACK",
    status: "DEVELOPMENT",
    statusColor: "orange",
    environment: "Proyecto académico",
    repoStatus: "public",
    techStack: ["Python (FastAPI)", "SQLAlchemy", "React", "TypeScript", "PostgreSQL"],
    summary: "Ecosistema Full-Stack compuesto por API REST en FastAPI y frontend en React para la organización de eventos, registro de atletas y asignación de puntuaciones.",
    highlights: [
      "Backend modular con FastAPI, validación con Pydantic y ORM SQLAlchemy.",
      "Panel de administración web para creación y monitoreo de actividades.",
      "Manejo de roles (Organizador, Juez, Participante).",
      "Cálculo de puntajes acumulados en tiempo real."
    ],
    architecture: {
      frontend: "React + TypeScript Web Client",
      backend: "Python FastAPI + SQLAlchemy + PostgreSQL",
      modules: ["Event Scheduler", "Scoring Engine", "Participant Gateway"]
    },
    github: "https://github.com/lya0509"
  },
  {
    id: "runner-scout-2026",
    title: "Runner Scout 2026",
    subtitle: "Sistema de Cronometraje & Carga Masiva",
    category: "mobile",
    categoryLabel: "MOBILE ECOSYSTEM",
    status: "OPERATIONAL",
    statusColor: "cyan",
    environment: "Producción",
    repoStatus: "private",
    techStack: ["Flutter", "Python", "Firebase Cloud", "Mass Data Importer"],
    summary: "Plataforma de cronometraje para carreras atléticas con app móvil Flutter y scripts de carga masiva de datos en Python integrados a Firebase.",
    highlights: [
      "Script en Python para importación masiva de participantes y dorsales.",
      "App móvil para toma de tiempos en meta y puntos de control intermedios.",
      "Sincronización en tiempo real mediante Google Firebase.",
      "Cálculo automático de posiciones por categoría y ritmo por kilómetro."
    ],
    architecture: {
      frontend: "Flutter Mobile App (iOS / Android)",
      backend: "Firebase Cloud Firestore + Scripts Python",
      modules: ["Mass Importer", "Stopwatch Engine", "Leaderboard Display"]
    },
    caseStudy: {
      problem: "Cronometrar una carrera con múltiples categorías y puntos de control usando planillas en papel provocaba colisiones de dorsales, retrasos en premiación y errores al calcular ritmos.",
      architectureDiagram: {
        frontend: "Flutter (iOS / Android)",
        frontendSub: "Captura de tiempos y dorsales",
        api: "Python Mass Importer",
        apiSub: "Validación y carga masiva",
        db: "Firebase Firestore",
        dbSub: "Clasificación en tiempo real"
      },
      decisions: [
        "Se separó la carga masiva de inscritos en scripts Python previos al evento para depurar duplicados y categorías antes del día de carrera.",
        "Se eligió Firestore para sincronizar múltiples jueces en puntos de control con propagación instantánea de resultados.",
        "La interfaz Flutter priorizó botones grandes y flujo de pocos toques para operar bajo presión en meta."
      ],
      impact: [
        "Registro ágil de tiempos y dorsales en puntos intermedios y línea de meta.",
        "Cálculo automatizado de posiciones por categoría y ritmo por kilómetro.",
        "Publicación más rápida y confiable de la tabla de clasificación."
      ]
    },
    github: ""
  },
  {
    id: "venezuela-bot-platform",
    title: "Telegram Bot & Cloud Services",
    subtitle: "Automatización & Servicios Geo-Cloud",
    category: "backend",
    categoryLabel: "BACKEND & DATA",
    status: "ACTIVE",
    statusColor: "cyan",
    environment: "Open Source",
    repoStatus: "public",
    techStack: ["Python", "Telegram Bot API", "Supabase PostgreSQL", "React"],
    summary: "Bot en Telegram acoplado a base de datos Supabase y frontend administrativo para automatización de consultas y servicios digitales.",
    highlights: [
      "Procesamiento asíncrono de comandos de usuarios mediante bot de Telegram.",
      "Esquema relacional en PostgreSQL estructurado en Supabase.",
      "Sincronización de datos en tiempo real.",
      "Panel de control para supervisión de tráfico y métricas del bot."
    ],
    architecture: {
      bot: "Python Telegram Bot Core (AsyncIO)",
      backend: "Supabase PostgreSQL Cloud DB",
      frontend: "React Management Console"
    },
    github: "https://github.com/lya0509"
  },
  {
    id: "music-streaming-core",
    title: "Music Streaming & PixelPlayer",
    subtitle: "Reproductor Multimedia & High-Res FLAC",
    category: "mobile",
    categoryLabel: "MOBILE ECOSYSTEM",
    status: "RESEARCH",
    statusColor: "orange",
    environment: "Proyecto académico",
    repoStatus: "public",
    techStack: ["Android (Kotlin)", "Flutter", "Go SDK Audio Engine", "FLAC"],
    summary: "Investigación y desarrollo de reproductores de música de alta fidelidad con soporte de codecs de audio sin pérdida (FLAC) y motores nativos.",
    highlights: [
      "Exploración de codecs de audio de alta resolución con integración de Go SDK.",
      "Interfaz fluida para navegación por álbumes, artistas y listas.",
      "Reproducción en segundo plano y notificaciones multimedia nativas.",
      "Soporte de ecualizador y decodificación de metadatos de audio."
    ],
    architecture: {
      frontend: "Android Kotlin / Flutter Native Modules",
      backend: "Go SDK Low-Latency Audio Decoding Engine",
      modules: ["FLAC Streamer", "Tag Extractor", "Equalizer DSP"]
    },
    github: "https://github.com/lya0509"
  },
  {
    id: "inventario-app-py",
    title: "Inventario & Control de Stock",
    subtitle: "Gestor de Almacén & Base de Datos SQLite",
    category: "backend",
    categoryLabel: "BACKEND & DATA",
    status: "STABLE",
    statusColor: "cyan",
    environment: "Cliente privado",
    repoStatus: "private",
    techStack: ["Python", "SQLite3", "Data Tables", "Desktop GUI"],
    summary: "Sistema para el control estricto de entradas, salidas, alertas de stock mínimo y reportes valorados de inventario.",
    highlights: [
      "Base de datos SQLite local optimizada con transacciones seguras.",
      "Alertas automáticas de existencias críticas y sugerencias de reabastecimiento.",
      "Búsqueda instantánea con filtros por categoría, código y proveedor.",
      "Exportación de balances de inventario y kardex de productos."
    ],
    architecture: {
      frontend: "Python GUI Architecture",
      backend: "SQLite3 Relational Storage",
      modules: ["Kardex Engine", "Alert Matrix", "Catalog Management"]
    },
    github: ""
  },
  {
    id: "scouts-web-portal",
    title: "Portal Web Scout & MySQL",
    subtitle: "Registro Centralizado de Miembros & Ramas",
    category: "backend",
    categoryLabel: "BACKEND & DATA",
    status: "DEPLOYED",
    statusColor: "cyan",
    environment: "Producción",
    repoStatus: "private",
    techStack: ["PHP", "MySQL", "phpMyAdmin", "HTML5/CSS3"],
    summary: "Panel web administrativo para registro, consulta y administración integral de miembros scouts agrupados por ramas y unidades.",
    highlights: [
      "Conexión relacional MySQL administrada con phpMyAdmin.",
      "Vistas detalladas de grupos completos y hojas de vida scouts.",
      "Validación de datos en servidor para expedientes de jóvenes y dirigentes.",
      "Despliegue en servidores Apache/XAMPP."
    ],
    architecture: {
      frontend: "HTML5 + Responsive CSS UI",
      backend: "PHP Data Processor + MySQL Database",
      modules: ["Guardar Miembro", "Visor Grupo Completo", "Filtro Ramas"]
    },
    github: ""
  },
  {
    id: "nexon-landing",
    title: "NEXON - Innovation Redefined",
    subtitle: "Landing Page Web de Alto Impacto",
    category: "web",
    categoryLabel: "WEB & FULL-STACK",
    status: "ONLINE",
    statusColor: "cyan",
    environment: "Open Source",
    repoStatus: "public",
    techStack: ["HTML5", "CSS3", "Micro-animations"],
    summary: "Página web de aterrizaje con estética corporativa, tipografía de impacto y animaciones sutiles orientada a conversión.",
    highlights: [
      "Maquetación precisa con CSS Grid y Flexbox.",
      "Contraste de acento de alta visibilidad en tema oscuro.",
      "Diseño responsivo adaptable a escritorio y móvil."
    ],
    architecture: {
      frontend: "Semantic HTML5 + Custom CSS3",
      modules: ["Hero Showcase", "Feature Grid", "Interactive CTA"]
    },
    github: "https://github.com/lya0509"
  },
  {
    id: "weather-intel-app",
    title: "Weather Intel Real-Time",
    subtitle: "Visualizador Meteorológico con OpenWeather API",
    category: "data",
    categoryLabel: "DATA & APIS",
    status: "OPERATIONAL",
    statusColor: "cyan",
    environment: "Open Source",
    repoStatus: "public",
    techStack: ["JavaScript", "REST APIs", "OpenWeatherMap", "CSS3"],
    summary: "Aplicación de telemetría meteorológica en tiempo real con consumo de APIs climáticas, procesamiento de variables atmosféricas y pronósticos.",
    highlights: [
      "Consumo asíncrono y mapeo de datos de OpenWeatherMap REST API.",
      "Visualización en tiempo real de humedad, presión, viento y temperaturas.",
      "Geolocalización automática y buscador de coordenadas globales."
    ],
    architecture: {
      frontend: "JavaScript (Fetch API / Async-Await)",
      backend: "OpenWeatherMap REST Endpoints",
      modules: ["Data Formatter", "Atmospheric Radar", "Forecast Timeline"]
    },
    github: "https://github.com/lya0509"
  }
];

// Arsenal Tecnológico basado en niveles de evidencia reales (sin porcentajes subjetivos)
const ARSENAL_DATA = {
  frontend: {
    title: "FRONTEND ARCHITECTURE",
    tag: "WEB & UI",
    icon: "code",
    skills: [
      {
        name: "React / TypeScript",
        tier: "Producción",
        tierKey: "production",
        desc: "SPAs modulares, hooks, tipado estricto, dashboards financieros y corporativos.",
        projects: ["condominio-parcela28", "yv-control-horas", "event-platform"]
      },
      {
        name: "HTML5 / CSS3 Responsive",
        tier: "Producción",
        tierKey: "production",
        desc: "CSS Grid, Flexbox, accesibilidad, rendimiento y micro-interacciones.",
        projects: ["nexon-landing", "scouts-web-portal", "weather-intel-app"]
      },
      {
        name: "Vite & Tooling Moderno",
        tier: "Proyectos reales",
        tierKey: "real",
        desc: "Bundling rápido, variables de entorno y organización de assets.",
        projects: ["condominio-parcela28", "yv-control-horas"]
      }
    ]
  },
  mobile: {
    title: "MOBILE ECOSYSTEM",
    tag: "IOS & ANDROID",
    icon: "smartphone",
    skills: [
      {
        name: "React Native / Expo",
        tier: "Producción",
        tierKey: "production",
        desc: "Apps multiplataforma (Expo 54–56), Reanimated, haptics y sincronización cloud.",
        projects: ["plan-progresivo-scout", "domino-score"]
      },
      {
        name: "Flutter / Dart",
        tier: "Producción",
        tierKey: "production",
        desc: "Escaneo QR de campo, cronometraje en vivo y operación multiplataforma.",
        projects: ["runner-scout-2026", "app-qr-scout"]
      },
      {
        name: "Kotlin / Android Nativo",
        tier: "En aprendizaje",
        tierKey: "learning",
        desc: "Exploración de módulos nativos, audio FLAC y servicios en segundo plano.",
        projects: ["music-streaming-core"]
      }
    ]
  },
  backend: {
    title: "BACKEND & INFRAESTRUCTURA",
    tag: "APIS & SERVERS",
    icon: "cpu",
    skills: [
      {
        name: "Python / FastAPI",
        tier: "Proyectos reales",
        tierKey: "real",
        desc: "APIs REST con Pydantic, SQLAlchemy, automatización y bots asíncronos.",
        projects: ["yv-control-horas", "event-platform", "venezuela-bot-platform"]
      },
      {
        name: "Docker & Compose",
        tier: "Proyectos reales",
        tierKey: "real",
        desc: "Entornos reproducibles y aislamiento de servicios frontend/API/conectores.",
        projects: ["yv-control-horas"]
      },
      {
        name: "PHP & Servidores Apache",
        tier: "Producción",
        tierKey: "production",
        desc: "Portales administrativos y validación server-side con MySQL.",
        projects: ["scouts-web-portal"]
      },
      {
        name: "Go SDK (Audio Core)",
        tier: "En aprendizaje",
        tierKey: "learning",
        desc: "Investigación de decodificación de audio de baja latencia.",
        projects: ["music-streaming-core"]
      }
    ]
  },
  data: {
    title: "DATABASES & DATA SCIENCE",
    tag: "SQL & ANALYTICS",
    icon: "database",
    skills: [
      {
        name: "PostgreSQL & Supabase",
        tier: "Producción",
        tierKey: "production",
        desc: "Modelado relacional, políticas RLS, autenticación y sync en tiempo real.",
        projects: ["condominio-parcela28", "plan-progresivo-scout", "domino-score"]
      },
      {
        name: "MySQL & SQLite",
        tier: "Producción",
        tierKey: "production",
        desc: "Transacciones locales/remotas, inventarios, facturación y reportes contables.",
        projects: ["app-maria-contable", "inventario-app-py", "scouts-web-portal"]
      },
      {
        name: "Firebase Cloud Firestore",
        tier: "Proyectos reales",
        tierKey: "real",
        desc: "Sincronización en vivo para cronometraje deportivo y eventos.",
        projects: ["runner-scout-2026"]
      },
      {
        name: "Pandas, NumPy & ML",
        tier: "En aprendizaje",
        tierKey: "learning",
        desc: "Limpieza de datos masivos, análisis exploratorio y fundamentos de ML.",
        projects: ["plan-progresivo-scout", "runner-scout-2026"]
      }
    ]
  }
};
