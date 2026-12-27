(function () {
  const lista = document.getElementById("lista");
  const itens = [...(window.SRS_LINKS || [])].sort((a, b) =>
    String(a.prazoISO || "9999-12-31").localeCompare(String(b.prazoISO || "9999-12-31"))
  );

  function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text) node.textContent = text;
    return node;
  }

  for (const item of itens) {
    const card = el("article", "card");
    card.id = item.id || "";

    const meta = el("div", "meta");
    const editoria = el("span", "editoria" + (item.cor === "#171717" ? " clara" : ""), item.editoria || "Post");
    editoria.style.background = item.cor || "#171717";
    meta.append(editoria);
    if (item.dataPost) meta.append(el("span", "data", item.dataPost));
    card.append(meta);

    card.append(el("h3", "", item.titulo || "Sem título"));
    if (item.resumo) card.append(el("p", "resumo", item.resumo));

    if (item.prazoTexto) {
      const prazo = el("p", "prazo");
      prazo.append(el("span", "", "Prazo / data"));
      prazo.append(document.createTextNode(item.prazoTexto));
      card.append(prazo);
    }

    if (Array.isArray(item.botoes) && item.botoes.length) {
      const botoes = el("div", "botoes");
      for (const botao of item.botoes) {
        if (!botao.url || !botao.rotulo) continue;
        const link = el("a", "botao " + (botao.tipo || "fonte"));
        link.href = botao.url;
        link.target = "_blank";
        link.rel = "noopener noreferrer";
        const texto = el("span", "texto");
        texto.append(el("span", "", botao.rotulo + " ↗"));
        if (botao.nota) texto.append(el("small", "", botao.nota));
        link.append(texto);
        botoes.append(link);
      }
      card.append(botoes);
    }

    if (item.fonte) {
      const fonte = el("p", "fonte-texto");
      const forte = el("strong", "", "Fonte: ");
      fonte.append(forte, document.createTextNode(item.fonte));
      card.append(fonte);
    }

    lista.append(card);
  }
})();
