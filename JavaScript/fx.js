(function () {
  const reduzir = matchMedia("(prefers-reduced-motion: reduce)").matches;

  const cv = document.getElementById("net");
  if (cv && !reduzir) {
    const ctx = cv.getContext("2d");
    let w, h, pts = [], mouse = { x: -999, y: -999 };

    function medir() {
      const r = cv.getBoundingClientRect();
      w = cv.width = r.width; h = cv.height = r.height;
      const qtd = Math.min(90, Math.floor(w * h / 16000));
      pts = Array.from({ length: qtd }, () => ({ x: Math.random() * w, y: Math.random() * h, vx: (Math.random() - .5) * .35, vy: (Math.random() - .5) * .35 }));
    }
    addEventListener("resize", medir);
    medir();
    cv.parentElement.addEventListener("pointermove", e => {
      const r = cv.getBoundingClientRect();
      mouse = { x: e.clientX - r.left, y: e.clientY - r.top };
    });

    (function loop() {
      const css = getComputedStyle(document.documentElement);
      const corA = css.getPropertyValue("--a").trim() || "#7c5cff";
      const corB = css.getPropertyValue("--b").trim() || "#00e5ff";
      ctx.clearRect(0, 0, w, h);

      for (const p of pts) {                     
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0 || p.x > w) p.vx *= -1;
        if (p.y < 0 || p.y > h) p.vy *= -1;
        ctx.beginPath(); ctx.arc(p.x, p.y, 1.8, 0, 7);
        ctx.fillStyle = corB; ctx.globalAlpha = .8; ctx.fill();
      }
      for (let i = 0; i < pts.length; i++) {      
        for (let j = i + 1; j < pts.length; j++) {
          const d = Math.hypot(pts[i].x - pts[j].x, pts[i].y - pts[j].y);
          if (d < 130) {
            ctx.globalAlpha = (1 - d / 130) * .35; ctx.strokeStyle = corA;
            ctx.beginPath(); ctx.moveTo(pts[i].x, pts[i].y); ctx.lineTo(pts[j].x, pts[j].y); ctx.stroke();
          }
        }
        const dm = Math.hypot(pts[i].x - mouse.x, pts[i].y - mouse.y);   
        if (dm < 170) {
          ctx.globalAlpha = (1 - dm / 170) * .6; ctx.strokeStyle = corB;
          ctx.beginPath(); ctx.moveTo(pts[i].x, pts[i].y); ctx.lineTo(mouse.x, mouse.y); ctx.stroke();
        }
      }
      requestAnimationFrame(loop);
    })();
  }


  const fx = document.getElementById("fx");
  const fc = fx.getContext("2d");
  const cores = ["#7c5cff", "#00e5ff", "#ff4fd8", "#34d399", "#feda75"];
  let parts = [], rodando = false;

  function ajustar() { fx.width = innerWidth; fx.height = innerHeight; }
  addEventListener("resize", ajustar);
  ajustar();

  function animar() {
    fc.clearRect(0, 0, fx.width, fx.height);
    parts = parts.filter(p => p.vida > 0);
    for (const p of parts) {
      p.x += p.vx; p.y += p.vy; p.vy += .18; p.vx *= .985; p.vida -= .014;
      fc.globalAlpha = Math.max(p.vida, 0); fc.fillStyle = p.cor; fc.fillRect(p.x, p.y, p.tam, p.tam);
    }
    if (parts.length) requestAnimationFrame(animar);
    else { rodando = false; fc.clearRect(0, 0, fx.width, fx.height); }
  }


  function burst(x, y, qtd, forte) {
    if (reduzir) return;
    for (let i = 0; i < qtd; i++) {
      const ang = Math.random() * 6.283;
      const vel = (forte ? 4 : 2) + Math.random() * (forte ? 8 : 4);
      parts.push({ x, y, vx: Math.cos(ang) * vel, vy: Math.sin(ang) * vel - (forte ? 4 : 0), vida: 1, cor: cores[i % 5], tam: 2 + Math.random() * 3 });
    }
    if (!rodando) { rodando = true; animar(); }
  }
  OZE.burst = burst;

  addEventListener("pointerdown", e => {
    if (!e.target.closest("input")) burst(e.clientX, e.clientY, 14, false);
  });
})();
