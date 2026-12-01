// Contenido del portafolio. Todo dato aquí está verificado contra el CV, LinkedIn
// y el historial de trabajo. No agregar cifras que no se puedan sostener en una entrevista.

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
  rol: { es: 'AI Full Stack Engineer', en: 'AI Full Stack Engineer' },
  disponible: { es: 'Abierto a nuevos roles', en: 'Open to new roles' },
  disponibleCorto: { es: 'Disponible', en: 'Available' },
  bajar: { es: 'Desliza', en: 'Scroll' },
  idioma: { es: 'EN', en: 'ES' },
  idiomaLabel: { es: 'Read in English', en: 'Leer en español' },
  saltar: { es: 'Saltar al contenido', en: 'Skip to content' },
  trabajo: { es: 'Proyectos', en: 'Work' },
  metodo: { es: 'Cómo trabajo', en: 'How I work' },
  cifras: { es: 'En cifras', en: 'By the numbers' },
  stack: { es: 'Herramientas', en: 'Toolkit' },
  trayectoria: { es: 'Experiencia', en: 'Experience' },
  educacion: { es: 'Formación', en: 'Education' },
  contacto: { es: 'Contacto', en: 'Contact' },
  sobre: { es: 'Sobre mí', en: 'About' },
  rolLabel: { es: 'Rol', en: 'Role' },
  stackLabel: { es: 'Stack', en: 'Stack' },
  profesional: { es: 'Profesional', en: 'Professional' },
  personal: { es: 'Personal', en: 'Personal' },
  escribeme: { es: 'Escríbeme', en: 'Get in touch' },
  copiar: { es: 'Copiar correo', en: 'Copy email' },
  copiarCorto: { es: 'copiar', en: 'copy' },
  copiado: { es: 'Copiado', en: 'Copied' },
  cv: { es: 'Descargar CV', en: 'Download CV' },
  volver: { es: 'Volver arriba', en: 'Back to top' },
  colofon: {
    es: 'Diseñado y programado por mí, en San Salvador.',
    en: 'Designed and built by me, in San Salvador.',
  },
};

export const hero = {
  titular: {
    es: 'Construyo agentes de IA que hacen el trabajo pesado y le dejan la última palabra a las personas.',
    en: 'I build AI agents that do the heavy lifting and leave the final call to people.',
  },
  bajada: {
    es: 'Cinco años construyendo software con Angular y .NET. Desde 2025, agentes de IA para casos legales y para pequeños negocios.',
    en: 'Five years building software with Angular and .NET. Since 2025, AI agents for legal cases and small businesses.',
  },
};

export const sobre = {
  es: [
    'En la Procuraduría General de la República lideré el frontend de la plataforma que reemplazó varios sistemas por uno solo. Hoy construyo ahí los agentes que reciben casos laborales y los hacen llegar al abogado correcto.',
    'Por fuera, cofundé OBELYSK, donde lidero la tecnología de CLEAY: una plataforma para manejar un negocio escribiendo en español.',
  ],
  en: [
    'At El Salvador’s Procuraduría General de la República (PGR), the public office that provides free legal representation, I led the frontend of the platform that replaced several systems with a single one. Today I build the agents there that take in labor cases and get them to the right lawyer.',
    'On the side, I co-founded OBELYSK, where I lead the technology behind CLEAY: a platform to run a business by simply writing in Spanish.',
  ],
};

export const datosClave: { k: T; v: T }[] = [
  { k: { es: 'Enfoque', en: 'Focus' }, v: { es: 'Agentes de IA y producto full stack', en: 'AI agents and full-stack product' } },
  { k: { es: 'Desde', en: 'Since' }, v: { es: '2021 en software · 2025 en IA', en: '2021 in software · 2025 in AI' } },
  { k: { es: 'Modalidad', en: 'Work mode' }, v: { es: 'Remoto o híbrido · GMT−6', en: 'Remote or hybrid · GMT−6' } },
  { k: { es: 'Idiomas', en: 'Languages' }, v: { es: 'Español nativo · inglés intermedio', en: 'Native Spanish · intermediate English' } },
];

