(function () {
  const projetos = OZE.projetos;
  const grade = document.getElementById("projGrid");
  const filtros = document.getElementById("filters");
  const techs = ["Todos", ...new Set(projetos.flatMap(p => p.tech))];

  function mostrar(filtro) {
    grade.innerHTML = projetos
      .filter(p => filtro === "Todos" || p.tech.includes(filtro))
      .map((p, i) => `
        <a class="glass spot pcard" style="--i:${i}" href="${p.url}" target="_blank" rel="noopener">
          <div class="top"><span class="tagm">Projeto ${p.n}</span><span class="arrow">→</span></div>
          <h3>${p.titulo}</h3>
          <p>${p.desc}</p>
          <div class="chips">${p.tech.map(t => `<i>${t}</i>`).join("")}</div>
        </a>`).join("");
    filtros.querySelectorAll("button").forEach(b => b.classList.toggle("on", b.dataset.f === filtro));
  }

  filtros.innerHTML = techs.map(t => `<button data-f="${t}">${t}</button>`).join("");
  filtros.addEventListener("click", e => {
    const b = e.target.closest("button");
    if (b) mostrar(b.dataset.f);
  });
  mostrar("Todos");
})();
