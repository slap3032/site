window.Particles = (function () {
  var canvas, ctx, w, h, items = [], bursts = [], running = false, lastT = 0, accent = "#f6c96a";

  function resize() {
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = canvas.clientWidth;
    h = canvas.clientHeight;
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function makeParticle(fromBurst, x, y) {
    var speed = HISTORY_CONFIG.maxParticleSpeed;
    var angle = Math.random() * Math.PI * 2;
    var v = fromBurst ? (1.2 + Math.random() * 3.2) : (0.08 + Math.random() * speed);
    return {
      x: x !== undefined ? x : Math.random() * w,
      y: y !== undefined ? y : Math.random() * h,
      vx: fromBurst ? Math.cos(angle) * v : (Math.random() - 0.5) * speed * 0.5,
      vy: fromBurst ? Math.sin(angle) * v : -(0.12 + Math.random() * speed),
      r: fromBurst ? (1.5 + Math.random() * 2.8) : (0.8 + Math.random() * 2.3),
      alpha: 0.25 + Math.random() * 0.6,
      phase: Math.random() * Math.PI * 2,
      life: fromBurst ? 1 : 0
    };
  }

  function init(el) {
    canvas = el;
    ctx = canvas.getContext("2d");
    resize();
    items = [];
    for (var i = 0; i < HISTORY_CONFIG.particleCount; i++) items.push(makeParticle(false));
    window.addEventListener("resize", resize);
    running = true;
    requestAnimationFrame(loop);
  }

  function setAccent(color) { accent = color; }

  function burst() {
    var cx = w * 0.5, cy = h * 0.45;
    for (var i = 0; i < 34; i++) bursts.push(makeParticle(true, cx + (Math.random() - 0.5) * 120, cy + (Math.random() - 0.5) * 80));
  }

  function drawBackdrop(t) {
    var grd = ctx.createRadialGradient(w * 0.5 + Math.sin(t * 0.0002) * 90, h * 0.32, 20, w * 0.5, h * 0.5, Math.max(w, h) * 0.85);
    grd.addColorStop(0, "rgba(255,214,130,0.14)");
    grd.addColorStop(0.45, "rgba(90,54,116,0.10)");
    grd.addColorStop(1, "rgba(8,10,22,0.35)");
    ctx.fillStyle = grd;
    ctx.fillRect(0, 0, w, h);

    ctx.save();
    ctx.globalAlpha = 0.16;
    ctx.fillStyle = "#1b1836";
    ctx.beginPath();
    ctx.moveTo(0, h);
    for (var x = 0; x <= w; x += 24) {
      var y = h - 120 + Math.sin(x * 0.004 + t * 0.00015) * 26 + Math.sin(x * 0.011) * 14;
      ctx.lineTo(x, y);
    }
    ctx.lineTo(w, h);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  function hexRgba(hex, a) {
    var c = hex.replace("#", "");
    if (c.length === 3) c = c[0] + c[0] + c[1] + c[1] + c[2] + c[2];
    var n = parseInt(c, 16);
    return "rgba(" + ((n >> 16) & 255) + "," + ((n >> 8) & 255) + "," + (n & 255) + "," + a.toFixed(3) + ")";
  }

  function drawParticle(p, t) {
    var flicker = 0.65 + 0.35 * Math.sin(t * 0.003 + p.phase);
    var a = p.alpha * flicker * (p.life > 0 ? p.life : 1);
    if (a <= 0) return;
    var g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r * 4);
    g.addColorStop(0, "rgba(255,243,204," + a.toFixed(3) + ")");
    g.addColorStop(0.35, hexRgba(accent, a * 0.55));
    g.addColorStop(1, "rgba(255,200,110,0)");
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.r * 4, 0, Math.PI * 2);
    ctx.fill();
  }

  function loop(t) {
    if (!running) return;
    var dt = lastT ? Math.min((t - lastT) / 16.67, 3) : 1;
    lastT = t;
    ctx.clearRect(0, 0, w, h);
    drawBackdrop(t);

    for (var i = 0; i < items.length; i++) {
      var p = items[i];
      p.x += p.vx * dt + Math.sin(t * 0.0008 + p.phase) * 0.2;
      p.y += p.vy * dt;
      if (p.y < -20 || p.x < -20 || p.x > w + 20) {
        items[i] = makeParticle(false);
        items[i].y = h + 10;
      } else {
        drawParticle(p, t);
      }
    }

    for (var j = bursts.length - 1; j >= 0; j--) {
      var b = bursts[j];
      b.x += b.vx * dt;
      b.y += b.vy * dt;
      b.vy += 0.03 * dt;
      b.life -= 0.016 * dt;
      if (b.life <= 0) bursts.splice(j, 1);
      else drawParticle(b, t);
    }
    requestAnimationFrame(loop);
  }

  return { init: init, setAccent: setAccent, burst: burst };
})();
