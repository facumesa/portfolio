export const proyectosPrincipales = [
  {
    titulo: "ClosetAI",
    subtitulo: "Armario digital · Proyecto académico full stack",
    descripcion: "Aplicación web para organizar prendas, crear outfits y guardar combinaciones favoritas. Integra Google Gemini y Open-Meteo para recomendar qué ponerse según las prendas del usuario y el clima de la ciudad elegida. Las sugerencias se pueden convertir en outfits editables.",
    tags: ["React", "Redux Toolkit", "Node.js", "Express", "API REST", "MongoDB", "Cloudinary", "Gemini"].map(nombre => ({ nombre })),
    repositorios: [
      { nombre: "Frontend", url: "https://github.com/facumesa/ObligatorioFSclosetAIFront" },
      { nombre: "Backend", url: "https://github.com/facumesa/ObligatorioFSclosetAI" },
    ],
    linkDemo: "https://obligatorio-f-scloset-ai-front-5iyq.vercel.app/",
    destacado: false,
    capturas: [
      { src: "/img/ClosetAI/Login.png", alt: "Formulario de inicio de sesión de ClosetAI", title: "Acceso al armario", description: "Pantalla de entrada a las prendas y combinaciones de cada usuario." },
      { src: "/img/ClosetAI/PantallaPrincipal.png", alt: "Pantalla principal de ClosetAI", title: "Vista general del armario", description: "El panel principal reúne el resumen de prendas, outfits y clima." },
      { src: "/img/ClosetAI/RecomendacionIA.png", alt: "Recomendación de outfit en ClosetAI", title: "Qué ponerse según el clima", description: "Gemini propone una combinación con prendas del armario y el clima de la ciudad elegida." },
      { src: "/img/ClosetAI/MisOutfits.png", alt: "Listado de outfits guardados", title: "Mis outfits", description: "Espacio para consultar y organizar las combinaciones guardadas." },
    ],
  },
  {
    titulo: "StellarMinds",
    subtitulo: "Plataforma de Gestión Astronómica & AI-Assisted Assessment",
    descripcion: "Sistema web con arquitectura distribuida en capas, autenticación segura JWT, persistencia relacional con SQL Server / EF Core, contenedorizado en Docker y desplegado en la nube. Integra la API de Google Gemini para la evaluación automatizada de equipamiento astronómico.",
    tags: [
      { nombre: ".NET 10", color: "bg-purple-950/60 text-purple-300 border-purple-800/60" },
      { nombre: "C#", color: "bg-emerald-950/60 text-emerald-300 border-emerald-800/60" },
      { nombre: "Web API REST", color: "bg-blue-950/60 text-blue-300 border-blue-800/60" },
      { nombre: "EF Core / SQL", color: "bg-cyan-950/60 text-cyan-300 border-cyan-800/60" },
      { nombre: "Docker", color: "bg-sky-950/60 text-sky-300 border-sky-800/60" },
      { nombre: "Gemini API", color: "bg-amber-950/60 text-amber-300 border-amber-800/60" },
    ],
    linkGithub: "https://github.com/facumesa/api-rest-cliente-csharp",
    linkDemo: "https://stellarminds-web.onrender.com",
    destacado: false,
    notaDiseno: "La interfaz visual fue estructurada y diseñada con asistencia de IA para presentar y publicar el sistema de forma más cuidada, evitando formularios por defecto o nombres internos de clases. Esta asistencia se limitó al diseño; algunas funcionalidades todavía conservan su presentación original.",
    capturas: [
      { src: "/img/stellarminds/pagina-principal.png", alt: "Página pública de bienvenida de StellarMinds", title: "Presentación del sistema", description: "La portada resume los tres ejes de la plataforma: observaciones astronómicas, evaluación de equipamiento con Gemini y administración de préstamos." },
      { src: "/img/stellarminds/login.png", alt: "Pantalla de acceso para usuarios registrados en StellarMinds", title: "Acceso seguro", description: "Punto de entrada para usuarios registrados, conectado al sistema de autenticación y autorización de la aplicación." },
      { src: "/img/stellarminds/creacion-observacion.png", alt: "Flujo guiado para registrar una observación astronómica", title: "Planificación de observaciones", description: "Flujo que relaciona una fecha, un préstamo vigente y un objeto celeste antes de solicitar a Gemini la evaluación del equipo seleccionado." },
      { src: "/img/stellarminds/equipos-en-stock.png", alt: "Inventario y disponibilidad de equipos astronómicos", title: "Control de inventario", description: "Vista administrativa para consultar existencias y gestionar telescopios, monturas, cámaras y oculares desde un inventario centralizado." },
    ],
  },
  {
    titulo: "Batalla Naval",
    subtitulo: "Juego web · Diseño y Desarrollo de Aplicaciones",
    descripcion: "Juego web en Java y Spring Boot donde se configura una flota, se combate contra la máquina y se siguen las partidas desde una Sala de Operaciones. Aplica Strategy para alternar entre tres tácticas de disparo, State para controlar las acciones disponibles en cada fase y Observer con Server-Sent Events para actualizar las vistas entre navegadores.",
    tags: ["Java", "Spring Boot", "JavaScript", "MVP", "Strategy", "State", "Observer", "SSE"].map(nombre => ({ nombre })),
    linkGithub: "https://github.com/facumesa/DA-2026Agosto-N4B-359734",
    destacado: false,
    capturas: [
      { src: "/img/BatallaNaval/salaOperaciones.png", alt: "Sala de Operaciones de Batalla Naval", title: "Sala de Operaciones", description: "Vista con el estado de las partidas y acceso a cada batalla." },
      { src: "/img/BatallaNaval/crearBatalla.png", alt: "Formulario para crear una batalla", title: "Configurar la partida", description: "Se definen el tamaño del océano, la flota y la táctica de la máquina." },
      { src: "/img/BatallaNaval/prepararBatalla.png", alt: "Tablero de preparación de la flota", title: "Preparar la flota", description: "Antes del combate, el jugador ubica sus barcos en el tablero." },
      { src: "/img/BatallaNaval/combate.png", alt: "Tableros durante el combate naval", title: "Combate por turnos", description: "El jugador dispara sobre el océano enemigo y recibe la respuesta de la máquina." },
    ],
  },
  {
    titulo: "Sistema de Gestión de Vuelos",
    subtitulo: "Algoritmos & Tipos de Datos Abstractos de Bajo Nivel",
    descripcion: "Construcción completa desde cero de estructuras de datos dinámicas (Listas Enlazadas, Pilas y Colas) sin utilizar librerías nativas de Java. Implementa inserciones ordenadas, gestión de ciclos de vida de vuelo y validación de documentos mediante Expresiones Regulares.",
    tags: [
      { nombre: "Java", color: "bg-orange-950/60 text-orange-300 border-orange-800/60" },
      { nombre: "TADs a Mano", color: "bg-teal-950/60 text-teal-300 border-teal-800/60" },
      { nombre: "Algoritmos O(n)", color: "bg-indigo-950/60 text-indigo-300 border-indigo-800/60" },
      { nombre: "RegEx", color: "bg-rose-950/60 text-rose-300 border-rose-800/60" },
    ],
    linkGithub: "https://github.com/facumesa/javatads",
    destacado: false,
    flujo: ["Validar documento", "Registrar vuelo", "Ordenar información", "Gestionar ciclo de vida"],
  },
];