// Interludio: los puntos del retrato se reorganizan en el diagrama del orquestador.
export const interludio: { titulo: T; pasos: T[]; pie: T; etiquetas: Record<Lang, string[]> } = {
  titulo: { es: 'De una persona a un sistema', en: 'From a person to a system' },
  pasos: [
    { es: 'Una persona.', en: 'One person.' },
    { es: 'Un sistema de agentes.', en: 'A system of agents.' },
    { es: 'Y alguien que firma al final.', en: 'And someone who signs off at the end.' },
  ],
  pie: { es: 'Así funciona el orquestador que construí para casos laborales: un agente recibe el caso, cuatro especialistas preparan el trabajo y un abogado aprueba.', en: 'This is how the orchestrator I built for labor cases works: one agent takes the case, four specialists prepare the work and a lawyer approves it.' },
  etiquetas: {
    es: ['abogado', 'orquestador', 'receptor', 'demanda', 'corrección', 'apelación', 'estado'],
    en: ['lawyer', 'orchestrator', 'intake', 'drafting', 'correction', 'appeal', 'status'],
  },
};

// Fecha de la última actualización real del contenido (no la del build).
export const version = { numero: '1.2', fecha: { es: '1 dic 2026', en: 'Dec 1, 2026' } };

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
    titulo: { es: 'Orquestador de agentes para casos laborales', en: 'Agent orchestrator for labor cases' },
    contexto: PGR,
    rol: { es: 'Diseño y construcción', en: 'Design & build' },
    resumen: {
      es: 'Cuando alguien llega con un caso laboral, un agente lo recibe, el orquestador lo asigna a un abogado y le prepara el trabajo con cuatro agentes: demanda, corrección, apelación y estado del caso. El abogado revisa y aprueba.',
      en: 'When someone brings a labor case, an agent takes it in, the orchestrator assigns it to a lawyer and prepares the work with four agents: drafting, correction, appeal and case status. The lawyer reviews and approves.',
    },
    puntos: {
      es: [
        'Diseñé el orquestador y el puente A2A que lleva la sesión del abogado de un agente a otro.',
        'Asignación de casos con BigQuery y un formulario de 12 preguntas que llega ya prellenado.',
        'Tres servicios en Cloud Run, publicados en Gemini Enterprise.',
      ],
      en: [
        'I designed the orchestrator and the A2A bridge that carries the lawyer’s session from one agent to the next.',
        'Case assignment with BigQuery and a 12-question form that arrives pre-filled.',
        'Three Cloud Run services, published on Gemini Enterprise.',
      ],
    },
    stack: ['Google ADK', 'A2A', 'A2UI', 'Gemini', 'Cloud Run', 'BigQuery', 'OAuth'],
    notas: [
      { k: { es: 'Para quién', en: 'For whom' }, v: { es: 'Abogados del área laboral: el caso les llega asignado, con la información recogida y el borrador empezado.', en: 'Labor lawyers: the case reaches them assigned, with the facts collected and the draft already started.' } },
      { k: { es: 'Decisión', en: 'Decision' }, v: { es: 'A qué abogado llega un caso no lo decide un modelo: esa parte es determinista, a propósito.', en: 'Which lawyer gets a case is not up to a model: that part is deterministic, on purpose.' } },
      { k: { es: 'Pruebas', en: 'Testing' }, v: { es: 'Unos 20 recorridos completos, de la recepción al borrador, con casos ficticios y preguntas trampa.', en: 'About 20 full runs, from intake to draft, with made-up cases and trick questions.' } },
    ],
    leyenda: [
      { tono: 'bone', texto: { es: 'Recepción, asignación, borrador y firma', en: 'Intake, assignment, draft and sign-off' } },
      { tono: 'dim', texto: { es: 'Lo que el caso va sumando', en: 'What the case picks up along the way' } },
      { tono: 'ac', texto: { es: 'El abogado aprueba', en: 'The lawyer approves' } },
    ],
  },
  {
    id: 'cleay',
    anio: '2026',
    tipo: 'pro',
    titulo: { es: 'CLEAY — maneja tu negocio escribiendo', en: 'CLEAY — run your business by writing' },
    contexto: { es: 'OBELYSK · cofundador', en: 'OBELYSK · co-founder' },
    rol: { es: 'Cofundador y líder técnico', en: 'Co-Founder & Tech Lead' },
    resumen: {
      es: 'Una plataforma para pequeños negocios: el dueño escribe lo que necesita, en español, y el sistema lo hace. Rediseñé su motor: cambié 44 capas de reglas por un planificador con IA que propone, valida y pide confirmación antes de tocar los datos.',
      en: 'A platform for small businesses: the owner writes what they need, in Spanish, and the system does it. I redesigned its engine, replacing 44 layers of rules with an AI planner that proposes, validates and asks for confirmation before touching any data.',
    },
    puntos: {
      es: [
        'Comparé modelos lado a lado: uno de 8B rindió mejor que uno de 35B, y cuesta mucho menos.',
        'Memoria sobre pgvector, protección de datos personales y despliegues con vuelta atrás automática.',
        'Lidero a un equipo de tres desarrolladores.',
      ],
      en: [
        'I compared models side by side: an 8B model outperformed a 35B one, at a much lower cost.',
        'Memory on pgvector, personal-data protection and deployments with automatic rollback.',
        'I lead a team of three developers.',
      ],
    },
    stack: ['FastAPI', 'PostgreSQL', 'pgvector', 'Next.js', 'React 19', 'Ollama', 'Modal'],
    metrica: { valor: '92%', label: { es: 'de acierto en frases que nunca había visto (antes, 71.7%)', en: 'accuracy on phrasings it had never seen (up from 71.7%)' } },
    notas: [
      { k: { es: 'Para quién', en: 'For whom' }, v: { es: 'Dueños de pymes que no quieren aprender otro sistema más.', en: 'Small-business owners who don’t want to learn yet another system.' } },
      { k: { es: 'Decisión', en: 'Decision' }, v: { es: 'La IA propone, el sistema valida y la persona confirma. Nunca escribe sola en la base de datos.', en: 'The AI proposes, the system validates and the person confirms. It never writes to the database on its own.' } },
    ],
    leyenda: [
      { tono: 'bone', texto: { es: 'Lo que escribe el dueño', en: 'What the owner writes' } },
      { tono: 'ac', texto: { es: 'La acción que el dueño confirma', en: 'The action the owner confirms' } },
    ],
  },
  {
    id: 'infopgr',
    anio: '2025',
    tipo: 'pro',
    titulo: { es: 'Asistente de consultas con IA', en: 'AI help assistant' },
    contexto: PGR,
    rol: { es: 'Integración y despliegue', en: 'Integration & deployment' },
    resumen: {
      es: 'Responde preguntas sobre servicios y trámites con base en documentos oficiales, dentro de la plataforma institucional.',
      en: 'Answers questions about services and procedures from official documents, right inside the institutional platform.',
    },
    puntos: {
      es: ['Construido sobre Vertex AI (RAG Engine y Agent Engine) y servido desde Cloud Run.'],
      en: ['Built on Vertex AI (RAG Engine and Agent Engine) and served from Cloud Run.'],
    },
    notas: [
      { k: { es: 'Incidente', en: 'Incident' }, v: { es: 'Cuando el contexto del agente se disparó por encima del millón de tokens, lo resolví coordinando cambios en cuatro repositorios a la vez.', en: 'When the agent’s context blew past one million tokens, I fixed it by coordinating changes across four repositories at once.' } },
    ],
    stack: ['Vertex AI', 'RAG Engine', 'Agent Engine', 'Cloud Run', '.NET', 'Angular'],
    leyenda: [
      { tono: 'bone', texto: { es: 'Documentos oficiales', en: 'Official documents' } },
      { tono: 'ac', texto: { es: 'La parte que responde la pregunta', en: 'The part that answers the question' } },
      { tono: 'dim', texto: { es: 'La respuesta, con su fuente', en: 'The answer, with its source' } },
    ],
  },
  {
    id: 'siapp',
    anio: '2022',
    tipo: 'pro',
    titulo: { es: 'SIAPP — una plataforma para toda la institución', en: 'SIAPP — one platform for the whole institution' },
    contexto: PGR,
    rol: { es: 'Líder de frontend', en: 'Lead Frontend Developer' },
    resumen: {
      es: 'Diseñé desde cero el frontend que juntó varios sistemas en una sola plataforma para todas las áreas de la institución. También desarrollo en su backend .NET.',
      en: 'I designed from scratch the frontend that brought several systems into one platform for every area of the institution. I also work on its .NET backend.',
    },
    puntos: {
      es: [
        'Más de 20 micro-frontends en Angular con Native Federation y Nx.',
        '.NET 9 con SQL Server, procesos en segundo plano y notificaciones en tiempo real.',
        'App móvil en React Native, CI en GitLab y pruebas de punta a punta con Playwright.',
      ],
      en: [
        '20+ Angular micro-frontends with Native Federation and Nx.',
        '.NET 9 with SQL Server, background jobs and real-time notifications.',
        'React Native mobile app, GitLab CI and end-to-end tests with Playwright.',
      ],
    },
    stack: ['Angular', 'Native Federation', 'Nx', '.NET 9', 'SQL Server', 'GitLab CI'],
    metrica: { valor: '1,500+', label: { es: 'commits propios en el frontend', en: 'of my own commits on the frontend' } },
    leyenda: [
      { tono: 'bone', texto: { es: 'Una sola plataforma', en: 'One platform' } },
      { tono: 'ac', texto: { es: 'Uno de sus más de 20 módulos', en: 'One of its 20+ modules' } },
    ],
  },
  {
    id: 'legallab',
    anio: '2026',
    tipo: 'personal',
    titulo: { es: 'Obelysk Legal Lab', en: 'Obelysk Legal Lab' },
    contexto: { es: 'OBELYSK · laboratorio', en: 'OBELYSK · lab' },
    rol: { es: 'Diseño y construcción', en: 'Design & build' },
    resumen: {
      es: 'Un asistente legal que corre completo en tu propia máquina: ningún documento sale de ella y cada respuesta viene con su fuente.',
      en: 'A legal assistant that runs entirely on your own machine: no document ever leaves it, and every answer comes with its source.',
    },
    puntos: {
      es: ['254 pruebas automatizadas desde el primer día.', 'Sirvió de base técnica para CLEAY.'],
      en: ['254 automated tests from day one.', 'It became the technical groundwork for CLEAY.'],
    },
    stack: ['Python', 'RAG', 'pytest', 'LLM local'],
    leyenda: [
      { tono: 'bone', texto: { es: 'El documento', en: 'The document' } },
      { tono: 'ac', texto: { es: 'El pasaje que se cita', en: 'The passage being cited' } },
    ],
  },
  {
    id: 'pianissimo',
    anio: '2026',
    tipo: 'personal',
    titulo: { es: 'Pianissimo', en: 'Pianissimo' },
    contexto: { es: 'Producto propio · beta cerrada', en: 'Own product · closed beta' },
    rol: { es: 'Producto completo', en: 'End-to-end product' },
    resumen: {
      es: 'Subes la grabación de una pieza de piano y te devuelve un tutorial con las notas cayendo, listo para practicar.',
      en: 'Upload a recording of a piano piece and get back a falling-notes tutorial, ready to practice.',
    },
    puntos: {
      es: ['La transcripción corre con un modelo de machine learning en GPU.', 'Cobros con Wompi y tareas programadas.'],
      en: ['Transcription runs on a machine learning model on GPU.', 'Payments with Wompi and scheduled jobs.'],
    },
    stack: ['Next.js', 'Supabase', 'Modal', 'Vercel'],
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
    rol: { es: 'Sistemas e interfaz', en: 'Systems & UI' },
    resumen: {
      es: 'Un roguelite para Android hecho en Godot 4. Me tocó la generación de niveles, la interfaz y la versión móvil.',
      en: 'An Android roguelite made in Godot 4. I built the level generation, the interface and the mobile version.',
    },
    puntos: { es: ['339 de los 580 commits del juego son míos.'], en: ['339 of the game’s 580 commits are mine.'] },
    stack: ['Godot 4', 'GDScript', 'Android'],
    leyenda: [
      { tono: 'bone', texto: { es: 'El mapa generado', en: 'The generated map' } },
      { tono: 'ac', texto: { es: 'El jugador', en: 'The player' } },
    ],
  },
];

