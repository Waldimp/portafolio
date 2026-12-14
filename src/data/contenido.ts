// Contenido del portafolio. Todo dato aquí está verificado contra el CV, LinkedIn
// y el historial de trabajo. No agregar cifras que no se puedan sostener en una entrevista.
// Tono: primera persona, frases directas, nada de eslóganes ni fórmulas «de X a Y».

export type Lang = 'es' | 'en';

export const persona = {
  nombre: 'Walter Mejía',
  nombreCompleto: 'Walter Daniel Mejía Palacios',
  email: 'waltermejia61@hotmail.com',
  linkedin: 'https://www.linkedin.com/in/waltermejiadev/',
  github: 'https://github.com/Waldimp',
  ciudad: 'San Salvador',
  coords: '13.6929° N, 89.2182° O',
  coordsEn: '13.6929° N, 89.2182° W',
  zona: 'America/El_Salvador',
  // Si cambia el dominio, cambiarlo también en astro.config.mjs y scripts/assets.mjs.
  sitio: 'https://walter-mejia.pages.dev',
};

type T = Record<Lang, string>;

const PGR: T = { es: 'Procuraduría General de la República', en: 'Procuraduría General de la República (PGR), El Salvador' };

export const ui: Record<string, T> = {
  rol: { es: 'Full Stack Engineer · Agentes de IA', en: 'Full Stack Engineer · AI Agents' },
  disponible: { es: 'Abierto a nuevos roles', en: 'Open to new roles' },
  disponibleCorto: { es: 'Remoto · híbrido', en: 'Remote · hybrid' },
  bajar: { es: 'Desliza', en: 'Scroll' },
  idioma: { es: 'EN', en: 'ES' },
  idiomaLabel: { es: 'Read in English', en: 'Leer en español' },
  saltar: { es: 'Saltar al contenido', en: 'Skip to content' },
  trabajo: { es: 'Proyectos', en: 'Work' },
  metodo: { es: 'Cómo trabajo', en: 'How I work' },
  cifras: { es: 'En números', en: 'In numbers' },
  stack: { es: 'Herramientas', en: 'Tools' },
  trayectoria: { es: 'Experiencia', en: 'Experience' },
  educacion: { es: 'Estudios', en: 'Education' },
  contacto: { es: 'Contacto', en: 'Contact' },
  sobre: { es: 'Sobre mí', en: 'About' },
  rolLabel: { es: 'Rol', en: 'Role' },
  stackLabel: { es: 'Stack', en: 'Stack' },
  profesional: { es: 'En el trabajo', en: 'At work' },
  personal: { es: 'Otros proyectos', en: 'Other projects' },
  escribeme: { es: 'Hablemos', en: 'Let’s talk' },
  copiar: { es: 'Copiar correo', en: 'Copy email' },
  copiarCorto: { es: 'copiar', en: 'copy' },
  copiado: { es: 'Copiado', en: 'Copied' },
  cv: { es: 'Ver CV', en: 'View CV' },
  volver: { es: 'Volver arriba', en: 'Back to top' },
  colofon: {
    es: 'San Salvador',
    en: 'San Salvador',
  },
};

export const hero = {
  titular: {
    es: 'Construyo software con agentes de IA dentro.',
    en: 'I build software with AI agents inside.',
  },
  bajada: {
    es: 'Más de 5 años haciendo software con Angular, .NET y Node. Hoy también diseño sistemas de agentes con Google ADK, RAG y A2A para una institución pública, y una plataforma agéntica en la startup que cofundé.',
    en: '5+ years building software with Angular, .NET and Node. These days I also design agent systems with Google ADK, RAG and A2A for a public institution, and an agentic platform at the startup I co-founded.',
  },
};

