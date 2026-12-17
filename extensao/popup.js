import "./local.js";
import { criar as criarAmigos } from "./amigos.js";
import { mesmaGuia, enderecoCurto, paginaParaConferir, AVISO_PERFIL_EXTRA, ehPerfilExtra, normPerfil, PLANILHAR_DESDE_PADRAO, APP_PADRAO, OPCOES_PADRAO, agruparPorCasa, paginasSemCasaVisiveis, casaDoSite, contasIrmas, ehMyBetsDuel, lerValorBr, limparDuplicadas, moedaDoTexto, ofereceAdicionarCasa, paginasSugeridas, prontidaoCasa, sugerirNome, textoTentativa, tipoDaPagina, tiposQueFaltam, paginaNaoServe, trocarConta, vincularPaginas, fraseCalma, fracaoCalma, detalhesCalma, extensaoTrabalhando, CSS_CALMA, faseAnimacao, linhaCasaSimples, trocarVersao, versaoNoDisco, textoVersaoNova, viradaEmLinhas, textoBateDinheiro, textoRestaurado, textoUltimaCopia } from "./regras.js";
import { CSS_FILTROS, montarFiltros } from "./filtros.js";
import { CSS_PLANILHAS, montarPlanilhas } from "./planilhas.js";
import { CSS_CONTAS, montarContas } from "./contas.js";
import { lerDiario } from "./diario-loja.js";
document.head.append(Object.assign(document.createElement("style"), { textContent: CSS_FILTROS + CSS_PLANILHAS + CSS_CALMA + CSS_CONTAS }));
const st = { tela: "principal", painel: null, paginas: [], sites: {}, opcoes: { ...OPCOES_PADRAO }, statusCasas: {}, tentativas: {}, entrega: null, ignorados: [], progresso: null, painelPlan: null, calmaBarra: 0, calmaBarraVista: 0, appUrl: APP_PADRAO, aba: null, textoAba: "", quadros: [], quadrosSem: [], avisosAbertos: /* @__PURE__ */ new Set(), abertos: /* @__PURE__ */ new Set(), msg: null, form: null, banco: null, avancado: null, diario: null };
function el(tag, props = {}, ...filhos) {
  const e = document.createElement(tag);
  for (const [k, v] of Object.entries(props)) {
    if (v == null || v === false) continue;
    if (k === "class") e.className = v;
    else if (k === "text") e.textContent = v;
    else if (k.startsWith("on")) e.addEventListener(k.slice(2), v);
    else if (k in e && typeof v !== "string") e[k] = v;
    else e.setAttribute(k, v === true ? "" : v);
  }
  for (const f of filhos.flat()) if (f != null && f !== false) e.append(f);
  return e;
}
function icone(id, cls = "") {
  const ns = "http://www.w3.org/2000/svg";
  const svg = document.createElementNS(ns, "svg");
  if (cls) svg.setAttribute("class", cls);
  const use = document.createElementNS(ns, "use");
  use.setAttribute("href", `#${id}`);
  svg.append(use);
  return svg;
}
const valor = (v, moeda) => {
  const n = Number(v) || 0;
  return `${n < 0 ? "−" : ""}${moeda === "USD" ? "US$" : "R$"}${Math.abs(n).toLocaleString("pt-BR", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
};
function hora(iso) {
  if (!iso) return "";
  const d = new Date(iso);
  const hm = d.toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" });
  const hoje = /* @__PURE__ */ new Date();
  const ontem = new Date(hoje.getTime() - 864e5);
  if (d.toDateString() === hoje.toDateString()) return hm;
  if (d.toDateString() === ontem.toDateString()) return `ontem ${hm}`;
  return d.toLocaleDateString("pt-BR", { day: "2-digit", month: "2-digit" });
}
const CORES = ["--casa-lavanda", "--casa-ambar", "--casa-salvia", "--casa-terracota", "--casa-areia"].map((v) => ["var(--card)", `var(${v})`]);
function avatar(nome) {
  let h = 0;
  for (const c of nome) h = h * 31 + c.charCodeAt(0) >>> 0;
  const [bg, fg] = CORES[h % CORES.length];
  return el("span", { class: "av", style: `background:${bg};color:${fg}`, text: (nome.trim()[0] ?? "?").toUpperCase() });
}
const hostDe = (url) => {
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return "";
  }
};
const casas = () => st.painel && !st.painel.erro ? st.painel.casas : [];
const casaPorId = (id) => casas().find((c) => c.id === id);
const CT = montarContas({ el, st, render: () => render(), casaPorId: (id) => casaPorId(id) });
const plural = (n, um, varios) => `${n} ${n === 1 ? um : varios}`;
const TIPOS = { saldo: "Saldo", apostas: "Apostas", transacoes: "Transações" };
const INSTRUCAO = { saldo: "Falta: abra a página da conta (com o saldo) e clique em Adicionar esta página.", apostas: 'Falta: abra "Minhas apostas" e clique em Adicionar esta página.', transacoes: 'Falta: abra "Histórico/Transações" e clique em Adicionar esta página.' };
const ehApp = (url) => {
  try {
    return new URL(url).origin === new URL(st.appUrl).origin;
  } catch {
    return false;
  }
};
const ehSite = (url) => /^https:\/\//.test(url) || /^http:\/\/[^/]+\.localhost(:\d+)?\//.test(url);
const abaDeSite = () => st.aba?.url && ehSite(st.aba.url) && !ehApp(st.aba.url) ? st.aba : null;
function aviso(texto, ok = false) {
  st.msg = texto ? { texto, ok } : null;
  render();
}
async function api(caminho, opcoes = {}) {
  const r = await fetch(`${st.appUrl}${caminho}`, { credentials: "include", headers: { "content-type": "application/json" }, ...opcoes });
  const j = await r.json().catch(() => ({}));
  if (!r.ok) throw new Error(r.status === 401 ? "Tente de novo." : typeof j.error === "string" ? j.error : `A extensão respondeu com erro (${r.status}).`);
  return j;
}
async function salvarLocal(patch) {
  Object.assign(st, patch);
  await chrome.storage.local.set(patch);
}
async function carregarPainel() {
  st.painel = await chrome.runtime.sendMessage({ tipo: "painel" }).catch(() => ({ erro: "A extensão não respondeu.", status: 0 }));
  if (!st.painel?.erro) {
    const paginas = vincularPaginas(limparDuplicadas(st.paginas), st.painel.casas, st.sites);
    if (JSON.stringify(paginas) !== JSON.stringify(st.paginas)) await salvarLocal({ paginas });
  }
}
function formBanco() {
  const b = st.banco;
  const salvar = async () => {
    const v = lerValorBr(b.texto);
    if (v == null || v < 0 || b.base && v === 0) return aviso(b.base ? "Digite a banca base, ex.: 10.000" : "Digite o saldo do banco, ex.: 8.450,32");
    b.salvando = true;
    render();
    try {
      await api("/api/config", { method: "PATCH", body: JSON.stringify(b.base ? { bancaBase: v } : { saldoBanco: v }) });
      st.banco = null;
      await carregarPainel();
      aviso(`${b.base ? "Banca base trocada" : "Banco atualizado"}: ${valor(v, "BRL")}`, true);
    } catch (e) {
      b.salvando = false;
      aviso(e.message);
    }
  };
  return el("div", { class: "campo" }, el("label", { for: "saldoBanco", text: b.base ? "Banca base (R$): vale neste mês e nos próximos" : "Saldo do banco agora (R$)" }), el("input", { id: "saldoBanco", class: "inp", inputmode: "decimal", value: b.texto, oninput: (e) => b.texto = e.target.value, onkeydown: (e) => e.key === "Enter" ? salvar() : e.key === "Escape" ? (st.banco = null, render()) : null }), el("div", { style: "display:flex;gap:8px;margin-top:7px" }, el("button", { class: "btn prim peq", id: "salvarBanco", disabled: b.salvando, onclick: salvar }, b.salvando ? "Salvando…" : "Salvar"), el("button", { class: "btn peq", text: "Cancelar", onclick: () => (st.banco = null, render()) })));
}
function adicionarPagina(url, titulo, casaId) {
  if (!url || !ehSite(url)) return aviso("Abra a página da casa (https) nesta aba primeiro.");
  const naoServe = paginaNaoServe(url, casaId ? tiposQueFaltam(st.paginas.filter((p) => p.casaId === casaId)) : []);
  if (naoServe) return aviso(naoServe);
  const { origin } = new URL(url);
  const quadros = ehMyBetsDuel(url) && url === st.aba?.url ? st.quadros.filter((o) => o !== origin) : [];
  chrome.permissions.request({ origins: [`${origin}/*`, ...quadros.map((o) => `${o}/*`)] }, async (dada) => {
    if (!dada) return aviso("Sem a permissão, a extensão não consegue ler esta página.");
    const igual = st.paginas.find((p) => p.url === url || mesmaGuia(p.url, url));
    if (quadros.length) st.quadrosSem = [];
    if (igual && quadros.length) return aviso(`Permissão do quadro do sportsbook dada (${quadros.map((o) => new URL(o).hostname).join(", ")}). A página já estava lembrada.`, true);
    if (igual) return aviso(`Este endereço já está lembrado. Se isto é uma janela por cima do site, abra-a como página própria ou use "Lembrar por endereço" (Configurações → Avançado).`);
    const nova = { url, titulo: (titulo || "").slice(0, 80), ...casaId ? { casaId } : {} };
    await salvarLocal({ paginas: [...st.paginas, nova], ...casaId ? { sites: { ...st.sites, [hostDe(url)]: casaId } } : {} });
    aviso(ehMyBetsDuel(url) && !quadros.length ? 'Adicionada, mas ainda sem a permissão do quadro do sportsbook: com a My Bets aberta e carregada, feche e abra esta janela e clique em "Adicionar esta página" de novo.' : "Página adicionada.", true);
  });
}
function darPermissaoQuadro() {
  const quadros = st.quadrosSem ?? [];
  if (!quadros.length) return;
  chrome.permissions.request({ origins: quadros.map((o) => `${o}/*`) }, (dada) => {
    if (!dada) return aviso("Sem a permissão do quadro, as apostas abertas da Duel não são lidas.");
    st.quadrosSem = [];
    aviso(`Permissão do quadro do sportsbook dada (${quadros.map((o) => new URL(o).hostname).join(", ")}).`, true);
  });
}
async function trocarDeConta(de, para) {
  const r = trocarConta({ paginas: st.paginas, sites: st.sites, deId: de.id, paraId: para.id });
  if (!r.hosts.length) return;
  await salvarLocal({ paginas: r.paginas, sites: r.sites });
  st.abertos.add(para.id);
  aviso(`Páginas do ${r.hosts.join(", ")} agora são da "${para.nome}". Entre nessa conta no site antes de Atualizar.${para.incluirNoAtualizar ? "" : ` Marque "${para.nome}" para entrar no Atualizar tudo.`}`, true);
}
async function esquecerVarias(urls) {
  const fora = new Set(urls);
  await salvarLocal({ paginas: st.paginas.filter((p) => !fora.has(p.url)) });
  render();
}
async function esquecer(url) {
  await salvarLocal({ paginas: st.paginas.filter((p) => p.url !== url) });
  render();
}
async function alternarIncluir(casa) {
  const novo = !casa.incluirNoAtualizar;
  try {
    await api(`/api/casas/${encodeURIComponent(casa.id)}`, { method: "PATCH", body: JSON.stringify({ incluirNoAtualizar: novo }) });
    casa.incluirNoAtualizar = novo;
    render();
  } catch (e) {
    aviso(e.message);
  }
}
async function ignorarSite(url) {
  const host = hostDe(url).toLowerCase();
  if (!host || st.ignorados.includes(host)) return;
  st.ignorados = [...st.ignorados, host].slice(-200);
  await chrome.storage.local.set({ ignorados: st.ignorados });
  if (st.tela === "adicionar") st.tela = "principal";
  render();
}
let VERSAO_NOVA = null;
async function versaoErrada(forcar = false) {
  const { acao, nova } = await trocarVersao({ forcar, clique: true }).catch(() => ({ acao: "nada" }));
  if (acao === "nada") return false;
  aviso(acao === "esperar" ? `${textoVersaoNova(nova)} Espere a leitura terminar e abra de novo.` : acao === "recarregar" ? `Trocando para a ${nova}: abra a extensão de novo e clique.` : textoVersaoNova(nova));
  if (acao === "botao") st.msg.recarregar = true, render();
  return true;
}
async function iniciar(soCasa = null) {
  aviso(null);
  const noPainel = true;
  if (VERSAO_NOVA && await versaoErrada()) return;
  if (noPainel) chrome.sidePanel.open({ windowId: st.aba.windowId }).catch(() => aviso('Não consegui abrir o painel lateral: quando a leitura terminar, clique em "Abrir o resumo ao lado".'));
  const r = await chrome.runtime.sendMessage({ tipo: "iniciar", noPainel, ...soCasa ? { soCasa } : {} }).catch((e) => ({ ok: false, erro: String(e) }));
  if (r && !r.ok) aviso(r.erro);
}
async function planilhador(botao) {
  aviso(null);
  if (VERSAO_NOVA && await versaoErrada()) return;
  const abriu = chrome.sidePanel && st.aba?.windowId != null ? chrome.sidePanel.open({ windowId: st.aba.windowId }).then(() => true, () => false) : Promise.resolve(false);
  const r = await chrome.runtime.sendMessage({ tipo: "planilhador-iniciar", botao }).catch((e) => ({ ok: false, erro: String(e) }));
  if (r && !r.ok) return aviso(r.erro);
  if (!await abriu) aviso("A lista aparece no painel lateral: abra-o pelo ícone da extensão (botão direito → Abrir painel lateral).");
}
function conferirPendentes(paginas) {
  const alvo = paginaParaConferir(paginas);
  if (alvo) chrome.tabs.create({ url: alvo.url, active: true });
  window.close();
}
function abrirNoApp(caminho) {
  chrome.tabs.create({ url: chrome.runtime.getURL("dados.html") + (String(caminho).startsWith("#") ? caminho : caminho === "/entrada" ? "#entrada" : "") });
  window.close();
}
function abrirAdicionar(comSite) {
  const aba = comSite ? abaDeSite() : null;
  st.form = { comSite: !!aba, modo: "criar", nome: aba ? sugerirNome(aba.url) : "", moeda: aba && moedaDoTexto(st.textoAba) || "BRL", moedaVista: aba ? moedaDoTexto(st.textoAba) : null, vincularId: casas().find((c) => !c.arquivada)?.id ?? "", incluir: true, salvando: false };
  st.tela = "adicionar";
  st.msg = null;
  render();
}
const compacto = (s) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/[^a-z0-9]/g, "");
function salvarCasa() {
  const f = st.form;
  if (f.salvando) return;
  const aba = f.comSite ? abaDeSite() : null;
  if (f.modo === "criar") {
    const nome = f.nome.trim();
    if (!nome) return aviso("Dê um nome para a casa.");
    const igual = casas().find((c) => compacto(c.nome.replace(/\s*\(.*\)\s*$/, "")) === compacto(nome));
    if (igual) return aviso(`Já existe a casa "${igual.nome}". Use "Vincular a uma que já existe".`);
  } else if (!casaPorId(f.vincularId)) return aviso("Escolha a casa para vincular.");
  const seguir = async () => {
    f.salvando = true;
    render();
    try {
      let id = f.vincularId;
      if (f.modo === "criar") {
        const perfil = normPerfil(st.opcoes.perfil);
        const nome = perfil && !/\([^()]*\)\s*$/.test(f.nome.trim()) ? `${f.nome.trim()} (${perfil})` : f.nome.trim();
        const nova = await api("/api/casas", { method: "POST", body: JSON.stringify({ nome, moeda: f.moeda, saldoAtual: 0, incluirNoAtualizar: f.incluir }) });
        id = nova.id;
        if (perfil) try {
          await api("/api/contas", { method: "PATCH", body: JSON.stringify({ casaId: id, perfil }) });
        } catch (e) {
          await api(`/api/casas/${encodeURIComponent(id)}`, { method: "PATCH", body: JSON.stringify({ arquivada: true, incluirNoAtualizar: false }) }).catch(() => {
          });
          throw new Error(`a conta "${nome}" não foi ligada a este perfil (${String(e?.message ?? e).slice(0, 120)}). Ela foi arquivada na extensão; tente criar de novo.`);
        }
      } else if (casaPorId(id).incluirNoAtualizar !== f.incluir) {
        await api(`/api/casas/${encodeURIComponent(id)}`, { method: "PATCH", body: JSON.stringify({ incluirNoAtualizar: f.incluir }) });
      }
      if (aba) {
        const ja = st.paginas.some((p) => p.url === aba.url);
        await salvarLocal({ sites: { ...st.sites, [hostDe(aba.url)]: id }, paginas: ja ? st.paginas.map((p) => p.url === aba.url ? { ...p, casaId: id } : p) : [...st.paginas, { url: aba.url, titulo: (aba.title || "").slice(0, 80), casaId: id }] });
      }
      await carregarPainel();
      const cs = casaPorId(id);
      const falta = !cs || !prontidaoCasa({ casa: cs, paginas: st.paginas.filter((p) => p.casaId === id), status: st.statusCasas[id] }).pronta;
      st.tela = falta ? "config-casas" : "principal";
      if (falta) st.abertos.add(id);
      st.form = null;
      const base = f.modo === "criar" ? "Casa criada." : "Site vinculado à casa.";
      aviso(falta ? `${base} Veja abaixo o que falta para usar.` : base, true);
    } catch (e) {
      f.salvando = false;
      aviso(e.message);
    }
  };
  if (!aba) return seguir();
  const origem = new URL(aba.url).origin;
  const quadros = ehMyBetsDuel(aba.url) && aba.url === st.aba?.url ? (st.quadros ?? []).filter((o) => o !== origem) : [];
  chrome.permissions.request({ origins: [`${origem}/*`, ...quadros.map((o) => `${o}/*`)] }, (dada) => {
    if (!dada) return aviso("Sem a permissão do site, a extensão não consegue ler a casa. Nada foi salvo.");
    if (quadros.length) st.quadrosSem = [];
    seguir();
  });
}
async function salvarOpcoes(patch) {
  const { opcoes: atual } = await chrome.storage.local.get("opcoes").catch(() => ({}));
  await salvarLocal({ opcoes: { ...st.opcoes, ...atual && typeof atual === "object" ? atual : {}, ...patch } });
  render();
}
function topo() {
  return el("div", { class: "top" }, el("div", { class: "marca" }, "Banca", el("i", { text: "." })), el("button", { class: "btn peq", onclick: () => abrirAdicionar(false) }, icone("plus"), "Nova casa"), el("button", { class: "ic", title: "Configurações", "aria-label": "Configurações", onclick: () => (st.tela = "config", st.msg = null, st.caixaFiltros = null, st.caixaPlanilhas = null, render()) }, icone("gear")));
}
const caixaMsg = () => el("div", { class: `msg${st.msg?.ok ? " ok" : ""}`, role: "status", text: st.msg?.texto ?? "" }, ...st.msg?.recarregar ? [el("button", { class: "mini", text: "Recarregar agora", onclick: () => versaoErrada(true) })] : []);
function linhaCasaNova(casa, paginas) {
  const prog = st.progresso?.rodando ? st.progresso.porCasa?.[casa.id] : null;
  const s = st.statusCasas[casa.id];
  const tt = textoTentativa(st.tentativas[casa.id]);
  const d = linhaCasaSimples(casa, st.painel?.conferencia?.porCasa);
  const problema = casa.nova === true ? false : tt ? tt.tipo === "falhou" : !d.fora && s && !s.ok;
  const novaIncompleta = (casa.nova === true || !casa.ultimaLeituraEm) && !prontidaoCasa({ casa, paginas, status: s }).pronta;
  const aviso2 = problema || tt?.tipo === "confirmar" || !paginas.length || novaIncompleta;
  const etiqueta = tt?.tipo === "confirmar" ? "Para confirmar" : problema ? "Não lida" : !paginas.length ? "Sem página" : novaIncompleta ? "Falta configurar" : null;
  return el("div", { class: `casa simples${d.fora ? " fora" : ""}`, "data-casa-simples": casa.id }, el("div", { class: "l1" }, avatar(casa.nome), el("div", { class: "nome" }, el("b", { text: CT.nomeNaLinha(casa.id) ?? casa.nome }), aviso2 ? el("button", { class: `etq ${problema ? "erro" : "ver"}`, title: tt?.texto ?? (s?.aviso || "Ver o aviso"), "aria-label": "Ver na engrenagem", text: etiqueta, onclick: () => (st.tela = "config-casas", st.msg = null, st.abertos.add(casa.id), render()) }) : null, el("div", { class: "l2", text: d.sub })), el("div", { class: "saldo" }, prog && prog.estado !== "pronta" ? "…" : valor(d.valor, casa.moeda), el(d.alerta ? "button" : "small", { class: d.alerta ? "emjogo alerta" : "emjogo", title: d.dica ?? void 0, "data-alerta-casa": d.alerta ? casa.id : void 0, "aria-label": d.alerta ? `${d.dica} Abrir o detalhe da ${casa.nome}.` : void 0, onclick: d.alerta ? () => (st.tela = "config-casas", st.msg = null, st.abertos.add(casa.id), render()) : void 0, text: maiuscula(d.textoEmJogo ?? `${valor(d.emJogo, casa.moeda)} em jogo`) })), el("button", { class: "mini", title: "Ler só esta casa", "aria-label": `Ler só a ${casa.nome}`, disabled: !paginas.length || !!st.progresso?.rodando, onclick: () => iniciar(casa.id) }, icone("ref"))));
}
const LOGO_FIXO = { stake: "--casa-salvia", oddsturbo: "--casa-laranja", jogai: "--casa-azul", duel: "--casa-areia", roobet: "--casa-amarelo", augebet: "--casa-rosa", auge: "--casa-rosa", "1win": "--casa-azul" };
function logoCasa(casa) {
  const k = String(casa.leitor || casa.nome || "").toLowerCase().replace(/[^a-z0-9]/g, "");
  const fixa = LOGO_FIXO[k] ?? Object.entries(LOGO_FIXO).find(([n]) => k.startsWith(n))?.[1];
  let h = 0;
  for (const c of casa.nome ?? "") h = h * 31 + c.charCodeAt(0) >>> 0;
  const cor = `var(${fixa ?? ["--casa-lavanda", "--casa-ambar", "--casa-salvia", "--casa-terracota", "--casa-lilas"][h % 5]})`;
  return el("span", { class: "logo", style: `color:${cor};background:color-mix(in srgb, ${cor} 16%, transparent)`, text: (casa.nome?.trim()[0] ?? "?").toUpperCase() });
}
const diaMes = (ms) => new Date(ms).toLocaleDateString("pt-BR", { day: "2-digit", month: "2-digit" });
function linhaCasa(casa, paginas) {
  const prog = st.progresso?.rodando ? st.progresso.porCasa?.[casa.id] : null;
  const s = st.statusCasas[casa.id];
  const incluir = casa.incluirNoAtualizar;
  const tent = st.tentativas[casa.id];
  const tt = textoTentativa(tent);
  const problema = tt ? tt.tipo === "falhou" : incluir && s && !s.ok;
  const pr = prontidaoCasa({ casa, paginas, status: s });
  const temTotais = typeof casa.total === "number" && typeof casa.emApostas === "number";
  let estado, cor;
  if (prog) [estado, cor] = [prog.estado === "fila" ? `Na fila (${plural(st.opcoes.concorrencia, "casa", "casas")} ao mesmo tempo)` : prog.estado === "lendo" ? prog.rotulo || "Lendo…" : prog.estado === "pronta" ? "Pronta" : "Com problema", prog.estado === "pronta" ? "ok" : "info"];
  else if (tt?.tipo === "falhou") [estado, cor] = [`Falhou${tent?.em ? ` em ${diaMes(tent.em)}` : ""}${incluir ? "" : " · desligada"}`, "erro"];
  else if (problema) [estado, cor] = ["Com problema na última leitura", "erro"];
  else if (tt?.tipo === "confirmar") [estado, cor] = ["Espera sua confirmação", "warn"];
  else if (tt?.tipo === "andamento") [estado, cor] = [maiuscula(tt.texto), "info"];
  else if (!incluir) [estado, cor] = ["Desligada · fora do Atualizar tudo", "off"];
  else if (!pr.pronta) [estado, cor] = [`Falta configurar · ${pr.itens.filter((i) => !i.ok).length} de ${pr.itens.length}`, "warn"];
  else [estado, cor] = ["Pronta", "ok"];
  const erroTexto = tt?.tipo === "falhou" ? tent?.motivo || "sem detalhe" : problema ? s?.aviso || "A última leitura teve problema." : null;
  const aberto = st.abertos.has(casa.id);
  const abrir = () => (aberto ? st.abertos.delete(casa.id) : st.abertos.add(casa.id), render());
  const faltam = paginasSugeridas(paginas).filter((x) => !st.paginas.some((p) => p.url === x.url || mesmaGuia(p.url, x.url)));
  const nf = Number(casa.abertasFreebet) || 0;
  const pagas = Math.max(0, (casa.abertas ?? 0) - nf);
  const free = nf ? plural(nf, "freebet aberta", "freebets abertas") : "";
  const pct = prog ? Math.max(prog.estado === "lendo" ? 10 : 0, Math.round((prog.feitas ?? 0) / Math.max(1, prog.total ?? 1) * 100)) : 0;
  return el("div", { class: `casa cfgc${incluir ? "" : " fora"}`, "data-casa": casa.id }, el("div", { class: "l1" }, logoCasa(casa), el("div", { class: "nome" }, el("b", { text: casa.nome }), el("div", { class: `estado ${cor}`, text: estado })), el("div", { class: "total", title: temTotais ? "Total = disponível + em apostas" : "Saldo", text: prog && prog.estado !== "pronta" ? "…" : valor(temTotais ? casa.total : casa.saldoAtual, casa.moeda) }), el("button", { class: `chk sw${incluir ? " on" : ""}`, role: "checkbox", "aria-checked": String(incluir), "aria-label": `Incluir ${casa.nome} no Atualizar tudo`, title: "Incluir no Atualizar tudo", onclick: () => alternarIncluir(casa) })), temTotais ? el("div", { class: "quadros2" }, el("div", {}, el("small", { text: "Disponível" }), el("b", { text: valor(casa.saldoAtual, casa.moeda) })), el("div", {}, el("small", { text: `Em apostas · ${pagas}` }), el("b", { text: free && !casa.emApostas && !pagas ? free : valor(casa.emApostas, casa.moeda) }), free && (casa.emApostas || pagas) ? el("small", { class: "fb", text: free }) : null)) : el("div", { class: "quadros2 um" }, el("div", {}, el("small", { text: "Abertas" }), el("b", { text: String(casa.abertas ?? 0) }))), casa.leitor === "universal" ? el("div", { class: "antigas semleitor", text: "Sem leitor de apostas — o Em apostas desta casa não é conferido" }) : null, casa.pendentesAntigas > 0 ? el("div", { class: "antigas" }, el("span", { text: `⚠ ${casa.pendentesAntigas} pendente${casa.pendentesAntigas > 1 ? "s" : ""} há mais de 3 dias — confira na casa ` }), el("button", { class: "lk", "data-conferir": casa.id, text: `Conferir ${casa.nome}`, onclick: () => conferirPendentes(paginas) })) : null, prog && prog.estado !== "fila" && prog.estado !== "pronta" ? el("div", { class: "barra" }, el("i", { style: `width:${pct}%` })) : null, erroTexto && !prog ? el("div", { class: "faixa-erro" }, el("span", { text: erroTexto }), el("button", { class: "lk", text: aberto ? "Fechar" : "Ver detalhes", onclick: abrir })) : null, el("div", { class: "rod" }, el("button", { class: "rod-info", "aria-expanded": String(aberto), onclick: abrir, text: `Lido ${casa.ultimaLeituraEm ? hora(casa.ultimaLeituraEm) : "nunca"} · ${plural(paginas.length, "página", "páginas")} ${aberto ? "▾" : "›"}` }), el("button", { class: "ler", title: "Atualizar só esta casa", "aria-label": "Atualizar só esta casa", disabled: !paginas.length || !!st.progresso?.rodando, onclick: () => iniciar(casa.id) }, icone("ref"), "Ler")), aberto ? el("div", { class: "det" }, tt ? el("div", { class: `l3 ${tt.tipo}` }, "Última tentativa ", tent.em ? `${hora(new Date(tent.em).toISOString())}: ` : ": ", el("b", { text: tt.texto })) : null, !tt && problema ? el("div", { class: "aviso", text: s.aviso || "A última leitura teve problema." }) : null, blocoProntidao(pr), el("div", { class: "det-tit", text: `Páginas lembradas (${paginas.length})` }), paginas.length ? null : el("div", { class: "pg" }, el("span", { text: "Nenhuma, abra o site da casa e clique em Adicionar esta página." })), paginas.map((p) => el("div", { class: "pg" }, el("span", { title: p.url, text: `${TIPOS[tipoDaPagina(p)]} · ${enderecoCurto(p.url)}` }), el("button", { class: "lk", text: "esquecer", onclick: () => esquecer(p.url) }))), faltam.map((x) => el("div", { class: "pg falta" }, el("span", { title: x.url, text: `Falta: ${x.titulo}` }), el("button", { class: "lk", text: "lembrar", onclick: () => adicionarPagina(x.url, x.titulo, casa.id) }))), paginas.length ? contasIrmas(casa, casas()).map((outra) => el("div", { class: "pg troca" }, el("span", { text: `Logou na conta "${outra.nome}"?` }), el("button", { class: "lk", "data-trocar": outra.id, text: `Trocar de conta → ${outra.nome}`, disabled: !!st.progresso?.rodando, onclick: () => trocarDeConta(casa, outra) }))) : null) : null);
}
function blocoProntidao(pr) {
  if (pr.pronta) return el("div", { class: "pront ok", "data-pronta": "1" }, el("span", { class: "st ok" }, icone("okc")), el("span", { text: "Pronta para usar" }));
  return el("div", { class: "pront", "data-pronta": "0" }, el("b", { text: `Pronta para usar? Falta ${pr.itens.filter((i) => !i.ok).length} de ${pr.itens.length}` }), pr.itens.map((i) => el("div", { class: `it ${i.ok ? "ok" : "falta"}`, "data-item": i.chave }, el("span", { class: `st ${i.ok ? "ok" : "warn"}` }, icone(i.ok ? "okc" : "warn")), el("span", { text: i.texto }))));
}
function barraCalma(fase) {
  const alvo = fracaoCalma(st.progresso, { fase }, st.calmaBarra);
  st.calmaBarra = alvo;
  st.calmaUsada = true;
  const pct = (f) => `${(f * 100).toFixed(1)}%`;
  const i = el("i", { style: `width: ${pct(st.calmaBarraVista ?? 0)}` });
  requestAnimationFrame(() => requestAnimationFrame(() => (i.style.width = pct(alvo), st.calmaBarraVista = alvo)));
  return el("div", { class: "fio", role: "progressbar", "aria-label": "Progresso", "aria-valuemin": "0", "aria-valuemax": "100", "aria-valuenow": String(Math.round(alvo * 100)) }, i);
}
function palcoCalmo() {
  const pr = st.progresso;
  const nomes = Object.fromEntries(casas().map((c) => [c.id, c.nome]));
  const det = el("pre", { id: "calma-det", hidden: !st.calmaDetalhes, text: detalhesCalma(pr, nomes) });
  const soPainel = !pr?.rodando;
  const frase = soPainel ? fraseCalma({ botao: st.painelPlan?.botao, fase: "prostake" }) : fraseCalma({ botao: pr?.botao, parando: pr?.parando });
  queueMicrotask(() => st.calmaFrase = frase);
  return el("div", { class: "calma", id: "calma", "aria-live": "polite" }, el("div", { class: "frase" }, el("span", { class: `t${frase === st.calmaFrase ? " fixa" : ""}`, text: frase }), ...[0, 200, 400].map((d) => el("span", { class: "pt", text: ".", style: faseAnimacao(1600, Date.now() - d) }))), barraCalma(soPainel ? "prostake" : void 0), pr?.parando || soPainel ? null : el("button", { class: "lk", id: "calma-parar", text: "Parar", onclick: () => chrome.runtime.sendMessage({ tipo: "parar" }) }), el("button", { class: "lk", id: "calma-ver", "aria-expanded": String(!!st.calmaDetalhes), text: st.calmaDetalhes ? "esconder detalhes" : "ver detalhes", onclick: () => (st.calmaDetalhes = !st.calmaDetalhes, render()) }), det);
}
function patrimonioNovo(pn) {
  return el("div", { class: "sec" }, topoNovo(pn), cartaoVirada(pn.conferencia?.virada, confirmarVirada));
}
const dinheiroColado = (v, m = "BRL") => `${v < 0 ? "−" : ""}${m === "USD" ? "US$" : "R$"}${Math.abs(v).toLocaleString("pt-BR", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
const maiuscula = (t) => t ? t.charAt(0).toUpperCase() + t.slice(1) : t;
const colarMoeda = (t) => String(t ?? "").replace(/(R\$|US\$)\s+([−-]?)/g, "$1$2");
function linhasDoLucro(l) {
  if (Array.isArray(l.itens)) return l.itens.map((x) => ({ nome: String(x.nome), valor: maiuscula(colarMoeda(String(x.valor))) }));
  const out = [];
  for (const parte of String(l.texto ?? "").split(" · ")) {
    const m = parte.match(/^(.+?) app ((?:R|US)\$)\s?([−-]?[\d.]*\d,\d{2}) × planilha ([−-]?[\d.]*\d,\d{2}) ⚠/);
    if (!m) continue;
    const n = (s) => Number(s.replace(/[−]/g, "-").replace(/\./g, "").replace(",", "."));
    const dif = Math.abs(n(m[3]) - n(m[4]));
    out.push({ nome: `ProStake ${m[1]}`, valor: `${m[2]}${dif.toLocaleString("pt-BR", { minimumFractionDigits: 2, maximumFractionDigits: 2 })} de diferença` });
  }
  return out;
}
function itensParaVer(q) {
  const out = [];
  for (const l of q?.linhas ?? []) {
    if (l.ok || l.chave === "dinheiro") continue;
    const porPlanilha = l.chave === "lucro" ? linhasDoLucro(l) : null;
    if (porPlanilha?.length) {
      out.push(...porPlanilha.map((x) => ({ ...x, href: l.href })));
      continue;
    }
    const partes = String(l.texto ?? "").split(" · ").map((x) => x.trim()).filter(Boolean);
    const soCasas = l.chave === "saldos" && partes.length > 1 && /batem?$/.test(partes[0]) ? partes.slice(1) : null;
    for (const t of soCasas ?? [l.texto]) {
      const dois = colarMoeda(t).match(/^([^:]{1,40}):\s*(.+)$/);
      if (dois) {
        out.push({ nome: dois[1], valor: maiuscula(dois[2]), href: l.href });
        continue;
      }
      const m = colarMoeda(t).match(/^(.*?)\s+((?:[−-]?(?:R|US)\$[−-]?[\d.,]+).*|não lida.*|sem leitura.*)$/i);
      const nome = m ? m[1].replace(/[:,]$/, "") : l.chave === "lucro" ? "Planilha" : maiuscula(t);
      let valorTxt = m ? m[2] : "Ver";
      if (/^[−-]?(?:R|US)\$[−-]?[\d.,]+$/.test(valorTxt)) valorTxt = `${valorTxt.replace(/^([−-])?((?:R|US)\$)[−-]?/, "$2")} de diferença`;
      out.push({ nome: nome || (l.titulo ?? ""), valor: maiuscula(valorTxt.replace(/^não lida$/i, "não lida hoje")), href: l.href });
    }
  }
  return out;
}
function topoNovo(pn) {
  const q = pn.conferencia && Array.isArray(pn.conferencia.linhas) ? pn.conferencia : null;
  const p = q?.principal ?? null;
  const conta = q?.conta ?? null;
  const base = p?.base ?? pn.bancaBase;
  const linhaDinheiro = q?.linhas.find((l) => l.chave === "dinheiro");
  const bate = linhaDinheiro ? !!linhaDinheiro.ok : null;
  const dif = conta && typeof conta.real === "number" && typeof conta.esperado === "number" ? Math.round((conta.real - conta.esperado) * 100) / 100 : null;
  const itens = [...itensParaVer(q), ...CT.itens()];
  const aberto = !!st.paraVerAberto;
  const lucro = p?.lucro;
  return el("div", { class: "topo2", id: "topo2" }, el("div", { class: "t2-rot", text: p?.mes ? `Patrimônio de ${p.mes}` : "Patrimônio" }), el("div", { class: "t2-valor", id: "t2-valor", text: dinheiroColado(Number(p?.valor ?? pn.patrimonioTotal) || 0) }), p ? el("div", { class: `t2-lucro ${lucro == null ? "fraco" : lucro < 0 ? "neg" : "pos"}`, id: "t2-lucro", text: lucro == null ? "Lucro do mês: rode o Atualizar" : `${lucro < 0 ? "−" : "+"} ${dinheiroColado(Math.abs(lucro))} no mês` }) : null, el("div", { class: "t2-cols" }, typeof base === "number" ? el("div", { class: "t2-col" }, el("small", { text: "Banca base" }), el("b", { id: "t2-base", text: dinheiroColado(base) })) : null, typeof pn.patrimonioTotal === "number" ? el("div", { class: "t2-col" }, el("small", { text: "Dinheiro de hoje" }), el("b", { id: "dinheiro-hoje", class: bate === false ? "t2-aviso" : "", text: dinheiroColado(pn.patrimonioTotal) })) : null), bate == null ? null : el(linhaDinheiro.href ? "button" : "div", { class: `t2-linha ${bate ? "ok" : "t2-aviso"}`, id: "chip-conf", onclick: linhaDinheiro.href ? () => abrirNoApp(linhaDinheiro.href) : null }, el("span", { class: "t2-esq", text: textoBateDinheiro(bate, dif) }), linhaDinheiro.href ? el("span", { class: "t2-dir fraco", text: "›" }) : null), itens.length ? el("div", { class: "t2-ver", id: "quadro-conf" }, el("button", { class: "t2-linha t2-abre", id: "para-ver", "aria-expanded": String(aberto), onclick: () => (st.paraVerAberto = !aberto, render()) }, el("span", { class: "t2-esq", text: `${itens.length} ${itens.length === 1 ? "coisa para ver" : "coisas para ver"}` }), el("span", { class: "t2-dir fraco", text: aberto ? "▴" : "▾" })), aberto ? itens.map((i) => el("button", { class: "t2-linha t2-item", title: `${i.nome} · ${i.valor}`, onclick: () => i.abrir ? i.abrir() : abrirNoApp(i.href) }, el("span", { class: "t2-esq", text: i.nome }), el("span", { class: "t2-dir t2-aviso" }, el("span", { class: "t2-txt", text: i.valor }), el("span", { class: "t2-seta", text: "›" })))) : null) : null, pn.aConfirmar ? el("button", { class: "lk", id: "ir-entrada", onclick: () => abrirNoApp("/entrada") }, `${plural(pn.aConfirmar, "item espera", "itens esperam")} sua confirmação`) : null);
}
async function confirmarVirada(sobra) {
  try {
    await api("/api/config", { method: "PATCH", body: JSON.stringify({ abrirMes: sobra }) });
    await carregarPainel();
    aviso("Conferido: o mês começou na banca base.", true);
  } catch (e) {
    await carregarPainel().catch(() => {
    });
    aviso(e.message);
  }
}
function cartaoVirada(bruta, confirmar) {
  const v = viradaEmLinhas(bruta);
  if (!v) return null;
  const linha = (x) => el("div", { style: `display:flex;justify-content:space-between;gap:10px${x.total ? ";font-weight:600" : ""}` }, el("span", { text: x.texto }), el("span", { style: "white-space:nowrap", text: x.valor }));
  return el("div", { id: "virada", style: "text-align:left;font-size:12.5px;line-height:1.5;margin-top:10px;padding:12px 14px;border:1px solid var(--border);border-radius:12px" }, el("div", { style: "font-size:14px;font-weight:600", text: v.titulo }), ...v.avisos.map((t) => el("div", { "data-aviso": "", style: "color:var(--warn)" }, `⚠ ${t}`)), el("details", { "data-k": "virada", open: true }, el("summary", { text: "ver a conta" }), ...v.linhas.map(linha), ...v.origem.length ? [el("div", { style: "margin-top:6px;color:var(--mfg)", text: "Conferindo com o mês anterior:" }), ...v.origem.map(linha)] : []), el("div", { style: "color:var(--mfg)", text: v.rodape }), v.botao ? el("button", { class: "btn peq", id: "virada-ok", style: "margin-top:8px", onclick: (e) => (e.currentTarget.disabled = true, confirmar(v.sobra)) }, v.botao) : null);
}
function diaHoraCurta(iso) {
  const d = new Date(iso);
  const hoje = (/* @__PURE__ */ new Date()).toDateString() === d.toDateString();
  return `${hoje ? "hoje" : d.toLocaleDateString("pt-BR", { day: "2-digit", month: "2-digit" })} às ${d.toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" })}`;
}
function botoesNovos(rodando, marcadas, semCasa, lidas, totalCasas, pn) {
  const bt = (id, cls, ic, nome, sub, onclick, disabled) => el("button", { class: `bt3 ${cls}`, id, disabled, title: sub, onclick }, el("b", { text: nome }));
  return el("div", { class: "sec" }, rodando ? el("button", { class: "btn prim lendo", onclick: () => chrome.runtime.sendMessage({ tipo: "parar" }) }, st.progresso.parando ? "Parando… termina a página aberta" : `Lendo… ${lidas} de ${totalCasas} prontas · Parar`) : el("div", { class: "tres3", id: "planilhador" }, ehPerfilExtra(st.opcoes) ? null : bt("btn-planilhar", "", "inbox", "Planilhar", "apostas novas", () => planilhador("planilhar"), false), ehPerfilExtra(st.opcoes) ? null : bt("btn-corrigir", "", "okc", "Corrigir", "resultados", () => planilhador("corrigir"), false), bt("atualizar", "prim", "ref", "Atualizar", marcadas ? plural(marcadas, "casa", "casas") : "saldos", () => iniciar(), !marcadas && !semCasa.length)), el("div", { class: "rod3" }, pn?.aConfirmar ? el("button", { class: "lk", onclick: () => abrirNoApp("/entrada") }, `Caixa de entrada · ${pn.aConfirmar}`) : null, rodando || ehPerfilExtra(st.opcoes) ? null : el("button", { class: "lk", id: "btn-conferir", onclick: () => planilhador("conferir") }, "Conferir planilhas")));
}
function avisoRestauro() {
  const r = st.restaurada;
  if (st.restauroErro && !r) return el("div", { class: "msg", id: "restauroErro" }, st.restauroErro, " ", el("button", { class: "lk", text: "Abrir a extensão", onclick: () => abrirNoApp("/") }));
  if (!r) return null;
  const faltam = Array.isArray(r.permissoes) ? r.permissoes : [];
  const fechar = async () => {
    st.restaurada = null;
    await chrome.storage.local.remove("configRestaurada");
    render();
  };
  return el("div", { class: "card-site", id: "restaurada" }, el("div", {}, el("b", { text: "Configurações restauradas" }), el("small", { text: textoRestaurado({ ...r, faltam: faltam.length }) })), faltam.length ? el("button", { class: "btn peq prim", id: "darPermissoes", text: "Dar permissões", onclick: () => chrome.permissions.request({ origins: faltam }, async (dada) => {
    if (!dada) return aviso('Sem as permissões, a extensão não lê essas páginas. Toque em "Dar permissões" de novo quando quiser.');
    await fechar();
    aviso("Permissões dadas. Tudo pronto.", true);
  }) }) : el("button", { class: "btn peq", id: "fecharRestaurada", text: "Ok", onclick: fechar }));
}
function telaPrincipal() {
  const pn = st.painel;
  const { linhas, semCasa } = agruparPorCasa(st.paginas, casas());
  const marcadas = linhas.filter((l) => l.casa.incluirNoAtualizar && l.paginas.length).length;
  const rodando = extensaoTrabalhando(st.progresso, st.painelPlan, Date.now());
  const partes = [topo(), caixaMsg()];
  if (rodando) return [...partes, palcoCalmo()];
  if (st.painel == null) return [...partes, el("div", { class: "esqueleto", id: "carregando", role: "status", "aria-label": "Carregando" }, el("div", { class: "esq-bloco alto" }), el("div", { class: "esq-bloco" }), el("div", { class: "esq-bloco" }))];
  if (pn?.erro) {
    partes.push(el("div", { class: "msg" }, pn.erro, " ", null));
  } else if (pn) {
    partes.push(patrimonioNovo(pn));
  }
  if (pn && !pn.erro && st.banco) partes.push(formBanco());
  partes.push(avisoRestauro(), CT.pergunta());
  partes.push(...amigos.cartoes());
  const aba = abaDeSite();
  if (aba && st.quadrosSem?.length && ehMyBetsDuel(aba.url) && st.paginas.some((p) => p.url === aba.url || ehMyBetsDuel(p.url) && new URL(p.url).origin === new URL(aba.url).origin)) partes.push(el("div", { class: "card-site", id: "semPermQuadro" }, avatar("Duel"), el("div", {}, el("b", { text: "My Bets da Duel" }), el("small", { text: `Falta a permissão do quadro do sportsbook (${st.quadrosSem.map((o) => new URL(o).hostname).join(", ")}): sem ela as apostas abertas não são lidas.` })), el("button", { class: "btn peq", text: "Dar permissão do quadro", onclick: darPermissaoQuadro })));
  if (aba && pn && !pn.erro && !amigos.ehPlanilhador(aba.url) && !st.paginas.some((p) => p.url === aba.url)) {
    const casaId = casaDoSite(aba.url, casas(), st.sites);
    const casa = casaPorId(casaId);
    partes.push(casa ? el("div", { class: "card-site" }, avatar(casa.nome), el("div", {}, el("b", { text: casa.nome }), el("small", { text: `Esta página (${TIPOS[tipoDaPagina({ url: aba.url, titulo: aba.title })].toLowerCase()}) ainda não está lembrada.` })), el("button", { class: "btn peq", text: "Adicionar esta página", onclick: () => adicionarPagina(aba.url, aba.title, casa.id) })) : ofereceAdicionarCasa(aba.url, st.textoAba, st.ignorados) ? el("div", { class: "card-site" }, avatar(hostDe(aba.url)), el("div", {}, el("b", { text: hostDe(aba.url) }), el("small", { text: "Parece uma casa de apostas que você ainda não adicionou." }), el("button", { class: "lk", text: "ignorar este site", onclick: () => ignorarSite(aba.url) })), el("button", { class: "btn peq", text: "Adicionar casa", onclick: () => abrirAdicionar(true) })) : null);
  }
  if (st.entrega?.estado === "esperando" && !st.progresso?.rodando) partes.push(el("div", { class: "msg" }, "A leitura terminou, mas a tela Meus dados ainda não a recebeu (nada foi gravado). ", el("button", { class: "lk", text: "Abrir o resumo na extensão", onclick: () => chrome.runtime.sendMessage({ tipo: "abrir-resumo" }).finally(() => window.close()) })));
  if (st.entrega?.estado === "no-painel" && !st.progresso?.rodando && chrome.sidePanel && st.aba?.windowId != null) partes.push(el("button", { class: "t2-resumo", id: "abrirPainel", onclick: () => chrome.sidePanel.open({ windowId: st.aba.windowId }).finally(() => window.close()) }, el("span", { class: "t2-esq", text: `Resumo da última leitura${st.entrega.em ? ` · ${new Date(st.entrega.em).toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" })}` : ""}` }), el("span", { class: "t2-dir", text: "Abrir ›" })));
  const lidas = st.progresso ? Object.values(st.progresso.porCasa ?? {}).filter((c) => c.estado === "pronta" || c.estado === "erro").length : 0;
  const totalCasas = st.progresso ? Object.keys(st.progresso.porCasa ?? {}).length : 0;
  partes.push(botoesNovos(rodando, marcadas, semCasa, lidas, totalCasas, pn));
  if (linhas.length) {
    const ligadas = linhas.filter((l) => l.casa.incluirNoAtualizar);
    partes.push(el("div", { class: "lista-casas" }, (ligadas.length ? ligadas : linhas).map((l) => linhaCasaNova(l.casa, l.paginas))));
  } else if (pn && !pn.erro) {
    partes.push(el("div", { class: "nota", text: 'Nenhuma casa com página lembrada. Abra o site de uma casa (logado) e abra esta janela, ou use "+ Nova casa".' }));
  }
  partes.push(CT.atalho());
  const gruposSem = paginasSemCasaVisiveis(semCasa, casas(), st.sites);
  if (gruposSem.length) {
    partes.push(el("div", { class: "cab", id: "semCasaCab" }, el("span", { text: `Páginas sem casa (${gruposSem.length})` }), el("span", { text: "são lidas" })));
    partes.push(el("div", { class: "casas", id: "semCasa" }, gruposSem.map((g) => el("div", { class: "casa", "data-host": g.host }, el("div", { class: "pg", style: "border:0" }, el("span", { title: g.paginas.map((p) => p.url).join(" · "), text: g.paginas.length > 1 ? `${g.titulo} · ${g.paginas.length} páginas` : g.titulo }), el("button", { class: "lk", text: "esquecer", onclick: () => esquecerVarias(g.paginas.map((p) => p.url)) })), casas().length ? el("select", { class: "inp", "aria-label": "Vincular a uma casa", onchange: async (e) => {
      const id = e.target.value;
      if (!id) return;
      const urls = new Set(g.paginas.map((p) => p.url));
      await salvarLocal({ paginas: st.paginas.map((x) => urls.has(x.url) ? { ...x, casaId: id } : x), sites: { ...st.sites, [g.host]: id } });
      render();
    } }, el("option", { value: "", text: "Vincular a uma casa…" }), casas().filter((c) => !c.arquivada).map((c) => el("option", { value: c.id, text: c.nome }))) : null))));
  }
  return partes;
}
function voltar(titulo, para = "principal", sub = null) {
  return el("div", { class: `voltar${sub ? " com-sub" : ""}` }, el("button", { class: "ic", "aria-label": "Voltar", onclick: () => (st.tela = para, st.msg = null, render()) }, icone("back")), el("h2", { text: titulo }), sub ? el("small", { class: "voltar-sub", text: sub }) : null);
}
const seg = (opcoes, atual, aoEscolher) => el("div", { class: "seg", role: "radiogroup" }, opcoes.map(([v, rotulo]) => el("button", { class: v === atual ? "on" : "", role: "radio", "aria-checked": String(v === atual), text: rotulo, onclick: () => aoEscolher(v) })));
function telaAdicionar() {
  const f = st.form;
  const aba = f.comSite ? abaDeSite() : null;
  const partes = [voltar("Adicionar casa"), caixaMsg()];
  if (aba) partes.push(el("div", { class: "card-site" }, avatar(hostDe(aba.url)), el("div", {}, el("b", { text: hostDe(aba.url) }), el("small", { text: f.moedaVista ? `Moeda vista na página: ${f.moedaVista === "USD" ? "US$" : "R$"}` : "Nenhuma moeda vista na página, escolha abaixo." }), el("button", { class: "lk", text: "não é casa: ignorar este site", onclick: () => ignorarSite(aba.url) }))));
  partes.push(el("div", { class: "campo" }, seg([["criar", "Criar casa nova"], ["vincular", "Vincular a uma que já existe"]], f.modo, (v) => (f.modo = v, render()))));
  if (f.modo === "criar") {
    partes.push(el("div", { class: "campo" }, el("label", { for: "nome", text: "Nome da casa" }), el("input", { id: "nome", class: "inp", value: f.nome, maxlength: "60", oninput: (e) => f.nome = e.target.value })));
    partes.push(el("div", { class: "campo" }, el("label", { text: "Moeda" }), seg([["BRL", "R$ · real"], ["USD", "US$ · dólar"]], f.moeda, (v) => (f.moeda = v, render())), el("div", { class: "dica", text: "R$ vira real; USDT, USDC, US$ e $ viram dólar." })));
  } else {
    partes.push(el("div", { class: "campo" }, el("label", { for: "vinc", text: "Casa" }), el("select", { id: "vinc", class: "inp", onchange: (e) => f.vincularId = e.target.value }, casas().filter((c) => !c.arquivada).map((c) => el("option", { value: c.id, text: c.nome, selected: c.id === f.vincularId })))));
  }
  partes.push(el("div", { class: "lin" }, el("button", { class: `chk${f.incluir ? " on" : ""}`, role: "checkbox", "aria-checked": String(f.incluir), "aria-label": "Incluir no Atualizar tudo", onclick: () => (f.incluir = !f.incluir, render()) }, f.incluir ? icone("chk") : null), el("span", { text: "Incluir no Atualizar tudo" })));
  if (aba) {
    const casaId = f.modo === "vincular" ? f.vincularId : null;
    const ja = st.paginas.filter((p) => casaId && p.casaId === casaId);
    const atual = { url: aba.url, titulo: aba.title };
    const todas = [...ja, atual];
    const faltam = tiposQueFaltam(todas);
    partes.push(el("div", { class: "cab", style: "padding-top:0" }, el("span", { text: "Páginas desta casa" }), el("span", { text: `${3 - faltam.length} de 3` })));
    partes.push(el("div", { class: "lst" }, ["saldo", "apostas", "transacoes"].map((t) => {
      const daqui = tipoDaPagina(atual) === t || t === "saldo" && !faltam.includes("saldo") && !ja.some((p) => tipoDaPagina(p) === "saldo");
      const tem = !faltam.includes(t);
      return el("div", { class: "it" }, el("span", { class: `st ${tem ? "ok" : "off"}` }, icone(tem ? "okc" : "off")), el("div", {}, el("b", { text: TIPOS[t] }), el("small", { text: tem ? daqui ? `Esta página (${hostDe(aba.url)}), será adicionada ao salvar.` : "Já adicionada." : INSTRUCAO[t] })));
    })));
  }
  partes.push(el("div", { class: "sec" }, el("button", { class: "btn prim", disabled: f.salvando, onclick: salvarCasa }, f.salvando ? "Salvando…" : "Salvar casa"), el("div", { class: "dica", style: "text-align:center;margin-top:7px", text: "Fica só neste navegador." })));
  return partes;
}
const toggle = (ligado, rotulo, aoMudar) => el("button", { class: `tg${ligado ? " on" : ""}`, role: "switch", "aria-checked": String(ligado), "aria-label": rotulo, onclick: () => aoMudar(!ligado) });
function caixaFiltros() {
  if (!st.caixaFiltros) {
    st.caixaFiltros = el("div", { class: "filtros" });
    montarFiltros(st.caixaFiltros, { appUrl: st.appUrl });
  }
  return st.caixaFiltros;
}
function grupoCasasConfig() {
  const { linhas } = agruparPorCasa(st.paginas, casas());
  return el("div", { class: "cfg-casas", id: "cfg-casas" }, linhas.length ? el("div", { class: "casas" }, linhas.map((l) => linhaCasa(l.casa, l.paginas))) : el("div", { class: "nota", text: "Nenhuma casa com página lembrada." }));
}
const secao = (titulo, ...f) => el("section", { class: "cfg-sec" }, titulo ? el("h3", { class: "cfg-tit", text: titulo }) : null, ...f);
const cartaoCfg = (cls, ...f) => el("div", { class: `cfg-card${cls ? ` ${cls}` : ""}` }, ...f);
const listaCfg = (...f) => el("div", { class: "cfg-card cfg-lista" }, ...f);
function valorGrande(v, m = "BRL") {
  if (typeof v !== "number") return el("div", { class: "cfg-valor", text: "—" });
  const t = dinheiroColado(v, m);
  const i = t.indexOf("$") + 1;
  return el("div", { class: "cfg-valor" }, el("span", { class: "moeda", text: t.slice(0, i) }), el("span", { text: t.slice(i) }));
}
const linhaCfg = ({ tag = "div", id, ic, cor, titulo, sub, dir, onclick, title }) => el(tag, { class: `cfg-linha${onclick ? " link" : ""}`, id, onclick, title }, ic ? el("span", { class: `cfg-ic ${cor ?? ""}` }, icone(ic)) : null, el("div", { class: "tx" }, el("b", { text: titulo }), typeof sub === "string" ? el("small", { text: sub }) : sub), dir === void 0 ? el("span", { class: "seta", text: "›" }) : dir);
const opcao = (titulo, explica, ...controles) => el("div", { class: "op cfg-linha", title: typeof explica === "object" ? explica.longo : null }, el("div", { class: "tx" }, typeof titulo === "string" ? el("b", { text: titulo }) : titulo, el("small", { text: typeof explica === "object" ? explica.curto : explica })), ...controles);
function partesConfig() {
  const o = st.opcoes;
  const pn = st.painel;
  const conexao = !pn?.erro ? cartaoCfg("cfg-conexao", el("span", { class: "ponto ok" }), el("b", { text: "App conectado" }), el("small", { text: "enviando leituras" })) : cartaoCfg("cfg-conexao erro", el("span", { class: "ponto erro" }), el("div", { class: "tx" }, el("b", { text: pn.status === 401 ? "Feche e abra o navegador" : "App sem conexão" }), el("small", { text: pn.erro })), pn.status === 401 ? el("button", { class: "btn-c", text: "Abrir", onclick: () => abrirNoApp("/") }) : null);
  const av = st.avancado;
  const foraOuArq = casas().filter((c) => !c.outroPerfil && (c.arquivada || !c.incluirNoAtualizar));
  const ligadas = agruparPorCasa(st.paginas, casas()).linhas;
  const ir = (tela) => () => (st.tela = tela, st.msg = null, render());
  const base = pn?.conferencia?.principal?.base ?? pn?.bancaBase;
  return { principal: () => [pn && !pn.erro ? secao("Dinheiro", cartaoCfg("cfg-din", el("div", { class: "din-l1" }, el("div", {}, el("small", { class: "rot", text: "Banca base" }), valorGrande(base)), el("button", { class: "btn-c", id: "editarBase", text: "Trocar", onclick: () => (st.banco = { base: true, texto: String(base ?? "").replace(".", ","), salvando: false }, st.tela = "principal", render()) })), el("small", { class: "dica", text: "Vale neste mês e nos próximos" })), typeof pn.saldoBanco === "number" ? cartaoCfg("cfg-din", el("div", { class: "din-l1" }, el("div", {}, el("small", { class: "rot", text: "Banco" }), valorGrande(pn.saldoBanco)), el("button", { class: "btn-c azul", id: "editarBanco", text: "Atualizar", onclick: () => (st.banco = { texto: String(pn.saldoBanco).replace(".", ","), salvando: false }, st.tela = "principal", render()) })), el("small", { class: "dica", text: "Último valor digitado" }), typeof base === "number" && Math.abs(pn.saldoBanco - base) >= 5e-3 ? el("div", { class: `faixa ${pn.saldoBanco > base ? "ok" : "erro"}`, text: `${pn.saldoBanco > base ? "+" : "−"} ${dinheiroColado(Math.abs(pn.saldoBanco - base))} ${pn.saldoBanco > base ? "acima" : "abaixo"} da banca base` }) : null) : null) : null, secao("Perfil do Brave", cartaoCfg("cfg-perfil", el("div", { class: "perfil-l1" }, el("span", { class: "logo azul", text: (normPerfil(o.perfil) || "Principal")[0].toUpperCase() }), el("div", { class: "tx" }, el("b", { text: normPerfil(o.perfil) || "Principal" }), el("small", { text: ehPerfilExtra(o) ? "Perfil extra: só lê as contas dele, nunca abre o ProStake" : "ProStake, Planilhar e Corrigir" }))), el("input", { class: "inp", id: "perfil-nome", value: normPerfil(o.perfil), placeholder: "Principal", "aria-label": "Nome deste perfil", onchange: async (e) => {
    const perfil = normPerfil(e.target.value);
    await salvarOpcoes({ perfil, ...perfil ? { prostake: false } : {} });
    await carregarPainel();
    aviso(perfil ? `Este perfil agora é o "${perfil}". Abra o site da conta e clique em "Adicionar esta página" (a conta é criada como "Casa (${perfil})").` : "Este é o perfil principal.", true);
  } }), el("small", { class: "dica", text: ehPerfilExtra(o) ? "Apague o nome para voltar a ser o perfil principal." : "Num perfil extra do Brave, escreva o apelido da conta (ex.: Conta3)." }))), secao("Geral", listaCfg(linhaCfg({ tag: "button", id: "ir-casas", ic: "casa", cor: "verde", titulo: "Casas no Atualizar", sub: el("span", { class: "selo-v", text: `${ligadas.filter((l) => l.casa.incluirNoAtualizar).length} de ${ligadas.length} ligadas` }), onclick: ir("config-casas") }), linhaCfg({ tag: "button", id: "cfg-planilhas", ic: "grade", cor: "azul", titulo: "Planilhas", sub: "Quais conferir e em quais planilhar", onclick: () => amigos.abrirPlanilhas() }), linhaCfg({ tag: "button", id: "cfg-tutorial", ic: "estrela", cor: "lilas", titulo: "Tutorial", sub: "Como adicionar casas e planilha", onclick: () => amigos.abrirTutorial() }), linhaCfg({ tag: "button", id: "cfg-dados", ic: "gear", cor: "ambar", titulo: "Meus dados", sub: "Cópia de segurança, restaurar e apagar", onclick: () => abrirNoApp("#copia") }), linhaCfg({ ic: "relogio", cor: "ambar", titulo: "Planilhar a partir de", sub: "Só jogos deste dia em diante", title: "O botão Planilhar só lança jogos deste dia em diante (00:00 de Brasília).", dir: el("input", { type: "date", class: "hora", id: "planilhar-desde", value: /^\d{4}-\d{2}-\d{2}$/.test(o.planilharDesde ?? "") ? o.planilharDesde : "", "aria-label": "Planilhar apostas a partir de", onchange: (e) => salvarOpcoes({ planilharDesde: e.target.value || "" }) }) }))), o.prostake === true ? secao("Conferir a partir de", caixaFiltros()) : null, secao("Avisos", listaCfg(opcao("Número no ícone", "Quantos itens esperam sua confirmação", toggle(o.numeroNoIcone, "Número no ícone", (v) => salvarOpcoes({ numeroNoIcone: v }))), opcao("Lembrete diário", "Avisa para rodar o Atualizar tudo", el("input", { type: "time", class: "hora", value: o.lembreteHora, disabled: !o.lembrete, "aria-label": "Horário do lembrete", onchange: (e) => salvarOpcoes({ lembreteHora: e.target.value || "09:00" }) }), toggle(o.lembrete, "Lembrete diário", (v) => salvarOpcoes({ lembrete: v }))))), secao(null, listaCfg(linhaCfg({ tag: "button", id: "ir-avancado", ic: "gear", cor: "cinza", titulo: "Avançado", sub: "Leitura e manutenção", onclick: ir("config-avancado") })))], avancado: () => [conexao, secao("Leitura", listaCfg(opcao("Casas ao mesmo tempo", { curto: "Uma termina, outra começa", longo: "Quando uma termina, começa a próxima." }, el("div", { class: "step" }, el("button", { "aria-label": "Menos", text: "−", onclick: () => salvarOpcoes({ concorrencia: Math.max(1, o.concorrencia - 1) }) }), el("span", { text: String(o.concorrencia) }), el("button", { "aria-label": "Mais", text: "+", onclick: () => salvarOpcoes({ concorrencia: Math.min(5, o.concorrencia + 1) }) }))), opcao("Modo cauteloso", { curto: "Pausa de 1–3 s entre cliques", longo: "Pausas de 1 a 3 s entre cliques, como uma pessoa." }, toggle(o.cauteloso, "Modo cauteloso", (v) => salvarOpcoes({ cauteloso: v }))), opcao("Modo rápido", { curto: "Lê o ProStake em janela minimizada", longo: "Lê e grava no ProStake sem reabrir a planilha inteira e lê numa janela minimizada. Desligue para comparar os tempos." }, toggle(o.modoRapido !== false, "Modo rápido", (v) => salvarOpcoes({ modoRapido: v }))), opcao("Gravar numa volta", { curto: "Grava e confere tudo de uma vez", longo: "Gravar usa a leitura do ProStake do botão (se tiver menos de 1 min) e grava e confere tudo de uma vez, parando no 1º erro. Desligue para reler o ProStake e gravar a 1ª antes do resto." }, toggle(o.gravarUmaVolta !== false, "Gravar numa volta", (v) => salvarOpcoes({ gravarUmaVolta: v }))), opcao("Leitura direta", { curto: "Stake e Duel sem clicar em “Próximo”", longo: "Stake (Definido) e Duel (My Bets): as páginas seguintes são pedidas direto pela página da casa (o mesmo pedido do site, 1,5 a 3 s entre um e outro), sem clicar em Próximo / Show more. Se falhar, volta a clicar." }, toggle(o.leituraDireta !== false, "Leitura direta", (v) => salvarOpcoes({ leituraDireta: v }))), opcao("Ler sem abrir abas", { curto: "Lê casas num quadro invisível", longo: "Lê as casas (1win e My Bets da Duel) e o ProStake num quadro invisível: sem aba, sem janela, sem clique. Se o quadro falhar, a página é lida pela aba, como antes. Liga também o Modo rápido." }, toggle(o.casasSemAba === true && o.prostakeSemAba === true && o.atualizarSemAba !== false, "Ler sem abrir abas", (v) => salvarOpcoes({ casasSemAba: v, prostakeSemAba: v, atualizarSemAba: v, ...v ? { modoRapido: true } : {} }))), ehPerfilExtra(o) ? opcao("Ler o ProStake", AVISO_PERFIL_EXTRA) : opcao("Ler o ProStake", { curto: "Só lê no fim do Atualizar, nunca clica", longo: "No fim do Atualizar tudo, abre o ProStake (logado por você) só para LER as planilhas escolhidas e conferir com as casas. Nenhum clique lá." }, toggle(o.prostake === true, "Ler o ProStake", async (v) => {
    if (v && !await chrome.permissions.request({ origins: ["https://prostakemanager.com/*"] }).catch(() => false)) return aviso("Sem a permissão do site, o ProStake não é lido.");
    await salvarOpcoes({ prostake: v });
  })), opcao("Ler casas com erro", { curto: "Tenta de novo as que falharam", longo: "Lê de novo as páginas que não deram resultado na última vez." }, toggle(o.lerComErro, "Ler casas com erro", (v) => salvarOpcoes({ lerComErro: v }))))), st.mostrarTestes ? secao("Testes", listaCfg(...testesCfg(o))) : null, secao("Manutenção", listaCfg(opcao("Cópia das configurações", { curto: textoUltimaCopia(st.copiaConfig), longo: "Uma cópia (dados e configurações) vai sozinha para a pasta Downloads, no arquivo banca-copia.json. Para voltar, aqui ou em outro computador: Meus dados → Restaurar." }, el("button", { class: "btn-c", id: "guardarCopia", text: "Guardar agora", onclick: async () => {
    await chrome.runtime.sendMessage({ tipo: "guardarConfig" }).catch(() => {
    });
    st.copiaConfig = (await chrome.storage.local.get("copiaConfig")).copiaConfig ?? null;
    const boa = !!st.copiaConfig?.em && !st.copiaConfig.erro;
    aviso(boa ? `Cópia guardada ${st.copiaConfig.onde ?? "na extensão"}.` : textoUltimaCopia(st.copiaConfig), boa);
  } })), (() => {
    const linha = opcao("Lembrar por endereço", "Ensina uma página de casa que a extensão não reconhece", el("button", { class: "btn-c", text: av === "end" ? "Fechar" : "Colar", onclick: () => (st.avancado = av === "end" ? null : "end", render()) }));
    if (av === "end") {
      const inp = el("input", { class: "inp", placeholder: "https://...", "aria-label": "Endereço da página" });
      linha.append(el("div", { class: "sub" }, inp, el("button", { class: "btn-c", text: "Lembrar", onclick: () => {
        try {
          const u = new URL(inp.value.trim());
          if (u.protocol !== "https:") throw new Error("https");
          adicionarPagina(u.href, `${hostDe(u.href)}${u.pathname}${u.search}`, casaDoSite(u.href, casas(), st.sites));
        } catch {
          aviso("Endereço inválido (precisa começar com https://).");
        }
      } })));
    }
    return linha;
  })(), (() => {
    const linha = opcao("Casas fora e arquivadas", "Casas que não entram no Atualizar tudo", el("button", { class: "btn-c", text: av === "fora" ? "Fechar" : "Ver", onclick: () => (st.avancado = av === "fora" ? null : "fora", render()) }));
    if (av === "fora") linha.append(el("div", { class: "sub", style: "flex-direction:column" }, foraOuArq.length ? foraOuArq.map((c) => el("div", { class: "pg" }, el("span", { text: `${c.nome} · ${c.arquivada ? "arquivada" : "fora do Atualizar tudo"}` }), c.arquivada ? null : el("button", { class: "lk", text: "incluir", onclick: () => alternarIncluir(c) }))) : el("div", { class: "vazio", text: "Nenhuma." })));
    return linha;
  })(), opcao(el("b", { class: "perigo", text: "Esquecer todas as páginas" }), "Apaga só as páginas lembradas · pede confirmação", el("button", { class: "btn-c perigo", text: "Esquecer", disabled: !st.paginas.length, onclick: async () => {
    if (!confirm(`Esquecer as ${st.paginas.length} páginas lembradas? As casas e os dados não mudam.`)) return;
    await salvarLocal({ paginas: [] });
    aviso("Páginas esquecidas.", true);
  } }))))] };
}
function testesCfg(o) {
  const botaoTeste = (id, tipo) => el("button", { class: "btn-c", id, text: "Testar", onclick: async (ev) => {
    const b = ev.currentTarget;
    b.disabled = true;
    b.textContent = "Testando…";
    const r = await chrome.runtime.sendMessage({ tipo }).catch((e) => ({ ok: false, texto: String(e?.message ?? e) }));
    b.disabled = false;
    b.textContent = "Testar";
    aviso(`${r?.ok ? "✓ " : "✕ "}${r?.texto ?? "sem resposta"}`);
  } });
  return [o.prostake === true ? opcao("Teste: ProStake sem aba", "Abre o ProStake num quadro invisível (sem aba) e só LÊ: sessão, planilhas e pendentes. Não muda nada no uso normal.", botaoTeste("prova-quadro", "prova-quadro")) : null, opcao("Teste: casas sem aba", "Abre as páginas de apostas da Stake, Duel e 1win num quadro invisível (sem aba nem janela), todas juntas, só para LER. Não muda nada no uso normal.", botaoTeste("prova-casas", "prova-casas"))];
}
function tituloAvancado() {
  const v = voltar("Avançado", "config");
  const h = v.querySelector("h2");
  let t = null;
  const parar = () => clearTimeout(t);
  h.addEventListener("pointerdown", () => {
    parar();
    t = setTimeout(() => {
      st.mostrarTestes = !st.mostrarTestes;
      render();
      aviso(st.mostrarTestes ? "Testes de diagnóstico à mostra (toque longo no título de novo para esconder)." : "Testes escondidos.", true);
    }, 800);
  });
  for (const ev of ["pointerup", "pointerleave", "pointercancel"]) h.addEventListener(ev, parar);
  return v;
}
const telaConfig = () => [voltar("Configurações"), caixaMsg(), ...partesConfig().principal()];
const telaConfigAvancado = () => [tituloAvancado(), caixaMsg(), ...partesConfig().avancado()];
function telaConfigCasas() {
  const ls = agruparPorCasa(st.paginas, casas()).linhas;
  const ult = ls.map((l) => l.casa.ultimaLeituraEm).filter(Boolean).sort().at(-1);
  return [voltar("Casas no Atualizar", "config", `${ls.filter((l) => l.casa.incluirNoAtualizar).length} de ${ls.length} ligadas${ult ? ` · última leitura ${hora(ult)}` : ""}`), caixaMsg(), grupoCasasConfig()];
}
function caixaPlanilhas() {
  if (!st.caixaPlanilhas) {
    st.caixaPlanilhas = el("div", { class: "cfg-planilhas", id: "cfg-planilhas" });
    montarPlanilhas(st.caixaPlanilhas, { appUrl: st.appUrl });
  }
  return st.caixaPlanilhas;
}
const telaConfigPlanilhas = () => [voltar("Planilhas do ProStake", "config", "Escolha onde conferir e onde lançar"), caixaMsg(), ehPerfilExtra(st.opcoes) ? el("div", { class: "nota", text: AVISO_PERFIL_EXTRA }) : caixaPlanilhas()];
function atualizarPalco() {
  const palco = document.getElementById("calma");
  if (!palco || st.tela !== "principal" || !extensaoTrabalhando(st.progresso, st.painelPlan, Date.now())) return false;
  const novo = palcoCalmo();
  const t = palco.querySelector(".frase .t");
  const tn = novo.querySelector(".frase .t");
  if (t && tn && t.textContent !== tn.textContent) t.replaceWith(tn);
  palco.querySelector(".fio")?.replaceWith(novo.querySelector(".fio"));
  palco.querySelector("#calma-det")?.replaceWith(novo.querySelector("#calma-det"));
  palco.querySelector("#calma-ver")?.replaceWith(novo.querySelector("#calma-ver"));
  if (!novo.querySelector("#calma-parar")) palco.querySelector("#calma-parar")?.remove();
  return true;
}
function render() {
  if (atualizarPalco()) return;
  st.calmaUsada = false;
  queueMicrotask(() => {
    if (!st.calmaUsada) st.calmaBarra = st.calmaBarraVista = 0;
  });
  const tela = document.getElementById("tela");
  const telas = { ...amigos.telas, principal: amigos.pronto() ? telaPrincipal : amigos.telas.inicio, adicionar: telaAdicionar, config: telaConfig, "config-casas": telaConfigCasas, "config-planilhas": telaConfigPlanilhas, "config-avancado": telaConfigAvancado, ...CT.telas };
  tela.replaceChildren(...[(telas[st.tela] ?? telaPrincipal)()].flat().filter((x) => x != null && x !== false));
}
const amigos = criarAmigos({ st, el, api, aviso, render: () => render(), voltar, caixaMsg, valor, lerValorBr, salvarLocal, carregarPainel, abaDeSite, hostDe, abrir: abrirNoApp });
let timerPainelPlan = null;
function definirPainelPlan(v) {
  st.painelPlan = v ?? null;
  clearTimeout(timerPainelPlan);
  const falta = Number(st.painelPlan?.ate) - Date.now();
  if (Number.isFinite(falta) && falta > 0) timerPainelPlan = setTimeout(() => render(), falta + 50);
}
chrome.storage.onChanged.addListener(async (mud, area) => {
  if (area === "session" && mud.painelPlanilhador) {
    const antes = extensaoTrabalhando(st.progresso, st.painelPlan, Date.now());
    definirPainelPlan(mud.painelPlanilhador.newValue);
    if (antes && !extensaoTrabalhando(st.progresso, st.painelPlan, Date.now())) await carregarPainel();
    render();
  }
  if (area === "session" && mud.progresso) {
    const antes = st.progresso?.rodando;
    st.progresso = mud.progresso.newValue ?? null;
    if (antes && !st.progresso?.rodando) await carregarPainel();
    render();
  }
  if (area === "local" && (mud.configRestaurada || mud.restauroErro || mud.copiaConfig || mud.paginas || mud.sites || mud.opcoes)) {
    if (mud.configRestaurada) st.restaurada = mud.configRestaurada.newValue ?? null;
    if (mud.restauroErro) st.restauroErro = mud.restauroErro.newValue ?? null;
    if (mud.copiaConfig) st.copiaConfig = mud.copiaConfig.newValue ?? null;
    if (mud.paginas) st.paginas = mud.paginas.newValue ?? [];
    if (mud.sites) st.sites = mud.sites.newValue ?? {};
    if (mud.opcoes) st.opcoes = { ...OPCOES_PADRAO, ...mud.opcoes.newValue ?? {} };
    render();
  }
  if (area === "local" && mud.diario) {
    st.diario = await lerDiario();
    if (document.activeElement?.id !== "nome-conta") render();
  }
  if (area === "local" && mud.statusCasas) {
    st.statusCasas = mud.statusCasas.newValue ?? {};
    render();
  }
  if (area === "local" && (mud.tentativas || mud.entrega)) {
    if (mud.tentativas) st.tentativas = mud.tentativas.newValue ?? {};
    if (mud.entrega) st.entrega = mud.entrega.newValue ?? null;
    render();
  }
});
(async () => {
  versaoNoDisco().then((v) => VERSAO_NOVA = v);
  await trocarVersao().catch(() => {
  });
  const l = await chrome.storage.local.get(["paginas", "sites", "opcoes", "statusCasas", "appUrl", "tentativas", "entrega", "ignorados", "configRestaurada", "restauroErro", "copiaConfig"]);
  Object.assign(st, { paginas: l.paginas ?? [], sites: l.sites ?? {}, opcoes: { ...OPCOES_PADRAO, ...l.opcoes ?? {} }, statusCasas: l.statusCasas ?? {}, tentativas: l.tentativas ?? {}, entrega: l.entrega ?? null, ignorados: Array.isArray(l.ignorados) ? l.ignorados : [], appUrl: (l.appUrl ?? APP_PADRAO).replace(/\/+$/, ""), restaurada: l.configRestaurada ?? null, restauroErro: l.restauroErro ?? null, copiaConfig: l.copiaConfig ?? null });
  st.diario = await lerDiario().catch(() => null);
  chrome.runtime.sendMessage({ tipo: "restaurarConfig" }).catch(() => {
  });
  st.progresso = (await chrome.storage.session.get("progresso")).progresso ?? null;
  definirPainelPlan((await chrome.storage.session.get("painelPlanilhador").catch(() => ({}))).painelPlanilhador ?? null);
  const abaTeste = Number(new URLSearchParams(location.search).get("aba"));
  const [aba] = abaTeste ? [await chrome.tabs.get(abaTeste).catch(() => null)] : await chrome.tabs.query({ active: true, currentWindow: true });
  st.aba = aba ?? null;
  await amigos.carregar();
  render();
  await carregarPainel();
  const site = abaDeSite();
  if (site?.id != null) {
    const [r] = await chrome.scripting.executeScript({ target: { tabId: site.id }, func: () => (document.body?.innerText ?? "").slice(0, 2e4) }).catch(() => [null]);
    st.textoAba = typeof r?.result === "string" ? r.result : "";
    if (ehMyBetsDuel(site.url)) {
      const [q] = await chrome.scripting.executeScript({ target: { tabId: site.id }, func: () => {
        const todos = [];
        const visitar = (raiz) => {
          for (const el2 of raiz.querySelectorAll("*")) {
            if (el2.tagName === "IFRAME") todos.push(el2);
            if (el2.shadowRoot) visitar(el2.shadowRoot);
          }
        };
        visitar(document);
        const qs = todos.map((f) => ({ src: f.src, area: f.getBoundingClientRect().width * f.getBoundingClientRect().height }));
        const maior = qs.filter((x) => x.area > 200 * 200).sort((a, b) => b.area - a.area)[0];
        return maior ? [maior.src] : [];
      } }).catch(() => [null]);
      st.quadros = [...new Set((q?.result ?? []).filter((s) => /^https:\/\//.test(s) || /^http:\/\/(127\.0\.0\.1|[^/]*localhost)(:\d+)?\//.test(s)).map((s) => new URL(s).origin))];
      st.quadrosSem = [];
      for (const o of st.quadros) if (o !== new URL(site.url).origin && !await chrome.permissions.contains({ origins: [`${o}/*`] }).catch(() => false)) st.quadrosSem.push(o);
      render();
    }
    if (amigos.pronto() && !amigos.ehPlanilhador(site.url) && st.tela === "principal" && st.painel && !st.painel.erro && !casaDoSite(site.url, casas(), st.sites) && !st.paginas.some((p) => p.url === site.url) && ofereceAdicionarCasa(site.url, st.textoAba, st.ignorados)) abrirAdicionar(true);
  }
  render();
  chrome.runtime.sendMessage({ tipo: "icone" }).catch(() => {
  });
})();
