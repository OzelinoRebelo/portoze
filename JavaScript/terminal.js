(function () {
  const saida = document.getElementById("out");
  const campo = document.getElementById("ti");
  const botoes = document.getElementById("cmds");
  const { links, projetos } = OZE;

  const comandos = {
    help:         () => ["Comandos disponíveis:", "  sobre · skills · projetos · certificados", "  contato · github · linkedin · instagram", "  tema · clear · party"],
    sobre:        () => ["Estudante de Ciência da Computação com foco em desenvolvimento web.", "Organizado, analítico e proativo. Experiência com dados, planilhas e dashboards."],
    skills:       () => ["HTML5 ........ 100%", "CSS3 ......... 100%", "Git/GitHub ... 60%", "Dados ........ 75%", "JavaScript ... 45% (evoluindo)", "Próximo: Node.js → APIs → Banco de dados"],
    projetos:     () => projetos.map(p => `${p.n} · ${p.titulo}  [${p.tech.join(", ")}]`),
    certificados: () => ["✔ O básico de Git e GitHub — Rocketseat (22/08/2026)", "✔ Capacita+: Construa com o Gemini — Google Cloud (25/09/2026)"],
    contato:      () => ["github.com/OzelinoRebelo", "linkedin.com/in/ozelinorebelo", "instagram.com/oze_rebeloo"],
    github:       () => { open(links.github, "_blank"); return ["Abrindo GitHub..."]; },
    linkedin:     () => { open(links.linkedin, "_blank"); return ["Abrindo LinkedIn..."]; },
    instagram:    () => { open(links.instagram, "_blank"); return ["Abrindo Instagram..."]; },
    tema:         () => { document.getElementById("theme").click(); return ["Tema alternado."]; },
    clear:        () => { saida.innerHTML = ""; return []; },
    party:        () => { OZE.burst(innerWidth / 2, innerHeight / 2, 160, true); return ["🎉 Uhuuu!"]; },
    "sudo hire ozelino": () => { OZE.burst(innerWidth / 2, innerHeight / 2, 220, true); return ["Permissão concedida ✔", "Fale comigo no LinkedIn: linkedin.com/in/ozelinorebelo"]; }
  };

  function escrever(texto, classe) {
    const d = document.createElement("div");
    d.className = "l " + (classe || "");
    d.textContent = texto;               
    saida.appendChild(d);
  }

  function executar(entrada) {
    const cmd = entrada.trim().toLowerCase();
    if (!cmd) return;
    escrever("❯ " + entrada, "u");
    const fn = comandos[cmd];
    if (fn) fn().forEach(t => escrever(t, "h"));
    else escrever(`comando não encontrado: ${cmd}. Digite help.`, "h");
    saida.scrollTop = saida.scrollHeight;
  }

  campo.addEventListener("keydown", e => {
    if (e.key === "Enter") { executar(campo.value); campo.value = ""; }
  });

  botoes.innerHTML = ["help", "sobre", "skills", "projetos", "certificados", "contato", "party"]
    .map(c => `<button data-c="${c}">${c}</button>`).join("");
  botoes.addEventListener("click", e => {
    const b = e.target.closest("button");
    if (b) executar(b.dataset.c);
  });

  escrever("Bem-vindo ao terminal do Ozelino. Digite help para começar.", "h");
})();
