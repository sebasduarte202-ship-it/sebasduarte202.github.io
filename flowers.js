/* =============================================
   flowers.js — Animación de rosas y tulipanes
   Crecimiento orgánico en canvas HTML5
   ============================================= */

(function () {
  const canvas = document.getElementById('garden');
  const ctx    = canvas.getContext('2d');

  let W, H, BASE_Y, flowers, progress, animDone, particles;

  /* ---- Configuración de flores ---- */
  function buildFlowers() {
    flowers = [
      { type:'rosa',    xFrac:0.10, color:'#c8192a', petalColor:'#e8304a', stemH:0.30 },
      { type:'tulipan', xFrac:0.24, color:'#c85078', petalColor:'#e870a2', stemH:0.27 },
      { type:'rosa',    xFrac:0.38, color:'#8b0000', petalColor:'#c8192a', stemH:0.35 },
      { type:'tulipan', xFrac:0.52, color:'#b04070', petalColor:'#d87ab0', stemH:0.29 },
      { type:'rosa',    xFrac:0.66, color:'#a0101e', petalColor:'#d8283c', stemH:0.33 },
      { type:'tulipan', xFrac:0.80, color:'#903060', petalColor:'#c04888', stemH:0.26 },
      { type:'rosa',    xFrac:0.92, color:'#b8001a', petalColor:'#dd2040', stemH:0.31 },
    ];

    // Partículas de pétalos volando
    particles = Array.from({ length: 20 }, (_, i) => ({
      xFrac: 0.05 + Math.random() * 0.9,
      yOffset: 80 + Math.random() * 120,
      speed: 0.4 + Math.random() * 0.5,
      phase: Math.random() * Math.PI * 2,
      color: Math.random() < 0.5 ? '#e8304a' : '#d878b0',
      size: 2.5 + Math.random() * 3,
      angle: Math.random() * Math.PI * 2,
    }));
  }

  function resize() {
    W      = canvas.offsetWidth;
    H      = canvas.offsetHeight;
    BASE_Y = H - 28;
    canvas.width  = W;
    canvas.height = H;
    buildFlowers();
    progress  = 0;
    animDone  = false;
  }

  /* ---- Helpers ---- */
  function easeOut(t)  { return 1 - Math.pow(1 - t, 3); }
  function easeInOut(t){ return t < 0.5 ? 4*t*t*t : 1 - Math.pow(-2*t+2,3)/2; }

  /* ---- Dibujo del tallo ---- */
  function drawStem(x, growP, stemH) {
    const topY = BASE_Y - stemH * growP;

    ctx.save();
    ctx.strokeStyle = '#1a5c28';
    ctx.lineWidth   = 3.5;
    ctx.lineCap     = 'round';
    ctx.beginPath();
    ctx.moveTo(x, BASE_Y);
    ctx.quadraticCurveTo(x + 14, BASE_Y - stemH * growP * 0.5, x, topY);
    ctx.stroke();

    // Hoja izquierda
    if (growP > 0.45) {
      const lp = easeOut((growP - 0.45) / 0.55);
      ctx.save();
      ctx.translate(x + 5, BASE_Y - stemH * 0.33 * growP);
      ctx.rotate(0.55);
      ctx.beginPath();
      ctx.ellipse(0, 0, 12 * lp, 5.5 * lp, 0, 0, Math.PI * 2);
      ctx.fillStyle = '#1e6830';
      ctx.fill();
      ctx.restore();
    }

    // Hoja derecha
    if (growP > 0.65) {
      const lp2 = easeOut((growP - 0.65) / 0.35);
      ctx.save();
      ctx.translate(x - 5, BASE_Y - stemH * 0.55 * growP);
      ctx.rotate(-0.5);
      ctx.beginPath();
      ctx.ellipse(0, 0, 10 * lp2, 4.5 * lp2, 0, 0, Math.PI * 2);
      ctx.fillStyle = '#246e38';
      ctx.fill();
      ctx.restore();
    }

    ctx.restore();
    return topY;
  }

  /* ---- Rosa ---- */
  function drawRosa(x, topY, f, p) {
    if (p <= 0) return;
    const cx = x, cy = topY;
    const maxR = Math.min(W * 0.045, 30);
    const r    = maxR * p;
    const petals = 14;

    // Sombra suave
    ctx.save();
    ctx.globalAlpha = 0.18 * p;
    ctx.beginPath();
    ctx.ellipse(cx, cy + r * 0.3, r * 1.1, r * 0.45, 0, 0, Math.PI * 2);
    ctx.fillStyle = '#000';
    ctx.fill();
    ctx.restore();

    // Pétalos exteriores
    for (let i = 0; i < petals; i++) {
      const angle = (i / petals) * Math.PI * 2;
      const px = cx + Math.cos(angle) * r * 0.52;
      const py = cy + Math.sin(angle) * r * 0.52;
      ctx.save();
      ctx.translate(px, py);
      ctx.rotate(angle);
      ctx.beginPath();
      ctx.ellipse(0, 0, r * 0.58, r * 0.33, 0, 0, Math.PI * 2);
      ctx.fillStyle = i % 2 === 0 ? f.petalColor : f.color;
      ctx.globalAlpha = 0.88 * p;
      ctx.fill();
      ctx.restore();
    }

    // Pétalos medios
    for (let i = 0; i < 8; i++) {
      const angle = (i / 8) * Math.PI * 2 + Math.PI / 8;
      const px = cx + Math.cos(angle) * r * 0.22;
      const py = cy + Math.sin(angle) * r * 0.22;
      ctx.save();
      ctx.translate(px, py);
      ctx.rotate(angle);
      ctx.beginPath();
      ctx.ellipse(0, 0, r * 0.38, r * 0.22, 0, 0, Math.PI * 2);
      ctx.fillStyle = f.color;
      ctx.globalAlpha = 0.9 * p;
      ctx.fill();
      ctx.restore();
    }

    // Centro
    ctx.save();
    ctx.beginPath();
    ctx.arc(cx, cy, r * 0.28, 0, Math.PI * 2);
    ctx.fillStyle = '#7b0010';
    ctx.globalAlpha = p;
    ctx.fill();
    // Brillo centro
    ctx.beginPath();
    ctx.arc(cx - r * 0.07, cy - r * 0.07, r * 0.1, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(255,100,100,0.45)';
    ctx.fill();
    ctx.restore();
    ctx.globalAlpha = 1;
  }

  /* ---- Tulipán ---- */
  function drawTulipan(x, topY, f, p) {
    if (p <= 0) return;
    const cx = x, cy = topY;
    const h  = Math.min(H * 0.09, 48) * p;
    const w  = Math.min(W * 0.038, 30) * p;

    ctx.save();
    ctx.globalAlpha = p;

    // Sombra
    ctx.beginPath();
    ctx.ellipse(cx, cy + h * 0.15, w * 0.8, h * 0.2, 0, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(0,0,0,0.15)';
    ctx.fill();

    // Pétalo izquierdo
    ctx.beginPath();
    ctx.moveTo(cx, cy + h * 0.12);
    ctx.bezierCurveTo(cx - w * 1.15, cy + h * 0.22, cx - w * 1.35, cy - h * 0.65, cx, cy - h);
    ctx.bezierCurveTo(cx, cy - h * 0.32, cx, cy - h * 0.1, cx, cy + h * 0.12);
    ctx.fillStyle = f.color;
    ctx.fill();

    // Pétalo derecho
    ctx.beginPath();
    ctx.moveTo(cx, cy + h * 0.12);
    ctx.bezierCurveTo(cx + w * 1.15, cy + h * 0.22, cx + w * 1.35, cy - h * 0.65, cx, cy - h);
    ctx.bezierCurveTo(cx, cy - h * 0.32, cx, cy - h * 0.1, cx, cy + h * 0.12);
    ctx.fillStyle = f.petalColor;
    ctx.fill();

    // Pétalo central
    ctx.beginPath();
    ctx.moveTo(cx, cy + h * 0.12);
    ctx.bezierCurveTo(cx - w * 0.32, cy - h * 0.08, cx - w * 0.22, cy - h * 1.08, cx, cy - h * 1.12);
    ctx.bezierCurveTo(cx + w * 0.22, cy - h * 1.08, cx + w * 0.32, cy - h * 0.08, cx, cy + h * 0.12);
    ctx.fillStyle = f.petalColor;
    ctx.globalAlpha = 0.92 * p;
    ctx.fill();

    // Destello
    ctx.beginPath();
    ctx.ellipse(cx, cy - h * 0.5, w * 0.17, h * 0.27, 0, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(255,255,255,0.18)';
    ctx.fill();

    ctx.restore();
    ctx.globalAlpha = 1;
  }

  /* ---- Suelo ---- */
  function drawGround() {
    const grd = ctx.createLinearGradient(0, BASE_Y - 8, 0, H);
    grd.addColorStop(0, '#1a0a10');
    grd.addColorStop(1, '#080407');
    ctx.fillStyle = grd;
    ctx.fillRect(0, BASE_Y - 8, W, H - (BASE_Y - 8));
  }

  /* ---- Partículas ---- */
  function drawParticles(t) {
    const visibility = Math.min(1, (t - 0.75) / 0.25);
    if (visibility <= 0) return;

    particles.forEach((p, i) => {
      const y = BASE_Y - p.yOffset - (t * 80 * p.speed * i * 0.15) % 200;
      const x = p.xFrac * W + Math.sin(t * 3 + p.phase) * 18;
      const alpha = visibility * Math.max(0, 0.6 - (y < 50 ? (50 - y) / 80 : 0));

      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.translate(x, y);
      ctx.rotate(p.angle + t * 1.5);
      ctx.beginPath();
      ctx.ellipse(0, 0, p.size, p.size * 0.55, 0, 0, Math.PI * 2);
      ctx.fillStyle = p.color;
      ctx.fill();
      ctx.restore();
    });
    ctx.globalAlpha = 1;
  }

  /* ---- Loop principal ---- */
  const STEM_FRAMES   = 160;
  const PETAL_OFFSET  = 130;
  const PETAL_FRAMES  = 75;
  const TOTAL_FRAMES  = 340;
  const OFFSET_STEP   = 20;

  function animate() {
    ctx.clearRect(0, 0, W, H);
    drawGround();

    const t = progress / TOTAL_FRAMES;

    flowers.forEach((f, i) => {
      const x      = f.xFrac * W;
      const stemH  = f.stemH * H;
      const offset = i * OFFSET_STEP;

      const stemRaw  = Math.max(0, Math.min(1, (progress - offset) / STEM_FRAMES));
      const growP    = easeOut(stemRaw);
      const topY     = drawStem(x, growP, stemH);

      const petalRaw = Math.max(0, Math.min(1, (progress - offset - PETAL_OFFSET) / PETAL_FRAMES));
      const petalP   = easeInOut(petalRaw);

      if (f.type === 'rosa')    drawRosa(x, topY, f, petalP);
      else                       drawTulipan(x, topY, f, petalP);
    });

    drawParticles(t);

    progress += 0.85;

    if (progress < TOTAL_FRAMES + 30) {
      requestAnimationFrame(animate);
    } else {
      animDone = true;
      window.dispatchEvent(new CustomEvent('flowersComplete'));
    }
  }

  window.addEventListener('resize', () => {
    resize();
    animate();
  });

  resize();
  animate();
})();