export const metodo: Record<Lang, { titulo: string; texto: string }[]> = {
  es: [
    { titulo: 'Especificar', texto: 'Primero dejo claro qué tiene que hacer el sistema y qué no debe hacer nunca.' },
    { titulo: 'Construir', texto: 'Programo junto a agentes de código como Claude Code, con las reglas y el contexto de cada proyecto.' },
    { titulo: 'Revisar', texto: 'Nada entra sin que lo lea y lo pruebe, lo haya escrito yo o una IA.' },
    { titulo: 'Medir', texto: 'Si hay IA de por medio, la mido antes y después de cada cambio.' },
    { titulo: 'Entregar', texto: 'Cambios pequeños, fáciles de desplegar y de revertir. Lo definitivo lo aprueba una persona.' },
  ],
  en: [
    { titulo: 'Specify', texto: 'First I make clear what the system has to do, and what it must never do.' },
    { titulo: 'Build', texto: 'I code alongside agents like Claude Code, with each project’s rules and context.' },
    { titulo: 'Review', texto: 'Nothing gets in without me reading and testing it, whether I wrote it or an AI did.' },
    { titulo: 'Measure', texto: 'If there’s AI involved, I measure it before and after every change.' },
    { titulo: 'Ship', texto: 'Small changes, easy to deploy and easy to roll back. A person approves anything final.' },
  ],
};

