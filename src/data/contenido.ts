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
  rol: { es: 'AI Full Stack Engineer', en: 'AI Full Stack Engineer' },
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
  cv: { es: 'Descargar CV', en: 'Download CV' },
  volver: { es: 'Volver arriba', en: 'Back to top' },
  colofon: {
    es: 'Hice este sitio en San Salvador.',
    en: 'I built this site in San Salvador.',
  },
};

export const hero = {
  titular: {
    es: 'Construyo aplicaciones web y agentes de IA, desde la interfaz hasta la nube.',
    en: 'I build web applications and AI agents, from the interface to the cloud.',
  },
  bajada: {
    es: 'Más de 5 años haciendo software con Angular, .NET y Node. Hoy también diseño agentes con Google ADK, RAG y A2A, para una institución pública y para una startup que cofundé.',
    en: '5+ years building software with Angular, .NET and Node. These days I also design agents with Google ADK, RAG and A2A, for a public institution and for a startup I co-founded.',
  },
};

export const sobre = {
  es: [
    'En la Procuraduría diseñé desde cero el frontend de SIAPP, el sistema interno que reemplazó a los programas que cada área usaba por su lado. Lo sigo liderando y también trabajo en su backend en .NET.',
    'En 2025 hice un asistente que responde consultas con los documentos oficiales de la institución. Después vino el orquestador, que reparte los casos laborales entre los abogados.',
    'Aparte, cofundé OBELYSK. Ahí llevo la parte técnica de CLEAY, una app en la que el dueño de un negocio pequeño escribe lo que necesita hacer.',
  ],
  en: [
    'At the PGR, El Salvador’s public legal aid office, I designed the frontend of SIAPP from scratch. It’s the internal system that replaced the separate programs each department used to run. I still lead it, and I also work on its .NET backend.',
    'In 2025 I built an assistant that answers questions using the office’s official documents. After that came the orchestrator, which assigns labor cases to lawyers.',
    'On the side, I co-founded OBELYSK, where I lead the technical work on CLEAY. It’s an app where small-business owners type what they need done.',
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
  titulo: { es: 'Cómo funciona el orquestador', en: 'How the orchestrator works' },
  pasos: [
    { es: 'Una persona llega con un caso laboral.', en: 'Someone comes in with a labor case.' },
    { es: 'El orquestador asigna el caso a un abogado. Cuatro agentes lo ayudan a prepararlo.', en: 'The orchestrator assigns the case to a lawyer. Four agents help prepare it.' },
    { es: 'El abogado revisa y decide.', en: 'The lawyer reviews it and decides.' },
  ],
  pie: { es: 'Lo hice para el área laboral de la Procuraduría.', en: 'I built it for the PGR’s labor department.' },
  etiquetas: {
    es: ['abogado', 'orquestador', 'receptor', 'demanda', 'corrección', 'apelación', 'estado'],
    en: ['lawyer', 'orchestrator', 'intake', 'drafting', 'correction', 'appeal', 'status'],
  },
};

// Fecha de la última actualización real del contenido (no la del build).
export const version = { numero: '1.3', fecha: { es: '4 dic 2026', en: 'Dec 4, 2026' } };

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
      es: 'La persona le cuenta su caso a un agente. El sistema elige qué abogado lo atiende y lo apoya con cuatro agentes: demanda, correcciones, apelación y seguimiento.',
      en: 'A person describes their case to an agent. The system picks the lawyer who will handle it and backs them with four agents: claim, corrections, appeal and follow-up.',
    },
    puntos: {
      es: [
        'Hice el orquestador y el puente A2A que pasa la sesión del abogado de un agente a otro, con OAuth delegado.',
        'La asignación se calcula con datos de BigQuery. Al abogado le llega un formulario de 12 preguntas ya lleno con lo que contó la persona.',
        'Son tres servicios en Cloud Run, publicados en Gemini Enterprise.',
      ],
      en: [
        'I built the orchestrator and the A2A bridge that carries the lawyer’s session from one agent to the next, with delegated OAuth.',
        'Assignment is worked out from data in BigQuery. The lawyer gets a 12-question form already filled in with what the person said.',
        'It runs as three Cloud Run services, published on Gemini Enterprise.',
      ],
    },
    stack: ['Google ADK', 'A2A', 'A2UI', 'Gemini', 'Cloud Run', 'BigQuery', 'OAuth'],
    notas: [
      { k: { es: 'Para quién', en: 'For whom' }, v: { es: 'Los abogados del área laboral. Reciben el caso con los datos y el inicio de un borrador.', en: 'Labor lawyers. They get the case with its details and the start of a draft.' } },
      { k: { es: 'Una decisión', en: 'One decision' }, v: { es: 'La asignación del abogado la programé con reglas fijas y sin modelo, porque necesitaba que fuera predecible.', en: 'I wrote the lawyer assignment as fixed rules, without a model, because it had to be predictable.' } },
      { k: { es: 'Pruebas', en: 'Testing' }, v: { es: 'Lo probé de principio a fin con unos 20 casos inventados, varios con preguntas trampa.', en: 'I tested it end to end with about 20 made-up cases, several with trick questions.' } },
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
    contexto: { es: 'OBELYSK · cofundador', en: 'OBELYSK · co-founder' },
    rol: { es: 'Cofundador y líder técnico', en: 'Co-founder and tech lead' },
    resumen: {
      es: 'El dueño de un negocio pequeño escribe en español lo que necesita hacer y la app se encarga. Rehice el motor: antes eran 44 capas de reglas y ahora un planificador con IA arma un plan que el servidor valida.',
      en: 'A small-business owner types what they need done in Spanish, and the app takes care of it. I rebuilt the engine. It used to be 44 layers of rules; now an AI planner drafts a plan and the server checks it.',
    },
    puntos: {
      es: [
        'Comparamos varios modelos y uno de 8B salió mejor que uno de 35B, y costaba mucho menos.',
        'También hice la memoria con pgvector, el manejo de datos personales y despliegues que se revierten solos si algo falla.',
        'Dirijo a un equipo de tres desarrolladores.',
      ],
      en: [
        'We compared several models. An 8B model did better than a 35B model and cost much less.',
        'I also built the memory on pgvector, the handling of personal data, and deployments that roll back automatically if something fails.',
        'I lead a team of three developers.',
      ],
    },
    stack: ['FastAPI', 'PostgreSQL', 'pgvector', 'Next.js', 'React 19', 'Ollama', 'Modal'],
    metrica: { valor: '92%', label: { es: 'de acierto con frases que el sistema no conocía', en: 'accuracy on phrases it hadn’t seen before' } },
    notas: [
      { k: { es: 'Para quién', en: 'For whom' }, v: { es: 'Dueños de negocios pequeños que no tienen tiempo de aprender otro sistema.', en: 'Small-business owners who don’t have time to learn another system.' } },
      { k: { es: 'Una decisión', en: 'One decision' }, v: { es: 'La IA nunca escribe directo en la base de datos. Todo pasa primero por el servidor y por el dueño.', en: 'The AI never writes straight to the database. Everything goes through the server and the owner first.' } },
    ],
    leyenda: [
      { tono: 'bone', texto: { es: 'Lo que escribe el dueño', en: 'What the owner types' } },
      { tono: 'ac', texto: { es: 'Lo que el dueño confirma', en: 'What the owner confirms' } },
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
      { k: { es: 'Un problema', en: 'A problem' }, v: { es: 'En un momento el contexto del agente pasó del millón de tokens. Para arreglarlo tuve que cambiar cuatro repositorios a la vez: el agente, el BFF, el backend en .NET y el frontend.', en: 'At one point the agent’s context went past a million tokens. Fixing it meant changing four repositories at once: the agent, the BFF, the .NET backend and the frontend.' } },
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
    rol: { es: 'Líder de frontend', en: 'Frontend lead' },
    resumen: {
      es: 'El sistema interno de la Procuraduría. Diseñé el frontend desde cero y sigo a cargo de él.',
      en: 'The PGR’s internal system. I designed the frontend from scratch and I’m still in charge of it.',
    },
    puntos: {
      es: [
        'Más de 20 micro-frontends en Angular, con Native Federation y Nx.',
        'Backend en .NET 9 con SQL Server, tareas en segundo plano con Hangfire y avisos en tiempo real con SignalR.',
        'Una app móvil en React Native, CI en GitLab y pruebas E2E con Playwright.',
      ],
      en: [
        '20+ Angular micro-frontends, with Native Federation and Nx.',
        'A .NET 9 backend on SQL Server, with background jobs in Hangfire and real-time notifications in SignalR.',
        'A React Native mobile app, GitLab CI and end-to-end tests in Playwright.',
      ],
    },
    stack: ['Angular', 'Native Federation', 'Nx', '.NET 9', 'SQL Server', 'GitLab CI'],
    metrica: { valor: '1,500+', label: { es: 'commits míos en el frontend', en: 'commits I’ve made to the frontend' } },
    leyenda: [
      { tono: 'bone', texto: { es: 'La plataforma', en: 'The platform' } },
      { tono: 'ac', texto: { es: 'Uno de los módulos', en: 'One of the modules' } },
    ],
  },
  {
    id: 'legallab',
    anio: '2026',
    tipo: 'personal',
    titulo: { es: 'Obelysk Legal Lab', en: 'Obelysk Legal Lab' },
    contexto: { es: 'OBELYSK · proyecto interno', en: 'OBELYSK · internal project' },
    rol: { es: 'Diseño y desarrollo', en: 'Design and development' },
    resumen: {
      es: 'Un asistente legal que corre completo en la computadora de quien lo usa, así que los documentos no salen de ahí. Cada respuesta dice de qué documento salió.',
      en: 'A legal assistant that runs entirely on the user’s own computer, so the documents never leave it. Every answer says which document it came from.',
    },
    puntos: {
      es: ['Tiene 254 pruebas automatizadas.', 'Mucho de lo que aprendí aquí lo usamos después en CLEAY.'],
      en: ['It has 254 automated tests.', 'We later reused a lot of it in CLEAY.'],
    },
    stack: ['Python', 'RAG', 'pytest', 'LLM local'],
    leyenda: [
      { tono: 'bone', texto: { es: 'El documento', en: 'The document' } },
      { tono: 'ac', texto: { es: 'La parte que se cita', en: 'The part it cites' } },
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
      es: 'Le subes la grabación de una pieza de piano y te arma un tutorial con las notas cayendo, para que la practiques.',
      en: 'You upload a recording of a piano piece and it gives you a falling-notes tutorial so you can practice it.',
    },
    puntos: {
      es: ['La transcripción la hace un modelo de machine learning en GPU.', 'Cobra con Wompi y tiene tareas programadas.'],
      en: ['A machine learning model on a GPU does the transcription.', 'It takes payments through Wompi and runs scheduled jobs.'],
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
    rol: { es: 'Sistemas e interfaz', en: 'Systems and UI' },
    resumen: {
      es: 'Un roguelite para Android que hicimos en equipo con Godot 4. Yo hice la generación de niveles, la interfaz y la versión para móvil.',
      en: 'An Android roguelite we made as a team in Godot 4. I did the level generation, the interface and the mobile version.',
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
    { titulo: 'Definir', texto: 'Antes de programar escribo qué tiene que hacer el sistema y qué no puede hacer.' },
    { titulo: 'Programar', texto: 'Trabajo por partes y respeto las convenciones de cada proyecto. Lo repetitivo se lo dejo a los agentes de código.' },
    { titulo: 'Revisar', texto: 'Leo el diff completo, corro el build y las pruebas, y lo abro en el navegador. Si no lo entiendo, no lo subo.' },
    { titulo: 'Medir', texto: 'Pruebas automáticas para la lógica. Si hay un modelo de IA de por medio, lo pruebo con un grupo fijo de casos antes y después de cada cambio.' },
    { titulo: 'Entregar', texto: 'Pull requests pequeños, fáciles de revertir si algo sale mal.' },
  ],
  en: [
    { titulo: 'Define', texto: 'Before I write code, I write down what the system has to do and what it can’t do.' },
    { titulo: 'Build', texto: 'I work in small pieces and follow each project’s conventions. The repetitive parts go to coding agents.' },
    { titulo: 'Review', texto: 'I read the whole diff, run the build and the tests, and open it in the browser. If I don’t understand it, it doesn’t go in.' },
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
  { nombre: 'Claude Code · Codex', grupo: { es: 'Herramientas', en: 'Tools' }, desde: 2026, hasta: 2026 },
];

// Primero los puestos actuales, luego los anteriores (cada grupo del más reciente al más antiguo).
export const experiencia: { periodo: T; titulo: T; lugar: T; logro: T }[] = [
  { periodo: { es: '2022 — hoy', en: '2022 — now' }, titulo: { es: 'Líder de frontend y desarrollo de agentes', en: 'Frontend lead, AI agents' }, lugar: PGR,
    logro: { es: 'Lidero el frontend de SIAPP y desde 2025 desarrollo agentes de IA en Google Cloud.', en: 'I lead the SIAPP frontend, and since 2025 I’ve been building AI agents on Google Cloud.' } },
  { periodo: { es: '2026 — hoy', en: '2026 — now' }, titulo: { es: 'Cofundador y líder técnico', en: 'Co-founder and tech lead' }, lugar: { es: 'OBELYSK · laboratorio de IA y robótica', en: 'OBELYSK · AI and robotics lab' },
    logro: { es: 'Estoy a cargo de la parte técnica de CLEAY, con un equipo de tres desarrolladores.', en: 'I’m in charge of the technical side of CLEAY, with a team of three developers.' } },
  { periodo: { es: '2025 — 2026', en: '2025 — 2026' }, titulo: { es: 'Evaluador de código generado por IA', en: 'AI Training Contributor' }, lugar: { es: 'Outlier AI · remoto', en: 'Outlier AI · remote' },
    logro: { es: 'Revisaba código generado por IA en Node, React y Vue, buscando errores, fallas de seguridad y pruebas que faltaran.', en: 'I reviewed AI-generated code in Node, React and Vue, looking for bugs, security holes and missing tests.' } },
  { periodo: { es: '2021 — 2022', en: '2021 — 2022' }, titulo: { es: 'Desarrollador full stack', en: 'Full-stack developer' }, lugar: { es: 'Brothers Mechanical Inc. · EE. UU., remoto', en: 'Brothers Mechanical Inc. · USA, remote' },
    logro: { es: 'Hice los módulos de cotizaciones, inventario y facturación en Angular y Node, y empecé su app móvil en Flutter.', en: 'I built the quoting, inventory and billing modules in Angular and Node, and started their mobile app in Flutter.' } },
];

export const educacion: { periodo: T; titulo: T; lugar: T }[] = [
  { periodo: { es: '2022 — 2026', en: '2022 — 2026' }, titulo: { es: 'Ingeniería en Ciencias de la Computación', en: 'Computer Science Engineering' }, lugar: { es: 'Universidad Don Bosco · egresado, me gradúo en 2027', en: 'Universidad Don Bosco · coursework completed, graduating in 2027' } },
  { periodo: { es: '2020 — 2021', en: '2020 — 2021' }, titulo: { es: 'Técnico en Ciencias de la Computación', en: 'Technical degree in Computer Science' }, lugar: { es: 'Universidad Don Bosco · Cum Laude', en: 'Universidad Don Bosco · Cum Laude' } },
];