export const sobre = {
  es: [
    'En la Procuraduría General de la República lideré desde cero el frontend de la plataforma que reemplazó varios sistemas por uno solo, construida con más de 20 micro-frontends y también trabajo en su backend en .NET.',
    'Desde 2025, al desarrollo full stack le sumé el desarrollo de agentes, diseñando sistemas de agentes de IA en Google Cloud. El más ambicioso es un orquestador para los casos laborales de la Procuraduría. Un agente escucha a la persona, el sistema enruta el caso al abogado indicado y, para cuando él lo abre, otros agentes ya le adelantaron el borrador.',
    'Además soy cofundador de OBELYSK, un laboratorio de IA y robótica. Ahí lidero el desarrollo de CLEAY, una plataforma agéntica que se moldea a cada empresa. Los agentes se encargan de las operaciones de forma autónoma y la persona orquesta y decide.',
  ],
  en: [
    'At El Salvador’s Procuraduría General de la República (PGR), I led the frontend of the platform that replaced several systems with a single one, built from scratch as 20+ micro-frontends, and I also work on its .NET backend.',
    'Since 2025 I’ve added agent development to my full-stack work, designing AI agent systems on Google Cloud. The most ambitious one is an orchestrator for the PGR’s labor cases. One agent listens to the person, the system routes the case to the right lawyer, and by the time they open it, other agents have already started the draft.',
    'I’m also a co-founder of OBELYSK, an AI and robotics lab, where I lead the development of CLEAY, an agentic platform that molds itself to each company. The agents run the operations on their own, and the person orchestrates and decides.',
  ],
};

export const datosClave: { k: T; v: T }[] = [
  { k: { es: 'Enfoque', en: 'Focus' }, v: { es: 'Agentes de IA y desarrollo full stack', en: 'AI agents and full-stack development' } },
  { k: { es: 'Experiencia', en: 'Experience' }, v: { es: 'Software desde 2021 · IA desde 2025', en: 'Software since 2021 · AI since 2025' } },
  { k: { es: 'Modalidad', en: 'Work mode' }, v: { es: 'Remoto o híbrido · GMT−6', en: 'Remote or hybrid · GMT−6' } },
  { k: { es: 'Idiomas', en: 'Languages' }, v: { es: 'Español nativo · inglés intermedio', en: 'Native Spanish · intermediate English' } },
];

// Interludio: los puntos del retrato se reorganizan en el diagrama del orquestador.
// Paso 0 se ve con el retrato; paso 1 con el sistema armado; paso 2 cuando el abogado firma.
export const interludio: { titulo: T; pasos: T[]; pie: T; etiquetas: Record<Lang, string[]> } = {
  titulo: { es: 'En lo que trabajo ahora', en: 'What I’m working on now' },
  pasos: [
    { es: 'Una persona cuenta qué le pasó en su trabajo.', en: 'Someone explains what happened at work.' },
    { es: 'Los agentes arman el caso y lo asignan al abogado.', en: 'The agents build the case and assign it to a lawyer.' },
    { es: 'El abogado revisa y decide.', en: 'The lawyer reviews it and decides.' },
  ],
  pie: { es: 'Orquestador de agentes de IA para los casos laborales de la Procuraduría General de la República.', en: 'An AI agent orchestrator for labor cases at El Salvador’s Procuraduría General de la República.' },
  etiquetas: {
    es: ['abogado', 'orquestador', 'receptor', 'demanda', 'corrección', 'apelación', 'estado'],
    en: ['lawyer', 'orchestrator', 'intake', 'drafting', 'correction', 'appeal', 'status'],
  },
};

// Fecha de la última actualización real del contenido (no la del build).
export const version = { numero: '1.6', fecha: { es: 'dic 2026', en: 'Dec 2026' } };   // en el pie solo se muestra el mes y el año

export type Proyecto = {
  id: string;
  anio: string;
  tipo: 'pro' | 'personal';
  titulo: T;
  contexto: T;
  rol: T;
  resumen: T;
  puntos: Record<Lang, string[]>;
  stack: string[];
  metrica?: { valor: string; label: T };
  leyenda: { tono: 'ac' | 'bone' | 'dim'; texto: T }[];
  notas?: { k: T; v: T }[];   // decisiones, pruebas e incidentes: el razonamiento detrás
};

