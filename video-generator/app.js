/* Sistema Zénit · Interactive landing logic
 * 1. Live 3Blue1Brown-style trigonometric unit circle canvas in Hero
 * 2. Word-by-word scroll Tagline Reveal (rAF-throttled)
 * 3. Before / After interactive comparison toggle
 * 4. 6-Engine interactive studio workbench
 * 5. Live Po-Shen Loh parabola simulator -> live guion.json output
 * 6. Accessible mobile drawer + IntersectionObserver reveals
 */

// 1. Live Hero Canvas: Rotating Unit Circle + Sine/Cosine Projection
(function initUnitCircleCanvas() {
  const canvas = document.getElementById('math-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let w = 0;
  let h = 0;
  let theta = 0.65;

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = canvas.clientWidth;
    h = canvas.clientHeight;
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function draw() {
    ctx.clearRect(0, 0, w, h);
    const cx = w * 0.72;
    const cy = h * 0.50;
    const r = Math.min(w, h) * 0.30;

    // Subtle blackboard grid
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.04)';
    ctx.lineWidth = 1;
    const step = 48;
    for (let x = cx % step; x < w; x += step) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, h);
      ctx.stroke();
    }
    for (let y = cy % step; y < h; y += step) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(w, y);
      ctx.stroke();
    }

    // Axes
    ctx.strokeStyle = 'rgba(155, 155, 155, 0.25)';
    ctx.lineWidth = 1.25;
    ctx.beginPath();
    ctx.moveTo(cx - r * 1.45, cy);
    ctx.lineTo(cx + r * 1.45, cy);
    ctx.moveTo(cx, cy - r * 1.45);
    ctx.lineTo(cx, cy + r * 1.45);
    ctx.stroke();

    // Unit circle
    ctx.strokeStyle = 'rgba(88, 196, 221, 0.55)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.stroke();

    // Point on circle
    const px = cx + r * Math.cos(theta);
    const py = cy - r * Math.sin(theta);

    // Cos projection (cyan)
    ctx.strokeStyle = '#58C4DD';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.lineTo(px, cy);
    ctx.stroke();

    // Sin projection (gold)
    ctx.strokeStyle = '#F5C542';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(px, cy);
    ctx.lineTo(px, py);
    ctx.stroke();

    // Radius line
    ctx.strokeStyle = '#FFFFFF';
    ctx.lineWidth = 1.75;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.lineTo(px, py);
    ctx.stroke();

    // Sine wave trailing right
    ctx.strokeStyle = 'rgba(245, 197, 66, 0.45)';
    ctx.lineWidth = 1.75;
    ctx.beginPath();
    const waveStart = cx + r * 1.15;
    for (let dx = 0; dx < w - waveStart + 40; dx += 3) {
      const y = cy - r * Math.sin(theta - dx * 0.025);
      if (dx === 0) ctx.moveTo(waveStart + dx, y);
      else ctx.lineTo(waveStart + dx, y);
    }
    ctx.stroke();

    // Guide dot
    ctx.fillStyle = '#F5C542';
    ctx.beginPath();
    ctx.arc(px, py, 5.5, 0, Math.PI * 2);
    ctx.fill();

    if (!reduced) {
      theta += 0.0085;
      requestAnimationFrame(draw);
    }
  }

  resize();
  window.addEventListener('resize', resize);
  draw();
})();

// 2. Word-by-word Scroll Tagline Reveal (B11)
(function initTaglineReveal() {
  const el = document.getElementById('tagline-reveal');
  if (!el) return;
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduced) return;

  const words = el.textContent.trim().split(/\s+/);
  el.innerHTML = words.map((w) => `<span class="word">${w}</span>`).join(' ');
  const wordEls = Array.from(el.querySelectorAll('.word'));
  let ticking = false;

  function update() {
    ticking = false;
    const rect = el.getBoundingClientRect();
    const vh = window.innerHeight;
    const start = vh * 0.88;
    const end = vh * 0.28;
    const progress = Math.min(1, Math.max(0, (start - rect.top) / Math.max(1, start - end)));
    const litCount = Math.round(progress * wordEls.length);
    wordEls.forEach((span, idx) => {
      span.classList.toggle('is-lit', idx < litCount);
    });
  }

  window.addEventListener('scroll', () => {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(update);
    }
  }, { passive: true });
  update();
})();

