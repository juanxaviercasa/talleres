const ENGINES = {
  '5': {
    badge: 'Motor 5 · Destacado Admisión',
    formats: '9:16 · 16:9',
    title: 'Solucionario de Admisión Vivid',
    desc: 'Resuelve preguntas reales de examen (UNI, San Marcos, IEN). Si el problema combina gráfico y texto, lo reconstruye en gigante al inicio para que el alumno pause y resuelva, y luego lo acopla arriba mientras anima la solución.',
    points: [
      'Verificación matemática previa con SymPy antes de renderizar',
      'Reloj circular 3-2-1 ubicado abajo para nunca tapar el enunciado',
      'Subtítulos cinéticos y resaltado automático de la alternativa correcta',
    ],
    ai: 'Antigravity Free · GitHub Copilot Free',
    video: './assets/motor5_admision_uni.mp4',
    poster: './assets/motor5_admision_uni.jpg',
    art: './assets/art_neon_bg.jpg',
  },
  '4': {
    badge: 'Motor 4 · Mini-Documental',
    formats: '9:16 · 16:9',
    title: 'Mini-Doc Viral (Modelo Königsberg)',
    desc: 'Estructura narrativa de 9 a 11 bloques con historia real, ilustraciones 2K de Google Flow, ManimCE transparente, música CC0 con voice carving y un reto engañoso final que multiplica comentarios.',
    points: [
      '2 a 3 ejemplos variados por caso con pausas reales de absorción',
      'Mapeo fonético para que Edge TTS pronuncie nombres y términos exactos',
      'Bucle musical continuo con transiciones limpias y cierre con tu marca',
    ],
    ai: 'Antigravity Free (Google Flow + Manim + HyperFrames)',
    video: './assets/motor4_minidoc_flow.mp4',
    poster: './assets/motor4_minidoc_flow.jpg',
    art: './assets/art_globe.jpg',
  },
  '1': {
    badge: 'Motor 1 · Exactitud Simbólica',
    formats: '9:16 · 16:9',
    title: 'Pizarra Adaptativa 2.2',
    desc: 'Convierte una foto de tu cuaderno, PDF o ecuación escrita a mano en un video narrado paso a paso. El enunciado permanece fijo arriba y cada símbolo se transforma sincronizado con la voz.',
    points: [
      'Extracción desde imagen PNG/JPG/WEBP o página PDF',
      'Validación AST + SymPy para cero respuestas inventadas',
      'Medición real de cajas LaTeX para evitar texto cortado',
    ],
    ai: 'Opcional · OpenRouter :free · Gemini · Ollama',
    video: './assets/motor1_pizarra_adaptativa.mp4',
    poster: './assets/motor1_pizarra_adaptativa.jpg',
    art: './assets/art_prism.jpg',
  },
  '2': {
    badge: 'Motor 2 · Cero API Keys',
    formats: '9:16 · 16:9 · 1:1',
    title: 'ChatGPT / JSON Local',
    desc: 'La ruta más sencilla para docentes sin presupuesto de APIs. Pegas un guion.json validado desde cualquier chat gratuito y obtienes MP4, gráficas polinómicas, subtítulos SRT, portada JPG y metadatos.',
    points: [
      'Validador estricto integrado antes de renderizar',
      'Soporte de gráficas polinómicas y valor absoluto nativas',
      'Lanzable directo desde el panel visual o vía servidor MCP',
    ],
    ai: 'ChatGPT Free · Gemini Web · Ollama · Copilot Free',
    video: './assets/motor2_chatgpt_json.mp4',
    poster: './assets/motor2_chatgpt_json.jpg',
    art: './assets/art_polyhedron.jpg',
  },
  '3': {
    badge: 'Motor 3 · Plantillas Probadas',
    formats: '9:16 · 1:1 · 16:9',
    title: 'Clonador Viral (5 Plantillas)',
    desc: 'Cinco estructuras listas para parametrizar en vivo: Po-Shen Loh, M.C.D. de Olimpiada, Origen de la Fórmula General, MRU Ciencia y Binomio al Cuadrado.',
    points: [
      'Cambia los coeficientes y genera nuevos problemas en segundos',
      'Tipografía gigante pensada para pantallas de celular',
      'Copys Unicode seguros listos para pegar en TikTok y Shorts',
    ],
    ai: 'Sin IA (parámetros en vivo) o IA para adaptar nuevos temas',
    video: './assets/motor3_clonador_viral.mp4',
    poster: './assets/motor3_clonador_viral.jpg',
    art: './assets/art_spiral.jpg',
  },
  '6': {
    badge: 'Motor 6 · Lecciones de Clase',
    formats: '9:16 · 16:9',
    title: 'Micro-Clases Guiadas',
    desc: 'Perfecto para explicar un concepto de matemáticas, física o química en menos de 90 segundos a partir de una tabla simple de pasos visuales, voz y fórmula, más un reto de simulacro.',
    points: [
      'Formato limpio ideal para repaso previo al examen',
      'Estructura tabular muy fácil de editar o generar con IA',
      'Cierre con reto rápido para mantener atención hasta el final',
    ],
    ai: 'Cualquier IA gratis (llena la tabla de episodios)',
    video: './assets/motor6_microclase.mp4',
    poster: './assets/motor6_microclase.jpg',
    art: './assets/art_desk.jpg',
  },
};

const tabs = document.querySelectorAll('.engine-tab');
const vid = document.getElementById('theater-video');
const badgeEl = document.getElementById('stage-badge');
const formatsEl = document.getElementById('stage-formats');
const titleEl = document.getElementById('stage-title');
const descEl = document.getElementById('stage-desc');
const pointsEl = document.getElementById('stage-points');
const aiEl = document.getElementById('stage-ai');
const artEl = document.getElementById('stage-art');

tabs.forEach((tab) => {
  tab.addEventListener('click', () => {
    const id = tab.dataset.engine;
    const data = ENGINES[id];
    if (!data) return;

    tabs.forEach((t) => {
      t.classList.remove('is-active');
      t.setAttribute('aria-selected', 'false');
    });
    tab.classList.add('is-active');
    tab.setAttribute('aria-selected', 'true');

    badgeEl.textContent = data.badge;
    formatsEl.textContent = data.formats;
    titleEl.textContent = data.title;
    descEl.textContent = data.desc;
    aiEl.textContent = data.ai;
    pointsEl.innerHTML = data.points.map((p) => `<li>${p}</li>`).join('');
    artEl.src = data.art;

    vid.pause();
    vid.poster = data.poster;
    vid.src = data.video;
    vid.load();
  });
});

// Cursor-following spotlight effect (Aceternity / Linear signature glow)
document.querySelectorAll('.spotlight').forEach((card) => {
  card.addEventListener('pointermove', (e) => {
    const rect = card.getBoundingClientRect();
    card.style.setProperty('--mx', `${e.clientX - rect.left}px`);
    card.style.setProperty('--my', `${e.clientY - rect.top}px`);
  });
});

// Subtle scroll-triggered section reveals
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 },
);
document.querySelectorAll('.reveal').forEach((el) => revealObserver.observe(el));