export const proyectos: Proyecto[] = [
  {
    id: 'orquestador',
    anio: '2026',
    tipo: 'pro',
    titulo: { es: 'Orquestador de casos laborales', en: 'Labor case orchestrator' },
    contexto: PGR,
    rol: { es: 'Diseño y desarrollo', en: 'Design and development' },
    resumen: {
      es: 'La persona le cuenta su caso a un agente. El sistema elige qué abogado lo atiende y lo apoya con subagentes especializados en demanda, correcciones, apelación y seguimiento.',
      en: 'A person describes their case to an agent. The system picks the lawyer who will handle it and backs them with subagents specialized in claims, corrections, appeals and follow-up.',
    },
    puntos: {
      es: [
        'Orquestador y puente A2A entre agentes, con la sesión del abogado delegada por OAuth.',
        'Asignación de casos con datos de BigQuery.',
        'Tres servicios en Cloud Run, integrados en Gemini Enterprise.',
      ],
      en: [
        'Orchestrator and A2A bridge between agents, with the lawyer’s session delegated through OAuth.',
        'Case assignment driven by BigQuery data.',
        'Three Cloud Run services, integrated into Gemini Enterprise.',
      ],
    },
    stack: ['Google ADK', 'A2A', 'A2UI', 'Gemini', 'Cloud Run', 'BigQuery', 'OAuth'],
    notas: [
      { k: { es: 'Para quién', en: 'For whom' }, v: { es: 'Los abogados del área laboral. Reciben el caso con los datos y el inicio de un borrador.', en: 'Labor lawyers. They get the case with its details and the start of a draft.' } },
      { k: { es: 'Pruebas', en: 'Testing' }, v: { es: 'Bancos de pruebas automatizadas y evaluaciones de agentes construidas a partir de casos reales del área laboral.', en: 'Automated test suites and agent evaluations built from real labor cases.' } },
    ],
    leyenda: [
      { tono: 'bone', texto: { es: 'El recorrido del caso', en: 'The case’s path' } },
      { tono: 'dim', texto: { es: 'Lo que se va agregando', en: 'What gets added on the way' } },
      { tono: 'ac', texto: { es: 'La aprobación del abogado', en: 'The lawyer’s approval' } },
    ],
  },
  {
    id: 'cleay',
    anio: '2026',
    tipo: 'pro',
    titulo: { es: 'CLEAY', en: 'CLEAY' },
    contexto: { es: 'OBELYSK · laboratorio de IA y robótica', en: 'OBELYSK · AI and robotics lab' },
    rol: { es: 'Cofundador y líder técnico', en: 'Co-founder and tech lead' },
    resumen: {
      es: 'Una plataforma agéntica que se moldea a cada empresa. Los agentes ejecutan las operaciones de forma autónoma y la persona orquesta y decide.',
      en: 'An agentic platform that molds itself to each company. The agents run the operations on their own, and the person orchestrates and decides.',
    },
    puntos: {
      es: [
        'Un planificador con IA arma un plan tipado sobre el catálogo de cada empresa y el servidor lo valida antes de ejecutarlo.',
        'En el laboratorio evaluamos modelos de distintos tamaños midiendo aciertos, consumo de tokens y costo, para quedarnos con el que más rinde por cada dólar.',
        'Memoria con pgvector, manejo de datos personales y despliegues que se revierten solos si algo falla.',
        'Lidero a un equipo de tres desarrolladores.',
      ],
      en: [
        'An AI planner builds a typed plan over each company’s catalog, and the server validates it before it runs.',
        'At the lab we benchmark models of different sizes on accuracy, token usage and cost, and keep the one that delivers the most per dollar.',
        'Memory on pgvector, personal-data handling, and deployments that roll back on their own if something fails.',
        'I lead a team of three developers.',
      ],
    },
    stack: ['FastAPI', 'PostgreSQL', 'pgvector', 'Next.js', 'React 19', 'Ollama', 'Groq'],
    metrica: { valor: '92%', label: { es: 'de aciertos por turno en conversaciones largas de prueba', en: 'per-turn accuracy in long test conversations' } },
    notas: [
      { k: { es: 'Para quién', en: 'For whom' }, v: { es: 'Empresas que quieren manejar su operación conversando, sin aprender otro sistema.', en: 'Companies that want to run their operations by talking to it, without learning another system.' } },
      { k: { es: 'Un principio', en: 'One principle' }, v: { es: 'El modelo decide qué hacer y el código lo valida. Nada se ejecuta sin la aprobación de la persona.', en: 'The model decides what to do and the code validates it. Nothing runs without the person’s approval.' } },
    ],
    leyenda: [
      { tono: 'bone', texto: { es: 'Lo que pide la persona', en: 'What the person asks for' } },
      { tono: 'ac', texto: { es: 'Lo que la persona aprueba', en: 'What the person approves' } },
    ],
  },
  {
    id: 'infopgr',
    anio: '2025',
    tipo: 'pro',
    titulo: { es: 'Asistente de consultas', en: 'Information assistant' },
    contexto: PGR,
    rol: { es: 'Integración y despliegue', en: 'Integration and deployment' },
    resumen: {
      es: 'Responde dudas sobre los servicios y trámites de la Procuraduría usando sus documentos oficiales. Está dentro de SIAPP.',
      en: 'It answers questions about the PGR’s services and procedures using its official documents. It’s part of SIAPP.',
    },
    puntos: {
      es: ['Usa Vertex AI (RAG Engine y Agent Engine) y corre en Cloud Run.'],
      en: ['It uses Vertex AI (RAG Engine and Agent Engine) and runs on Cloud Run.'],
    },
    notas: [
      { k: { es: 'Optimización', en: 'Optimization' }, v: { es: 'Cuando el contexto del agente superó el millón de tokens, rediseñé cómo viaja la conversación entre el agente, el BFF, el backend en .NET y el frontend, con cambios coordinados en los cuatro repositorios.', en: 'When the agent’s context passed a million tokens, I redesigned how the conversation flows between the agent, the BFF, the .NET backend and the frontend, with coordinated changes across all four repositories.' } },
    ],
    stack: ['Vertex AI', 'RAG Engine', 'Agent Engine', 'Cloud Run', '.NET', 'Angular'],
    leyenda: [
      { tono: 'bone', texto: { es: 'Los documentos oficiales', en: 'The official documents' } },
      { tono: 'ac', texto: { es: 'El fragmento que se usa', en: 'The passage it uses' } },
      { tono: 'dim', texto: { es: 'La respuesta y su fuente', en: 'The answer and its source' } },
    ],
  },
  {
    id: 'siapp',
    anio: '2022',
    tipo: 'pro',
    titulo: { es: 'SIAPP', en: 'SIAPP' },
    contexto: PGR,
    rol: { es: 'Full stack desde el inicio, hoy líder de frontend', en: 'Full stack from day one, now frontend lead' },
    resumen: {
      es: 'El sistema interno de la Procuraduría. Trabajé en él como full stack desde que se empezó a construir y hoy lidero su frontend.',
      en: 'The PGR’s internal system. I worked on it full stack from the day it started, and today I lead its frontend.',
    },
    puntos: {
      es: [
        'Más de 20 micro-frontends en Angular, con Native Federation y Nx.',
        'En el backend en .NET hice la conexión con el registro nacional de personas, el gestor de procesos y casos, y los permisos por perfil y menú.',
        'Una app móvil en React Native, CI en GitLab y pruebas E2E con Playwright.',
      ],
      en: [
        '20+ Angular micro-frontends, with Native Federation and Nx.',
        'On the .NET backend I built the link to the national ID registry, the process and case manager, and permissions by role and menu.',
        'A React Native mobile app, GitLab CI and end-to-end tests in Playwright.',
      ],
    },
    stack: ['Angular', 'Native Federation', 'Nx', '.NET 9', 'SQL Server', 'GitLab CI'],
    metrica: { valor: '1,500+', label: { es: 'commits', en: 'commits' } },
    leyenda: [
      { tono: 'bone', texto: { es: 'La plataforma', en: 'The platform' } },
      { tono: 'ac', texto: { es: 'Uno de los módulos', en: 'One of the modules' } },
    ],
  },
  {
    id: 'bascula',
    anio: '2022',
    tipo: 'personal',
    titulo: { es: 'Sistema de control de báscula', en: 'Truck scale control system' },
    contexto: { es: 'Freelance · instalado en clientes', en: 'Freelance · installed at client sites' },
    rol: { es: 'Diseño, desarrollo y soporte', en: 'Design, development and support' },
    resumen: {
      es: 'Controla la entrada y salida de camiones. Lee el peso directo de la báscula, registra la pesada de entrada y la de salida, y calcula solo el peso neto.',
      en: 'It tracks trucks coming in and going out. It reads the weight straight from the scale, logs the inbound and outbound weighings, and works out the net weight on its own.',
    },
    puntos: {
      es: [
        'Se conecta a la báscula por puerto serial o por red, en modo continuo o bajo demanda.',
        'Integra cámaras IP con video en vivo por RTSP y una foto en cada pesada.',
        'Reportes en PDF, panel de indicadores, licencias por equipo que se activan sin internet e instalador con actualizaciones.',
      ],
      en: [
        'It connects to the scale over a serial port or the network, in continuous or on-demand mode.',
        'It integrates IP cameras with live RTSP video and a photo on every weighing.',
        'PDF reports, a dashboard, per-machine licenses that activate offline, and an installer with updates.',
      ],
    },
    stack: ['C#', '.NET Framework', 'WinForms', 'MySQL', 'SerialPort', 'RTSP'],
    leyenda: [
      { tono: 'bone', texto: { es: 'El camión sobre la báscula', en: 'The truck on the scale' } },
      { tono: 'ac', texto: { es: 'La lectura del peso', en: 'The weight reading' } },
    ],
  },
  {
    id: 'pianissimo',
    anio: '2026',
    tipo: 'personal',
    titulo: { es: 'Pianissimo', en: 'Pianissimo' },
    contexto: { es: 'Proyecto propio · beta cerrada', en: 'My own project · closed beta' },
    rol: { es: 'Diseño y desarrollo', en: 'Design and development' },
    resumen: {
      es: 'Le subes el audio de una pieza de piano, un modelo de IA la transcribe nota por nota y la app te arma un tutorial con las notas cayendo para que la practiques.',
      en: 'You upload the audio of a piano piece, an AI model transcribes it note by note, and the app builds a falling-notes tutorial so you can practice it.',
    },
    puntos: {
      es: [
        'La transcripción corre en GPU con un modelo de transcripción de piano de alta resolución.',
        'Pagos con Wompi, tareas programadas y cerca de 300 pruebas automatizadas.',
      ],
      en: [
        'Transcription runs on a GPU with a high-resolution piano transcription model.',
        'Wompi payments, scheduled jobs and close to 300 automated tests.',
      ],
    },
    stack: ['Next.js', 'Supabase', 'Python', 'Modal', 'Vercel'],
    leyenda: [
      { tono: 'bone', texto: { es: 'Las notas de la pieza', en: 'The notes of the piece' } },
      { tono: 'ac', texto: { es: 'La tecla que suena', en: 'The key being played' } },
    ],
  },
  {
    id: 'roguelite',
    anio: '2026',
    tipo: 'personal',
    titulo: { es: 'Just One More Bet', en: 'Just One More Bet' },
    contexto: { es: 'Videojuego · en equipo', en: 'Video game · team project' },
    rol: { es: 'Sistemas, interfaz y multiplataforma', en: 'Systems, UI and cross-platform' },
    resumen: {
      es: 'Un roguelite de riesgo con temática de casino, hecho en equipo con Godot 4 para Windows, Android y navegador. Cada día tienes 150 segundos y tres acciones para juntar lo que debes antes de que llegue el cobrador.',
      en: 'A casino-themed risk roguelite we made as a team in Godot 4, for Windows, Android and the browser. Each day you get 150 seconds and three actions to pay what you owe before the collector shows up.',
    },
    puntos: {
      es: [
        'Me encargué de la generación procedural de niveles, la interfaz, los controles para cada plataforma y la versión de Android.',
        'Tiene minijuegos de tragamonedas, ruleta y blackjack, y se puede jugar en itch.io.',
      ],
      en: [
        'I handled the procedural level generation, the interface, the controls for each platform and the Android build.',
        'It has slot, roulette and blackjack minigames, and you can play it on itch.io.',
      ],
    },
    stack: ['Godot 4', 'GDScript', 'Windows', 'Android', 'Web'],
    leyenda: [
      { tono: 'bone', texto: { es: 'El mapa generado', en: 'The generated map' } },
      { tono: 'ac', texto: { es: 'El jugador', en: 'The player' } },
    ],
  },
  {
    id: 'p13f',
    anio: '2026',
    tipo: 'personal',
    titulo: { es: 'Project 13F', en: 'Project 13F' },
    contexto: { es: 'Videojuego · en equipo · demo publicada', en: 'Video game · team project · demo released' },
    rol: { es: 'Jugabilidad, escenas y versión móvil', en: 'Gameplay, scenes and mobile version' },
    resumen: {
      es: 'Un juego narrativo de terror en 3D, hecho en equipo con Godot 4. Recorres lugares como una gasolinera y una iglesia mientras la historia avanza con diálogos.',
      en: 'A narrative 3D horror game we made as a team in Godot 4. You move through places like a gas station and a church while the story unfolds through dialogue.',
    },
    puntos: {
      es: [
        'Programé un sistema de diálogos reutilizable que se activa por cercanía o por interacción, con enfoque de cámara y una interfaz rediseñada.',
        'Armé escenas completas con personajes animados, puertas, llaves y objetos interactivos, y les di vida con luces que fallan, sonido y sustos sincronizados.',
        'Hice la versión móvil, con controles táctiles y joystick virtual, ajustes de rendimiento y la exportación a Android.',
      ],
      en: [
        'I wrote a reusable dialogue system, triggered by proximity or interaction, with camera focus and a redesigned interface.',
        'I built full scenes with animated characters, doors, keys and interactive objects, and brought them to life with flickering lights, sound and timed scares.',
        'I built the mobile version, with touch controls, a virtual joystick, performance tuning and the Android export.',
      ],
    },
    stack: ['Godot 4', 'GDScript', '3D', 'Android'],
    leyenda: [
      { tono: 'bone', texto: { es: 'Lo que alumbra la linterna', en: 'What the flashlight shows' } },
      { tono: 'ac', texto: { es: 'Lo que te mira', en: 'What’s watching you' } },
    ],
  },
];