// 3. Before / After Interactive Comparison Toggle
(function initComparison() {
  const board = document.getElementById('compare-board');
  const buttons = document.querySelectorAll('.cmp-btn');
  if (!board || !buttons.length) return;

  const MODES = {
    zenit: {
      pill: 'SymPy verificado · LaTeX vectorial',
      pillCls: 'cmp-pill ok',
      eqLabel: 'Ecuación cuadrática',
      eq: 'x² − 6x + 5 = 0',
      s1: 'Centro: x₀ = −(−6) / 2 = 3',
      s2: 'Producto: (3 − u)(3 + u) = 5 → u = 2',
      res: 'Raíces exactas: x₁ = 1, x₂ = 5 ✓',
      safe: 'Zona segura 9:16 libre de botones de TikTok y subtítulos',
      heading: 'Lo que ocurre con el Motor Zénit',
      points: [
        '<strong>Cálculo comprobado:</strong> SymPy valida el discriminante y las raíces antes de lanzar el render.',
        '<strong>Lectura real en celular:</strong> problemas con gráfico y texto se amplían en pantalla gigante antes de encogerse arriba.',
        '<strong>Ritmo didáctico:</strong> entre dos y tres ejemplos variados por caso con pausas para pensar y retos A/B/C/D.',
        '<strong>Cero deformaciones:</strong> los prompts de portada prohíben dibujar texto para que el título y la fórmula salgan nítidos.',
      ],
    },
    generic: {
      pill: 'Sin verificación · Texto deformado',
      pillCls: 'cmp-pill bad',
      eqLabel: 'Salida típica de IA de video',
      eq: 'x² - 6x + 5 = 0 ?',
      s1: 'Paso inventado: u² = 9 - 6 = 3',
      s2: 'Texto cortado detrás de botones',
      res: 'Respuesta falsa: x = 3 ± √3 ✕',
      safe: 'Los subtítulos tapan la fórmula y las alternativas',
      heading: 'Por qué los videos genéricos pierden credibilidad',
      points: [
        '<strong>Errores frente a tus alumnos:</strong> un signo cambiado o una raíz falsa obligan a rehacer todo el video.',
        '<strong>Problemas ilegibles:</strong> si un gráfico y su texto van pequeños desde el inicio, nadie pone pausa para resolver.',
        '<strong>Ritmo apresurado:</strong> un solo ejemplo que desaparece en dos segundos impide entender el procedimiento.',
        '<strong>Portadas con letras rotas:</strong> pedirle texto a un generador de imágenes suele deformar símbolos y exponentes.',
      ],
    },
  };

  buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const mode = btn.dataset.cmp;
      const d = MODES[mode];
      if (!d) return;
      buttons.forEach((b) => {
        b.classList.toggle('is-active', b === btn);
        b.setAttribute('aria-selected', b === btn ? 'true' : 'false');
      });
      board.dataset.mode = mode;
      const pill = document.getElementById('cmp-pill');
      pill.textContent = d.pill;
      pill.className = d.pillCls;
      document.getElementById('cmp-eq-label').textContent = d.eqLabel;
      document.getElementById('cmp-eq').textContent = d.eq;
      document.getElementById('cmp-step-1').textContent = d.s1;
      document.getElementById('cmp-step-2').textContent = d.s2;
      document.getElementById('cmp-result').textContent = d.res;
      document.getElementById('cmp-safe').textContent = d.safe;
      document.getElementById('cmp-heading').textContent = d.heading;
      document.getElementById('cmp-list').innerHTML = d.points.map((p) => `<li>${p}</li>`).join('');
    });
  });
})();

