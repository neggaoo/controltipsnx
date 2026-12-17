import { APP_LOCAL } from "./local.js";
import { lerValorBr, OPCOES_PADRAO } from "./regras.js";
const main = document.getElementById("main");
function el(tag, props = {}, ...filhos) {
  const e = document.createElement(tag);
  for (const [k, v] of Object.entries(props)) {
    if (k.startsWith("on")) e.addEventListener(k.slice(2), v);
    else if (k === "text") e.textContent = v;
    else if (k === "class") e.className = v;
    else e.setAttribute(k, v);
  }
  e.append(...filhos.flat().filter((f) => f != null && f !== false));
  return e;
}
async function api(caminho, op = {}) {
  const r = await fetch(APP_LOCAL + caminho, op);
  const j = await r.json().catch(() => ({}));
  if (!r.ok) throw new Error(typeof j?.error === "string" ? j.error : `Erro ${r.status}`);
  return j;
}
const din = (v, m = "BRL") => new Intl.NumberFormat("pt-BR", { style: "currency", currency: m }).format(Number(v) || 0);
const quando = (d) => new Date(d).toLocaleString("pt-BR", { day: "2-digit", month: "2-digit", hour: "2-digit", minute: "2-digit" });
let recado = "";
const tentar = (fn) => async () => {
  try {
    await fn();
  } catch (e) {
    recado = `Não deu certo: ${e.message}`;
  }
  await mostrar();
};
function cartaoEntrada(item, casas) {
  const destino = el("select", { "aria-label": "De onde veio / para onde foi" }, el("option", { value: "BANCO", text: "Banco" }), ...casas.filter((c) => c.id !== item.casaId && !c.arquivada).map((c) => el("option", { value: c.id, text: c.nome })));
  const usd = item.casa.moeda === "USD";
  const brl = usd ? el("input", { placeholder: "R$ no banco", inputmode: "decimal", size: "10", "aria-label": "Quanto em R$ no banco" }) : null;
  const aprovar = async () => {
    const v = brl && destino.value === "BANCO" && brl.value.trim() ? lerValorBr(brl.value) : null;
    if (brl && destino.value === "BANCO" && brl.value.trim() && !(v > 0)) throw new Error("valor em R$ inválido");
    const r = await api("/api/entrada/aprovar", { method: "POST", body: JSON.stringify({ itens: [{ id: item.id, destino: destino.value, ...v ? { valorBrl: v } : {} }] }) });
    const ruim = (r.resultados ?? []).find((x) => x.erro);
    recado = ruim ? `Não deu certo: ${ruim.erro}` : "Confirmado.";
  };
  return el("div", { class: "card", "data-entrada": item.id }, el("div", { class: "lin" }, el("b", { text: `${item.tipo === "DEPOSITO" ? "Depósito" : "Saque"} · ${item.casa.nome}` }), el("span", { text: `${din(item.valor, item.moeda)} · ${quando(item.data)}` })), el("div", { class: "bts" }, el("small", { text: item.tipo === "DEPOSITO" ? "Veio de:" : "Foi para:" }), destino, brl, el("button", { class: "prim", text: "Confirmar", onclick: tentar(aprovar) }), el("button", { text: "Ignorar", onclick: tentar(async () => (recado = "Ignorado.", api(`/api/entrada/${item.id}/ignorar`, { method: "POST" }))) })));
}
async function baixarCopia() {
  const copia = await api("/api/amigos/copia");
  const local = await chrome.storage.local.get(["paginas", "sites", "opcoes", "amigosPronto", "amigosPasso", "amigosPlanilhas", "amigosOutro", "planilhasDesmarcadas", "ignorados", "ignoradasPlanilha", "planForaOk", "diario"]);
  const a = el("a", { href: URL.createObjectURL(new Blob([JSON.stringify({ ...copia, local })], { type: "application/json" })), download: `banca-copia-${(/* @__PURE__ */ new Date()).toISOString().slice(0, 10)}.json` });
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 3e4);
  recado = "Cópia baixada. Guarde o arquivo: ele tem os seus dados.";
}
async function livre() {
  const r = await chrome.runtime.sendMessage({ tipo: "amigos-ocupado" }).catch(() => null);
  if (!r || r.ocupado) throw new Error("a extensão está lendo ou gravando: espere terminar");
}
async function guardarAntes() {
  const p = await api("/api/extensao/painel").catch(() => null);
  if (!p || p.casas?.length) await baixarCopia();
}
const endereco = (u) => {
  try {
    const x = new URL(u);
    return x.protocol === "https:" && x.hostname.includes(".");
  } catch {
    return false;
  }
};
const textos = (o) => Object.fromEntries(Object.entries(o && typeof o === "object" ? o : {}).filter(([k, v]) => k.length < 200 && typeof v === "string" && v.length < 200));
async function restaurar(arquivo) {
  const c = JSON.parse(await arquivo.text());
  await livre();
  if (!confirm("Restaurar troca TODOS os dados desta extensão pelos da cópia. Continuar?")) return;
  await guardarAntes();
  await api("/api/amigos/copia", { method: "POST", body: JSON.stringify(c) });
  const l = c.local ?? {};
  const paginas = (Array.isArray(l.paginas) ? l.paginas : []).filter((p) => endereco(p?.url)).map((p) => ({ url: String(p.url), titulo: String(p.titulo ?? "").slice(0, 80), ...typeof p.casaId === "string" ? { casaId: p.casaId } : {} }));
  const opcoes = Object.fromEntries(Object.entries(l.opcoes ?? {}).filter(([k, v]) => k === "planilharDesde" ? typeof v === "string" : k in OPCOES_PADRAO && typeof v === typeof OPCOES_PADRAO[k]));
  const planilhas = (Array.isArray(l.amigosPlanilhas) ? l.amigosPlanilhas : []).filter((p) => typeof p?.id === "string" && typeof p.nome === "string");
  const frases = (x) => Array.isArray(x) ? x.filter((v) => typeof v === "string") : [];
  await chrome.storage.session.clear();
  await chrome.storage.local.clear();
  await chrome.storage.local.set({ paginas, sites: textos(l.sites), opcoes, amigosPronto: true, amigosPlanilhas: planilhas, planilhasDesmarcadas: frases(l.planilhasDesmarcadas), ignorados: frases(l.ignorados), ignoradasPlanilha: l.ignoradasPlanilha && typeof l.ignoradasPlanilha === "object" && !Array.isArray(l.ignoradasPlanilha) ? l.ignoradasPlanilha : {}, planForaOk: frases(l.planForaOk), ...l.diario && typeof l.diario === "object" && !Array.isArray(l.diario) ? { diario: l.diario } : {}, copiaArquivo: { nome: "banca-copia.json" } });
  const origens = [.../* @__PURE__ */ new Set([...paginas.map((p) => `${new URL(p.url).origin}/*`), ...opcoes.prostake ? ["https://prostakemanager.com/*"] : []])];
  recado = "Cópia restaurada.";
  pedirPermissoes = origens.length ? origens : null;
}
let pedirPermissoes = null;
async function mostrar() {
  const { copiaConfig: ultima, copiaArquivo } = await chrome.storage.local.get(["copiaConfig", "copiaArquivo"]).catch(() => ({}));
  const pausada = copiaArquivo?.pausada === true;
  const [pn, conf, entrada] = await Promise.all([api("/api/extensao/painel").catch((e) => ({ erro: e.message })), api("/api/amigos/conferencia").catch(() => null), api("/api/entrada").catch(() => [])]);
  const casas = pn.casas ?? [];
  const q = pn.conferencia;
  const rel = conf?.relatorio;
  const novos = entrada.filter((i) => i.estado === "NOVO");
  const itens = (rel?.planilhas ?? []).flatMap((p) => (p.itens ?? []).map((i) => ({ ...i, planilha: p.planilha?.nome })));
  const d = rel?.dinheiro;
  const arq = el("input", { type: "file", accept: "application/json", "aria-label": "Arquivo da cópia", onchange: (e) => e.target.files[0] ? tentar(() => restaurar(e.target.files[0]))() : null });
  main.replaceChildren(el("h1", { text: "Meus dados" }), recado ? el("div", { class: "card", role: "status", id: "recado", text: recado }) : "", pedirPermissoes ? el("div", { class: "card" }, el("div", { text: "Falta devolver a permissão para ler as suas páginas." }), el("div", { class: "bts" }, el("button", { class: "prim", text: "Dar permissão", onclick: () => chrome.permissions.request({ origins: pedirPermissoes }).then((ok) => ok ? (pedirPermissoes = null, recado = "Pronto.", mostrar()) : null) }))) : "", pn.erro ? el("div", { class: "card av", text: pn.erro }) : "", el("h2", { id: "entrada", text: `Depósitos e saques para confirmar (${novos.length})` }), ...novos.length ? novos.map((i) => cartaoEntrada(i, casas)) : [el("div", { class: "mut", text: "Nada para confirmar." })], el("h2", { text: "Onde está meu dinheiro" }), el("div", { class: "card" }, el("div", { class: "lin" }, el("b", { text: "Dinheiro de hoje" }), el("b", { id: "total", text: din(pn.patrimonioTotal) })), el("div", { class: "lin" }, el("span", { text: "Banco" }), el("span", { text: din(pn.saldoBanco) })), ...casas.filter((c) => !c.arquivada).map((c) => el("div", { class: "lin" }, el("span", { text: c.nome }), el("span", { text: `${din(c.saldoAtual, c.moeda)}${c.emApostas ? ` + ${din(c.emApostas, c.moeda)} em jogo` : ""}` })))), el("h2", { text: "Conferência" }), q ? el("div", { class: "card" }, ...q.linhas.map((l) => el("div", { class: "lin" }, el("span", { text: l.titulo.replace(" ProStake", "") }), el("span", { class: l.ok ? "ok" : "av", text: `${l.ok ? "✓ " : "⚠ "}${l.texto}` })))) : el("div", { class: "mut", text: "Ainda sem conferência: rode o Atualizar." }), d && Array.isArray(d.causas) && d.causas.length ? el("div", { class: "card" }, el("b", { text: "De onde vem a diferença" }), ...d.causas.map((c) => el("div", { class: "lin" }, el("span", { text: c.texto }), el("span", { text: typeof c.valor === "number" ? din(c.valor) : "" })))) : "", itens.length ? el("div", { class: "card" }, el("b", { text: `Apostas para ver (${itens.length})` }), ...itens.slice(0, 100).map((i) => el("div", { class: "lin" }, el("span", { text: `${i.casa}: ${i.texto}` }), el("span", { text: i.planilha ?? "" })))) : "", el("h2", { id: "copia", text: "Cópia de segurança" }), el("div", { class: "card" }, el("div", { text: "Os dados ficam só neste navegador. A cada mudança de configuração (e a cada 6 horas de uso), uma cópia vai sozinha para a pasta Downloads, no arquivo banca-copia.json. Desinstalar a extensão apaga tudo daqui; para voltar (aqui ou em outro computador), use Restaurar e escolha esse arquivo." }), el("div", { id: "ultima-copia", class: ultima?.erro ? "av" : "mut", text: ultima?.em ? `Última cópia: ${quando(ultima.em)}${ultima.onde ? ` · ${ultima.onde.replace(/^em /, "")}` : ""}${ultima.erro ? ` · a última tentativa falhou (${ultima.erro})` : ""}` : "Ainda sem cópia automática (ela começa depois da 1ª casa)." }), pausada ? el("div", { class: "av", id: "copia-pausada" }, el("div", { text: 'A cópia automática está pausada: o seu navegador pergunta onde salvar cada arquivo (e a janela foi fechada). Para a cópia ir sozinha, desligue em Configurações do navegador → Downloads → "Perguntar onde salvar cada arquivo" e toque em Ligar de novo.' }), el("div", { class: "bts" }, el("button", { id: "copia-religar", text: "Ligar de novo", onclick: tentar(async () => {
    await chrome.storage.local.set({ copiaArquivo: { ...copiaArquivo, pausada: false } });
    await chrome.runtime.sendMessage({ tipo: "guardarConfig" }).catch(() => {
    });
    recado = "Cópia automática ligada.";
  }) }))) : "", el("div", { class: "bts" }, el("button", { class: "prim", id: "baixar", text: "Baixar cópia", onclick: tentar(baixarCopia) }), el("label", {}, "Restaurar: ", arq))), el("h2", { text: "Apagar" }), el("div", { class: "card" }, el("div", { text: "Apaga casas, apostas, saldos e páginas lembradas. Não tem volta sem a cópia." }), el("div", { class: "bts" }, el("button", { class: "perigo", id: "apagar", text: "Apagar tudo", onclick: tentar(async () => {
    if (!confirm("Apagar TODOS os dados desta extensão?")) return;
    await livre();
    await guardarAntes();
    await api("/api/amigos/apagar", { method: "POST" });
    await chrome.storage.local.clear();
    await chrome.storage.session.clear();
    recado = "Tudo apagado.";
  }) }))));
  if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView();
}
mostrar();