export const metodo: Record<Lang, { titulo: string; texto: string }[]> = {
  es: [
    { titulo: 'Definir', texto: 'Antes de programar escribo qué tiene que hacer el sistema y qué no puede hacer.' },
    { titulo: 'Programar', texto: 'Trabajo por partes y respeto las convenciones de cada proyecto. Lo repetitivo se lo dejo a los agentes de código.' },
    { titulo: 'Revisar', texto: 'Leo el diff completo, corro el build y las pruebas, y lo pruebo en el navegador antes de subirlo.' },
    { titulo: 'Medir', texto: 'Pruebas automáticas para la lógica. Si hay un modelo de IA de por medio, lo pruebo con un grupo fijo de casos antes y después de cada cambio.' },
    { titulo: 'Entregar', texto: 'Pull requests pequeños, fáciles de revertir si algo sale mal.' },
  ],
  en: [
    { titulo: 'Define', texto: 'Before I write code, I write down what the system has to do and what it can’t do.' },
    { titulo: 'Build', texto: 'I work in small pieces and follow each project’s conventions. The repetitive parts go to coding agents.' },
    { titulo: 'Review', texto: 'I read the whole diff, run the build and the tests, and check it in the browser before it goes in.' },
    { titulo: 'Measure', texto: 'Automated tests for the logic. When there’s an AI model involved, I also run it against a fixed set of cases before and after every change.' },
    { titulo: 'Ship', texto: 'Small pull requests that are easy to revert if something goes wrong.' },
  ],
};