// 4. 6-Engine Studio Workbench
(function initWorkbench() {
  const ENGINES = {
    '5': {
      badge: 'Motor 5',
      ratio: '9:16 y 16:9',
      skill: 'motor-5-admision',
      title: 'Solucionario de admisión Vivid',
      desc: 'Ideal para exámenes de UNI, San Marcos o IEN. Cuando el ejercicio combina gráficos y texto, los amplía a pantalla completa al inicio para que el alumno pause y resuelva, y luego acopla el enunciado arriba mientras explica la clave.',
      features: [
        'Comprobación simbólica en Python con SymPy',
        'Reloj circular ubicado abajo sin tapar el problema',
        'Subtítulos cinéticos y marcado automático de la respuesta',
      ],
      ai: 'Antigravity Free y GitHub Copilot Free',
      video: './assets/motor5_admision_uni.mp4',
      poster: './assets/motor5_admision_uni.jpg',
    },
    '4': {
      badge: 'Motor 4',
      ratio: '9:16 y 16:9',
      skill: 'motor-4-minidoc-flow',
      title: 'Mini documental viral (Modelo Königsberg)',
      desc: 'Narrativa de nueve a once bloques con historia real, ilustraciones 2K de Google Flow, ManimCE transparente, música CC0 con voice carving y un reto final con claves A/B/C/D.',
      features: [
        'Dos a tres ejemplos variados por caso con pausas de absorción',
        'Mapeo fonético para pronunciación exacta en Edge TTS',
        'Bucle musical continuo con transiciones limpias',
      ],
      ai: 'Antigravity Free (Google Flow, Manim y HyperFrames)',
      video: './assets/motor4_minidoc_flow.mp4',
      poster: './assets/motor4_minidoc_flow.jpg',
    },
    '1': {
      badge: 'Motor 1',
      ratio: '9:16 y 16:9',
      skill: 'motor-1-pizarra',
      title: 'Pizarra adaptativa 2.2',
      desc: 'Convierte una foto de tu cuaderno, una página PDF o una ecuación en un video narrado paso a paso. El enunciado original permanece fijo mientras cada símbolo se transforma sincronizado con la voz.',
      features: [
        'Extracción desde PNG, JPG, WEBP o PDF',
        'Validación AST y SymPy sin respuestas inventadas',
        'Medición real de cajas LaTeX para evitar cortes',
      ],
      ai: 'Opcional con OpenRouter, Gemini u Ollama',
      video: './assets/motor1_pizarra_adaptativa.mp4',
      poster: './assets/motor1_pizarra_adaptativa.jpg',
    },
    '2': {
      badge: 'Motor 2',
      ratio: '9:16, 16:9 y 1:1',
      skill: 'motor-2-chatgpt-json',
      title: 'Motor ChatGPT JSON local',
      desc: 'La ruta más sencilla sin presupuesto de APIs. Pegas un guion.json validado desde cualquier chat gratuito y obtienes MP4, gráficas polinómicas, subtítulos SRT, portada JPG y metadatos.',
      features: [
        'Validador estricto integrado antes del render',
        'Gráficas polinómicas y de valor absoluto nativas',
        'Ejecutable desde el panel web o por MCP',
      ],
      ai: 'ChatGPT Free, Gemini Web, Ollama o Copilot Free',
      video: './assets/motor2_chatgpt_json.mp4',
      poster: './assets/motor2_chatgpt_json.jpg',
    },
    '3': {
      badge: 'Motor 3',
      ratio: '9:16, 1:1 y 16:9',
      skill: 'motor-3-clonador-viral',
      title: 'Clonador viral (5 plantillas)',
      desc: 'Cinco estructuras listas para parametrizar en vivo: Po Shen Loh, M.C.D. de Olimpiada, Origen de la Fórmula General, MRU Ciencia y Binomio al Cuadrado.',
      features: [
        'Cambia los coeficientes y genera nuevos problemas',
        'Tipografía calibrada para pantallas móviles',
        'Copys en Unicode seguros para TikTok y Shorts',
      ],
      ai: 'Sin IA para parámetros o IA para nuevos temas',
      video: './assets/motor3_clonador_viral.mp4',
      poster: './assets/motor3_clonador_viral.jpg',
    },
    '6': {
      badge: 'Motor 6',
      ratio: '9:16 y 16:9',
      skill: 'motor-6-microclase',
      title: 'Micro clases guiadas',
      desc: 'Pensado para explicar un concepto de matemáticas, física o química en menos de noventa segundos usando una tabla simple de pasos visuales, voz y fórmula más un reto final.',
      features: [
        'Diseño limpio ideal para repaso previo al simulacro',
        'Tabla fácil de editar o rellenar con cualquier IA',
        'Pregunta de comprobación al cierre del video',
      ],
      ai: 'Cualquier IA gratuita',
      video: './assets/motor6_microclase.mp4',
      poster: './assets/motor6_microclase.jpg',
    },
  };

  const tabs = document.querySelectorAll('.wb-tab');
  const video = document.getElementById('wb-video');
  if (!tabs.length || !video) return;

  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const data = ENGINES[tab.dataset.engine];
      if (!data) return;
      tabs.forEach((t) => {
        const active = t === tab;
        t.classList.toggle('is-active', active);
        t.setAttribute('aria-selected', active ? 'true' : 'false');
      });
      document.getElementById('wb-badge').textContent = data.badge;
      document.getElementById('wb-ratio').textContent = data.ratio;
      document.getElementById('wb-skill').textContent = data.skill;
      document.getElementById('wb-title').textContent = data.title;
      document.getElementById('wb-desc').textContent = data.desc;
      document.getElementById('wb-ai').textContent = data.ai;
      document.getElementById('wb-features').innerHTML = data.features.map((f) => `<li>${f}</li>`).join('');
      video.pause();
      video.poster = data.poster;
      video.src = data.video;
      video.load();
    });
  });
})();