export const proyectosIA = [{
  titulo: "Proyecto DT (nombre por definir)",
  subtitulo: "Proyecto personal desarrollado con IA",
  descripcion: "Experimento personal de un modo carrera de director técnico para navegador, creado mediante prompts y asistencia intensiva de IA. Mi participación se centra en la idea, la dirección del producto, la definición de funcionalidades y las pruebas; el proyecto utiliza tecnologías y soluciones cuyo funcionamiento todavía estoy aprendiendo.",
  tags: [
    { nombre: "React 19", color: "bg-cyan-950/60 text-cyan-300 border-cyan-800/60" },
    { nombre: "TypeScript", color: "bg-blue-950/60 text-blue-300 border-blue-800/60" },
    { nombre: "Vite", color: "bg-violet-950/60 text-violet-300 border-violet-800/60" },
    { nombre: "PixiJS", color: "bg-pink-950/60 text-pink-300 border-pink-800/60" },
    { nombre: "SQLite", color: "bg-emerald-950/60 text-emerald-300 border-emerald-800/60" },
  ],
  linkShowcase: "/proyectos/proyecto-dt",
}];

export const habilidades = [
  { categoria: "Lenguajes y backend", items: ["C# / .NET 10", "Java / Spring Boot", "JavaScript", "Node.js / Express", "PHP / Laravel", "APIs REST", "Server-Sent Events (SSE)"] },
  { categoria: "Datos, servicios y despliegue", items: ["SQL Server / Entity Framework Core", "MongoDB", "Google Gemini", "Cloudinary", "Open-Meteo", "Docker", "Vercel / Render"] },
  { categoria: "Frontend y herramientas", items: ["React / Redux Toolkit", "Astro", "Tailwind CSS", "Git / GitHub", "Postman / Swagger"] },
];