export const cifras: { texto: string; label: T }[] = [
  { texto: '5+', label: { es: 'años haciendo software', en: 'years making software' } },
  { texto: '20+', label: { es: 'micro-frontends en SIAPP', en: 'micro-frontends in SIAPP' } },
  { texto: '3', label: { es: 'servicios de agentes en Google Cloud', en: 'agent services on Google Cloud' } },
];

export const anios = [2021, 2022, 2023, 2024, 2025, 2026];

// IA primero: es el rol al que postula. El resto, del más reciente al más antiguo.
export const matriz: { nombre: string; grupo: T; desde: number; hasta: number }[] = [
  { nombre: 'Python · Google ADK · A2A', grupo: { es: 'Agentes', en: 'Agents' }, desde: 2025, hasta: 2026 },
  { nombre: 'Vertex AI · Gemini · RAG', grupo: { es: 'IA', en: 'AI' }, desde: 2025, hasta: 2026 },
  { nombre: 'Evals · LLM‑as‑judge · MCP', grupo: { es: 'IA', en: 'AI' }, desde: 2026, hasta: 2026 },
  { nombre: 'FastAPI · Next.js · Supabase', grupo: { es: 'Full stack', en: 'Full stack' }, desde: 2026, hasta: 2026 },
  { nombre: 'Angular · TypeScript', grupo: { es: 'Frontend', en: 'Frontend' }, desde: 2021, hasta: 2026 },
  { nombre: 'Nx · Native Federation', grupo: { es: 'Micro-frontends', en: 'Micro-frontends' }, desde: 2022, hasta: 2026 },
  { nombre: 'C# · .NET · SQL Server', grupo: { es: 'Backend', en: 'Backend' }, desde: 2022, hasta: 2026 },
  { nombre: 'Flutter · Dart', grupo: { es: 'Móvil', en: 'Mobile' }, desde: 2021, hasta: 2023 },
  { nombre: 'Node.js · MySQL', grupo: { es: 'Backend', en: 'Backend' }, desde: 2021, hasta: 2022 },
  { nombre: 'Godot · GDScript', grupo: { es: 'Juegos', en: 'Games' }, desde: 2026, hasta: 2026 },
  { nombre: 'Claude Code · Codex', grupo: { es: 'Herramientas', en: 'Tools' }, desde: 2025, hasta: 2026 },
];

