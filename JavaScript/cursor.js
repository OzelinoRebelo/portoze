(function () {
  const ring = document.getElementById("ring");
  const dot = document.getElementById("cdot");
  const raiz = document.documentElement.style;
  let x = 0, y = 0, rx = 0, ry = 0;

  addEventListener("pointermove", e => {
    if (e.pointerType !== "mouse") return;
    x = e.clientX; y = e.clientY;

    // cursor
    ring.classList.add("on"); dot.classList.add("on");
    dot.style.transform = `translate(${x}px,${y}px)`;
    ring.classList.toggle("big", !!e.target.closest("a,button,.spot,input"));

    raiz.setProperty("--px", (x / innerWidth - .5) * 2);
    raiz.setProperty("--py", (y / innerHeight - .5) * 2);


    const m = e.target.closest(".btn,.pill,.social");
    if (m) {
      const b = m.getBoundingClientRect();
      m.style.transform = `translate(${(x - b.left - b.width / 2) * .18}px,${(y - b.top - b.height / 2) * .25}px)`;
    }

    const c = e.target.closest(".spot");
    if (c) {
      const b = c.getBoundingClientRect();
      c.style.setProperty("--mx", e.clientX - b.left + "px");
      c.style.setProperty("--my", e.clientY - b.top + "px");
    }
  });

  document.addEventListener("pointerout", e => {
    const m = e.target.closest && e.target.closest(".btn,.pill,.social");
    if (m) m.style.transform = "";
  });


  (function seguir() {
    rx += (x - rx) * .18; ry += (y - ry) * .18;
    ring.style.transform = `translate(${rx}px,${ry}px)`;
    requestAnimationFrame(seguir);
  })();

  document.querySelectorAll(".tilt").forEach(el => {
    el.addEventListener("pointermove", e => {
      if (e.pointerType !== "mouse") return;
      const r = el.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width - .5, py = (e.clientY - r.top) / r.height - .5;
      el.style.transform = `perspective(900px) rotateY(${px * 9}deg) rotateX(${-py * 9}deg)`;
    });
    el.addEventListener("pointerleave", () => el.style.transform = "");
  });
})();