export const cifras: { texto: string; label: T }[] = [
  { texto: '5+', label: { es: 'años construyendo software', en: 'years building software' } },
  { texto: '20+', label: { es: 'micro-frontends en una sola plataforma', en: 'micro-frontends in a single platform' } },
  { texto: '3', label: { es: 'servicios de agentes de IA en Google Cloud', en: 'AI agent services on Google Cloud' } },
];

export const anios = [2021, 2022, 2023, 2024, 2025, 2026];

// IA primero: es el rol al que postula. El resto, del más reciente al más antiguo.
export const matriz: { nombre: string; grupo: T; desde: number; hasta: number }[] = [
  { nombre: 'Python · Google ADK · A2A', grupo: { es: 'Agentes', en: 'Agents' }, desde: 2025, hasta: 2026 },
  { nombre: 'Vertex AI · Gemini · RAG', grupo: { es: 'IA', en: 'AI' }, desde: 2025, hasta: 2026 },
  { nombre: 'Evals · LLM‑as‑judge · MCP', grupo: { es: 'IA', en: 'AI' }, desde: 2026, hasta: 2026 },
  { nombre: 'Claude Code · Codex', grupo: { es: 'Desarrollo agéntico', en: 'Agentic dev' }, desde: 2026, hasta: 2026 },
  { nombre: 'FastAPI · Next.js · Supabase', grupo: { es: 'Full stack', en: 'Full stack' }, desde: 2026, hasta: 2026 },
  { nombre: 'Angular · TypeScript', grupo: { es: 'Frontend', en: 'Frontend' }, desde: 2021, hasta: 2026 },
  { nombre: 'Nx · Native Federation', grupo: { es: 'Micro-frontends', en: 'Micro-frontends' }, desde: 2022, hasta: 2026 },
  { nombre: 'C# · .NET · SQL Server', grupo: { es: 'Backend', en: 'Backend' }, desde: 2022, hasta: 2026 },
  { nombre: 'Flutter · Dart', grupo: { es: 'Móvil', en: 'Mobile' }, desde: 2021, hasta: 2023 },
  { nombre: 'Node.js · MySQL', grupo: { es: 'Backend', en: 'Backend' }, desde: 2021, hasta: 2022 },
  { nombre: 'Godot · GDScript', grupo: { es: 'Juegos', en: 'Games' }, desde: 2026, hasta: 2026 },
];