// Primero los puestos actuales, luego los anteriores (cada grupo del más reciente al más antiguo).
export const experiencia: { periodo: T; titulo: T; lugar: T; logro: T }[] = [
  { periodo: { es: '2022 — hoy', en: '2022 — now' }, titulo: { es: 'Líder de frontend y desarrollo de agentes', en: 'Frontend lead, AI agents' }, lugar: PGR,
    logro: { es: 'Lidero el frontend de SIAPP y desde 2025 desarrollo agentes de IA en Google Cloud.', en: 'I lead the SIAPP frontend, and since 2025 I’ve been building AI agents on Google Cloud.' } },
  { periodo: { es: '2026 — hoy', en: '2026 — now' }, titulo: { es: 'Cofundador y líder técnico', en: 'Co-founder and tech lead' }, lugar: { es: 'OBELYSK · laboratorio de IA y robótica', en: 'OBELYSK · AI and robotics lab' },
    logro: { es: 'Lidero el desarrollo de CLEAY, la plataforma agéntica del laboratorio, con un equipo de tres desarrolladores.', en: 'I lead the development of CLEAY, the lab’s agentic platform, with a team of three developers.' } },
  { periodo: { es: '2022 — hoy', en: '2022 — now' }, titulo: { es: 'Desarrollador freelance', en: 'Freelance developer' }, lugar: { es: 'Proyectos propios · C# y .NET', en: 'Independent projects · C# and .NET' },
    logro: { es: 'Desarrollo y mantengo un sistema de control de báscula para camiones, conectado al equipo por puerto serial o por red, con cámaras, reportes e instalador.', en: 'I build and maintain a truck scale control system that connects to the hardware over a serial port or the network, with cameras, reports and an installer.' } },
  { periodo: { es: '2025 — 2026', en: '2025 — 2026' }, titulo: { es: 'Evaluador de código generado por IA', en: 'AI Training Contributor' }, lugar: { es: 'Outlier AI · remoto', en: 'Outlier AI · remote' },
    logro: { es: 'Revisaba código generado por IA en Node, React y Vue, buscando errores, fallas de seguridad y pruebas que faltaran.', en: 'I reviewed AI-generated code in Node, React and Vue, looking for bugs, security holes and missing tests.' } },
  { periodo: { es: '2021 — 2022', en: '2021 — 2022' }, titulo: { es: 'Desarrollador full stack', en: 'Full-stack developer' }, lugar: { es: 'Brothers Mechanical Inc. · EE. UU., remoto', en: 'Brothers Mechanical Inc. · USA, remote' },
    logro: { es: 'Hice los módulos de cotizaciones, inventario y facturación en Angular y Node, y empecé su app móvil en Flutter.', en: 'I built the quoting, inventory and billing modules in Angular and Node, and started their mobile app in Flutter.' } },
];

export const educacion: { periodo: T; titulo: T; lugar: T }[] = [
  { periodo: { es: '2022 — 2026', en: '2022 — 2026' }, titulo: { es: 'Ingeniería en Ciencias de la Computación', en: 'Computer Science Engineering' }, lugar: { es: 'Universidad Don Bosco · egresado, me gradúo en 2027', en: 'Universidad Don Bosco · coursework completed, graduating in 2027' } },
  { periodo: { es: '2020 — 2021', en: '2020 — 2021' }, titulo: { es: 'Técnico en Ciencias de la Computación', en: 'Technical degree in Computer Science' }, lugar: { es: 'Universidad Don Bosco · Cum Laude', en: 'Universidad Don Bosco · Cum Laude' } },
  { periodo: { es: '2018 — 2020', en: '2018 — 2020' }, titulo: { es: 'Bachillerato Técnico en Sistemas Informáticos', en: 'Technical high school diploma in Computer Systems' }, lugar: { es: 'Colegio Don Bosco', en: 'Colegio Don Bosco' } },
];
