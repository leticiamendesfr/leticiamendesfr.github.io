// Fundo: transações reais espalhadas (V14 × V17) que se organizam em grade ao rolar até os projetos.
(() => {
  const dados = window.FUNDO_DADOS;
  if (!dados) return;
  const root = document.documentElement;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const canvas = document.createElement('canvas');
  canvas.id = 'fundo-dados';
  canvas.setAttribute('aria-hidden', 'true');
  document.body.prepend(canvas);
  const ctx = canvas.getContext('2d');
  const n = dados.p.length / 2;
  const inicioFraude = n - dados.fraudes;
  // atraso individual para o movimento não ser em bloco
  const atraso = Array.from({ length: n }, (_, i) => ((i * 2654435761) % 1000) / 1000 * 0.35);
  let W = 0, H = 0, espalhado = [], grade = [], ultimo = -1;

  function layout() {
    const dpr = Math.min(devicePixelRatio || 1, 2);
    W = innerWidth; H = innerHeight;
    canvas.width = W * dpr; canvas.height = H * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const mx = W * 0.04, my = H * 0.08;
    espalhado = []; grade = [];
    for (let i = 0; i < n; i++) {
      espalhado.push([mx + dados.p[2 * i] / 999 * (W - 2 * mx), my + (1 - dados.p[2 * i + 1] / 999) * (H - 2 * my)]);
    }
    const s = Math.sqrt((W * H) / n);
    const cols = Math.max(1, Math.floor(W / s));
    const sx = W / cols, rows = Math.ceil(n / cols), sy = H / rows;
    for (let i = 0; i < n; i++) {
      grade.push([sx * (i % cols) + sx / 2, sy * Math.floor(i / cols) + sy / 2]);
    }
    ultimo = -1;
  }

  function progresso() {
    if (root.classList.contains('motion-off') || reduce.matches) return 1;
    const alvo = document.getElementById('projetos');
    const fim = alvo ? Math.max(1, alvo.offsetTop - H * 0.25) : H;
    return Math.min(1, Math.max(0, scrollY / fim));
  }

  const suave = t => t * t * (3 - 2 * t);

  function desenhar() {
    const t = progresso();
    if (Math.abs(t - ultimo) < 0.001) return;
    ultimo = t;
    ctx.clearRect(0, 0, W, H);
    for (let i = 0; i < n; i++) {
      const k = suave(Math.min(1, Math.max(0, (t - atraso[i]) / 0.65)));
      const a = espalhado[i], b = grade[i];
      const x = a[0] + (b[0] - a[0]) * k, y = a[1] + (b[1] - a[1]) * k;
      const fraude = i >= inicioFraude;
      ctx.fillStyle = fraude ? 'rgba(47,63,174,.7)' : 'rgba(47,63,174,.2)';
      const r = fraude ? 2.2 : 1.4;
      ctx.fillRect(x - r / 2, y - r / 2, r, r);
    }
  }

  let pendente = false;
  const agendar = () => { if (!pendente) { pendente = true; requestAnimationFrame(() => { pendente = false; desenhar(); }); } };
  addEventListener('scroll', agendar, { passive: true });
  addEventListener('resize', () => { layout(); agendar(); });
  new MutationObserver(() => { ultimo = -1; agendar(); }).observe(root, { attributes: true, attributeFilter: ['class'] });
  reduce.addEventListener?.('change', () => { ultimo = -1; agendar(); });
  layout(); desenhar();
})();
