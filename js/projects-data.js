/**
 * Base de datos técnica de proyectos para el portafolio de Juan Laya (STARK_OS)
 */
const PROJECTS_DATA = [
  {
    id: "condominio-parcela28",
    title: "Condominio Parcela 28",
    subtitle: "Sistema de Gestión Residencial & Financiera",
    category: "web",
    categoryLabel: "WEB & ENTERPRISE",
    status: "DEPLOYED",
    statusColor: "cyan",
    completion: "98%",
    techStack: ["React 18", "Vite", "TypeScript", "Supabase", "jsPDF", "XLSX"],
    summary: "Plataforma web para administración de condominios con cálculo automático de alícuotas, emisión de recibos PDF, balances financieros y control de residentes.",
    highlights: [
      "Generación de reportes y recibos en PDF con jsPDF y AutoTable.",
      "Importación/exportación masiva de datos en formato Excel (XLSX).",
      "Base de datos PostgreSQL reactiva en la nube mediante Supabase.",
      "Panel de control con métricas financieras y seguimiento de solvencia."
    ],
    architecture: {
      frontend: "React + Vite + TypeScript (SPA)",
      backend: "Supabase BaaS / PostgreSQL Database / RLS Policies",
      modules: ["Gestión Propietarios", "Cálculo Alícuotas", "Generador PDF", "Módulo Balances"]
    },
    localPath: "C:\\Condominio",
    github: "https://github.com/lya0509"
  },
  {
    id: "domino-score",
    title: "Domino Match & Rankings",
    subtitle: "App Móvil de Anotación y Rankings en Vivo",
    category: "mobile",
    categoryLabel: "MOBILE ECOSYSTEM",
    status: "ACTIVE",
    statusColor: "cyan",
    completion: "95%",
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
    localPath: "C:\\Domino",
    github: "https://github.com/lya0509"
  },
  {
    id: "yv-control-horas",
    title: "YV - Control de Horas & SAP Connector",
    subtitle: "Sistema Corporativo con Docker & Conexión SAP",
    category: "web",
    categoryLabel: "WEB & ENTERPRISE",
    status: "STABLE",
    statusColor: "cyan",
    completion: "92%",
    techStack: ["Docker", "Python (FastAPI)", "SAP Mock API", "React", "TypeScript", "Vite"],
    summary: "Sistema empresarial para control y reportería de horas laborales con arquitectura contenedorizada en Docker y simulación de conectores SAP.",
    highlights: [
      "Entorno totalmente dockerizado con docker-compose para backend y frontend.",
      "Módulo de integración y simulación de protocolos SAP (SAP Mock).",
      "API REST de alto rendimiento construida con Python FastAPI.",
      "Frontend moderno con React, TypeScript y navegación protegida."
    ],
    architecture: {
      frontend: "React + Vite + TypeScript + Lucide Icons",
      backend: "Python FastAPI + Uvicorn + SAP Mock Gateway",
      infrastructure: "Docker Compose / Containerized Microservices"
    },
    localPath: "C:\\YV",
    github: "https://github.com/lya0509"
  },
  {
    id: "plan-progresivo-scout",
    title: "Plan Progresivo Scout",
    subtitle: "Gestión de Progresión Técnica & Calendario",
    category: "mobile",
    categoryLabel: "MOBILE ECOSYSTEM",
    status: "ACTIVE",
    statusColor: "cyan",
    completion: "94%",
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
      backend: "Supabase DB + JSON Data Pipeline",
      modules: ["Matriz Progresión", "Calendario Campamentos", "Expediente Scout"]
    },
    localPath: "C:\\plan progresivo",
    github: "https://github.com/lya0509"
  },
  {
    id: "app-qr-scout",
    title: "QR Check-in & Event Access",
    subtitle: "Acreditación y Escaneo QR de Alta Velocidad",
    category: "mobile",
    categoryLabel: "MOBILE ECOSYSTEM",
    status: "OPERATIONAL",
    statusColor: "cyan",
    completion: "100%",
    techStack: ["Flutter", "Dart", "QR Scanner Core", "Android Studio", "iOS Deployment"],
    summary: "Aplicación móvil multiplataforma para control de acceso en eventos masivos y conciertos mediante escaneo de códigos QR y validación instantánea.",
    highlights: [
      "Escaneo ultrarrápido de códigos QR con respuesta en milisegundos.",
      "Despliegue nativo multiplataforma en iOS y Android.",
      "Validación de credenciales y prevención de entradas duplicadas.",
      "Modo offline con sincronización diferida para eventos de campo."
    ],
    architecture: {
      frontend: "Flutter (Dart) / Material & Cupertino UI",
      backend: "SQLite Local Cache + REST Sync Gateway",
      modules: ["QR Code Engine", "Credential Validator", "Access Analytics"]
    },
    localPath: "C:\\app qr scout",
    github: "https://github.com/lya0509"
  },
  {
    id: "app-maria-contable",
    title: "APPMARIACONTABLE",
    subtitle: "Software Contable & Facturación Empresarial",
    category: "backend",
    categoryLabel: "BACKEND & DATA",
    status: "DEPLOYED",
    statusColor: "cyan",
    completion: "96%",
    techStack: ["Python", "PyInstaller", "MySQL", "SQLite", "Client-Server Architecture"],
    summary: "Aplicación de escritorio para la administración contable, facturación, cuentas por cobrar y emisión de balances con arquitectura cliente-servidor.",
    highlights: [
      "Configuración dual para bases de datos locales o servidores remotos.",
      "Generación de reportes de auditoría y estados de cuenta detallados.",
      "Compilación a binario ejecutable (.exe) autónomo con PyInstaller.",
      "Módulos para cuentas por pagar, clientes, catálogo y caja chica."
    ],
    architecture: {
      frontend: "Python UI / Custom Widgets",
      backend: "Python Core Engine + MySQL / SQLite Database",
      modules: ["Facturación", "Libro Mayor", "Gestión de Proveedores", "Configurador de Servidor"]
    },
    localPath: "C:\\APPMARIACONTABLE",
    github: "https://github.com/lya0509"
  },
  {
    id: "event-platform",
    title: "eVENt Platform",
    subtitle: "Gestor Integral de Eventos & Puntuaciones",
    category: "web",
    categoryLabel: "WEB & ENTERPRISE",
    status: "DEVELOPMENT",
    statusColor: "orange",
    completion: "88%",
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
    localPath: "C:\\eVENt",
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
    completion: "92%",
    techStack: ["Flutter", "Python Backend", "Firebase Cloud", "Mass Data Importer"],
    summary: "Plataforma de cronometraje para carreras atléticas con app móvil Flutter y scripts de carga masiva de datos en Python integrados a Firebase.",
    highlights: [
      "Script en Python para importación masiva de participantes y dorsales.",
      "App móvil para toma de tiempos en metas y puntos de control intermedios.",
      "Sincronización en tiempo real mediante Google Firebase.",
      "Cálculo automático de posiciones por categoría y ritmo por kilómetro."
    ],
    architecture: {
      frontend: "Flutter Mobile App (iOS / Android)",
      backend: "Firebase Cloud Firestore + Python Automation Scripts",
      modules: ["Mass Importer", "Stopwatch Engine", "Leaderboard Display"]
    },
    localPath: "C:\\RUNNER_2026_SCOUT",
    github: "https://github.com/lya0509"
  },
  {
    id: "venezuela-bot-platform",
    title: "Telegram Bot & Cloud Services",
    subtitle: "Automatización & Servicios Geo-Cloud",
    category: "backend",
    categoryLabel: "BACKEND & DATA",
    status: "ACTIVE",
    statusColor: "cyan",
    completion: "90%",
    techStack: ["Python", "Telegram Bot API", "Supabase PostgreSQL", "React Frontend"],
    summary: "Bot inteligente en Telegram acoplado a base de datos Supabase y frontend administrativo para automatización de consultas y servicios digitales.",
    highlights: [
      "Procesamiento asíncrono de comandos de usuarios mediante bot de Telegram.",
      "Esquema relacional en PostgreSQL estructurado en Supabase (`supabase_schema.sql`).",
      "API de pruebas y sincronización de datos en tiempo real.",
      "Panel de control para supervisión de tráfico y métricas del bot."
    ],
    architecture: {
      bot: "Python Telegram Bot Core (AsyncIO)",
      database: "Supabase PostgreSQL Cloud DB",
      frontend: "React Management Console"
    },
    localPath: "C:\\VENEZUELA",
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
    completion: "85%",
    techStack: ["Android (Kotlin)", "Flutter", "Go SDK Audio Engine", "FLAC Streaming"],
    summary: "Investigación y desarrollo de reproductores de música de alta fidelidad con soporte de codecs de audio sin pérdida (FLAC) y motores nativos.",
    highlights: [
      "Exploración de codecs de audio de alta resolución con integración de Go SDK.",
      "Diseño de interfaz fluida para navegación por álbumes, artistas y listas.",
      "Gestión de reproducción en segundo plano y notificaciones multimedia nativas.",
      "Soporte de ecualizador y decodificación de metadatos de audio."
    ],
    architecture: {
      mobile: "Android Kotlin / Flutter Native Modules",
      audioCore: "Go SDK Low-Latency Audio Decoding Engine",
      modules: ["FLAC Streamer", "Tag Extractor", "Equalizer DSP"]
    },
    localPath: "C:\\music",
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
    completion: "95%",
    techStack: ["Python", "SQLite3", "Data Tables", "Desktop GUI"],
    summary: "Sistema para el control estricto de entradas, salidas, alertas de stock mínimo y reportes valorados de inventario.",
    highlights: [
      "Base de datos SQLite local optimizada con transacciones seguras.",
      "Alertas automáticas de existencias críticas y sugerencias de reabastecimiento.",
      "Búsqueda instantánea con filtros por categoría, código de barras y proveedor.",
      "Exportación de balances de inventario y kardex de productos."
    ],
    architecture: {
      application: "Python GUI Architecture",
      database: "SQLite3 Relational Storage (`inventario.db`)",
      modules: ["Kardex Engine", "Alert Matrix", "Catalog Management"]
    },
    localPath: "C:\\Inventario_app_py",
    github: "https://github.com/lya0509"
  },
  {
    id: "scouts-web-portal",
    title: "Portal Web Scout & MySQL",
    subtitle: "Registro Centralizado de Miembros & Ramas",
    category: "backend",
    categoryLabel: "BACKEND & DATA",
    status: "DEPLOYED",
    statusColor: "cyan",
    completion: "95%",
    techStack: ["PHP", "MySQL", "phpMyAdmin", "HTML5/CSS3"],
    summary: "Panel web administrativo para registro, consulta y administración integral de miembros scouts agrupados por ramas y unidades.",
    highlights: [
      "Conexión relacional MySQL administrada con phpMyAdmin.",
      "Vistas detalladas de grupos completos y hojas de vida scouts.",
      "Validación de datos en servidor para expedientes de jóvenes y dirigentes.",
      "Alojamiento local y en servidores de producción Apache/XAMPP."
    ],
    architecture: {
      frontend: "HTML5 + Responsive CSS UI",
      backend: "PHP Data Processor + MySQL Database",
      modules: ["Guardar Miembro", "Visor Grupo Completo", "Filtro Ramas"]
    },
    localPath: "C:\\xampp\\htdocs\\scouts",
    github: "https://github.com/lya0509"
  },
  {
    id: "nexon-landing",
    title: "NEXON - Innovation Redefined",
    subtitle: "Landing Page Web de Alto Impacto",
    category: "web",
    categoryLabel: "WEB & ENTERPRISE",
    status: "ONLINE",
    statusColor: "cyan",
    completion: "100%",
    techStack: ["HTML5", "CSS3 Moderno", "Bebas Neue / DM Sans", "Micro-animations"],
    summary: "Página web de aterrizaje con estética corporativa vanguardista, tipografía de impacto y animaciones sutiles orientada a conversión.",
    highlights: [
      "Maquetación precisa con CSS Grid y Flexbox de alto rendimiento.",
      "Estilo minimalista oscuro con contrastes de acento de alta visibilidad.",
      "Diseño 100% responsivo adaptable a cualquier resolución de pantalla."
    ],
    architecture: {
      frontend: "Semantic HTML5 + Custom CSS3 Architecture",
      modules: ["Hero Showcase", "Feature Grid", "Interactive CTA"]
    },
    localPath: "C:\\proyecto html",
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
    completion: "96%",
    techStack: ["JavaScript", "REST APIs", "OpenWeatherMap", "CSS3 Glassmorphism"],
    summary: "Aplicación de telemetría meteorológica en tiempo real con consumo de APIs climáticas, procesamiento de variables atmosféricas y pronósticos.",
    highlights: [
      "Consumo asíncrono y mapeo de datos de OpenWeatherMap REST API.",
      "Visualización en tiempo real de humedad, presión, viento y temperaturas.",
      "Geolocalización automática y buscador de coordenadas globales."
    ],
    architecture: {
      frontend: "Modern JavaScript (Fetch API / Async-Await)",
      apiGateway: "OpenWeatherMap REST Endpoints",
      modules: ["Data Formatter", "Atmospheric Radar", "Forecast Timeline"]
    },
    localPath: "C:\\Portafolio",
    github: "https://github.com/lya0509"
  }
];