// 5. Live Po-Shen Loh Parabola Simulator -> Live JSON Output
(function initMathLab() {
  const canvas = document.getElementById('parabola-canvas');
  const rangeB = document.getElementById('range-b');
  const rangeC = document.getElementById('range-c');
  const valB = document.getElementById('val-b');
  const valC = document.getElementById('val-c');
  const eqEl = document.getElementById('lab-eq');
  const rootsEl = document.getElementById('lab-roots');
  const jsonEl = document.getElementById('lab-json');
  const copyBtn = document.getElementById('copy-json-btn');
  if (!canvas || !rangeB || !rangeC) return;

  const ctx = canvas.getContext('2d');
  let latestJson = '';

  function fmtNum(n) {
    return Number.isInteger(n) ? String(n) : n.toFixed(2);
  }

  function render() {
    const b = Number(rangeB.value);
    const c = Number(rangeC.value);
    const x0 = -b / 2;
    const uSq = x0 * x0 - c;
    const real = uSq >= 0;
    const u = real ? Math.sqrt(uSq) : 0;
    const r1 = x0 - u;
    const r2 = x0 + u;

    valB.textContent = String(b);
    valC.textContent = String(c);

    const bPart = b === 0 ? '' : b > 0 ? ` + ${b}x` : ` − ${Math.abs(b)}x`;
    const cPart = c === 0 ? '' : c > 0 ? ` + ${c}` : ` − ${Math.abs(c)}`;
    eqEl.textContent = `f(x) = x²${bPart}${cPart}`;
    rootsEl.textContent = real
      ? `x₀ = ${fmtNum(x0)} · x₁ = ${fmtNum(r1)} · x₂ = ${fmtNum(r2)}`
      : `Vértice (${fmtNum(x0)}, ${fmtNum(-uSq)}) · raíces complejas`;

    // Draw coordinate grid & parabola
    const W = canvas.width;
    const H = canvas.height;
    ctx.clearRect(0, 0, W, H);
    const xMin = x0 - 6;
    const xMax = x0 + 6;
    const yMin = Math.min(-14, -uSq - 4);
    const yMax = Math.max(14, -uSq + 22);
    const toX = (x) => ((x - xMin) / (xMax - xMin)) * W;
    const toY = (y) => H - ((y - yMin) / (yMax - yMin)) * H;

    // Grid lines
    ctx.strokeStyle = 'rgba(255,255,255,0.06)';
    ctx.lineWidth = 1;
    for (let x = Math.ceil(xMin); x <= Math.floor(xMax); x += 1) {
      ctx.beginPath();
      ctx.moveTo(toX(x), 0);
      ctx.lineTo(toX(x), H);
      ctx.stroke();
    }
    for (let y = Math.ceil(yMin / 4) * 4; y <= yMax; y += 4) {
      ctx.beginPath();
      ctx.moveTo(0, toY(y));
      ctx.lineTo(W, toY(y));
      ctx.stroke();
    }

    // X and Y axes
    ctx.strokeStyle = 'rgba(155,155,155,0.5)';
    ctx.lineWidth = 1.5;
    if (yMin <= 0 && yMax >= 0) {
      ctx.beginPath();
      ctx.moveTo(0, toY(0));
      ctx.lineTo(W, toY(0));
      ctx.stroke();
    }
    if (xMin <= 0 && xMax >= 0) {
      ctx.beginPath();
      ctx.moveTo(toX(0), 0);
      ctx.lineTo(toX(0), H);
      ctx.stroke();
    }

    // Axis of symmetry
    ctx.save();
    ctx.setLineDash([6, 6]);
    ctx.strokeStyle = 'rgba(245, 197, 66, 0.55)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(toX(x0), 0);
    ctx.lineTo(toX(x0), H);
    ctx.stroke();
    ctx.restore();

    // Parabola curve
    ctx.strokeStyle = '#58C4DD';
    ctx.lineWidth = 3;
    ctx.beginPath();
    for (let i = 0; i <= 240; i += 1) {
      const x = xMin + (i / 240) * (xMax - xMin);
      const y = x * x + b * x + c;
      if (i === 0) ctx.moveTo(toX(x), toY(y));
      else ctx.lineTo(toX(x), toY(y));
    }
    ctx.stroke();

    // Vertex dot
    ctx.fillStyle = '#F5C542';
    ctx.beginPath();
    ctx.arc(toX(x0), toY(-uSq), 6, 0, Math.PI * 2);
    ctx.fill();

    // Real roots
    if (real) {
      ctx.fillStyle = '#34D399';
      [r1, r2].forEach((rVal) => {
        ctx.beginPath();
        ctx.arc(toX(rVal), toY(0), 6.5, 0, Math.PI * 2);
        ctx.fill();
      });
    }

    // Live JSON snippet matching Motor 2 schema
    const sample = {
      heading: 'Método Po Shen Loh',
      latex: `x^2${b === 0 ? '' : b > 0 ? `+${b}x` : `${b}x`}${c === 0 ? '' : c > 0 ? `+${c}` : `${c}`}=0`,
      narration: real
        ? `El eje de simetría está en ${fmtNum(x0)}. Con u igual a ${fmtNum(u)}, las raíces son ${fmtNum(r1)} y ${fmtNum(r2)}.`
        : `El eje está en ${fmtNum(x0)} y la parábola no corta al eje equis: sus raíces son complejas.`,
      graph: {
        coefficients: [c, b, 1],
        xRange: [Math.round(xMin), Math.round(xMax)],
        yRange: [Math.round(yMin), Math.round(yMax)],
      },
    };
    latestJson = JSON.stringify(sample, null, 2);
    jsonEl.textContent = latestJson;
  }

  rangeB.addEventListener('input', render);
  rangeC.addEventListener('input', render);
  copyBtn.addEventListener('click', () => {
    navigator.clipboard.writeText(latestJson).then(() => {
      copyBtn.textContent = 'Copiado ✓';
      setTimeout(() => { copyBtn.textContent = 'Copiar JSON'; }, 1800);
    });
  });
  render();
})();

