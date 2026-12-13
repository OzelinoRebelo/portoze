(function () {

  function contar(el) {
    const alvo = +el.dataset.to, t0 = performance.now();
    (function passo(t) {
      const p = Math.min((t - t0) / 1400, 1);
      el.textContent = Math.round(alvo * (1 - Math.pow(1 - p, 3))) + "%";
      if (p < 1) requestAnimationFrame(passo);
    })(t0);
  }

  const aparecer = new IntersectionObserver(entradas => entradas.forEach(e => {
    if (!e.isIntersecting) return;
    const sec = e.target;
    sec.querySelectorAll(".glass:not(.pcard)").forEach((g, i) => g.style.transitionDelay = i * 90 + "ms");
    sec.classList.add("in");
    sec.querySelectorAll(".pct").forEach(contar);
    setTimeout(() => sec.querySelectorAll(".glass").forEach(g => g.style.transitionDelay = ""), 1600);
    aparecer.unobserve(sec);
  }), { threshold: 0.1 });
  document.querySelectorAll(".reveal").forEach(el => aparecer.observe(el));


  const barra = document.getElementById("progress");
  addEventListener("scroll", () => {
    const total = document.documentElement.scrollHeight - innerHeight;
    barra.style.width = (total > 0 ? scrollY / total * 100 : 0) + "%";
  }, { passive: true });

  const spy = new IntersectionObserver(entradas => entradas.forEach(e => {
    if (!e.isIntersecting) return;
    document.querySelectorAll(".links a").forEach(a => a.classList.toggle("active", a.getAttribute("href") === "#" + e.target.id));
  }), { rootMargin: "-45% 0px -50% 0px" });
  document.querySelectorAll("main section[id]").forEach(s => spy.observe(s));


  const raiz = document.documentElement;
  try { const salvo = localStorage.getItem("tema"); if (salvo) raiz.dataset.theme = salvo; } catch (e) {}
  document.getElementById("theme").addEventListener("click", () => {
    const escuroAgora = raiz.dataset.theme ? raiz.dataset.theme === "dark" : !matchMedia("(prefers-color-scheme: light)").matches;
    raiz.dataset.theme = escuroAgora ? "light" : "dark";
    try { localStorage.setItem("tema", raiz.dataset.theme); } catch (e) {}
  });
})();