// Arsenal Tecnológico y Matriz de Energía
const ARSENAL_DATA = {
  frontend: {
    title: "FRONTEND ARCHITECTURE",
    tag: "SYS_PWR: 92%",
    powerPercent: 92,
    skills: [
      { name: "React / React Native", level: 90, desc: "Hooks, Router, Expo SDK, Reanimated, SPA & Mobile", icon: "⚛️" },
      { name: "TypeScript / JavaScript ES6+", level: 92, desc: "Tipado estricto, interfaces, programación funcional, Async/Await", icon: "TS" },
      { name: "HTML5 / CSS3 / SCSS", level: 95, desc: "CSS Grid, Flexbox, Micro-animations, responsive design", icon: "🎨" },
      { name: "Vite / Webpack / Tooling", level: 88, desc: "Bundling ultrarrápido, optimización de assets, ESLint", icon: "⚡" }
    ]
  },
  backend: {
    title: "BACKEND & LOGIC",
    tag: "SYS_PWR: 90%",
    powerPercent: 90,
    skills: [
      { name: "Python", level: 92, desc: "FastAPI, Uvicorn, SQLAlchemy, Tkinter, PyInstaller, Scripts", icon: "🐍" },
      { name: "Kotlin / Java / C++", level: 82, desc: "Android Studio nativo, lógica de sistemas, algoritmos", icon: "☕" },
      { name: "PHP / Web Servers", level: 85, desc: "Apache/XAMPP, endpoints REST, phpMyAdmin", icon: "🐘" },
      { name: "REST APIs & Docker", level: 86, desc: "Diseño de APIs, microservicios, Docker Compose, Swagger/OpenAPI", icon: "🐳" }
    ]
  },
  mobile: {
    title: "MOBILE ECOSYSTEM",
    tag: "SYS_PWR: 91%",
    powerPercent: 91,
    skills: [
      { name: "Flutter / Dart", level: 88, desc: "Material UI, Cupertino, QR Scanner, State Management", icon: "📱" },
      { name: "React Native / Expo", level: 94, desc: "Multiplataforma iOS & Android, Haptics, Expo 54-56", icon: "📱" },
      { name: "Android Studio", level: 85, desc: "Despliegue de APKs, Gradle, testing en emulador y físico", icon: "🤖" },
      { name: "Flet (Python for Mobile)", level: 84, desc: "Interfaces interactivas multiplataforma con Python", icon: "🐍" }
    ]
  },
  data: {
    title: "DATABASES & DATA SCIENCE",
    tag: "SYS_PWR: 89%",
    powerPercent: 89,
    skills: [
      { name: "PostgreSQL & Supabase", level: 92, desc: "Diseño relacional, llaves foráneas, RLS, Realtime Sync", icon: "🐘" },
      { name: "MySQL & SQLite", level: 94, desc: "Consultas complejas, transacciones seguras, phpMyAdmin", icon: "🗄️" },
      { name: "Data Analysis & Python ML", level: 86, desc: "Pandas, NumPy, limpieza de datos, modelos predictivos en formación", icon: "📊" },
      { name: "Microsoft Access & Excel", level: 90, desc: "Modelado relacional, automatización y carga masiva de datos", icon: "📑" }
    ]
  }
};
