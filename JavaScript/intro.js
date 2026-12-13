(function () {
  const reduzir = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const nome = document.getElementById("name");


  const simbolos = "!<>-_/[]{}=+*^?#01";
  function embaralhar(el) {
    const final = el.dataset.t || (el.dataset.t = el.textContent);
    let n = 0;
    clearInterval(el._t);
    el._t = setInterval(() => {
      el.textContent = final.split("").map((c, i) => i < n ? c : simbolos[Math.floor(Math.random() * simbolos.length)]).join("");
      if (++n > final.length) { clearInterval(el._t); el.textContent = final; }
    }, 45);
  }
  const embaralharNome = () => nome.querySelectorAll("[data-scramble]").forEach(embaralhar);
  nome.addEventListener("pointerenter", embaralharNome);

  const boot = document.getElementById("boot");
  const texto = document.getElementById("bootTxt");
  const linhas = [
    "> iniciando portfólio...",
    "> carregando HTML5 ........ ok",
    "> carregando CSS3 ......... ok",
    "> carregando JavaScript ... ok",
    "> bem-vindo, visitante."
  ];
  let aberto = false;
  function abrir() {
    if (aberto) return;
    aberto = true;
    boot.classList.add("off");
    embaralharNome();
  }
  boot.addEventListener("click", abrir);

  if (reduzir) { boot.classList.add("off"); aberto = true; }
  else {
    let k = 0;
    const iv = setInterval(() => {
      texto.textContent += (k ? "\n" : "") + linhas[k];
      if (++k >= linhas.length) { clearInterval(iv); setTimeout(abrir, 600); }
    }, 330);
  }

  const frases = ["interfaces modernas.", "páginas responsivas.", "dashboards com dados.", "meu caminho full stack."];
  const alvo = document.getElementById("typed");
  let f = 0, i = 0, apagando = false;
  (function digitar() {
    const t = frases[f];
    alvo.textContent = t.slice(0, i);
    if (!apagando && i === t.length) { apagando = true; return setTimeout(digitar, 1500); }
    if (apagando && i === 0) { apagando = false; f = (f + 1) % frases.length; }
    i += apagando ? -1 : 1;
    setTimeout(digitar, apagando ? 30 : 70);
  })();
})();
