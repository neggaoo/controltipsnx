const PROSTAKE = "https://prostakemanager.com/";
const ehProstake = (url) => /^https:\/\/([a-z0-9-]+\.)*prostakemanager\.com\//i.test(url ?? "") || /^http:\/\/prostake\.localhost:/.test(url ?? "");
export function valorNoTexto(texto) {
  const m = /(^|[^\d.,])([-−–]?)\s?(?:R\$|US\$|\$)?\s?([-−–]?)\s?(\d{1,3}(?:\.\d{3})+,\d{2}|\d{1,3}(?:,\d{3})+\.\d{2}|\d+,\d{2}|\d+\.\d{2})(?![\d.,]\d|\d|\s?%)/.exec(texto);
  if (!m) return null;
  const n = m[4].lastIndexOf(",") > m[4].lastIndexOf(".") ? m[4].replaceAll(".", "").replace(",", ".") : m[4].replaceAll(",", "");
  return (m[2] || m[3] ? -1 : 1) * Number(n);
}
const LENDO = "Lendo as planilhas da sua conta… (até 45 s)";
const br = (v) => v.toLocaleString("pt-BR", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
export function criar(j) {
  const { st, el } = j;
  const a = { pronto: false, base: "", banco: "", salvando: false, planilhas: [], estado: null, ocupado: null, lucro: "", candidatos: [] };
  const texto = (t, estilo = "") => el("p", { class: "dica", style: `margin:0 0 8px;font-size:13px;line-height:1.5;${estilo}`, text: t });
  const campo = (id, rotulo, valorAtual, mudar, aoEnter) => el("div", { class: "campo" }, el("label", { for: id, text: rotulo }), el("input", { id, class: "inp", inputmode: "decimal", placeholder: "0,00", value: valorAtual, oninput: (e) => mudar(e.target.value), onkeydown: (e) => e.key === "Enter" && aoEnter ? aoEnter() : null }));
  async function carregar() {
    const l = await chrome.storage.local.get(["amigosPronto", "amigosPasso", "amigosDeteccao", "amigosPlanilhas", "planilhasDesmarcadas"]);
    a.pronto = l.amigosPronto === true;
    a.planilhas = Array.isArray(l.amigosPlanilhas) ? l.amigosPlanilhas : [];
    a.desmarcadas = Array.isArray(l.planilhasDesmarcadas) ? l.planilhasDesmarcadas : [];
    a.passo = l.amigosPasso ?? null;
    verDeteccao(l.amigosDeteccao);
    if (!a.pronto) st.tela = "inicio";
    else if (a.passo) {
      st.tela = a.passo;
      if (a.passo === "planilhas") lerEstado();
    }
  }
  function verDeteccao(d) {
    a.ocupado = d?.estado === "lendo" && Date.now() - d.em < 9e4 ? LENDO : null;
    if (d?.estado === "erro") st.msg = { texto: d.erro, ok: false };
  }
  chrome.storage.onChanged.addListener((m, area) => {
    if (area !== "local" || !(m.amigosDeteccao || m.amigosPlanilhas)) return;
    if (m.amigosPlanilhas) a.planilhas = m.amigosPlanilhas.newValue ?? [];
    if (m.amigosDeteccao) verDeteccao(m.amigosDeteccao.newValue);
    if (st.tela === "planilhas") lerEstado();
  });
  async function irPara(passo2) {
    a.passo = passo2;
    await chrome.storage.local.set({ amigosPasso: passo2 });
    st.tela = passo2 ?? "principal";
    st.msg = null;
    j.render();
    if (passo2 === "planilhas") lerEstado();
  }
  async function lerEstado() {
    a.estado = await j.api("/api/amigos/estado").catch(() => null);
    j.render();
  }
  async function comecar() {
    if (a.salvando) return;
    const base = j.lerValorBr(a.base);
    const banco = j.lerValorBr(a.banco);
    if (base == null || base <= 0) return j.aviso("Digite a banca base, ex.: 5.000");
    if (banco == null || banco < 0) return j.aviso("Digite o saldo do banco (pode ser 0), ex.: 1.250,00");
    a.salvando = true;
    try {
      await j.api("/api/config", { method: "PATCH", body: JSON.stringify({ bancaBase: base, saldoBanco: banco }) });
      await chrome.storage.local.set({ amigosPronto: true });
      a.pronto = true;
      await j.carregarPainel();
      await irPara("planilhas");
    } catch (e) {
      j.aviso(e.message);
    } finally {
      a.salvando = false;
      j.render();
    }
  }
  const telaInicio = () => [el("div", { class: "top" }, el("div", { class: "marca" }, "Banca", el("i", { text: "." }))), j.caixaMsg(), el("div", { class: "sec", id: "amigos-inicio" }, el("h2", { style: "font-size:17px;margin:6px 0 8px", text: "Vamos começar" }), texto("Só estas duas coisas você digita. O resto a extensão lê sozinha das suas casas. Tudo fica neste navegador.")), campo("ini-base", "Banca base (R$): quanto você começa todo mês", a.base, (v) => a.base = v), campo("ini-banco", "Saldo do banco agora (R$)", a.banco, (v) => a.banco = v, comecar), el("div", { class: "sec" }, el("button", { class: "btn prim", id: "ini-comecar", onclick: comecar }, "Começar"), el("div", { class: "dica", style: "text-align:center;margin-top:8px" }, el("button", { class: "lk", id: "ini-restaurar", text: "Já tenho uma cópia de segurança", onclick: () => j.abrir("#copia") }), el("div", { id: "ini-copia-dica", style: "margin-top:6px", text: "Já usou a Banca? A cópia automática fica na pasta Downloads, no arquivo banca-copia.json (vale também em outro computador)." })))];
  const passo = (n, titulo, ...linhas) => el("div", { class: "casa", style: "margin:0 10px 8px" }, el("div", { style: "display:flex;gap:10px" }, el("b", { style: "color:var(--primary)", text: String(n) }), el("div", {}, el("b", { text: titulo }), ...linhas.map((l) => el("div", { style: "color:var(--mfg);font-size:12.5px;margin-top:3px", text: l })))));
  const telaTutorial = () => [a.passo ? el("div", { class: "top" }, el("div", { class: "marca" }, "Banca", el("i", { text: "." }))) : j.voltar("Tutorial"), passo(1, "Suas casas", "Entre logado na casa, abra Apostas (Minhas apostas), clique no ícone da extensão e em Adicionar casa. Confira a moeda e toque em Salvar casa.", "Só depois de salvar: na mesma casa, abra Transações (ou Histórico), clique no ícone e em Adicionar esta página.", "Se o saldo não aparece nessas páginas, abra a carteira ou a conta e adicione também.", "Endereço exato de cada página, casa por casa: veja o TUTORIAL.md do GitHub (Stake: stake.com/pt/my-bets/sports; Duel: duel.com/sports?bt-path=/bets)."), passo(2, "P2P e carteira (se usar)", "Na P2P, abra a página do saldo e depois a das ordens: Adicionar nas duas, com o nome P2P e moeda US$.", "Carteira (ex.: Phantom): em + Nova casa, crie com o nome Phantom e moeda US$. O saldo dela é perguntado no fim do Atualizar."), passo(3, "Sua planilha", "ProStake: entre na sua conta e, em Configurações, Planilhas, toque em Ler minhas planilhas. Marque quais conferir e em quais planilhar.", "Casa em dólar (Stake, Duel, 1win, Roobet) precisa de planilha em US$; casa em real, de planilha em R$.", "Outro planilhador: abra a página da planilha e, em Planilhas, toque em Adicionar outro planilhador."), passo(4, "No dia a dia", "Atualizar: lê as casas, confere com a planilha e mostra o que falta. Confira ao lado e toque em Confirmar.", "Planilhar: lança as apostas novas no ProStake. Corrigir: acerta os resultados.", "Mexeu no banco? Toque em atualizar ao lado do saldo do banco.", "Na primeira vez não bateu? Confira o banco e troque a banca base na janela (trocar)."), passo(5, "Guarde uma cópia", "Os dados ficam só neste navegador. Em Configurações, Meus dados, baixe uma cópia de vez em quando."), el("div", { class: "sec" }, el("button", { class: "btn prim", id: "tut-ok", onclick: () => irPara(null) }, "Entendi"))];
  async function adicionarPlanilhador() {
    const aba = j.abaDeSite();
    if (!aba) return j.aviso("Abra a página da sua planilha nesta aba primeiro.");
    const origem = `${new URL(aba.url).origin}/*`;
    const dada = /^http:\/\/[^/]+\.localhost/.test(aba.url) || await chrome.permissions.request({ origins: ehProstake(aba.url) ? [PROSTAKE + "*"] : [origem] }).catch(() => false);
    if (!dada) return j.aviso("Sem a permissão, a extensão não consegue ler esta página.");
    if (ehProstake(aba.url)) {
      st.tela = "planilhas";
      return detectar();
    }
    const [r] = await chrome.scripting.executeScript({ target: { tabId: aba.id }, func: () => (document.body?.innerText ?? "").slice(0, 6e4) }).catch(() => [null]);
    const linhas = String(r?.result ?? "").split("\n").map((x) => x.trim()).filter(Boolean);
    a.candidatos = [];
    linhas.forEach((l, i) => {
      if (!/lucro|profit|resultado/i.test(l)) return;
      for (const t of [l, linhas[i + 1] ?? ""]) {
        const v = valorNoTexto(t);
        if (v != null && !a.candidatos.some((c) => c.valor === v)) return a.candidatos.push({ rotulo: l.slice(0, 40), valor: v });
      }
    });
    a.candidatos = a.candidatos.slice(0, 5);
    a.outro = j.hostDe(aba.url);
    await chrome.storage.local.set({ amigosOutro: { host: a.outro, url: aba.url } });
    st.tela = "planilhas";
    await lerEstado();
  }
  async function detectar() {
    a.ocupado = LENDO;
    j.aviso(null);
    const r = await chrome.runtime.sendMessage({ tipo: "amigos-planilhas" }).catch((e) => ({ erro: String(e?.message ?? e) }));
    a.ocupado = null;
    if (!r || r.erro) return j.aviso(r?.erro ?? "A extensão não respondeu.");
    await j.salvarLocal({ opcoes: { ...st.opcoes, prostake: true } });
    a.planilhas = r.planilhas;
    await lerEstado();
    j.aviso(a.planilhas.length ? "Marque quais conferir e em quais planilhar." : "Nenhuma planilha nesta conta.", true);
  }
  const marcada = (p) => (a.estado?.escolhidas ?? []).some((n) => n.trim().toLowerCase() === p.nome.trim().toLowerCase());
  async function conferir(p, v) {
    const nomes = a.planilhas.filter((x) => x.id === p.id ? v : marcada(x)).map((x) => x.nome);
    if (!nomes.length) return j.aviso("Deixe pelo menos uma planilha marcada para conferir."), j.render();
    try {
      if (a.estado?.manual) await j.api("/api/amigos/lucro", { method: "POST", body: JSON.stringify({ lucro: null }) });
      await j.api("/api/prostake", { method: "PATCH", body: JSON.stringify({ planilhas: nomes }) });
      await j.salvarLocal({ opcoes: { ...st.opcoes, prostake: true } });
      if (!v) await planilhar(p, false);
      await lerEstado();
      j.aviso("Salvo. Vale no próximo Atualizar.", true);
    } catch (e) {
      j.aviso(e.message);
    }
  }
  async function planilhar(p, v) {
    a.desmarcadas = v ? a.desmarcadas.filter((x) => x !== p.id) : [.../* @__PURE__ */ new Set([...a.desmarcadas, p.id])];
    await chrome.storage.local.set({ planilhasDesmarcadas: a.desmarcadas });
    j.render();
  }
  const caixa = (id, rotulo, ligada, travada, mudar) => el("label", { style: `display:flex;gap:6px;align-items:center;font-size:12.5px;${travada ? "opacity:.45" : ""}` }, el("input", { type: "checkbox", id, checked: ligada, disabled: travada, onchange: (e) => mudar(e.target.checked) }), rotulo);
  async function salvarLucro(v) {
    const n = j.lerValorBr(String(v).replace(/[^\d,.-]/g, ""));
    const ant = a.anterior?.trim() ? j.lerValorBr(a.anterior) : null;
    if (a.anterior?.trim() && ant == null) return j.aviso("Lucro final do mês passado inválido, ex.: 1.250,00");
    if (n == null) return j.aviso("Digite o lucro do mês na planilha, ex.: 1.250,00 (prejuízo: -300,00)");
    try {
      await j.api("/api/amigos/lucro", { method: "POST", body: JSON.stringify({ lucro: n, ...ant != null ? { lucroAnterior: ant } : {} }) });
      await j.salvarLocal({ opcoes: { ...st.opcoes, prostake: false } });
      await j.carregarPainel();
      await lerEstado();
      a.lucro = a.anterior = "";
      a.candidatos = [];
      j.aviso(`Lucro do mês: ${j.valor(n, "BRL")}`, true);
    } catch (e) {
      j.aviso(e.message);
    }
  }
  const telaPlanilhas = () => {
    const e = a.estado;
    const partes = a.passo === "planilhas" ? [el("div", { class: "top" }, el("div", { class: "marca" }, "Banca", el("i", { text: "." }))), j.caixaMsg(), el("div", { class: "sec", id: "passo-planilhas" }, el("h2", { style: "font-size:17px;margin:6px 0 8px", text: "Sua planilha" }), texto("A conferência com o ProStake já vem ligada. Falta só dizer quais planilhas valem."))] : [j.voltar("Planilhas"), j.caixaMsg()];
    if (a.ocupado) return [...partes, el("div", { class: "nota", id: "pl-lendo", text: a.ocupado })];
    if (a.planilhas.length) {
      partes.push(el("div", { class: "cab" }, el("span", { text: "Planilhas da sua conta" })));
      partes.push(el("div", { class: "casas" }, ...a.planilhas.map((p) => el("div", { class: "casa", "data-planilha": p.nome }, el("b", { text: `${p.nome} · ${p.moeda === "USD" ? "US$" : "R$"}` }), el("div", { style: "display:flex;gap:16px;margin-top:6px" }, caixa(`conf-${p.id}`, "Conferir", marcada(p), false, (v) => conferir(p, v)), caixa(`plan-${p.id}`, "Planilhar", marcada(p) && !a.desmarcadas.includes(p.id), !marcada(p), (v) => planilhar(p, v)))))));
      const esc = a.planilhas.filter(marcada);
      const doTipo = (c) => esc.filter((p) => p.moeda === c.moeda);
      const dividem = (e?.casas ?? []).filter((c) => c.planilhaProstake || esc.filter((p) => p.moeda === c.moeda).length !== 1);
      if (esc.length && dividem.length) partes.push(el("div", { class: "cab" }, el("span", { text: "Em qual planilha entra cada casa" })), el("div", { class: "casas" }, ...dividem.map((c) => el("div", { class: "casa", style: "display:flex;gap:8px;align-items:center" }, el("b", { style: "flex:1", text: c.nome }), el("select", { class: "inp", style: "width:auto", "aria-label": `Planilha da ${c.nome}`, onchange: (ev) => j.api("/api/amigos/casa-planilha", { method: "POST", body: JSON.stringify({ casaId: c.id, planilha: ev.target.value || null }) }).then(lerEstado, (x) => j.aviso(x.message)) }, el("option", { value: "", text: !doTipo(c).length ? "sem planilha nesta moeda (fora)" : doTipo(c).length > 1 ? "escolha (fora da conferência)" : "pela moeda" }), ...doTipo(c).map((p) => el("option", { value: p.nome, text: p.nome, selected: (c.planilhaProstake ?? "").toLowerCase() === p.nome.toLowerCase() })))))));
      partes.push(el("div", { class: "sec" }, el("button", { class: "btn peq", id: "pl-detectar", onclick: detectar }, "Procurar planilhas de novo")));
    } else if (!e?.manual) partes.push(el("div", { class: "sec" }, texto("No ProStake: entre na sua conta neste navegador e toque em Ler minhas planilhas."), el("button", { class: "btn prim", id: "pl-detectar", onclick: detectar }, "Ler minhas planilhas do ProStake"), el("button", { class: "btn peq", id: "pl-entrar", style: "margin-top:8px", onclick: () => chrome.tabs.create({ url: PROSTAKE }) }, "Abrir o ProStake para entrar"), texto("Em outro planilhador: abra a página da planilha, logado, e toque abaixo.", "margin-top:12px"), el("button", { class: "btn peq", id: "pl-adicionar", onclick: adicionarPlanilhador }, "Adicionar outro planilhador")));
    if (e?.manual || a.outro || !a.planilhas.length && a.passo !== "planilhas") {
      partes.push(el("div", { class: "cab" }, el("span", { text: "Outro planilhador" })));
      partes.push(el("div", { class: "sec" }, texto(e?.manual ? `Lucro do mês informado: ${j.valor(e.manual.lucro, "BRL")}.` : "Ainda não leio outros planilhadores sozinho. Informe o lucro do mês (em R$) e a conta é conferida igual."), ...a.candidatos.map((c) => el("button", { class: "btn peq", style: "margin:0 6px 6px 0", text: `${c.rotulo}: ${br(c.valor)}`, onclick: () => (a.lucro = br(c.valor), j.render()) }))));
      if (e?.virou) partes.push(campo("pl-lucro-ant", `Lucro FINAL do mês passado (R$), último informado: ${br(e.manual.lucro)}`, a.anterior ?? "", (v) => a.anterior = v));
      partes.push(campo("pl-lucro", "Lucro do mês na planilha (R$)", a.lucro, (v) => a.lucro = v, () => salvarLucro(a.lucro)));
      partes.push(el("div", { class: "sec" }, el("button", { class: "btn prim", id: "pl-salvar-lucro", onclick: () => salvarLucro(a.lucro) }, "Salvar lucro")));
    }
    if (a.passo === "planilhas") partes.push(el("div", { class: "sec" }, el("button", { class: "btn prim", id: "passo-seguir", onclick: () => irPara("tutorial") }, a.planilhas.some(marcada) || e?.manual ? "Continuar" : "Fazer isso depois")));
    return partes;
  };
  function cartoes() {
    const aba = j.abaDeSite();
    const out = [];
    if (aba && ehProstake(aba.url) && !a.planilhas.length) out.push(el("div", { class: "card-site", id: "cartao-planilhador" }, el("div", {}, el("b", { text: "Sua planilha" }), el("small", { text: "Esta é a página do seu planilhador." })), el("button", { class: "btn peq", text: "Adicionar planilhador", onclick: adicionarPlanilhador })));
    const m = st.painel?.planilhaManual;
    if (m) out.push(el("div", { class: "nota", style: "padding-bottom:8px" }, "Lucro da planilha informado por você. ", el("button", { class: "lk", text: "atualizar", onclick: () => abrirPlanilhas() })));
    return out;
  }
  function abrirPlanilhas() {
    st.tela = "planilhas";
    st.msg = null;
    j.render();
    lerEstado();
  }
  const abrirTutorial = () => (st.tela = "tutorial", st.msg = null, j.render());
  return { carregar, pronto: () => a.pronto, telas: { inicio: telaInicio, tutorial: telaTutorial, planilhas: telaPlanilhas }, cartoes, abrirPlanilhas, abrirTutorial, ehPlanilhador: (url) => ehProstake(url) };
}