// 6. Mobile full-height drawer + staggered link reveal
(function initMobileMenu() {
  const toggle = document.getElementById('nav-toggle');
  const drawer = document.getElementById('mobile-menu');
  if (!toggle || !drawer) return;
  const links = drawer.querySelectorAll('.drawer-link');

  function setOpen(open) {
    toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    if (open) {
      drawer.hidden = false;
      requestAnimationFrame(() => {
        drawer.classList.add('is-open');
        links.forEach((a, i) => {
          a.style.transitionDelay = `${Math.min(i * 60, 360)}ms`;
        });
      });
    } else {
      drawer.classList.remove('is-open');
      links.forEach((a) => { a.style.transitionDelay = '0ms'; });
      setTimeout(() => { drawer.hidden = true; }, 320);
    }
  }

  toggle.addEventListener('click', () => {
    setOpen(toggle.getAttribute('aria-expanded') !== 'true');
  });
  links.forEach((a) => a.addEventListener('click', () => setOpen(false)));
})();

// 7. Single-pass scroll reveals
(function initReveals() {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1 },
  );
  document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));
})();

/* ------------------------------------------------------------
   8. INTERACTIVE ORDER BUMPS (DYNAMIC TOTAL + WHATSAPP +51)
------------------------------------------------------------ */
(function initOrderBumps() {
  const checks = document.querySelectorAll('.bump-check');
  const totalEl = document.getElementById('offer-total-num');
  const waBtn = document.getElementById('offer-wa-btn');
  if (!checks.length || !totalEl || !waBtn) return;

  const BASE_PRICE = 97;
  const WA_PHONE = '51940713709';

  function updateOffer() {
    let total = BASE_PRICE;
    const extras = [];
    checks.forEach((cb) => {
      if (cb.checked) {
        total += Number(cb.dataset.price || 0);
        if (cb.dataset.name) extras.push(cb.dataset.name);
      }
    });

    totalEl.textContent = String(total);
    waBtn.textContent = `Reservar por WhatsApp ($${total} USD)`;

    const extraText = extras.length
      ? ` + complementos: ${extras.join(' y ')}`
      : '';
    const msg = `🎬 Hola Xavier, quiero reservar mi cupo en el Taller Video Generator${extraText} (Total: $${total} USD) 🚀`;
    waBtn.href = `https://wa.me/${WA_PHONE}?text=${encodeURIComponent(msg)}`;
  }

  checks.forEach((cb) => cb.addEventListener('change', updateOffer));
  updateOffer();
})();