// Primero los puestos actuales, luego los anteriores (cada grupo del más reciente al más antiguo).
export const experiencia: { periodo: T; titulo: T; lugar: T; logro: T }[] = [
  { periodo: { es: '2026 — hoy', en: '2026 — now' }, titulo: { es: 'Cofundador y líder técnico', en: 'Co-Founder & Tech Lead' }, lugar: { es: 'OBELYSK · laboratorio de IA y robótica', en: 'OBELYSK · AI & robotics lab' },
    logro: { es: 'Dirijo la tecnología de CLEAY y a un equipo de tres desarrolladores.', en: 'I lead CLEAY’s technology and a team of three developers.' } },
  { periodo: { es: '2022 — hoy', en: '2022 — now' }, titulo: { es: 'Líder de frontend y agentes de IA', en: 'Lead Frontend Developer & AI agents' }, lugar: PGR,
    logro: { es: 'Plataforma de más de 20 micro-frontends y, desde 2025, agentes desplegados en Cloud Run y publicados en Gemini Enterprise.', en: 'A platform of 20+ micro-frontends and, since 2025, agents deployed on Cloud Run and published on Gemini Enterprise.' } },
  { periodo: { es: '2025 — 2026', en: '2025 — 2026' }, titulo: { es: 'Evaluador de código generado por IA', en: 'AI Training Contributor' }, lugar: { es: 'Outlier AI · remoto', en: 'Outlier AI · remote' },
    logro: { es: 'Evalué y corregí código generado por IA: requisitos, bugs, seguridad y pruebas.', en: 'Evaluated and corrected AI-generated code: requirements, bugs, security and tests.' } },
  { periodo: { es: '2021 — 2022', en: '2021 — 2022' }, titulo: { es: 'Desarrollador full stack', en: 'Full Stack Developer' }, lugar: { es: 'Brothers Mechanical Inc. · EE. UU., remoto', en: 'Brothers Mechanical Inc. · USA, remote' },
    logro: { es: 'Módulos de cotización, inventario y facturación en Angular y Node; inicié su app móvil en Flutter.', en: 'Quoting, inventory and billing modules in Angular and Node; started its mobile app in Flutter.' } },
];

export const educacion: { periodo: T; titulo: T; lugar: T }[] = [
  { periodo: { es: '2022 — 2026', en: '2022 — 2026' }, titulo: { es: 'Ingeniería en Ciencias de la Computación', en: 'B.S. in Computer Science Engineering' }, lugar: { es: 'Universidad Don Bosco · plan completo, título en 2027', en: 'Universidad Don Bosco · coursework complete, degree in 2027' } },
  { periodo: { es: '2020 — 2021', en: '2020 — 2021' }, titulo: { es: 'Técnico en Ciencias de la Computación', en: 'Computer Science Technician' }, lugar: { es: 'Universidad Don Bosco · Cum Laude', en: 'Universidad Don Bosco · Cum Laude' } },
];
