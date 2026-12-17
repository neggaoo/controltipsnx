import "./local.js";
import { agruparPaginas, apostaDuvidosa, checagemDaLeitura, juntarSemResultado, linhaDaCasa, linhaEmApostas, montarAmostra, montarEnvio, resultadoDasCasas, temParaConferir, transacaoDuvidosa, transacaoNova } from "./leitores.js";
import { listaConferir, itensConferir, previaConferir, conferirConferidas, modoConferir, saldoZeroSuspeito, zeroConfirmadoNaTela, zeroExplicavel, motivoZero, quadroPlanilha, chaveIgnorar, itensCorrigirPlanilha, itensDesfazerPlanilha, resultadosLidos, mudarIgnoradas, textoCorrigirTodas, mensagemCorrigir, prontidaoCasa, motivoAmostra } from "./regras.js";
import { motivosPlanilhar, AVISO_PERFIL_EXTRA, chavePerfil, APP_PADRAO, OPCOES_PADRAO, casasNaoLidas, tituloManuais, conferirSo, desdePlanilhar, juntarConferenciaProstake, textoTempos, envioFimDoConfirmar, itensParaGravar, caixinhasPlanilhas, marcadasComPlanilhas, totaisPorCasaPlan, casasLidasPlan, textoCasaLida, janelaPlan, PLAN_PASSO, textoPerguntasPlan, gravadasPorPlanilha, linhaManuais, lotesGravar, prostakeReaproveitavel, listaPlanilhador, pedidoPlanilhador, registroLeitura, linhasProstake, relatorioFinal, mancheteResumo, juntarLidos, linhasManchete, vistaCorrigir, avisosCorrigir, apostasTextoGrande, lucroEmFrases, viradaEmLinhas, respostasManuais, situacaoProstake, fraseCalma, fracaoCalma, detalhesCalma, faseAnimacao, CSS_CALMA, painelPlanilhadorOcupado, sinalPainelPlanilhador, casasNaoLidasPlan, avisoCasasNaoLidasPlan, botaoComCasasNaoLidas, planilharParado } from "./regras.js";
import { CSS_FILTROS, montarFiltros } from "./filtros.js";
const CSS_QUADRO = `
.qp-cab{display:flex;justify-content:space-between;align-items:baseline;margin:14px 12px 6px}.qp-cab .sec{margin:0}.qp-hora{color:var(--mfg);font-size:11.5px}
#quadro-planilha .card{margin:0 12px 8px}
.qp-topo{padding:14px}.qp-topo-l{display:flex;gap:12px;align-items:flex-start}
.qp-ico{width:34px;height:34px;border-radius:9px;display:grid;place-items:center;flex:none;font-size:16px;font-weight:700;background:color-mix(in srgb,var(--c) 16%,transparent);color:var(--c)}
.qp-topo h3{margin:0 0 3px;font-size:15px;font-weight:600}.qp-topo p{margin:0;color:var(--mfg);font-size:12.5px;line-height:1.45}
.qp-barra{display:flex;height:7px;border-radius:4px;overflow:hidden;margin:12px 0 8px;background:var(--border);gap:1px}.qp-barra i{display:block;background:var(--c);min-width:3px}
.qp-leg{display:flex;flex-wrap:wrap;gap:4px 12px;font-size:12px;color:var(--mfg)}.qp-leg span::before{content:"";display:inline-block;width:8px;height:8px;border-radius:2px;background:var(--c);margin-right:5px}
.qp-c{padding:0!important;border-left:3px solid var(--c)!important;overflow:hidden}.qp-c[open]{box-shadow:0 0 0 1px color-mix(in srgb,var(--c) 60%,transparent)}
.qp-c>summary{list-style:none;display:flex;gap:11px;align-items:center;padding:11px 12px;cursor:pointer}.qp-c>summary::-webkit-details-marker{display:none}
.qp-txt{flex:1;min-width:0}.qp-txt b{display:block;font-size:14px;font-weight:600;color:var(--fg)}.qp-txt small{display:block;color:var(--mfg);font-size:12px;line-height:1.35;margin-top:2px}
.qp-n{color:var(--c);font-size:17px;font-weight:700;font-variant-numeric:tabular-nums}.qp-seta{color:var(--faint);font-size:10px;width:10px}
.qp-corpo{border-top:1px solid var(--border);padding:10px 12px 12px}.qp-texto{color:var(--mfg);font-size:12.5px}
.qp-acoes-topo{display:flex;gap:8px;margin-bottom:6px}.qp-acoes-topo .qp-btn{flex:1 1 auto;white-space:nowrap;font-size:12px;padding:8px 8px}
.qp-btn{border:1px solid var(--border-forte);background:transparent;color:var(--fg);border-radius:9px;padding:7px 12px;font:inherit;font-size:12.5px;font-weight:600;cursor:pointer}.qp-btn:disabled{opacity:.55;cursor:default}
.qp-btn.cheio{background:var(--ok);color:var(--pfg);border-color:var(--ok);width:100%;padding:10px;font-size:13.5px;margin-bottom:4px}
.qp-btn.amb{color:var(--warn);border-color:color-mix(in srgb,var(--warn) 45%,transparent);background:color-mix(in srgb,var(--warn) 8%,transparent)}
.qp-btn.verde{color:var(--ok);border-color:color-mix(in srgb,var(--ok) 45%,transparent);background:color-mix(in srgb,var(--ok) 8%,transparent)}
.qp-it{padding:10px 0;border-bottom:1px dashed var(--border)}.qp-it:last-child{border-bottom:0}
.qp-l1{display:flex;flex-wrap:wrap;gap:4px 8px;align-items:center;font-size:12px;color:var(--linha2)}
.qp-casa{font-size:10.5px;font-weight:700;letter-spacing:.06em;text-transform:uppercase;padding:2px 7px;border-radius:5px;color:var(--cc);background:color-mix(in srgb,var(--cc) 14%,transparent)}
.qp-jogo{color:var(--jogo);font-weight:600;font-size:13.5px;margin-top:4px}.qp-merc{color:var(--mercado);font-size:12.5px;margin-top:1px}.qp-dif-t{color:var(--warn);font-size:12px;margin-top:2px}
.qp-res.verde{color:var(--ok)}.qp-res.vermelho{color:var(--danger)}.qp-res.ambar{color:var(--warn)}.qp-res.cinza{color:var(--mfg)}
.qp-bot{display:flex;justify-content:flex-end;gap:8px;margin-top:8px}
.qp-caixa{display:grid;grid-template-columns:auto auto 1fr auto;gap:4px 12px;align-items:center;border:1px solid var(--border);border-radius:10px;padding:8px 12px;margin-top:8px}
.qp-caixa small{display:block;font-size:10px;letter-spacing:.06em;text-transform:uppercase;color:var(--mfg)}.qp-seta2{color:var(--mfg)}
.qp-antes{color:var(--danger);text-decoration:line-through;font-weight:600;font-size:14px}.qp-depois{color:var(--ok);font-weight:600;font-size:14px}.qp-dif{text-align:right}.qp-dif b{color:var(--warn);font-size:14px}
.qp-gravado{display:flex;justify-content:space-between;align-items:center;color:var(--ok);font-size:12.5px;font-weight:600;margin-top:8px}
.qp-link{background:none;border:0;color:var(--info);font:inherit;font-size:12.5px;cursor:pointer;padding:0}.qp-link.sub{color:var(--mfg);text-decoration:underline}
.qp-mais{display:block;margin:8px auto 0}.qp-nota{color:var(--mfg);font-size:11.5px;margin-top:10px;line-height:1.4;border-top:1px dashed var(--border);padding-top:8px}
.qp-ign{border:1px solid var(--border);border-radius:10px;padding:8px 12px;margin-top:10px}.qp-ign>b{font-size:12.5px;font-weight:600}
.qp-ign-l{display:flex;justify-content:space-between;gap:8px;padding:6px 0;border-top:1px dashed var(--border);font-size:12.5px}.qp-ign-l:first-of-type{border-top:0}
.qp-aviso{margin:8px 12px;display:flex;justify-content:space-between;align-items:center;gap:8px;padding:10px 12px;border-radius:10px;border:1px solid color-mix(in srgb,var(--ok) 50%,transparent);background:color-mix(in srgb,var(--ok) 14%,var(--card));color:var(--ok);font-size:13px}
.qp-sec{display:flex;align-items:center;gap:8px;margin:14px 0 6px;font-size:11px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:var(--mfg)}.qp-sec::after{content:"";flex:1;height:1px;background:var(--border)}.qp-sec:first-child{margin-top:4px}
.qp-pill{background:var(--border);color:var(--fg);border-radius:999px;padding:1px 8px;font-size:11px;letter-spacing:0}.qp-sec-t{color:var(--mfg);font-size:12.5px;line-height:1.45;margin:0 0 2px}
.qp-vermais{display:block;width:100%;margin:8px 0 4px;padding:9px;border:1px dashed var(--border-forte);border-radius:10px;background:transparent;color:var(--info);font:inherit;font-size:13px;font-weight:600;cursor:pointer}
.qp-cmp{display:grid;grid-template-columns:1fr auto 1fr;gap:2px 12px;align-items:center;border:1px solid var(--border);border-radius:10px;padding:8px 12px;margin-top:8px}.qp-cmp small{display:block;font-size:10px;letter-spacing:.06em;text-transform:uppercase;color:var(--mfg)}
.qp-cmp b{font-size:14.5px;font-weight:700;color:var(--fg)}.qp-cmp b.verde{color:var(--ok)}.qp-cmp b.vermelho{color:var(--danger)}.qp-cmp b.ambar{color:var(--warn)}
.qp-tags{display:flex;flex-wrap:wrap;gap:6px;margin-top:8px}.qp-tag{font-size:11.5px;font-weight:600;padding:2px 8px;border-radius:999px;border:1px solid color-mix(in srgb,var(--t) 45%,transparent);color:var(--t);background:color-mix(in srgb,var(--t) 10%,transparent);white-space:nowrap}
.qp-frase{font-size:13px;color:var(--linha2);margin-top:4px;line-height:1.45}.qp-frase b{color:var(--fg)}
.qp-det{border:1px solid var(--border);border-radius:10px;padding:6px 12px 10px;margin-top:8px}.qp-det h4{margin:8px 0 6px;font-size:10.5px;letter-spacing:.07em;text-transform:uppercase;color:var(--mfg);font-weight:700}
.qp-ids{display:flex;flex-wrap:wrap;gap:4px}.qp-ids code{font:12px ui-monospace,Consolas,monospace;background:var(--border);color:var(--fg);padding:2px 6px;border-radius:5px}
.qp-pl{display:grid;grid-template-columns:44px 1fr auto;gap:2px 10px;padding:7px 0;border-top:1px solid var(--border);font-size:12.5px}.qp-pl .d{color:var(--mfg);font-size:12px;line-height:1.35}.qp-pl .j{color:var(--fg)}.qp-pl .m{color:var(--mercado)}
.qp-rp{align-self:start;font-size:11px;font-weight:600;padding:1px 8px;border-radius:999px;border:1px solid color-mix(in srgb,var(--t) 45%,transparent);color:var(--t);background:color-mix(in srgb,var(--t) 10%,transparent)}
.qp-sel{border-left:2px solid var(--border-forte);padding-left:10px;margin-top:6px;font-size:12.5px}.qp-sel div{margin:2px 0}.qp-sel b{color:var(--fg);font-weight:600}.qp-sel span{color:var(--mercado)}
.qp-bot.esp{justify-content:space-between;align-items:center}.qp-bot-d{display:flex;gap:8px;align-items:center}
.qp-aviso .qp-link{color:var(--ok);font-weight:600}.qp-erro{color:var(--danger);font-size:12px;margin-top:8px}.qp-plan{margin:0 14px 10px;padding:10px 14px;font-size:13px}.qp-plan .qp-link{font-weight:600}.qp-notas{margin:0 14px 8px;color:var(--mfg);font-size:11.5px;line-height:1.5}
`;
document.head.append(Object.assign(document.createElement("style"), { textContent: CSS_FILTROS + CSS_CALMA + CSS_QUADRO }));
const VALIDADE = 15 * 6e4;
const st = { appUrl: APP_PADRAO, resumo: null, casas: [], erroCasas: null, sites: {}, progresso: null, calmaBarra: 0, calmaBarraVista: 0, plDesmarcadas: [], calmaDetalhes: false, calmaFrase: null, grupos: [], saldo: {}, previa: {}, marcadas: {}, abertas: {}, saldoOk: {}, confirmadas: {}, final: null, gravando: false, manuais: null, erroManuais: null, respManuais: {}, cartaoConf: {}, plan: null, planPedido: null, planResumo: null, planErro: null, planRodando: null, planVista: false };
function el(tag, props = {}, ...filhos) {
  const e = document.createElement(tag);
  for (const [k, v] of Object.entries(props)) {
    if (v == null || v === false) continue;
    if (k === "text") e.textContent = typeof v === "string" ? colarMoeda(v) : v;
    else if (k.startsWith("on")) e.addEventListener(k.slice(2), v);
    else if (k === "checked") e.checked = !!v;
    else e.setAttribute(k, v === true ? "" : v);
  }
  for (const f of filhos.flat()) if (f != null && f !== false) e.append(typeof f === "string" ? document.createTextNode(colarMoeda(f)) : f);
  return e;
}
const moeda = (v, m = "BRL") => {
  const n = Number(v) || 0;
  return `${n < 0 ? "−" : ""}${m === "USD" ? "US$" : "R$"}${Math.abs(n).toLocaleString("pt-BR", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
};
const colarMoeda = (t) => String(t).replace(/(R\$|US\$)\s+([−-]?)/g, "$1$2");
const dataCurta = (iso) => new Date(iso).toLocaleString("pt-BR", { day: "2-digit", month: "2-digit", hour: "2-digit", minute: "2-digit" });
const casaDe = (g) => st.casas.find((c) => c.id === g.casaId);
const temErro = (p) => !!p && "erro" in p;
async function postar(caminho, corpo) {
  const r = await fetch(`${st.appUrl}${caminho}`, { method: "POST", credentials: "include", headers: { "Content-Type": "application/json" }, body: JSON.stringify(corpo) });
  if (r.status === 401) throw new Error("Tente de novo.");
  const j = await r.json().catch(() => ({}));
  if (!r.ok) throw Object.assign(new Error(j?.erro || j?.error || `A extensão respondeu com erro (${r.status}).`), { status: r.status });
  return j;
}
async function salvarEstado() {
  if (!st.resumo) return;
  const saldo = Object.fromEntries(Object.entries(st.saldo).filter(([, s]) => s.status !== "gravando"));
  await chrome.storage.session.set({ painelEstado: { lote: st.resumo.lote, saldo, confirmadas: st.confirmadas, final: st.final, relFinal: st.relFinal ?? null, fim: st.fim, feitosPl: st.feitosPl ?? null } }).catch(() => {
  });
}
async function carregarRetidos() {
  try {
    const r = await fetch(`${st.appUrl}/api/extensao/saldo-retido`, { credentials: "include", signal: AbortSignal.timeout(15e3) });
    if (!r.ok) throw new Error(String(r.status));
    const j = await r.json();
    st.retidos = { lista: Array.isArray(j?.retidos) ? j.retidos : [], casas: Array.isArray(j?.casas) ? j.casas : [] };
  } catch {
    st.retidos = null;
  }
  render();
}
async function gravarRetidoPainel(casaId, texto, botao) {
  const v = Number(String(texto ?? "").replace(/\s/g, "").replace(/\.(?=\d{3}(\D|$))/g, "").replace(",", "."));
  if (!casaId || !Number.isFinite(v) || v < 0) {
    botao.textContent = "Valor inválido";
    return;
  }
  botao.disabled = true;
  botao.textContent = "Gravando…";
  try {
    const j = await postar("/api/extensao/saldo-retido", { casaId, valor: v });
    st.retidos = { lista: j.retidos ?? [], casas: j.casas ?? [] };
    st.retidoNovo = {};
    st.retidoEdit = {};
    render();
  } catch (e) {
    botao.disabled = false;
    botao.textContent = `Erro: ${e.message}`;
  }
}
function blocoRetidos() {
  if (!st.retidos) return null;
  const novo = st.retidoNovo ??= {};
  const linhas = st.retidos.lista.map((r) => {
    const ed = st.retidoEdit ??= {};
    const inp2 = el("input", { class: "inp", id: `retido-${r.casaId}`, inputmode: "decimal", "aria-label": `Saldo retido ${r.nome}`, placeholder: "igual", value: ed[r.casaId] ?? "", oninput: (e) => ed[r.casaId] = e.target.value });
    const b2 = el("button", { class: "selo", text: "Gravar", onclick: () => gravarRetidoPainel(r.casaId, inp2.value, b2) });
    return el("div", { class: "tab-man retido", "data-retido": r.casaId }, el("b", { text: `${r.nome} (retido)` }), el("span", { class: "num antes mut", style: "text-align:right", text: moeda(r.valor, r.moeda) }), inp2, b2);
  });
  const sel = el("select", { class: "inp", id: "retido-casa", "aria-label": "Casa com saldo retido", onchange: (e) => novo.casaId = e.target.value }, el("option", { value: "", text: "Casa…" }), ...st.retidos.casas.filter((c) => !st.retidos.lista.some((r) => r.casaId === c.id)).map((c) => el("option", { value: c.id, text: c.nome, selected: novo.casaId === c.id })));
  const inp = el("input", { class: "inp", id: "retido-valor", inputmode: "decimal", "aria-label": "Valor retido", placeholder: "valor", value: novo.texto ?? "", oninput: (e) => novo.texto = e.target.value });
  const b = el("button", { class: "selo", id: "retido-gravar", text: "Gravar", onclick: () => gravarRetidoPainel(novo.casaId, novo.texto, b) });
  return el("div", { id: "retidos" }, ...linhas, el("div", { class: "tab-man retido-novo" }, el("b", { text: "Saldo retido" }), sel, inp, b), el("div", { class: "frase andamento", text: "Saldo retido = dinheiro preso na casa (ex.: em verificação). Entra no patrimônio. 0 tira." }));
}
async function carregarManuais() {
  try {
    const r = await fetch(`${st.appUrl}/api/extensao/manuais`, { credentials: "include", signal: AbortSignal.timeout(15e3) });
    if (r.status === 401) throw new Error("Tente de novo.");
    if (!r.ok) throw new Error(`A extensão respondeu com erro (${r.status}).`);
    const j = await r.json();
    st.manuais = Array.isArray(j?.valores) ? j.valores : [];
    st.erroManuais = null;
    carregarRetidos();
  } catch (e) {
    st.manuais = null;
    st.erroManuais = e.message;
  }
}
async function carregar() {
  const loc = await chrome.storage.local.get(["appUrl", "sites", "opcoes", "planilhasDesmarcadas", "ignoradasPlanilha", "lidosCasas", "paginas", "planForaOk"]);
  st.planForaOk = Array.isArray(loc.planForaOk) ? loc.planForaOk : [];
  st.lembradas = Array.isArray(loc.paginas) ? loc.paginas : [];
  st.lidos = loc.lidosCasas && typeof loc.lidosCasas === "object" ? loc.lidosCasas : null;
  st.ign = loc.ignoradasPlanilha && typeof loc.ignoradasPlanilha === "object" ? loc.ignoradasPlanilha : {};
  st.desdePl = desdePlanilhar(loc.opcoes?.planilharDesde);
  st.plDesmarcadas = Array.isArray(loc.planilhasDesmarcadas) ? loc.planilhasDesmarcadas : [];
  st.appUrl = (loc.appUrl || APP_PADRAO).replace(/\/+$/, "");
  st.sites = loc.sites ?? {};
  const ses = await chrome.storage.session.get(["painelEstado", "progresso"]);
  const { resumoPainel, resumoPlanilhador } = await chrome.storage.local.get(["resumoPainel", "resumoPlanilhador"]);
  st.progresso = ses.progresso ?? null;
  const { planilhadorPedido, planilhadorErro } = await chrome.storage.session.get(["planilhadorPedido", "planilhadorErro"]).catch(() => ({}));
  st.planPedido = planilhadorPedido ?? null;
  st.planErro = planilhadorErro ?? null;
  st.planResumo = resumoPlanilhador ?? null;
  st.planVista = !!st.planPedido && Date.now() - (st.planPedido.em ?? 0) < 10 * 6e4;
  const pn = await chrome.runtime.sendMessage({ tipo: "painel" }).catch(() => ({ erro: "A extensão não respondeu." }));
  st.erroCasas = pn?.erro ?? null;
  st.casas = Array.isArray(pn?.casas) ? pn.casas : [];
  st.perfil = typeof pn?.perfil === "string" ? pn.perfil : "";
  if (!chavePerfil(st.perfil)) await carregarManuais();
  novoResumo(resumoPainel ?? null, ses.painelEstado ?? null);
  autoPlanilhador();
}
function novoResumo(resumo, estado) {
  const mesmo = !!resumo && !!st.resumo && resumo.lote === st.resumo.lote;
  st.resumo = resumo;
  if (!mesmo) {
    const e = estado && resumo && estado.lote === resumo.lote ? estado : null;
    Object.assign(st, { feitosPl: e?.feitosPl ?? { corrigidas: {}, planilhadas: {} }, qpAviso: null, qpErro: null, saldo: Object.fromEntries(Object.entries(e?.saldo ?? {}).filter(([, s]) => s?.status !== "gravando")), confirmadas: e?.confirmadas ?? {}, final: e?.final ?? null, relFinal: e?.relFinal ?? null, fim: e?.fim ?? {}, previa: {}, marcadas: {}, abertas: {}, saldoOk: {}, plan: st.plan?.fonte?.chave?.startsWith("p:") ? st.plan : null });
  }
  const casasAg = st.casas.map((c) => st.saldo?.[c.id]?.inicial ? { ...c, nova: true, inicialNestaLeitura: true } : c);
  st.grupos = resumo && st.casas.length ? agruparPaginas(resumo.paginas ?? [], casasAg, st.sites) : [];
  enviarRegistroAtualizar();
  enviarEntradasDoPerfil();
  processar();
}
let registroEnviado = null;
let entradasEnviadas = null;
function enviarEntradasDoPerfil() {
  const lote = st.resumo?.lote;
  if (!chavePerfil(st.perfil) || !lote || entradasEnviadas === lote) return;
  const { casas } = pedidoPlanilhador(st.grupos, []);
  if (!casas.length) return;
  entradasEnviadas = lote;
  postar("/api/planilhador/entradas", { perfil: st.perfil, lidaEm: new Date(st.resumo.criadoEm ?? Date.now()).toISOString(), casas: casas.slice(0, 40) }).catch(() => {
  });
}
const ETAPA_CHECAGEM = { leitura: "leitura da página", saldo: "saldo", conferencia: "conferência das apostas na extensão" };
const checagemAtual = () => checagemDaLeitura({ grupos: st.grupos, casas: st.casas ?? [], saldo: st.saldo, previa: st.previa, paginas: st.resumo?.paginas ?? [] });
let checagemEnviada = null;
function enviarChecagem(chk) {
  const lote = st.resumo?.lote;
  if (!lote || !chk.pronta || !st.grupos.length || checagemEnviada === lote || Date.now() - (st.resumo.criadoEm ?? 0) > VALIDADE) return;
  checagemEnviada = lote;
  chrome.storage.session.get("checagemAtualizar").then(({ checagemAtualizar }) => {
    if (checagemAtualizar === lote) return;
    return postar("/api/registro-leitura/checagem", { lote: String(lote).slice(0, 120), versao: chrome.runtime.getManifest().version, botao: "atualizar", ok: chk.ok, problemas: chk.problemas }).then(() => chrome.storage.session.set({ checagemAtualizar: lote }));
  }).catch(() => {
    if (checagemEnviada === lote) checagemEnviada = null;
  });
}
function enviarRegistroAtualizar() {
  const f = fonteResumo();
  const lote = st.resumo?.lote;
  if (!f || !lote || !st.grupos.length || registroEnviado === lote) return;
  registroEnviado = lote;
  chrome.storage.session.get("registroAtualizar").then(({ registroAtualizar }) => {
    if (registroAtualizar === lote) return;
    chrome.storage.session.set({ registroAtualizar: lote }).catch(() => {
    });
    const reg = registroLeitura(f, { botao: "atualizar", rapido: f.rapido, versao: chrome.runtime.getManifest().version });
    guardarLidos(reg);
    return postar("/api/registro-leitura", { registro: reg });
  }).catch(() => {
  });
}
function processar() {
  if (!st.resumo || st.erroCasas) return render();
  const antiga = Date.now() - (st.resumo.criadoEm ?? 0) > VALIDADE;
  for (const g of st.grupos) {
    if (!g.casaId) continue;
    const chave = g.chave;
    if ((g.leitor !== "universal" || g.saldoInicial) && g.saldo && !st.saldo[chave]) {
      const pgsLote = st.resumo?.paginas ?? [];
      const confirmado = zeroConfirmadoNaTela(g, pgsLote);
      const zero = saldoZeroSuspeito(g.saldo, casaDe(g)?.saldoAtual, { confirmado, explicado: zeroExplicavel(g), motivo: motivoZero(g, pgsLote) });
      if (antiga) st.saldo[chave] = { status: "antiga" };
      else if (zero) st.saldo[chave] = { status: "erro", erro: zero };
      else {
        const inicial = g.saldoInicial ? { inicial: true } : {};
        st.saldo[chave] = { status: "gravando", ...inicial };
        const lote = st.resumo.lote;
        postar("/api/leituras", { casaId: g.casaId, leitor: g.leitor, saldo: g.saldo, automatico: true, ...confirmado ? { saldoConfirmado: true } : {}, apostasDaRodada: g.apostas, ...g.conta ? { conta: g.conta } : {} }).then((r) => ({ status: r.saldo?.suspeita ? "suspeita" : "gravado", anterior: r.saldo?.anterior, novo: r.saldo?.novo, ...inicial }), (e) => ({ status: "erro", erro: e.message, ...inicial })).then((v) => {
          if (st.resumo?.lote !== lote) return;
          st.saldo[chave] = v;
          salvarEstado();
          render();
          avisarStatus();
        });
      }
    }
    if (temParaConferir(g) && !st.previa[chave]) {
      st.previa[chave] = { carregando: true };
      const lote = st.resumo.lote;
      postar("/api/leituras/previa", { casaId: g.casaId, leitor: g.leitor, transacoes: g.transacoes, apostas: g.apostas, ...g.conta ? { conta: g.conta } : {}, ...g.abertasNaCasa ? { abertasNaCasa: g.abertasNaCasa } : {} }).then((r) => r, (e) => ({ erro: e.message, ...typeof e.status === "number" ? { status: e.status } : {} })).then((r) => {
        if (st.resumo?.lote !== lote) return;
        st.previa[chave] = r;
        render();
        avisarStatus();
      });
    }
  }
  amostrasAutomaticas();
  render();
  avisarStatus();
}
const amostrasPedidas = /* @__PURE__ */ new Set();
async function amostrasAutomaticas(fonte = st.resumo ? { lote: st.resumo.lote, criadoEm: st.resumo.criadoEm, grupos: st.grupos, paginas: st.resumo.paginas ?? [] } : null, soApostas = false) {
  if (!fonte?.lote || Date.now() - (fonte.criadoEm ?? 0) > VALIDADE) return;
  const lote = fonte.lote;
  const atual = () => st.resumo?.lote === lote || st.planResumo?.lote === lote;
  const hoje = (/* @__PURE__ */ new Date()).toISOString().slice(0, 10);
  const { amostraForaPadrao = {} } = await chrome.storage.local.get("amostraForaPadrao").catch(() => ({}));
  const falhas = (fonte.grupos ?? []).filter((g) => {
    const m = motivoAmostra(g, { soApostas });
    return m === "falha" || m === "foraDoPadrao" && amostraForaPadrao[g.host] !== hoje;
  });
  const candidatas = [...new Set(falhas.map((g) => g.host))].filter((h) => !amostrasPedidas.has(`${lote}|${h}`));
  if (!candidatas.length) return;
  for (const h of candidatas) amostrasPedidas.add(`${lote}|${h}`);
  const { amostrasAuto } = await chrome.storage.session.get("amostrasAuto").catch(() => ({}));
  const feitas = amostrasAuto?.lote === lote ? amostrasAuto.hosts : [];
  const novas = candidatas.filter((h) => !feitas.includes(h));
  if (!novas.length || !atual()) return;
  await chrome.storage.session.set({ amostrasAuto: { lote, hosts: [...feitas, ...novas] } }).catch(() => {
  });
  const fp = novas.filter((h) => motivoAmostra(falhas.find((g) => g.host === h), { soApostas }) === "foraDoPadrao");
  if (fp.length) await chrome.storage.local.set({ amostraForaPadrao: { ...amostraForaPadrao, ...Object.fromEntries(fp.map((h) => [h, hoje])) } }).catch(() => {
  });
  for (const h of novas) {
    const { texto, nome } = amostraDe(falhas.find((g) => g.host === h), fonte.paginas);
    chrome.runtime.sendMessage({ tipo: "amostra-auto", lote, host: h, texto, nome }).catch(() => {
    });
  }
}
function amostraDe(g, paginas = st.resumo?.paginas ?? []) {
  const titulares = [...new Set(st.casas.map((c) => c.titular ?? "").filter((t) => t && !/^principal$/i.test(t)))];
  return { texto: montarAmostra(paginas, g.host, titulares), nome: `amostra-casa-${g.host.replace(/[^a-z0-9.-]/gi, "_")}-${(/* @__PURE__ */ new Date()).toISOString().slice(0, 10)}.txt` };
}
function avisarStatus() {
  if (!st.grupos.length) return;
  const previas = Object.fromEntries(Object.entries(st.previa).filter(([, p]) => !p.carregando));
  const porCasa = resultadoDasCasas(st.grupos, st.saldo, previas, st.confirmadas, "no painel");
  if (!Object.keys(porCasa).length) return;
  chrome.storage.local.get("semResultado").then(({ semResultado = [] }) => chrome.runtime.sendMessage({ tipo: "status-casas", casas: porCasa, lote: st.resumo?.lote, semResultado: juntarSemResultado(semResultado, st.grupos) }).catch(() => {
  }));
}
const precisaDoApp = (g) => !g.casaId || g.leitor === "universal" && g.candidatos.length > 0 && st.saldo[g.chave]?.status !== "gravado";
async function confirmarTudo() {
  st.gravando = true;
  render();
  const out = [];
  const lote = st.resumo?.lote;
  const grupos = st.grupos;
  const confirmadas = {};
  let relFinal = null;
  let fimJaConferido = false;
  for (const g of grupos) {
    const casa = casaDe(g);
    if (!g.casaId || !casa) continue;
    const partes = [];
    const p = st.previa[g.chave];
    try {
      if (st.saldoOk[g.chave] && st.saldo[g.chave]?.status === "suspeita" && g.saldo) {
        await postar("/api/leituras", { casaId: g.casaId, leitor: g.leitor, saldo: g.saldo, ...g.conta ? { conta: g.conta } : {} });
        st.saldo[g.chave] = { ...st.saldo[g.chave], status: "gravado" };
        partes.push(`saldo ${moeda(g.saldo.valor, g.saldo.moeda)}`);
      }
      if (temErro(p)) partes.push(`apostas e transações NÃO conferidas (${p.erro})`);
      if (p && !temErro(p) && !p.carregando) {
        const envio = montarEnvio(g, p, st.marcadas[g.chave] ?? {}, st.abertas[g.chave] ?? {});
        if (temParaConferir(envio)) {
          const r = await postar("/api/leituras", envio);
          if (r.resumoApostas?.novas) partes.push(`${r.resumoApostas.novas} aposta(s) nova(s)`);
          if (r.resumoApostas?.resultados) partes.push(`${r.resumoApostas.resultados} resultado(s)`);
          if (r.resumo?.novas) partes.push(`${r.resumo.novas} depósito(s)/saque(s) para confirmar em Meus dados`);
        }
      }
      if (partes.length) out.push({ casa: casa.nome, texto: partes.join(", "), erro: temErro(p) });
      const ss = st.saldo[g.chave]?.status;
      const saldoPendente = ss === "suspeita" && !st.saldoOk[g.chave] || ss === "antiga" || ss === "erro";
      const previaFalta = temParaConferir(g) && (!p || p.carregando);
      if (!temErro(p) && !saldoPendente && !previaFalta && !precisaDoApp(g)) confirmadas[g.casaId] = true;
    } catch (e) {
      out.push({ casa: casa.nome, texto: e.message, erro: true });
    }
  }
  if (st.resumo?.lote === lote && !chavePerfil(st.perfil)) {
    if (!st.manuais) out.push({ casa: tituloManuais(st.manuais), texto: `não perguntados, ${st.erroManuais ?? "a extensão não respondeu"}`, erro: true });
    else {
      const { corpo, erros } = respostasManuais(st.manuais, st.respManuais);
      for (const e of erros) out.push({ casa: tituloManuais(st.manuais), texto: `${e.texto}, não gravado`, erro: true });
      try {
        if (Object.keys(corpo).length) {
          const r = await postar("/api/extensao/manuais", corpo);
          if (Array.isArray(r?.valores)) st.manuais = r.valores;
          for (const k of [...Object.keys(corpo), ...corpo.iguais ?? []]) delete st.respManuais[k];
        } else await carregarManuais();
        if (!st.manuais) throw new Error(st.erroManuais ?? "a extensão não respondeu");
        const l = linhaManuais(st.manuais);
        out.push({ casa: tituloManuais(st.manuais), texto: l.texto, erro: l.erro });
      } catch (e) {
        out.push({ casa: tituloManuais(st.manuais), texto: `não gravados, ${e.message}`, erro: true });
      }
    }
  }
  if (st.resumo?.lote === lote) {
    const fim = envioFimDoConfirmar(st.resumo?.paginas, { ...st.confirmadas, ...confirmadas });
    const situ = situacaoProstake(st.resumo, Date.now(), !!chavePerfil(st.perfil));
    const fimLote = st.fim = st.fim ?? {};
    const chaveFoto = JSON.stringify([...fim.fechamento?.conferidas ?? []].sort());
    if (chavePerfil(st.perfil)) out.push({ casa: "Foto do dia", texto: "só no perfil principal (este perfil grava só as leituras das contas dele)", erro: false });
    else if (fimLote.foto === chaveFoto) out.push({ casa: "Foto do dia", texto: "já gravada nesta leitura", erro: false });
    else try {
      const f = await postar("/api/fechamento", { ...fim.fechamento, perfil: st.perfil ?? "" });
      fimLote.foto = chaveFoto;
      out.push({ casa: "Foto do dia", texto: `gravada${f?.patrimonioTotal != null ? ` (patrimônio ${moeda(f.patrimonioTotal, "BRL")})` : ""}`, erro: false });
    } catch (e) {
      const repetida = /menos de 1 minuto/.test(e.message);
      if (repetida && fimLote.foto == null) fimLote.foto = chaveFoto;
      out.push({ casa: "Foto do dia", texto: repetida ? "já gravada há menos de 1 minuto" : e.message, erro: !repetida });
    }
    if (!fim.prostake && !fim.prostakeProblema) out.push({ casa: "ProStake", texto: situ.estado === "lendo" ? `${situ.texto} Clique em "Confirmar de novo" quando terminar.` : situ.texto, erro: situ.icone === "falhou" });
    if (fim.prostakeProblema) out.push({ casa: "ProStake", texto: `não conferido: ${fim.prostakeProblema}`, erro: true });
    if (fim.prostake && fimLote.prostake) {
      fimJaConferido = true;
      out.push({ casa: "ProStake", texto: "já conferido nesta leitura", erro: false });
    } else if (fim.prostake) {
      try {
        const r = await postar("/api/prostake", { ...fim.prostake, naoLidas: casasNaoLidas(entradaRelatorio().casas) });
        fimLote.prostake = true;
        out.push(...linhasProstake(r?.relatorio));
        relFinal = r?.relatorio ?? null;
        caixaDosFiltros = null;
        const d = r?.relatorio?.dinheiro;
        if (d) {
          const txt = d.naoLidas?.length && d.status === "DIFERENCA" ? `leitura incompleta (não lida: ${d.naoLidas.join(", ")}), rode o Atualizar de novo` : d.motivo ? `${d.motivo}: patrimônio de hoje ${moeda(d.real, "BRL")}` : `esperado ${moeda(d.esperado - (d.sobraMes?.resta ?? 0), "BRL")} × patrimônio do mês ${moeda(d.real - (d.sobraMes?.resta ?? 0), "BRL")}${d.status === "BATEU" ? " = bate" : ` (diferença ${moeda(d.diferenca, "BRL")})`}`;
          const velhos = Array.isArray(d.naoAtualizados) && d.naoAtualizados.length ? ` · não atualizado hoje (último valor): ${d.naoAtualizados.join(", ")}` : "";
          out.push({ casa: "Dinheiro do mês", texto: `${txt}${velhos}`, erro: d.status === "DIFERENCA" || !!velhos });
        }
      } catch (e) {
        out.push({ casa: "ProStake", texto: e.message, erro: true });
      }
    }
  }
  st.gravando = false;
  if (st.resumo?.lote !== lote) return render();
  st.final = out;
  if (relFinal || !fimJaConferido) st.relFinal = relFinal;
  Object.assign(st.confirmadas, confirmadas);
  st.previa = {};
  await salvarEstado();
  chrome.runtime.sendMessage({ tipo: "recebi", lote }).catch(() => {
  });
  processar();
}
const marcar = (chave, id, v) => st.marcadas[chave] = { ...st.marcadas[chave], [id]: v };
const curta = (t, n = 40) => t && t.length > n ? `${t.slice(0, n - 1).trimEnd()}…` : t ?? "";
const ICONE = { ok: "✓", confira: "!", falhou: "✕", andamento: "…", nova: "+" };
const caixa = (marcado, aoMudar, duvidoso, ...texto) => el("label", { class: `item${duvidoso ? " duv" : ""}` }, el("input", { type: "checkbox", checked: marcado, onchange: (e) => aoMudar(e.target.checked) }), el("span", {}, ...texto));
let abertosUi = /* @__PURE__ */ new Set();
const previasProntas = () => Object.fromEntries(Object.entries(st.previa).filter(([, p]) => !p.carregando));
function fraseAposta(a, m) {
  const v = moeda(a.valor, m);
  const d = curta(a.descricao);
  if (a.acao === "APOSTA") return `Aposta nova ${v} · ${d}`;
  if (a.acao === "SUMIU") return `Fechada: resultado a conferir ${v}, sai do Em apostas · ${d}`;
  const r = a.resultado === "GREEN" ? "Ganhou" : a.resultado === "RED" ? "Perdeu" : a.resultado === "VOID" ? "Devolvida" : a.resultado === "CASHOUT" ? "Cash out" : "Resultado";
  const ret = a.resultado === "GREEN" || a.resultado === "CASHOUT" ? ` (volta ${moeda(a.retorno, m)})` : "";
  return `${r} ${v}${ret} · ${d}`;
}
function itensDaCasa(g, casa) {
  const duv = [];
  const normais = [];
  const s = st.saldo[g.chave];
  if (s?.status === "suspeita" && g.saldo) duv.push(caixa(!!st.saldoOk[g.chave], (v) => st.saldoOk[g.chave] = v, true, `Saldo agora ${moeda(g.saldo.valor, g.saldo.moeda)} (era ${moeda(s.anterior, g.saldo.moeda)}). Está certo?`));
  const p = st.previa[g.chave];
  if (p && !temErro(p) && !p.carregando) {
    for (const t of p.itens.filter(transacaoNova)) {
      const tipo = t.tipo === "DEPOSITO" ? "Depósito" : "Saque";
      if (transacaoDuvidosa(t)) duv.push(caixa(!!st.marcadas[g.chave]?.[t.idExterno], (v) => marcar(g.chave, t.idExterno, v), true, `${tipo} ${moeda(t.valor, casa.moeda)} sem hora: pode já estar no saldo inicial`));
      else normais.push(caixa(st.marcadas[g.chave]?.[t.idExterno] !== false, (v) => marcar(g.chave, t.idExterno, v), false, `${tipo} ${moeda(t.valor, casa.moeda)} · ${dataCurta(t.data)}`));
    }
    const ea = el("div", { class: "emap", "data-ea": g.chave });
    const pintarEA = () => {
      const r = linhaEmApostas(p, st.marcadas[g.chave] ?? {}, apostaDuvidosa);
      if (!r) return;
      ea.className = `emap ${r.bate ? "ok" : "alerta"}`;
      ea.textContent = r.bate ? `✓ Em apostas depois de gravar ${moeda(r.depois, casa.moeda)} = abertas na casa agora` : `Em apostas na extensão ${moeda(r.depois, casa.moeda)} × abertas na casa agora ${moeda(r.casa, casa.moeda)}${r.app !== r.depois ? ` (antes ${moeda(r.app, casa.moeda)})` : ""}`;
    };
    if (p.emApostas) {
      pintarEA();
      normais.push(ea);
    }
    for (const a of p.apostas.filter((x) => x.acao !== "NADA")) {
      const ehDuv = apostaDuvidosa(a);
      const marcado = ehDuv ? !!st.marcadas[g.chave]?.[a.idExterno] : a.escolhivel ? st.marcadas[g.chave]?.[a.idExterno] ?? a.incluir : a.incluir;
      const linha = caixa(marcado, (v) => a.escolhivel && (marcar(g.chave, a.idExterno, v), pintarEA()), ehDuv, fraseAposta(a, casa.moeda), ehDuv && a.aviso ? el("small", { text: curta(a.aviso, 90), title: a.aviso }) : null);
      const aberta = a.podeAbrir ? el("label", { class: "sub-item" }, el("input", { type: "checkbox", checked: st.abertas[g.chave]?.[a.idExterno] ?? !!a.aberta, onchange: (e) => st.abertas[g.chave] = { ...st.abertas[g.chave], [a.idExterno]: e.target.checked } }), "ainda aberta") : null;
      (ehDuv ? duv : normais).push(aberta ? el("div", {}, linha, aberta) : linha);
    }
  }
  return { duv, normais };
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
function palcoCalmo(frase, detalhe, fase) {
  const fixa = frase === st.calmaFrase;
  st.calmaFrase = frase;
  return el("div", { class: "calma", id: "calma", "aria-live": "polite" }, el("div", { class: "frase" }, el("span", { class: `t${fixa ? " fixa" : ""}`, text: frase }), ...[0, 200, 400].map((d) => el("span", { class: "pt", text: ".", style: faseAnimacao(1600, Date.now() - d) }))), barraCalma(fase), detalhe ? el("button", { class: "lk", id: "calma-ver", "aria-expanded": String(st.calmaDetalhes), text: st.calmaDetalhes ? "esconder detalhes" : "ver detalhes", onclick: () => (st.calmaDetalhes = !st.calmaDetalhes, render()) }) : null, detalhe ? el("pre", { id: "calma-det", hidden: !st.calmaDetalhes, text: detalhe }) : null);
}
const nomesCasas = () => Object.fromEntries(st.casas.map((c) => [c.id, c.nome]));
function render() {
  queueMicrotask(avisarPopup);
  st.calmaUsada = false;
  queueMicrotask(() => {
    if (!st.calmaUsada) st.calmaBarra = st.calmaBarraVista = 0;
  });
  const cab = document.getElementById("cab");
  const main = document.getElementById("conteudo");
  const rod = document.getElementById("rodape");
  abertosUi = new Set([...main.querySelectorAll("details[data-k][open]")].map((d) => d.dataset.k));
  const foco = document.activeElement?.id?.startsWith("manual-") ? { id: document.activeElement.id, ini: document.activeElement.selectionStart, fim: document.activeElement.selectionEnd } : null;
  if (foco) queueMicrotask(() => {
    const i = document.getElementById(foco.id);
    if (i && !i.disabled) {
      i.focus();
      i.setSelectionRange(foco.ini, foco.fim);
    }
  });
  main.replaceChildren();
  rod.replaceChildren();
  if (st.erroCasas) {
    cab.textContent = st.erroCasas;
    main.append(el("div", { class: "vazio" }, "Sem as casas o resumo não aparece. ", el("button", { class: "lk", text: "Meus dados", onclick: () => chrome.tabs.create({ url: chrome.runtime.getURL("dados.html") }) })));
    return;
  }
  const lendo = !!st.progresso?.rodando;
  if (st.planVista && st.planPedido) return renderPlanilhador(cab, main, lendo);
  if (!st.resumo && lendo) {
    cab.textContent = "Lendo…";
    main.append(palcoCalmo(fraseCalma({ botao: st.progresso.botao, parando: st.progresso.parando }), detalhesCalma(st.progresso, nomesCasas())));
    return;
  }
  if (!st.resumo) {
    cab.textContent = "Nenhuma leitura ainda";
    main.append(el("div", { class: "vazio", id: "vazio", text: 'Clique em "Atualizar" na janela da extensão: o resumo aparece aqui.' }));
    return;
  }
  cab.textContent = `${lendo ? "Lendo de novo… · " : ""}Leitura de ${dataCurta(st.resumo.criadoEm)} · ${st.grupos.filter((g) => g.casaId).length} casa(s)`;
  const linhasFinal = () => {
    const l = st.final;
    return el("div", { class: "gravado-l", id: "final" }, el("div", { class: "gl-tit", text: "Gravado nesta leitura" }), ...l.length ? l.map((f) => el("div", { class: `gl ${f.erro ? "err" : f.aviso ? "av" : ""}` }, el("span", { text: f.casa }), el("span", { text: f.texto }))) : [el("div", { class: "gl", text: "Nada novo para gravar." })]);
  };
  if (st.final) main.append(cartaoManchete(cartaoRelatorio(), linhasFinal()));
  const blocos = [];
  let aConfirmar = 0;
  for (const g of st.grupos) {
    const casa = casaDe(g);
    if (!casa) continue;
    const { duv, normais } = itensDaCasa(g, casa);
    if (!duv.length && !normais.length) continue;
    aConfirmar += duv.length + normais.length;
    const k = `conf:${g.chave}`;
    const aberto = st.cartaoConf[k] ?? duv.length > 0;
    blocos.push(el("details", { class: "bloco casa-card", "data-confirmar": g.casaId, open: aberto, ontoggle: (e) => st.cartaoConf[k] = e.target.open }, el("summary", {}, el("span", { class: "ini", text: casa.nome.slice(0, 1).toUpperCase() }), el("span", { class: "bloco-nome", text: casa.nome }), el("span", { class: "res" }, duv.length ? el("b", { text: `${duv.length} para ver` }) : null, duv.length && normais.length ? " · " : "", normais.length ? `${normais.length} ${normais.length === 1 ? "item" : "itens"}` : "")), el("div", { class: "itens" }, ...duv, ...normais)));
  }
  if (blocos.length) main.append(el("div", { class: "card", id: "duvidosos" }, el("h2", { class: "conf-titulo", text: `${aConfirmar} para confirmar` }), el("div", { class: "sub", text: "Toque na casa para ver os itens." }), ...blocos));
  const porCasa = resultadoDasCasas(st.grupos, st.saldo, previasProntas(), st.confirmadas, "no painel");
  const linhasCasas = st.grupos.map((g) => linhaCasa(g, porCasa));
  const novas = linhasCasas.filter((l) => l.dataset.icone === "nova").length;
  const ruins = linhasCasas.filter((l) => l.dataset.icone !== "ok" && l.dataset.icone !== "nova").length;
  const nCasas = st.grupos.length;
  main.append(el("details", { class: "card casas saldos-rec", id: "saldos", open: st.saldosAberto ?? (ruins > 0 || novas > 0) }, el("summary", { onclick: (e) => st.saldosAberto = !e.currentTarget.parentElement.open }, el("span", { class: "sr-tit", text: "Saldos por casa" }), el("span", { class: `sr-res ${ruins ? "av" : novas ? "nv" : "ok"}`, text: ruins ? `${ruins} para ver` : novas ? `${novas} ${novas === 1 ? "casa nova" : "casas novas"}` : `${nCasas} ${nCasas === 1 ? "casa" : "casas"} ✓` })), ...linhasCasas));
  const chk = checagemAtual();
  const visiveis = chk.problemas.filter((p) => !(p.casaId && casaDe({ casaId: p.casaId })?.nova === true));
  if (chk.pronta && visiveis.length) main.append(el("div", { class: "card checagem", id: "checagem" }, el("b", { text: `Checagem desta leitura: ${visiveis.length} ${visiveis.length === 1 ? "casa com problema" : "casas com problema"}` }), ...visiveis.map((p) => el("div", { class: "frase falhou", "data-checagem": p.casaId ?? p.host, text: `${p.casa} — ${ETAPA_CHECAGEM[p.etapa]}${p.status ? ` (HTTP ${p.status})` : ""}: ${p.motivo}` }))));
  enviarChecagem(chk);
  if (!chavePerfil(st.perfil)) main.append(el("div", { class: "sec", text: tituloManuais(st.manuais) }), blocoManuais());
  const ps = situacaoProstake(st.resumo, Date.now(), !!chavePerfil(st.perfil));
  main.append(el("div", { class: `card ps-linha ${ps.icone}`, "data-prostake": ps.estado, title: ps.texto }, el("span", { class: `st ${ps.icone}`, text: ICONE[ps.icone] }), el("b", { text: "ProStake" }), el("span", { class: `ps-txt ${ps.icone}`, text: textoProstakeCurto(ps.texto) })));
  if (ps.estado !== "desligado") main.append(el("details", { class: "card rec filtros-ps", "data-k": "filtros", open: abertosUi.has("filtros") }, el("summary", {}, el("span", { text: "Filtros da conferência" })), caixaFiltros()));
  const carregando = Object.values(st.previa).some((p) => p.carregando) || Object.values(st.saldo).some((s) => s.status === "gravando");
  rod.append(el("button", { class: "btn", id: "confirmar", text: st.gravando ? "Gravando…" : carregando ? "Conferindo…" : st.final ? "Confirmar de novo" : aConfirmar ? `Confirmar ${aConfirmar} ${aConfirmar === 1 ? "item" : "itens"}` : "Confirmar tudo", disabled: st.gravando || carregando || lendo, onclick: confirmarTudo }));
}
const fonteResumo = () => st.resumo ? { chave: `r:${st.resumo.lote}`, criadoEm: st.resumo.criadoEm, grupos: st.grupos, paginas: st.resumo.paginas ?? [], tempos: temposLeitura(st.resumo), rapido: st.resumo.rapido === true } : null;
function temposLeitura(r) {
  const t = [];
  if (r?.totalMs) t.push({ etapa: "ler casas", ms: r.totalMs });
  for (const x of r?.tempos ?? []) if (x?.ms) t.push({ etapa: `  · ${String(x.nome ?? "").slice(0, 40)}`, ms: x.ms });
  const ps = (r?.paginas ?? []).find((x) => x?.fonte === "prostake");
  if (ps?.diag?.fechouMs) t.push({ etapa: ps.diag.rapido ? "ler ProStake (rápido)" : "ler ProStake", ms: ps.diag.fechouMs });
  const casas = t.filter((x) => !x.etapa.startsWith("  · ")).reduce((n, x) => n + x.ms, 0);
  return t.length ? `${t.map((x) => `${x.etapa} ${(Math.round(x.ms / 100) / 10).toFixed(1).replace(".", ",")} s`).join(" · ")} · total ${(Math.round(casas / 100) / 10).toFixed(1).replace(".", ",")} s` : "";
}
const CASAS_VALIDADE_MS = 30 * 6e4;
const casasAntigas = (f) => !!f && Date.now() - (f.criadoEm ?? 0) > CASAS_VALIDADE_MS;
let fontePlanCache = null;
function fontePlan() {
  const r = st.planResumo;
  if (!r || !st.casas.length) return null;
  if (fontePlanCache?.r !== r) fontePlanCache = { r, f: { chave: `p:${r.planilhador}:${r.lote}`, criadoEm: r.criadoEm, grupos: agruparPaginas(r.paginas ?? [], st.casas, st.sites), paginas: r.paginas ?? [], tempos: temposLeitura(r), rapido: r.rapido === true, falta: r.faltaPlanilhar ?? null } };
  return fontePlanCache.f;
}
const planPronto = () => !!st.planPedido && st.planResumo?.planilhador === st.planPedido.id && st.planResumo.prostake !== "lendo";
let sinalPopup = null;
function avisarPopup() {
  const f = st.planVista && planPronto() ? fontePlan() : null;
  const o = painelPlanilhadorOcupado({ vista: st.planVista, pedido: st.planPedido, pronto: planPronto(), lendo: !!st.progresso?.rodando, carregando: !!f && (st.plan?.fonte?.chave !== f.chave || !!st.plan?.carregando), erro: !!st.erroCasas || !!planParadoTexto() });
  const chave = o.ocupado ? `${st.planPedido.id}:${o.fase}` : null;
  if (sinalPopup && chave === sinalPopup.chave && (!chave || Date.now() < sinalPopup.renovar)) return;
  sinalPopup = { chave, renovar: Date.now() + 15e3 };
  if (chave) chrome.storage.session.set({ painelPlanilhador: sinalPainelPlanilhador(true, st.planPedido, o.fase, Date.now()) }).catch(() => {
  });
  else chrome.storage.session.remove("painelPlanilhador").catch(() => {
  });
}
setInterval(avisarPopup, 15e3);
function planParadoTexto() {
  return planilharParado({ pedido: st.planPedido, resumo: st.planResumo, erro: st.planErro, rodando: st.planRodando, agora: Date.now() });
}
async function conferirPlanParado() {
  if (!st.planVista || !st.planPedido || planPronto()) return;
  const antes = planParadoTexto();
  const r = await chrome.runtime.sendMessage({ tipo: "planilhador-vivo" }).catch(() => null);
  st.planRodando = typeof r?.rodando === "boolean" ? r.rodando : null;
  if (planParadoTexto() !== antes) render(), avisarPopup();
}
setInterval(conferirPlanParado, 1e4);
addEventListener("pagehide", () => void chrome.storage.session.remove("painelPlanilhador").catch(() => {
}));
async function desdeAtual() {
  const { opcoes } = await chrome.storage.local.get("opcoes").catch(() => ({}));
  return desdePlanilhar(opcoes?.planilharDesde);
}
function autoPlanilhador() {
  if (!st.planVista || !planPronto() || st.erroCasas) return;
  const f = fontePlan();
  if (f && st.plan?.fonte?.chave !== f.chave) {
    pedirPlanilhador(st.planPedido.botao, f);
    const r = st.planResumo;
    if (r?.lote && !r.reaproveitada) amostrasAutomaticas({ lote: r.lote, criadoEm: r.criadoEm, grupos: f.grupos, paginas: f.paginas }, true);
  }
}
const esportesPlan = {};
async function pedirPlanilhador(botao, fonte, manter = null) {
  if (!fonte) return;
  st.plan = { botao, fonte, carregando: true, marcadas: {} };
  render();
  const psPrevia = (fonte.paginas ?? []).find((x) => x?.fonte === "prostake")?.lidaEm ?? null;
  let r;
  let motivosVez = () => [];
  try {
    const desdePl = await desdeAtual();
    const pedido = pedidoPlanilhador(fonte.grupos, fonte.paginas, { desde: desdePl });
    motivosVez = () => motivosPlanilhar({ porCasa: r?.resposta?.porCasa, grupos: fonte.grupos, casas: st.casas, desde: desdePl });
    if (botao === "conferir") pedido.conferirModo = modoConferir(st.confFiltro, fonte.criadoEm ? new Date(fonte.criadoEm).toISOString() : null);
    let registro = null;
    try {
      registro = registroLeitura(fonte, { botao, rapido: fonte.rapido, versao: chrome.runtime.getManifest().version });
      guardarLidos(registro);
    } catch {
    }
    if (!pedido.casas.length) {
      if (registro) postar("/api/planilhador/registro", { registro }).catch(() => {
      });
      const m = motivosVez().map((x) => x.texto);
      throw new Error(`Nenhuma casa desta leitura trouxe apostas para planilhar.${m.length ? ` ${m.join(" ")}` : " Clique de novo."}`);
    }
    r = { resposta: await postar("/api/planilhador", registro ? { ...pedido, registro } : pedido) };
    try {
      r.grandes = apostasTextoGrande(pedido.casas, st.casas);
    } catch {
    }
  } catch (e) {
    r = { erro: e.message };
  }
  if (st.plan?.fonte !== fonte || st.plan?.botao !== botao) return;
  const lista = r.resposta ? botao === "conferir" ? listaConferir(r.resposta) : listaPlanilhador(r.resposta, botao) : null;
  if (botao === "conferir" && r.resposta && !lista) r = { erro: "A extensão não devolveu a conferência: atualize a extensão e tente de novo." };
  const chaves = botao === "conferir" ? (lista?.grupos ?? []).flatMap((g) => g.itens).filter((i) => i.gravar).map((i) => [i.chave, manter?.[i.chave] ?? false]) : (lista?.itens ?? []).map((i) => [i.chave, manter?.[i.chave] ?? i.marcadaNoInicio ?? true]);
  const motivos = botao === "planilhar" && r.resposta ? motivosVez() : [];
  st.plan = { botao, fonte, carregando: false, ...r, motivos, psPrevia: r.resposta ? psPrevia : null, lista: botao === "conferir" && !lista ? null : lista, marcadas: Object.fromEntries(chaves) };
  render();
}
async function lerProstakeAgora(rapido = false) {
  const ps = await chrome.runtime.sendMessage({ tipo: "prostake-ler", rapido }).catch((e) => ({ problema: String(e?.message ?? e) }));
  if (!ps || ps.problema || !Array.isArray(ps.rede) || !ps.rede.length) throw new Error(`não consegui reler o ProStake (${ps?.problema ?? "sem resposta"})`);
  return ps;
}
let ultimoEnvioLocal = 0;
async function gravarPlanilhador() {
  const p = st.plan;
  if (!p?.lista || p.gravando || p.lista.alerta || casasAntigas(p.fonte)) return;
  p.gravando = "Começando…";
  const { botao, fonte } = p;
  const linhas = [];
  let ok = true;
  let feitas = 0;
  let ultima = null;
  let ultimaPs = null;
  const fase = (t) => (p.gravando = t, render());
  p.resultado = null;
  const tempos = [];
  let marco = Date.now();
  const tempo = (etapa) => (tempos.push({ etapa, ms: Date.now() - marco }), marco = Date.now());
  const { opcoes, ultimoGravarEm } = await chrome.storage.local.get(["opcoes", "ultimoGravarEm"]).catch(() => ({}));
  const rapido = { ...OPCOES_PADRAO, ...opcoes ?? {} }.modoRapido === true;
  const umaVolta = { ...OPCOES_PADRAO, ...opcoes ?? {} }.gravarUmaVolta !== false;
  let inicioGravar = null;
  let juntaPs = null;
  let psDaUltima = p.psPrevia ?? null;
  let enviou = false;
  let novasMandadas = 0;
  const corrigidasMandadas = [];
  const chavesGravadas = [];
  try {
    const desde = await desdeAtual();
    const doBotao = umaVolta ? prostakeReaproveitavel(fonte, p.resposta, Date.now(), Math.max(Number(ultimoGravarEm) || 0, ultimoEnvioLocal), p.psPrevia) : null;
    if (doBotao) {
      ultimaPs = doBotao;
      ultima = p.resposta;
      tempo(`ProStake do botão (${Math.round((Date.now() - Date.parse(doBotao.lidaEm)) / 1e3)} s atrás)`);
    } else {
      fase("Relendo o ProStake antes de gravar…");
      ultimaPs = await lerProstakeAgora(rapido);
      tempo(ultimaPs.diag?.rapido ? `ler ProStake (rápido${ultimaPs.diag.canal === "quadro" ? ", sem aba" : ""})` : `ler ProStake${ultimaPs.diag?.rapidoFalhou ? ` [rápido falhou: ${String(ultimaPs.diag.rapidoFalhou).slice(0, 80)}]` : ""}`);
      fase("Conferindo a lista com a planilha de agora…");
      ultima = await postar("/api/planilhador", pedidoPlanilhador(fonte.grupos, [ultimaPs], { desde }));
      psDaUltima = ultimaPs.lidaEm;
      tempo("prévia na extensão");
    }
    if (ultima.prostakeAntigo) throw new Error("a leitura do ProStake veio antiga");
    const { itens, conferir, sumiram } = itensParaGravar(ultima, botao, marcasDoGravar(p), esportesPlan);
    if (sumiram.length) linhas.push(`${sumiram.length} marcada(s) já não estão na lista (já na planilha ou mudaram): não gravei.`);
    if (!itens.length) linhas.push("Nada para gravar.");
    if (rapido && (ultimaPs.diag?.rapido || doBotao)) inicioGravar = new Date(Date.now() - 2 * 6e4).toISOString();
    for (const lote of lotesGravar(itens, umaVolta)) {
      fase(`Gravando ${lote.length > 1 ? `${feitas + 1} a ${feitas + lote.length}` : feitas + 1} de ${itens.length} no ProStake…`);
      enviou = true;
      ultimoEnvioLocal = Date.now();
      await chrome.storage.local.set({ ultimoGravarEm: Date.now() }).catch(() => {
      });
      const g = await chrome.runtime.sendMessage({ tipo: "prostake-gravar", itens: lote, rapido: !!inicioGravar }).catch((e) => ({ erro: String(e?.message ?? e) }));
      tempo(`gravar ${lote.length}`);
      const gravadas = (g?.itens ?? []).filter((i) => i.ok).map((i) => i.chave);
      const recusa = g?.erro ?? (g?.itens ?? []).find((i) => !i.ok)?.erro ?? (!g?.itens ? "sem resposta da página do ProStake" : null);
      feitas += gravadas.length;
      chavesGravadas.push(...gravadas);
      if (gravadas.length) {
        fase("Conferindo na planilha linha a linha…");
        if (inicioGravar) {
          for (const k of gravadas) /^[cd]:/.test(k) ? corrigidasMandadas.push(k.slice(2)) : novasMandadas++;
          const lidas = await chrome.runtime.sendMessage({ tipo: "prostake-conferir", desde: inicioGravar, ids: corrigidasMandadas }).catch((e) => ({ erro: String(e?.message ?? e) }));
          const j = juntarConferenciaProstake(ultimaPs, lidas, { novas: novasMandadas, corrigidas: corrigidasMandadas });
          tempo("buscar as gravadas");
          if (j.problema) {
            ok = false;
            linhas.unshift(`PAREI: ${j.problema}. Confira no ProStake; não gravei mais nada.`);
            break;
          }
          juntaPs = j.ps;
        } else ultimaPs = await lerProstakeAgora();
        ultima = await postar("/api/planilhador", { ...pedidoPlanilhador(fonte.grupos, [juntaPs ?? ultimaPs], { desde }), conferir: conferirSo(conferir, gravadas), semAba: ultimaPs?.diag?.canal === "quadro" });
        psDaUltima = (juntaPs ?? ultimaPs)?.lidaEm ?? null;
        tempo("conferir na extensão");
        const conf = ultima.conferencia ?? [];
        linhas.push(...conf.map((c) => c.texto));
        if (conf.length !== gravadas.length || conf.some((c) => !c.ok)) {
          ok = false;
          linhas.unshift("PAREI: uma linha gravada não bateu com a planilha. Confira no ProStake; não gravei mais nada.");
          break;
        }
      }
      if (recusa) {
        ok = false;
        linhas.unshift(`PAREI: o ProStake não confirmou uma linha (${recusa}), confira no ProStake se ela entrou. ${feitas} gravada(s) e conferida(s) antes disso; o resto não foi gravado.`);
        break;
      }
    }
  } catch (e) {
    ok = false;
    linhas.unshift(`PAREI: ${e.message}. ${feitas ? `${feitas} gravada(s) antes disso, confira no ProStake.` : "Nada foi gravado."}`);
  }
  if (juntaPs) ultimaPs = juntaPs;
  if (enviou && ultimaPs) ultimaPs = { ...ultimaPs, gravouDepois: true };
  if (rapido) chrome.runtime.sendMessage({ tipo: "prostake-fim" }).catch(() => {
  });
  const cronometro = textoTempos(tempos);
  if (cronometro) linhas.push(`Tempos${rapido ? " (modo rápido)" : ""}: ${cronometro}`);
  if (tempos.length) postar("/api/extensao/tempos", { botao: "gravar", rapido, semAba: ultimaPs?.diag?.canal === "quadro", versao: chrome.runtime.getManifest().version, totalMs: tempos.reduce((n, t) => n + t.ms, 0), etapas: tempos.slice(0, 60).map((t) => ({ nome: String(t.etapa).slice(0, 80), ms: Math.max(0, Math.round(t.ms)) })) }).catch(() => {
  });
  if (ultimaPs) {
    fonte.paginas = [...fonte.paginas.filter((x) => x?.fonte !== "prostake"), ultimaPs];
    if (fonte.chave.startsWith("p:") && st.planResumo) chrome.storage.local.set({ resumoPlanilhador: { ...st.planResumo, paginas: fonte.paginas } }).catch(() => {
    });
  }
  const novasOk = chavesGravadas.filter((k) => k.startsWith("n:"));
  if (novasOk.length && st.feitosPl) {
    for (const k of novasOk) st.feitosPl.planilhadas[k.slice(2).replace(/^\s*(.*?)\s*\|/, "$1|")] = true;
    salvarEstado();
  }
  const lista = ultima ? listaPlanilhador(ultima, botao) : p.lista;
  if (st.plan !== p) return;
  st.plan = { ...p, gravando: null, resposta: ultima ?? p.resposta, psPrevia: psDaUltima, lista, marcadas: Object.fromEntries((lista?.itens ?? []).map((i) => [i.chave, p.marcadas[i.chave] ?? i.marcadaNoInicio ?? true])), resultado: { ok, feitas, linhas, porPlanilha: gravadasPorPlanilha(p.lista, chavesGravadas) } };
  render();
}
const planVer = /* @__PURE__ */ new Map();
const usaCaixinhas = (l) => !!l && (l.planilhas ?? []).length > 0;
const marcasDoGravar = (p) => usaCaixinhas(p.lista) ? marcadasComPlanilhas(p.lista, p.marcadas, st.plDesmarcadas) : p.marcadas;
function alternarPlanilha(id, marcada) {
  st.plDesmarcadas = marcada ? st.plDesmarcadas.filter((x) => x !== id) : [.../* @__PURE__ */ new Set([...st.plDesmarcadas, id])];
  chrome.storage.local.set({ planilhasDesmarcadas: st.plDesmarcadas }).catch(() => {
  });
  render();
  queueMicrotask(() => document.querySelector(`input[data-pl="${CSS.escape(id)}"]`)?.focus());
}
function caixinhasGravarEm(l, ocupado) {
  const cxs = caixinhasPlanilhas(l, st.plDesmarcadas);
  return el("div", { class: "pl-destinos", id: "plan-gravar-em" }, el("small", { text: "Gravar em" }), el("div", { class: "pl-cxs" }, ...cxs.map((c) => el("label", { class: `pl-cx${c.marcada ? " on" : ""}` }, el("input", { type: "checkbox", "data-pl": c.id, checked: c.marcada, disabled: ocupado, onchange: (ev) => alternarPlanilha(c.id, ev.target.checked) }), el("span", { text: c.nome }), el("em", { text: `${c.moeda === "USD" ? "US$" : "R$"} · ${c.n || "nenhuma"}` })))));
}
const linhasPorPlanilha = (p) => (p.resultado?.porPlanilha ?? []).map((g) => el("div", { class: "pl-linha plan-por-planilha" }, el("div", {}, el("b", { text: `${g.n} ${p.botao === "corrigir" ? g.n === 1 ? "corrigida" : "corrigidas" : g.n === 1 ? "gravada" : "gravadas"} na ${g.nome}${p.resultado.ok ? " ✓" : ""}` }), el("small", { text: g.casas.join(", ") })), p.resultado.ok ? el("span", { class: "pl-ok", text: "✓" }) : null));
let ngTela = null;
let ngChave = null;
const ngAbertas = /* @__PURE__ */ new Set();
const ngCopiadas = /* @__PURE__ */ new Set();
let ngVerSumiram = 3;
const NG_PERNAS = 3;
const ngCopiar = (t, b, ok = "✓ Copiada") => navigator.clipboard?.writeText(t).then(() => {
  b.textContent = ok;
  b.classList.add("feito");
}).catch(() => b.textContent = "Selecione e copie") ?? Promise.resolve();
function nadaParaGravar(p, l, fonte) {
  const chave = `${fonte?.chave ?? ""}|${p.resposta?.prostakeLidoEm ?? ""}`;
  if (ngChave !== chave) ngChave = chave, ngTela = null, ngAbertas.clear(), ngCopiadas.clear(), ngVerSumiram = 3;
  const okFora = new Set(Array.isArray(st.planForaOk) ? st.planForaOk : []);
  const fora = (l.fora ?? []).filter((f) => !(f.grupo === "nada" && f.id && okFora.has(f.id)));
  const sumiram = l.foraDaPagina ?? [];
  const ir = (t) => () => (ngTela = t, render(), document.getElementById("planilhador")?.scrollIntoView({ block: "start" }));
  const lido = p.resposta?.prostakeLidoEm ?? fonte?.criadoEm ?? null;
  const hora = lido ? (() => {
    const q = new Date(lido).toLocaleString("pt-BR", { day: "2-digit", month: "2-digit", hour: "2-digit", minute: "2-digit" });
    const [d, h] = q.split(", ");
    return `${h} · ${d}`;
  })() : "";
  const topo = (titulo, dir, voltar) => el("div", { class: "ng-topo" }, el("h3", {}, voltar ? el("button", { class: "ng-voltar", id: "ng-voltar", "aria-label": "Voltar", text: "‹", onclick: ir(null) }) : null, titulo), dir);
  if (ngTela === "fora" && fora.length) {
    const mao = fora.filter((f) => f.grupo !== "nada");
    const nada = fora.filter((f) => f.grupo === "nada");
    const cartao = (f, k) => {
      const todas = ngAbertas.has(`m:${k}`);
      const pernas = todas ? f.pernas : f.pernas.slice(0, NG_PERNAS);
      const b = el("button", { class: "ng-lk", text: "Copiar", onclick: () => ngCopiar(f.copiarFora, b) });
      return el("div", { class: "ng-cartao", "data-fora": f.id ?? "" }, el("div", { class: "ng-meta" }, el("span", { text: f.meta }), f.grupo === "nada" ? null : b), el("div", { class: "ng-tit", text: f.tituloCartao }), ...pernas.map((t) => el("div", { class: "ng-perna", text: t })), f.pernas.length > NG_PERNAS && !todas ? el("button", { class: "ng-lk", style: "margin-top:6px", text: `Ver mais ${f.pernas.length - NG_PERNAS} jogos`, onclick: () => (ngAbertas.add(`m:${k}`), render()) }) : null, f.azul ? el("div", { class: "ng-azul", text: f.azul }) : null, f.motivoTexto ? el("div", { class: "ng-nota", text: f.motivoTexto }) : null);
    };
    const marcarOk = async () => {
      const ids = [.../* @__PURE__ */ new Set([...okFora, ...nada.map((f) => f.id).filter(Boolean)])].slice(-500);
      st.planForaOk = ids;
      await chrome.storage.local.set({ planForaOk: ids }).catch(() => {
      });
      if (!mao.length) ngTela = null;
      render();
    };
    return [el("div", { class: "ng", id: "ng-fora" }, topo("Fora da lista", el("span", { class: "ng-n", text: String(fora.length) }), true), el("div", { class: "ng-sub", text: "O Planilhar não grava estas sozinho." }), mao.length ? el("div", { class: "ng-sec" }, el("span", { text: "Planilhar à mão" })) : null, mao.length ? el("div", { class: "ng-lista", id: "ng-mao" }, ...mao.map((f, k) => cartao(f, k))) : null, nada.length ? el("div", { class: "ng-sec" }, el("span", { text: "Nada a fazer" }), el("button", { class: "ng-lk", id: "ng-marcar-ok", text: "Marcar ok", onclick: marcarOk })) : null, nada.length ? el("div", { class: "ng-lista", id: "ng-nada" }, ...nada.map((f, k) => cartao(f, `n${k}`))) : null)];
  }
  if (ngTela === "sumiram" && sumiram.length) {
    const vis = sumiram.slice(0, ngVerSumiram);
    const todas = el("button", { class: "ng-copiar-todas", id: "ng-copiar-todas", text: "Copiar todas", onclick: () => ngCopiar(sumiram.map((f) => f.copiar).join("\n"), todas, "✓ Copiadas").then(() => (sumiram.forEach((f) => ngCopiadas.add(f.id)), render())) });
    return [el("div", { class: "ng", id: "ng-sumiram" }, topo("Sumiram da casa", sumiram.length > 1 ? todas : null, true), el("div", { class: "ng-sub", text: "A casa mostrou antes, mas não estão na planilha. Copie e cole." }), el("div", { class: "ng-lista", id: "ng-sumiram-lista" }, ...vis.map((f) => {
      const feita = ngCopiadas.has(f.id);
      const b = el("button", { class: `ng-lk${feita ? " feito" : ""}`, text: feita ? "✓ Copiada" : "Copiar", onclick: () => ngCopiar(f.copiar, b).then(() => ngCopiadas.add(f.id)) });
      const res = f.resultado ? el("span", { class: /green/.test(f.resultado) ? "ng-res-green" : /red/.test(f.resultado) ? "ng-res-red" : "", text: f.resultado }) : null;
      return el("div", { class: "ng-cartao fp-item", "data-id": f.id }, el("div", { class: "ng-meta" }, el("span", {}, f.meta, res ? " · " : "", res), b), el("div", { class: "ng-tit", text: f.tituloCartao }), f.azul ? el("div", { class: "ng-azul", text: f.azul }) : null);
    }), sumiram.length > vis.length ? el("button", { class: "ng-lk ng-mais", id: "ng-ver-mais", text: `Ver mais ${sumiram.length - vis.length}`, onclick: () => (ngVerSumiram = sumiram.length, render()) }) : null))];
  }
  const casasL = casasLidasPlan({ porCasa: p.resposta?.porCasa, casas: st.casas, grupos: fonte?.grupos });
  const motivoDe = new Map((p.motivos ?? []).map((m) => [m.casa, m.texto]));
  const resolver = [fora.length ? { id: "ng-ir-fora", t: "Fora da lista", s: "Planilhar à mão", n: fora.length, cor: "laranja", tela: "fora" } : null, sumiram.length ? { id: "ng-ir-sumiram", t: "Sumiram da casa", s: "Faltam na planilha", n: sumiram.length, cor: "amarelo", tela: "sumiram" } : null].filter(Boolean);
  return [el("div", { class: "ng", id: "ng-inicio" }, topo("Nada para gravar", el("span", { class: "ng-hora", text: hora })), el("div", { class: "ng-sub", id: "ng-sub", text: resolver.length ? "Tudo o que as casas mostraram já está na planilha, menos o que está em Para resolver." : "Tudo o que as casas mostraram já está na planilha." }), casasL.length ? el("div", { class: "ng-sec" }, el("span", { text: "Casas lidas" })) : null, casasL.length ? el("div", { class: "ng-lista", id: "ng-casas" }, ...casasL.flatMap((c) => {
    const aberta = ngAbertas.has(`c:${c.casa}`);
    const motivo = motivoDe.get(c.casa);
    const dir = el("span", { class: "ng-dir" }, el("span", { text: textoCasaLida(c) }), c.lida && c.fora ? el("span", { class: "ng-fora", text: `· ${c.fora} fora` }) : null, c.lida && !c.fora ? el("span", { class: "ng-check", text: "✓" }) : null);
    return [el("button", { class: `ng-lin${c.lida ? "" : " apagada"}`, "data-casa": c.casa, "aria-expanded": motivo ? String(aberta) : null, onclick: motivo ? () => (aberta ? ngAbertas.delete(`c:${c.casa}`) : ngAbertas.add(`c:${c.casa}`), render()) : null }, el("b", { text: c.casa }), dir), aberta && motivo ? el("div", { class: "ng-motivo", text: motivo }) : null];
  })) : null, resolver.length ? el("div", { class: "ng-sec" }, el("span", { text: "Para resolver" })) : null, resolver.length ? el("div", { class: "ng-lista", id: "ng-resolver" }, ...resolver.map((r) => el("button", { class: "ng-lin ng-res", id: r.id, onclick: ir(r.tela) }, el("span", {}, el("b", { text: r.t }), el("small", { text: r.s })), el("span", { class: "ng-dir" }, el("span", { class: `ng-cont ${r.cor}`, text: String(r.n) }), el("span", { class: "ng-seta", text: "›" }))))) : null)];
}
function cartaoPlanilhador(lendo, fonte) {
  if (chavePerfil(st.perfil)) return el("div", { class: "card" }, el("div", { class: "rf-item", id: "plan-perfil-extra", text: AVISO_PERFIL_EXTRA }));
  const p = fonte && st.plan?.fonte?.chave === fonte.chave ? st.plan : null;
  const ocupado = lendo || !!p?.carregando || !!p?.gravando;
  const botao = (b, texto) => el("button", { class: `btn peq${p?.botao === b ? " sel" : ""}`, id: `plan-${b}`, text: p?.botao === b && p.carregando ? "Conferindo…" : texto, disabled: ocupado || !fonte, onclick: () => b === "conferir" && p?.botao === "conferir" ? conferirDeNovo(p.fonte ?? fonte) : pedirPlanilhador(b, fonte) });
  const filhos = [el("div", { class: "plan-botoes" }, botao("planilhar", "Planilhar"), botao("corrigir", "Corrigir resultados"), botao("conferir", "Conferir"))];
  if (!p) filhos.push(el("div", { class: "rf-item", text: "Usa esta leitura das casas e do ProStake e mostra a lista para conferir. Só grava quando você clicar em Gravar." }));
  else if (p.erro) filhos.push(el("div", { class: "rf-item aviso", id: "plan-erro", text: p.erro }));
  const temposGravar = (p?.resultado?.linhas ?? []).find((t) => t.startsWith("Tempos"));
  if (fonte?.tempos || temposGravar) {
    const texto = [fonte?.tempos ? `Leitura: ${fonte.tempos}` : "", temposGravar ?? ""].filter(Boolean).join("\n");
    filhos.push(el("details", { class: "rf-grupo fraco", id: "plan-tempos", "data-k": "plan-tempos", open: abertosUi.has("plan-tempos") }, el("summary", {}, el("span", { text: "Tempos" })), ...texto.split("\n").map((t) => el("div", { class: "rf-item", text: t })), el("button", { class: "btn peq", id: "plan-copiar-tempos", text: "Copiar tempos", onclick: () => navigator.clipboard.writeText(texto).catch(() => {
    }) })));
  }
  if (p?.gravando) return el("div", { class: "card", id: "planilhador" }, palcoCalmo(fraseCalma({ fase: "gravando" }), String(p.gravando), "gravando"));
  if (p?.resultado?.ok) filhos.push(el("div", { class: "rf-item ok", id: "plan-resultado" }, el("b", { text: `✓ ${p.resultado.feitas} ${p.botao === "corrigir" ? "resultado(s) corrigido(s)" : "aposta(s) planilhada(s)"}` }), el("div", { class: "plan-res", text: "Gravadas e conferidas no ProStake." }), ...linhasPorPlanilha(p), p.resultado.linhas.length ? el("details", { class: "rf-grupo fraco", "data-k": "plan-res-det", open: abertosUi.has("plan-res-det") }, el("summary", {}, el("span", { text: "ver detalhes" })), ...p.resultado.linhas.map((t) => el("div", { class: "plan-res", text: t }))) : null));
  else if (p?.resultado && p.botao !== "conferir") filhos.push(el("div", { class: `rf-item ${p.resultado.ok ? "ok" : "aviso"}`, id: "plan-resultado" }, el("b", { text: p.resultado.ok ? `✓ ${p.resultado.feitas} gravada(s) e conferida(s) na planilha` : "Gravação parada" }), ...linhasPorPlanilha(p), ...p.resultado.linhas.map((t) => el("div", { class: "plan-res", text: t }))));
  if (p?.botao === "conferir") {
    filhos.push(...corpoConferir(p, fonte, ocupado));
    return el("div", { class: "card", id: "planilhador" }, ...filhos);
  }
  if (p?.lista) {
    const l = p.lista;
    if (l.alerta) filhos.push(el("div", { class: "rf-item aviso", id: "plan-alerta", text: l.alerta }));
    if (p.botao === "planilhar" && l.vazio) {
      filhos.push(...nadaParaGravar(p, l, fonte));
      if (!ngTela && l.perguntas.length) filhos.push(el("div", { class: "rf-frase", id: "plan-perguntas", text: "Perguntas (não entram até você responder):" }), ...(l.perguntasResp ?? l.perguntas.map((t) => ({ texto: t }))).map((q) => perguntaPlanilhar(p, q, ocupado)));
      if (!ngTela) for (const a of l.avisos) filhos.push(el("div", { class: "rf-item fraco", text: a }));
      if (!ngTela && fonte?.falta) filhos.push(el("div", { class: "rf-item fraco", id: "plan-falta", text: fonte.falta }));
      return el("div", { class: "card", id: "planilhador" }, ...filhos);
    }
    const cx = usaCaixinhas(l) && !l.vazio;
    const novoCr = p.botao === "corrigir" && !l.vazio;
    if (cx && !novoCr) filhos.push(caixinhasGravarEm(l, ocupado));
    const desm = new Set(cx ? st.plDesmarcadas : []);
    const vista = novoCr ? vistaCorrigir(l, marcasDoGravar(p)) : null;
    if (novoCr) filhos.push(...corrigirNovo(p, l, vista, ocupado, desm, cx));
    else filhos.push(el("div", { class: `rf-linha ${l.vazio && !l.fora.length && !(l.foraDaPagina ?? []).length ? "ok" : ""}`, id: "plan-titulo" }, el("b", { text: l.titulo }), el("span", { class: "rf-v fraco", text: l.lidoEm })));
    const velhas = casasAntigas(fonte);
    const ef = novoCr || l.vazio ? null : marcasDoGravar(p);
    const nGravar = ef ? l.itens.filter((i) => ef[i.chave] !== false).length : 0;
    if (ef) {
      const marcar2 = (v) => (p.marcadas = Object.fromEntries(l.itens.map((i) => [i.chave, v && i.esporte && !esportesPlan[i.chave] ? p.marcadas[i.chave] === true : v])), render());
      const totais = totaisPorCasaPlan(l.itens, ef);
      filhos.push(el("div", { class: "plan-topo", id: "plan-topo" }, el("div", { class: "plan-casas", id: "plan-por-casa" }, ...totais.map((t) => el("span", { class: "plan-casa", "data-casa": t.casa, title: `${t.marcadas} de ${t.total} marcadas`, text: t.marcadas === t.total ? `${t.casa} · ${t.total}` : `${t.casa} · ${t.marcadas} de ${t.total}` }))), el("div", { class: "plan-botoes" }, el("button", { class: "btn peq", id: "plan-marcar", text: l.itens.length > PLAN_PASSO ? `Marcar todas (${l.itens.length})` : "Marcar todas", disabled: ocupado, onclick: () => marcar2(true) }), el("button", { class: "btn peq", id: "plan-desmarcar", text: "Desmarcar todas", disabled: ocupado, onclick: () => marcar2(false) })), l.perguntas.length ? el("button", { type: "button", class: "plan-perg", id: "plan-topo-perguntas", text: textoPerguntasPlan(l.perguntas.length), onclick: () => document.getElementById("plan-perguntas")?.scrollIntoView({ block: "center" }) }) : null, el("button", { class: "btn", id: "plan-gravar", text: p.gravando || (l.alerta ? "Gravar travado: leitura do ProStake antiga" : velhas ? "Gravar travado: leitura das casas antiga" : `Gravar ${nGravar} no ProStake`), disabled: ocupado || !nGravar || !!l.alerta || velhas, onclick: gravarPlanilhador })));
    }
    if (p.botao === "planilhar" && (p.motivos ?? []).length) filhos.push(el("div", { class: "rf-grupo", id: "plan-motivos" }, el("div", { class: "rf-frase", text: l.vazio ? "Por que não há nada para planilhar:" : "Casas sem aposta nova:" }), ...p.motivos.map((m) => el("div", { class: "rf-item", "data-casa": m.casa, text: m.texto }))));
    const chaveVer = `${fonte?.chave ?? ""}|${p.botao}`;
    const jan = janelaPlan(novoCr ? 0 : l.itens.length, planVer.get(chaveVer) ?? PLAN_PASSO);
    for (const i of novoCr ? [] : l.itens.slice(0, jan.mostrar)) {
      const fora = !!i.planilha && desm.has(i.planilha.id);
      filhos.push(el("label", { class: `item plan-item${fora ? " pl-fora" : ""}`, "data-chave": i.chave }, el("input", { type: "checkbox", checked: !fora && p.marcadas[i.chave] !== false, disabled: ocupado || fora, onchange: (ev) => (p.marcadas[i.chave] = ev.target.checked, render()) }), el("span", {}, el("b", { text: i.titulo }), ...i.linhas.map((t) => el("small", { text: t })), i.esporte ? seletorEsporte(p, i, ocupado || fora) : null), cx && i.planilha ? el("span", { class: "pl-dest", text: fora ? `não vai (${i.planilha.nome} desmarcada)` : `→ ${i.planilha.nome}` }) : null));
    }
    if (jan.faltam > 0) {
      const ver = (n) => (planVer.set(chaveVer, n), render());
      filhos.push(el("div", { class: "plan-mais", id: "plan-mais" }, el("button", { class: "btn peq", id: "plan-ver-mais", text: `Ver mais ${jan.proximo} (faltam ${jan.faltam})`, onclick: () => ver(jan.mostrar + jan.proximo) }), jan.faltam > jan.proximo ? el("button", { class: "btn peq", id: "plan-ver-todas", text: `Ver todas (${l.itens.length})`, onclick: () => ver(l.itens.length) }) : null));
    }
    if (l.perguntas.length) filhos.push(el("div", { class: "rf-frase", id: "plan-perguntas", text: "Perguntas (não entram até você responder):" }), ...(l.perguntasResp ?? l.perguntas.map((t) => ({ texto: t }))).map((q) => perguntaPlanilhar(p, q, ocupado)));
    if (l.fora.length) filhos.push(el("details", { class: "rf-grupo fraco", "data-k": "plan-fora", open: abertosUi.has("plan-fora") || l.vazio }, el("summary", {}, el("span", { text: "Fora da lista" }), el("span", { class: "rf-v", text: String(l.fora.length) })), ...l.fora.map((f) => el("div", { class: "rf-item" }, el("b", { text: f.titulo }), `, ${f.texto}`))));
    const fdp = l.foraDaPagina ?? [];
    if (fdp.length) filhos.push(el("details", { class: "rf-grupo", id: "plan-fora-pagina", "data-k": "plan-fora-pagina", open: abertosUi.has("plan-fora-pagina") || l.vazio }, el("summary", {}, el("span", { text: "Não estão mais na página da casa" }), el("span", { class: "rf-v", text: String(fdp.length) })), el("div", { class: "rf-item fraco", text: "A casa mostrou estas apostas antes e elas faltam na planilha. Copie e cole na planilha; depois de lançada, a aposta sai daqui no próximo Atualizar." }), ...fdp.map((f) => {
      const b = el("button", { class: "btn-mini", text: "Copiar", onclick: () => navigator.clipboard?.writeText(f.copiar).then(() => b.textContent = "Copiado ✓").catch(() => b.textContent = "Selecione e copie") });
      return el("div", { class: "rf-item fp-item", "data-id": f.id }, el("b", { text: f.titulo }), f.texto ? ` — ${f.texto} ` : " ", b);
    }), fdp.length > 1 ? (() => {
      const b = el("button", { class: "btn peq", id: "plan-fp-copiar-todas", text: "Copiar todas", onclick: () => navigator.clipboard?.writeText(fdp.map((f) => f.copiar).join("\n")).then(() => b.textContent = "Copiadas ✓").catch(() => b.textContent = "Selecione e copie") });
      return b;
    })() : null));
    const avCr = novoCr ? avisosCorrigir(l.avisos) : null;
    for (const a of avCr ? avCr.outros : l.avisos) filhos.push(el("div", { class: "rf-item fraco", text: a }));
    if (fonte?.falta) filhos.push(el("div", { class: "rf-item fraco", id: "plan-falta", text: fonte.falta }));
    if (avCr?.grandes) filhos.push(avisoTextoGrande(p, avCr));
    if (novoCr) {
      filhos.push(...rodapeCorrigir(p, l, vista, fonte, ocupado));
      return el("div", { class: "card", id: "planilhador" }, ...filhos);
    }
    if (ef) {
      filhos.push(el("div", { class: "rf-item fraco", id: "plan-nota", text: velhas ? "A leitura das casas tem mais de 30 min: clique de novo em Planilhar/Corrigir resultados na tela inicial." : l.alerta ? "Clique de novo no botão acima para ler o ProStake de agora." : "Grava só as marcadas e confere na planilha (usa a leitura do ProStake deste botão se tiver menos de 1 min; senão relê). Para no 1º erro ou se algo não bater." }));
    }
  }
  return el("div", { class: "card", id: "planilhador" }, ...filhos);
}
function seletorEsporte(p, i, desligado) {
  const atual = esportesPlan[i.chave] ?? i.esporte.atual;
  return el("span", { class: "pl-esporte" }, "Esporte: ", el("select", { class: "pl-esporte-sel", "aria-label": `Esporte de ${i.titulo}`, disabled: desligado, onchange: (ev) => (esportesPlan[i.chave] = ev.target.value, p.marcadas[i.chave] = true, render()) }, ...i.esporte.opcoes.map((o) => el("option", { value: o, text: o, selected: o === atual }))));
}
function perguntaPlanilhar(p, q, ocupado) {
  if (!q.responder || !q.id) return el("div", { class: "rf-item aviso plan-pergunta", text: q.texto });
  const responder = async (resposta, b) => {
    for (const x of b.parentNode.querySelectorAll("button")) x.disabled = true;
    b.textContent = "Gravando…";
    try {
      await postar("/api/planilhador/resposta", { id: q.id, resposta });
      if (st.plan === p) pedirPlanilhador(p.botao, p.fonte, p.marcadas);
    } catch (e) {
      b.textContent = `Erro: ${e.message}`;
      for (const x of b.parentNode.querySelectorAll("button")) x.disabled = false;
    }
  };
  const mesma = el("button", { class: "btn-mini", text: "É a mesma", "data-resp": "mesma", disabled: ocupado, onclick: () => responder("mesma", mesma) });
  const outra = el("button", { class: "btn-mini", text: "É outra aposta", "data-resp": "outra", disabled: ocupado, onclick: () => responder("outra", outra) });
  return el("div", { class: "rf-item aviso plan-pergunta", "data-id": q.id }, el("div", { text: q.texto }), el("div", { class: "rf-acoes" }, mesma, outra));
}
function corrigirNovo(p, l, v, ocupado, desm, cx) {
  const c = v.contagem;
  const selo = (cls, t) => el("span", { class: `gr-selo ${cls}`, text: t });
  const chips = cx ? el("div", { class: "gr-gravar-em", id: "plan-gravar-em" }, el("span", { class: "gr-rot", text: "Gravar em" }), ...caixinhasPlanilhas(l, st.plDesmarcadas).map((x) => el("label", { class: `gr-chip${x.marcada ? "" : " off"}`, title: x.moeda === "USD" ? "planilha em US$" : "planilha em R$" }, el("input", { type: "checkbox", "data-pl": x.id, checked: x.marcada, disabled: ocupado, onchange: (ev) => alternarPlanilha(x.id, ev.target.checked) }), el("span", { text: x.nome }), el("em", { text: `· ${x.n}` })))) : null;
  const porChave = new Map(l.itens.map((i) => [i.chave, i]));
  return [el("div", { class: "gr-topo" }, el("h2", { text: "Gravar resultados" }), el("span", { class: "gr-dia", text: v.dia })), chips, el("div", { class: "gr-resumo", id: "plan-titulo" }, el("b", { text: `${c.n} ${c.n === 1 ? "resultado" : "resultados"}` }), selo("green", `${c.green} GREEN`), selo("red", `${c.red} RED`), c.anuladas ? selo("void", `${c.anuladas} ${c.anuladas === 1 ? "ANULADA" : "ANULADAS"}`) : null, c.dados ? selo("void", `DADOS DE ${c.dados} ${c.dados === 1 ? "LINHA" : "LINHAS"}`) : null), ...v.planilhas.map((pl) => el("section", { class: "gr-pl", "data-planilha-cr": pl.nome }, el("h3", {}, el("span", { text: pl.titulo }), el("span", { class: `gr-v ${pl.cls}`, text: pl.totalTexto })), ...pl.casas.map((cs) => el("div", { class: "gr-casa" }, el("div", { class: "gr-casa-cab" }, el("span", { class: `gr-ico ${cs.cor}`, "aria-hidden": "true", text: cs.sigla }), el("b", { text: cs.nomeBase }), el("span", { class: "gr-meta", text: [cs.conta, cs.qtd].filter(Boolean).map((t) => `· ${t}`).join(" ") }), el("span", { class: `gr-v ${cs.cls}`, text: cs.subtotalTexto })), ...cs.itens.map((a) => {
    const i = porChave.get(a.chave);
    const plFora = !!i?.planilha && desm.has(i.planilha.id);
    return el("label", { class: `gr-ap plan-item${a.fora ? " fora" : ""}`, "data-chave": a.chave }, el("input", { type: "checkbox", checked: !a.fora, disabled: ocupado || plFora, "aria-label": `Gravar ${a.jogo}`, onchange: (ev) => (p.marcadas[a.chave] = ev.target.checked, render()) }), el("span", { class: "gr-jogo" }, el("b", { text: a.jogo }), a.mercado ? el("small", { text: a.mercado }) : null), el("span", { class: "gr-res" }, selo(a.selo.cls, a.selo.texto), a.valorTexto ? el("strong", { class: a.valorCls, text: a.valorTexto }) : null));
  })))))];
}
function avisoTextoGrande(p, av) {
  const aberto = abertosUi.has("cr-qual");
  const lista = Array.isArray(p.grandes) ? p.grandes : [];
  const alternar = () => {
    const d = document.getElementById("cr-qual-lista");
    if (d) d.open = !d.open;
    const b = document.getElementById("cr-ver-qual");
    if (b && d) b.setAttribute("aria-expanded", d.open ? "true" : "false");
  };
  return el("div", { class: "gr-aviso", id: "cr-aviso-grande", role: "note" }, el("span", { class: "gr-aviso-ico", "aria-hidden": "true", text: "!" }), el("div", {}, el("span", { text: `${av.texto} ` }), el("button", { type: "button", class: "gr-link amb", id: "cr-ver-qual", "aria-expanded": aberto ? "true" : "false", text: "Ver qual ›", onclick: alternar }), el("details", { class: "gr-oculto", id: "cr-qual-lista", "data-k": "cr-qual", open: aberto }, el("summary", {}, "Qual ficou de fora"), ...lista.length ? lista.map((x) => el("div", { class: "gr-qual" }, el("b", { text: x.casa }), ` · ${x.jogo}`)) : [el("div", { class: "gr-qual", text: "Não achei qual foi nesta leitura: confira a casa." })])));
}
function rodapeCorrigir(p, l, v, fonte, ocupado) {
  const velhas = casasAntigas(fonte);
  const marcar2 = (val) => (p.marcadas = Object.fromEntries(l.itens.map((i) => [i.chave, val])), render());
  const aberto = abertosUi.has("cr-detalhes");
  const alternar = () => {
    const d = document.getElementById("cr-detalhes");
    if (d) d.open = !d.open;
    const b = document.getElementById("cr-ver-detalhes");
    if (b && d) b.setAttribute("aria-expanded", d.open ? "true" : "false"), b.textContent = d.open ? "Esconder detalhes ‹" : "Ver detalhes ›";
  };
  return [el("div", { class: "gr-links" }, el("span", {}, el("button", { type: "button", class: "gr-link", id: "plan-marcar", text: "Marcar todas", disabled: ocupado, onclick: () => marcar2(true) }), el("span", { class: "gr-sep", "aria-hidden": "true", text: "·" }), el("button", { type: "button", class: "gr-link", id: "plan-desmarcar", text: "Desmarcar todas", disabled: ocupado, onclick: () => marcar2(false) })), el("button", { type: "button", class: "gr-link", id: "cr-ver-detalhes", "aria-expanded": aberto ? "true" : "false", "aria-controls": "cr-detalhes", text: aberto ? "Esconder detalhes ‹" : "Ver detalhes ›", onclick: alternar })), el("details", { class: "rf-grupo fraco gr-oculto", id: "cr-detalhes", "data-k": "cr-detalhes", open: aberto }, el("summary", {}, el("span", { text: "ver detalhes" })), el("div", { class: "rf-item", text: [l.titulo, l.lidoEm].filter(Boolean).join(" · ") }), ...l.itens.map((i) => el("div", { class: "rf-item" }, el("b", { text: i.titulo }), ...i.linhas.map((t) => el("div", { text: t }))))), el("button", { class: "btn gr-gravar", id: "plan-gravar", text: p.gravando || (l.alerta ? "Gravar travado: leitura do ProStake antiga" : velhas ? "Gravar travado: leitura das casas antiga" : botaoComCasasNaoLidas(v.botao, casasNaoLidasPlan(st.planResumo?.paginas))), disabled: ocupado || !v.n && !v.contagem.dados || !!l.alerta || velhas, onclick: gravarPlanilhador }), el("div", { class: "gr-nota", text: velhas ? "A leitura das casas tem mais de 30 min: clique de novo em Planilhar/Corrigir resultados na tela inicial." : l.alerta ? "Clique de novo no botão acima para ler o ProStake de agora." : "Grava só as marcadas. Para no 1º erro." })];
}
function renderPlanilhador(cab, main, lendo) {
  const nome = st.planPedido.botao === "corrigir" ? "Corrigir resultados" : st.planPedido.botao === "conferir" ? "Conferir" : "Planilhar";
  cab.textContent = `Planilhador · ${nome}`;
  const voltar = el("button", { class: "lk", id: "plan-voltar", text: "Voltar ao resumo do Atualizar", onclick: () => (st.planVista = false, render()) });
  if (!planPronto()) {
    const parado = planParadoTexto();
    if (parado) {
      const nova = el("button", { class: "btn", id: "plan-ler-de-novo", text: "Ler de novo", onclick: (e) => {
        e.target.disabled = true;
        chrome.runtime.sendMessage({ tipo: "planilhador-iniciar", botao: st.planPedido.botao }).then((x) => {
          if (x && !x.ok) e.target.disabled = false, e.target.textContent = x.erro || "Não consegui começar";
        }, (x) => (e.target.disabled = false, e.target.textContent = String(x?.message ?? x)));
      } });
      main.append(el("div", { class: "card oq", id: "plan-parado", role: "alert" }, el("div", { class: "mc-cartao er" }, el("span", { class: "oq-ponto er" }), el("div", { class: "oq-txt" }, el("b", { text: parado }), el("small", { text: "Nada foi gravado. Se repetir, me mande o texto acima." })))), el("div", { class: "vazio" }, nova, voltar));
      return;
    }
    const r = st.planResumo?.planilhador === st.planPedido.id ? st.planResumo : null;
    const txt = r ? "Lendo o ProStake…" : lendo ? `Lendo as apostas… ${st.progresso.feitas ?? 0} de ${st.progresso.total ?? "?"} páginas (em segundo plano)` : "Começando a leitura…";
    main.append(palcoCalmo(fraseCalma({ botao: ["corrigir", "conferir"].includes(st.planPedido.botao) ? st.planPedido.botao : "planilhar", fase: r ? "prostake" : "lendo" }), [txt, lendo ? detalhesCalma(st.progresso, nomesCasas()) : ""].filter(Boolean).join("\n"), r ? "prostake" : "lendo"), el("div", { class: "vazio" }, voltar));
    return;
  }
  const f = fontePlan();
  const falhas = (st.planResumo.paginas ?? []).filter((x) => x?.problema).map((x) => `${x.fonte === "prostake" ? "ProStake" : x.titulo || x.url}: ${x.problema}`);
  const naoLida = avisoCasasNaoLidasPlan(casasNaoLidasPlan(st.planResumo.paginas));
  main.append(...naoLida ? [el("div", { class: "card oq", id: "plan-casa-nao-lida" }, el("div", { class: "mc-cartao er" }, el("span", { class: "oq-ponto er" }), el("div", { class: "oq-txt" }, el("b", { text: naoLida.titulo }), el("small", { text: naoLida.detalhe }))))] : [], el("div", { class: "sec", text: `${st.planResumo.reaproveitada ? "Usando o Atualizar" : "Leitura"} de ${dataCurta(st.planResumo.criadoEm)}` }), ...falhas.map((t) => el("div", { class: "rf-item aviso plan-falha", text: t })), cartaoPlanilhador(lendo, f), el("div", { class: "vazio" }, voltar));
}
function entradaRelatorio() {
  const casas = st.grupos.filter((g) => g.casaId && casaDe(g)).map((g) => {
    const ok = !!g.saldo && (g.leitor !== "universal" || g.saldoInicial) && g.paginas.every((p) => p.ok) && !["erro", "suspeita"].includes(st.saldo[g.chave]?.status);
    const ruim = g.paginas.find((p) => !p.ok);
    return { nome: casaDe(g).nome, texto: g.saldo ? moeda(g.saldo.valor, g.saldo.moeda) : "não lida", ok, url: g.paginas?.[0]?.url ?? null, casaId: g.casaId, motivo: ruim ? ruim.detalhe ?? null : st.saldo[g.chave]?.erro ?? (st.saldo[g.chave]?.status === "suspeita" ? "saldo muito diferente do anterior: confirme" : g.leitor === "universal" && !g.saldoInicial ? "casa sem leitor completo: o saldo é escolhido à mão no resumo" : null), ...ruim || ok ? {} : { soSaldo: true } };
  });
  const erros = (st.final ?? []).filter((f) => f.erro && !/^(ProStake|Dinheiro do mês)/.test(f.casa)).map((f) => `${f.casa}: ${f.texto}`);
  return { relatorio: st.relFinal, casas, erros, desde: st.desdePl ?? null, ignoradas: st.ign ?? null };
}
function cartaoRelatorio() {
  const r = relatorioFinal(entradaRelatorio());
  const linha = (rotulo, valor, cls = "") => el("div", { class: `rf-linha ${cls}` }, el("span", { text: rotulo }), el("span", { class: "rf-v", text: valor }));
  const cartao = (titulo, ...filhos) => [el("div", { class: "sec", text: titulo }), el("div", { class: "card rf-card" }, ...filhos)];
  const partes = [...cartao("Casas", ...r.problemas && !r.casas.falhas ? [linha(`${r.casas.lista.length} casa(s) lida(s)`, "✓", "ok")] : r.casas.lista.map((c) => linha(c.nome, c.texto, c.ok ? "" : "aviso")))];
  if (r.lucro?.motivo) partes.push(...cartao("Lucro do mês", el("div", { class: "rf-item", text: r.lucro.motivo })));
  else if (r.lucro) partes.push(...cartao("Lucro do mês", linha("Planilha", r.lucro.planilha, "fraco"), ...r.lucro.ajustes ? [el("details", { class: "rf-grupo fraco" }, el("summary", {}, el("span", { text: "Ajustes lançados na planilha" }), el("span", { class: "rf-v", text: r.lucro.ajustes.total })), ...r.lucro.ajustes.linhas.map((t) => el("div", { class: "rf-item", text: t })))] : [], linha("Lucro real", r.lucro.real, "fraco"), el("div", { class: "rf-sep" }), linha("Diferença", r.lucro.diferencaTexto, r.lucro.bate ? "ok" : "erro"), ...r.lucro.sobra ? [el("div", { class: "rf-item rf-sobra", text: r.lucro.sobra })] : []));
  if (r.erros.length) partes.push(...cartao("Outros avisos", ...r.erros.map((t) => el("div", { class: "rf-item aviso", text: t }))));
  return el("div", { id: "relatorio" }, ...partes);
}
async function confirmarVirada(sobra) {
  try {
    const r = await fetch(`${st.appUrl}/api/config`, { method: "PATCH", credentials: "include", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ abrirMes: sobra }) });
    const j = await r.json().catch(() => ({}));
    if (!r.ok) throw new Error(j?.error || `A extensão respondeu com erro (${r.status}).`);
    if (st.relFinal?.dinheiro) delete st.relFinal.dinheiro.virada;
    await salvarEstado();
  } catch (e) {
    if (st.relFinal?.dinheiro?.virada) st.relFinal.dinheiro.virada.avisos = [e.message];
  }
  render();
}
function cartaoVirada(bruta, confirmar) {
  const v = viradaEmLinhas(bruta);
  if (!v) return null;
  const linha = (x) => el("div", { style: `display:flex;justify-content:space-between;gap:10px${x.total ? ";font-weight:600" : ""}` }, el("span", { text: x.texto }), el("span", { style: "white-space:nowrap", text: x.valor }));
  return el("div", { id: "virada", style: "text-align:left;font-size:12.5px;line-height:1.5;margin-top:10px;padding:12px 14px;border:1px solid var(--border);border-radius:12px" }, el("div", { style: "font-size:14px;font-weight:600", text: v.titulo }), ...v.avisos.map((t) => el("div", { "data-aviso": "", style: "color:var(--warn)" }, `⚠ ${t}`)), el("details", { "data-k": "virada", open: true }, el("summary", { text: "ver a conta" }), ...v.linhas.map(linha), ...v.origem.length ? [el("div", { style: "margin-top:6px;color:var(--mfg)", text: "Conferindo com o mês anterior:" }), ...v.origem.map(linha)] : []), el("div", { style: "color:var(--mfg)", text: v.rodape }), v.botao ? el("button", { class: "btn peq", id: "virada-ok", style: "margin-top:8px", onclick: (e) => (e.currentTarget.disabled = true, confirmar(v.sobra)) }, v.botao) : null);
}
const textoProstakeCurto = (t) => String(t ?? "").replace(/\s*O lucro do mês \(planilha × app\)[^]*$/, "");
function mostrarErroOq(erro) {
  if (st.planVista) st.planVista = false, render();
  const box = document.getElementById("o-que-fazer");
  if (!box) return;
  box.querySelector(".oq-erro")?.remove();
  box.append(el("div", { class: "rf-item aviso oq-erro", text: erro || "Não consegui começar o Planilhar." }));
}
const sinalReais = (v) => `${v > 0 ? "+" : v < 0 ? "−" : ""}${moeda(Math.abs(v))}`;
function cartaoManchete(relatorio, final) {
  const r = relatorioFinal(entradaRelatorio());
  const m = mancheteResumo(r, { feitos: st.feitosPl });
  const linhas3 = linhasManchete(r, { feitos: st.feitosPl });
  const d = st.relFinal?.dinheiro ?? null;
  const f = lucroEmFrases(d);
  const temLucro = !!f && !f.motivo;
  const agir = (b) => {
    if (b.acao === "casa" && b.casaId) chrome.runtime.sendMessage({ tipo: "iniciar", noPainel: true, soCasa: b.casaId }).catch(() => {
    });
    else if (b.url) chrome.tabs.create({ url: b.url }).catch(() => {
    });
    else if (b.caminho) chrome.tabs.create({ url: chrome.runtime.getURL("dados.html") }).catch(() => {
    });
    else if (b.acao === "planilhar") chrome.runtime.sendMessage({ tipo: "planilhador-iniciar", botao: "planilhar" }).then((r2) => r2 && !r2.ok && mostrarErroOq(r2.erro), (e) => mostrarErroOq(String(e?.message ?? e)));
    else if (b.grupo) abrirCartaoQp(b.grupo);
    else conta.open = true, conta.scrollIntoView({ behavior: "smooth", block: "start" });
  };
  const ICONE_MC = { ok: "✓", av: "!", er: "✕" };
  const topo = el("div", { class: `card mc mc-${m.tipo}`, id: "manchete", "data-tipo": m.tipo }, el("div", { class: "mc-cab" }, el("div", { class: "mc-selo", text: ICONE_MC[m.tipo] }), el("div", { class: "mc-txt" }, el("h2", { class: "mc-titulo", text: m.titulo }), el("p", { class: "mc-linha", text: m.linha }))), el("div", { class: "mc-linhas" }, ...linhas3.map((l) => el("div", { class: `mc-l ${l.tipo}`, "data-l": l.chave }, el("span", { text: l.nome }), el("span", { text: l.texto })))), cartaoVirada(st.relFinal?.dinheiro?.virada, confirmarVirada));
  const out = [topo];
  const cartoes = m.cartoes.filter((c) => !(temLucro && c.botao?.caminho === "/lucro"));
  if (cartoes.length) out.push(el("div", { class: "sec", text: "O que fazer" }), el("div", { class: "card oq", id: "o-que-fazer" }, ...cartoes.map((c) => el("div", { class: `mc-cartao ${c.tipo}` }, el("span", { class: `oq-ponto ${c.tipo}` }), el("div", { class: "oq-txt" }, el("b", { text: c.titulo }), c.detalhe ? el("small", { text: c.detalhe }) : null), c.botao ? el("button", { type: "button", text: c.botao.texto, onclick: () => agir(c.botao) }) : null))));
  if (r.planilha) out.push(quadroPlanilhaEl(r));
  if (f) {
    const linha = (rot, v, cls = "", sub = "") => el("div", { class: `lf-passo ${cls}` }, el("span", {}, rot, sub ? el("small", { text: sub }) : null), el("span", { class: v.cls ?? "", text: v.texto ?? v }));
    out.push(el("div", { class: "sec", text: "Lucro do mês" }), f.motivo ? el("div", { class: "card lf", id: "lucro-frases" }, el("p", { class: "mut", text: f.motivo })) : el("div", { class: "card lf", id: "lucro-frases" }, linha("Planilha", { texto: sinalReais(d.lucroPlanilha), cls: d.lucroPlanilha < 0 ? "neg" : "" }), linha("Lucro real", { texto: sinalReais(d.lucroReal), cls: d.lucroReal < 0 ? "neg" : "" }), linha(f.bate ? "Bate" : (Number(d.diferenca) || 0) > 0 ? "Sobram" : "Faltam", { texto: f.bate ? "✓" : sinalReais(Number(d.diferenca) || 0).replace(/^[+−]/, ""), cls: f.bate || (Number(d.diferenca) || 0) > 0 ? "pos" : "neg" }, "total", f.bate ? "até R$ 50 conta como bate" : ""), !f.bate ? el("button", { type: "button", class: "lk", id: "lucro-app", text: "Abrir o lucro na extensão ›", onclick: () => agir({ caminho: "/lucro" }) }) : null));
  }
  if (temLucro && f.passos.length) out.push(el("div", { class: "sec", text: "De onde vem a diferença" }), el("div", { class: "card lf", id: "de-onde" }, ...f.passos.map((x) => el("div", { class: "lf-passo" }, el("span", {}, x.texto, x.sub ? el("small", { text: x.sub }) : null), el("span", { class: x.cls, text: x.valor }))), f.passos.length > 1 ? el("div", { class: "lf-passo total" }, el("span", { text: "Total" }), el("span", { text: f.total })) : null));
  if (temLucro && f.paraSaber?.length) out.push(el("details", { class: "card rec", id: "pistas", "data-k": "pistas", open: abertosUi.has("pistas") }, el("summary", {}, el("span", { text: "Pistas" }), el("span", { class: "rec-n", text: String(f.paraSaber.length) })), ...f.paraSaber.map((t) => el("p", { class: "pista", "data-saber": "", text: t.replace(/^./, (c) => c.toUpperCase()) }))));
  const conta = el("details", { class: "card rec mc-det", id: "mc-detalhes", "data-k": "mc-detalhes", open: abertosUi.has("mc-detalhes") }, el("summary", {}, el("span", { text: "Conta completa" })), temLucro && f.detalhes.length ? el("div", { class: "conta-linhas", id: "conta-linhas" }, ...f.detalhes.map((t) => el("div", { text: t }))) : null, relatorio, final);
  out.push(conta);
  return el("div", { id: "resumo-topo" }, ...out);
}
const COR_QP = { verde: "var(--ok)", ambar: "var(--warn)", vermelho: "var(--danger)", azul: "var(--info)", roxo: "var(--casa-lilas)", cinza: "var(--casa-areia)", laranja: "var(--casa-laranja)", teal: "var(--casa-teal)" };
const CORES_CASA = ["var(--warn)", "var(--ok)", "var(--info)", "var(--casa-lilas)", "var(--casa-rosa)", "var(--casa-laranja)"];
const corDaCasa = (nome) => CORES_CASA[[...String(nome)].reduce((h, c) => h * 31 + c.charCodeAt(0) >>> 0, 7) % CORES_CASA.length];
const ID_CARTAO_QP = { SO_NA_CASA: "falta", DIFERENTE: "diferente", SEM_RESULTADO_NA_CASA: "semres" };
function abrirCartaoQp(grupo) {
  const d = document.querySelector(`#quadro-planilha details[data-k="qp-${ID_CARTAO_QP[grupo] ?? `g-${grupo}`}"]`);
  if (!d) return;
  d.open = true;
  d.scrollIntoView({ behavior: "smooth", block: "start" });
}
async function mudarIgnoradasGuardadas(mudanca) {
  const { ignoradasPlanilha } = await chrome.storage.local.get("ignoradasPlanilha").catch(() => ({}));
  st.ign = mudarIgnoradas(ignoradasPlanilha && typeof ignoradasPlanilha === "object" ? ignoradasPlanilha : st.ign, mudanca);
  await chrome.storage.local.set({ ignoradasPlanilha: st.ign }).catch(() => {
  });
  render();
}
function listaIgnoradasQp(q, ocupado) {
  return q.ignoradas.length ? el("div", { class: "qp-ign", id: "qp-ignoradas" }, el("b", { text: `Ignoradas nas leituras (${q.ignoradas.length})` }), q.ignoradasAntigas ? el("small", { class: "mut", text: ` + ${q.ignoradasAntigas} guardada(s) que não escondem nada nesta leitura` }) : null, ...q.ignoradas.map((x) => el("div", { class: "qp-ign-l" }, el("span", { text: x.texto }), el("button", { type: "button", class: "qp-link", text: "Desfazer", disabled: ocupado, onclick: () => desfazerIgnorada(x.chave) })))) : null;
}
function marcarIgnoradas(linhas) {
  return mudarIgnoradasGuardadas({ marcar: linhas });
}
function desfazerIgnorada(chave) {
  return mudarIgnoradasGuardadas({ desfazer: [chave] });
}
function copiarTexto(b, texto) {
  navigator.clipboard?.writeText(texto).then(() => b.textContent = "Copiado ✓").catch(() => b.textContent = "Selecione e copie");
}
async function corrigirNaPlanilha(linhas, desfazer = false, origem = "diferente") {
  if (st.qpGravando) return;
  st.qpOrigem = origem;
  const itens = desfazer ? itensDesfazerPlanilha(linhas) : itensCorrigirPlanilha(linhas);
  if (!itens.length) return;
  st.qpGravando = desfazer ? "Desfazendo…" : `Corrigindo ${itens.length} na planilha…`;
  st.qpErro = null;
  render();
  const okChaves = [];
  let releu = false;
  let erroReler = null;
  let nMandadas = 0;
  try {
    await chrome.storage.local.set({ ultimoGravarEm: Date.now() }).catch(() => {
    });
    const g = await chrome.runtime.sendMessage({ tipo: "prostake-gravar", itens, rapido: true }).catch((e) => ({ erro: String(e?.message ?? e) }));
    const feitasIds = new Set((g?.itens ?? []).filter((i) => i.ok).map((i) => i.chave));
    const recusa = g?.erro ?? (g?.itens ?? []).find((i) => !i.ok)?.erro ?? (!g?.itens ? "sem resposta da página do ProStake" : null);
    const mandadas = itens.filter((i) => feitasIds.has(i.chave));
    nMandadas = mandadas.length;
    if (mandadas.length) {
      const lidas = await chrome.runtime.sendMessage({ tipo: "prostake-conferir", desde: (/* @__PURE__ */ new Date()).toISOString(), ids: mandadas.map((m) => m.id) }).catch((e) => ({ erro: String(e?.message ?? e) }));
      if (!lidas || lidas.erro || !Array.isArray(lidas.corrigidas)) {
        okChaves.push(...mandadas.map((m) => m.chave));
        erroReler = lidas?.erro ?? null;
        st.qpErro = mensagemCorrigir({ mandadas: mandadas.length, ok: okChaves.length, releu: false, erroReler });
      } else {
        releu = true;
        const conf = conferirConferidas(mandadas, lidas);
        for (const c of conf) if (c.ok) okChaves.push(c.chave);
        const ruim = conf.find((c) => !c.ok);
        if (ruim) st.qpErro = `Uma linha não bateu na planilha (${ruim.texto}). Confira no ProStake.`;
      }
    }
    if (recusa) st.qpErro = mensagemCorrigir({ recusa, mandadas: nMandadas, ok: okChaves.length, releu, erroReler });
  } catch (e) {
    st.qpErro = `Parei: ${e.message}. Confira no ProStake.`;
  }
  chrome.runtime.sendMessage({ tipo: "prostake-fim" }).catch(() => {
  });
  const corr = st.feitosPl.corrigidas;
  for (const k of okChaves) desfazer ? delete corr[k] : corr[k] = { em: Date.now() };
  st.qpAviso = okChaves.length ? { texto: desfazer ? `↶ ${okChaves.length === 1 ? "1 correção desfeita" : `${okChaves.length} correções desfeitas`} na planilha` : `✓ ${okChaves.length === 1 ? "1 resultado corrigido" : `${okChaves.length} resultados corrigidos`} na planilha`, chaves: desfazer ? [] : okChaves } : null;
  st.qpGravando = null;
  await salvarEstado();
  render();
}
function linhaApostaQp(l, { comResultado = false } = {}) {
  return [el("div", { class: "qp-l1" }, el("span", { class: "qp-casa", style: `--cc:${corDaCasa(l.casa)}`, text: l.casa }), el("span", { text: [l.quando, l.valor].filter(Boolean).join(" · ") + (comResultado && l.resultado ? " ·" : "") }), comResultado && l.resultado ? el("span", { class: `qp-res ${l.resTipo}`, text: l.resultado }) : null), el("div", { class: "qp-jogo", text: l.jogo }), l.mercado ? el("div", { class: "qp-merc", text: l.mercado }) : null];
}
function corpoDiferenteQp(c, ocupado) {
  const pend = c.itens.filter((l) => !l.corrigida && l.podeCorrigir);
  const filhos = [];
  if (pend.length) filhos.push(el("button", { type: "button", class: "qp-btn cheio", id: "qp-corrigir-todas", text: st.qpGravando ?? textoCorrigirTodas(pend.length), disabled: ocupado, onclick: () => corrigirNaPlanilha(pend) }));
  for (const l of c.itens) {
    const caixa2 = el("div", { class: "qp-caixa" }, el("div", {}, el("small", { text: l.corrigida ? "Antes" : "Planilha" }), el("span", { class: "qp-antes", text: l.antes ?? "" })), el("span", { class: "qp-seta2", text: "→" }), el("div", {}, el("small", { text: l.corrigida ? "Agora" : "Fica (da casa)" }), el("span", { class: "qp-depois", text: l.depois ?? "" })), el("div", { class: "qp-dif" }, el("small", { text: "Dif." }), el("b", { text: l.difTexto ?? "" })));
    const pe = l.corrigida ? el("div", { class: "qp-gravado" }, el("span", { text: "✓ Gravado na planilha" }), el("button", { type: "button", class: "qp-link sub", text: "Desfazer", disabled: ocupado, onclick: () => corrigirNaPlanilha([l], true) })) : el("div", { class: "qp-bot" }, el("button", { type: "button", class: "qp-btn", text: "Ignorar", disabled: ocupado, onclick: () => marcarIgnoradas([l]) }), l.podeCorrigir ? el("button", { type: "button", class: "qp-btn verde", text: "✎ Corrigir na planilha", disabled: ocupado, onclick: () => corrigirNaPlanilha([l]) }) : el("span", { class: "qp-dif-t", text: `Corrigir à mão: ${l.semGravar ?? "sem os dados da linha"}` }));
    filhos.push(el("div", { class: "qp-it", "data-qp": l.chave }, ...linhaApostaQp(l), l.antes ? caixa2 : el("div", { class: "qp-dif-t", text: l.bruto?.dif ?? "" }), pe));
  }
  if (st.qpErro && (st.qpOrigem ?? "diferente") === "diferente") filhos.push(el("div", { class: "qp-erro", role: "alert", text: st.qpErro }));
  filhos.push(el("div", { class: "qp-nota", text: "🔒 Nada é gravado sem o seu clique. Dá para desfazer depois." }));
  return filhos;
}
function botaoOutraConta(pxId) {
  const b = el("button", { class: "qp-btn", text: "É de outra conta", "data-px": pxId, onclick: async () => {
    b.disabled = true;
    b.textContent = "Gravando…";
    try {
      const j = await postar("/api/prostake/outra-conta", { id: pxId, outra: true });
      if (j.relatorio && st.final) {
        st.final = [...st.final.filter((f) => !/^ProStake /.test(f.casa)), ...linhasProstake(j.relatorio)];
        st.relFinal = { ...j.relatorio, dinheiro: j.relatorio.dinheiro ?? st.relFinal?.dinheiro };
        salvarEstado();
        render();
      } else b.textContent = "Gravado ✓ (vale na próxima conferência)";
    } catch (e) {
      b.disabled = false;
      b.textContent = `Erro: ${e.message}`;
    }
  } });
  return b;
}
function guardarLidos(reg) {
  const l = resultadosLidos(reg);
  if (!l) return;
  st.lidos = juntarLidos(st.lidos, l);
  chrome.storage.local.set({ lidosCasas: st.lidos }).catch(() => {
  });
}
function corpoListaQp(c) {
  if (c.texto) return [el("div", { class: "qp-texto", text: c.texto })];
  if (c.linhas) return c.linhas.map((t) => el("div", { class: "qp-it qp-texto", text: t }));
  if (!c.itens.length) return [el("div", { class: "qp-texto", text: "Nada aqui. ✓" })];
  return c.itens.map((l) => {
    const bc = l.copiar ? el("button", { type: "button", class: "qp-btn", text: "⧉ Copiar", onclick: () => copiarTexto(bc, l.copiar) }) : null;
    const extra = [l.bruto?.dif ? el("div", { class: "qp-dif-t", text: l.bruto.dif }) : null, l.bruto?.candidata?.motivo && !l.copiar ? el("div", { class: "qp-texto", text: l.bruto.candidata.texto ? `mais parecida: ${l.bruto.candidata.texto}, ${l.bruto.candidata.motivo}` : l.bruto.candidata.motivo }) : null];
    return el("div", { class: "qp-it", "data-qp": l.chave }, ...linhaApostaQp(l, { comResultado: !!l.casaDeu }), ...extra, bc || l.pxId ? el("div", { class: "qp-bot" }, bc, l.pxId ? botaoOutraConta(l.pxId) : null) : null);
  });
}
function botoesAtualizarQp(lista) {
  return el("div", { class: "qp-acoes-topo", id: "qp-atualizar-semres" }, ...lista.map((a) => {
    const b = el("button", { type: "button", class: "qp-btn", "data-casa": a.casaId, text: `↻ Atualizar ${String(a.casa).trim()}`, onclick: () => {
      b.disabled = true;
      b.textContent = "Atualizando…";
      chrome.runtime.sendMessage({ tipo: "iniciar", noPainel: true, soCasa: a.casaId }).catch(() => {
      });
    } });
    return b;
  }));
}
const COR_TAG = { verde: "var(--ok)", vermelho: "var(--danger)", cinza: "var(--mfg)", ambar: "var(--warn)", roxo: "var(--casa-lilas)", laranja: "var(--casa-laranja)", teal: "var(--casa-teal)" };
const RES_ROTULO = { void: "Anulada", green: "Green", red: "Red", half_green: "½ green", half_red: "½ red", cashout: "Cashout", pending: "Pendente" };
const corRes = (r) => /green/.test(r ?? "") ? "verde" : /red/.test(r ?? "") ? "vermelho" : r === "pending" ? "ambar" : "cinza";
const tagQp = (cor, texto) => el("span", { class: "qp-tag", style: `--t:${COR_TAG[cor] ?? COR_TAG.cinza}`, text: texto });
const seloCasaQp = (casa) => el("span", { class: "qp-casa", style: `--cc:${corDaCasa(casa)}`, text: casa });
const qpVer = /* @__PURE__ */ new Set();
const qpDet = /* @__PURE__ */ new Set();
const qpDifFechado = /* @__PURE__ */ new Set();
function verMaisQp(chave, itens, desenhar, limite = 2) {
  const tudo = qpVer.has(chave);
  const out = (tudo ? itens : itens.slice(0, limite)).map(desenhar);
  if (!tudo && itens.length > limite) out.push(el("button", { type: "button", class: "qp-vermais", "data-ver": chave, text: `Ver mais ${itens.length - limite}`, onclick: () => (qpVer.add(chave), render()) }));
  return out;
}
function peDiferenteQp(l, ocupado, origem) {
  return l.corrigida ? el("div", { class: "qp-gravado" }, el("span", { text: "✓ Gravado na planilha" }), el("button", { type: "button", class: "qp-link sub", text: "Desfazer", disabled: ocupado, onclick: () => corrigirNaPlanilha([l], true, origem) })) : el("div", { class: "qp-bot" }, el("button", { type: "button", class: "qp-btn", text: "Ignorar", disabled: ocupado, onclick: () => marcarIgnoradas([l]) }), l.podeCorrigir ? el("button", { type: "button", class: "qp-btn verde", text: "✎ Corrigir na planilha", disabled: ocupado, onclick: () => corrigirNaPlanilha([l], false, origem) }) : el("span", { class: "qp-dif-t", text: `Corrigir à mão: ${l.semGravar ?? "sem os dados da linha"}` }));
}
function itemDifSobraQp(l, ocupado, origem) {
  const cmp = l.antes ? el("div", { class: "qp-cmp" }, el("div", {}, el("small", { text: l.corrigida ? "Antes" : "Planilha" }), el("b", { class: corRes(l.resPl), text: l.antes })), el("span", { class: "qp-seta2", text: l.corrigida ? "→" : "≠" }), el("div", {}, el("small", { text: l.corrigida ? "Agora" : "Na casa" }), el("b", { class: corRes(l.resCasa), text: l.depois ?? "" }))) : el("div", { class: "qp-dif-t", text: l.bruto?.dif ?? "" });
  const tags = l.resCasa && l.resPl ? el("div", { class: "qp-tags" }, tagQp(corRes(l.resCasa), `${l.resCasa === "void" ? "⊘ " : ""}${RES_ROTULO[l.resCasa] ?? l.resCasa} na casa`), tagQp(corRes(l.resPl), `${RES_ROTULO[l.resPl] ?? l.resPl} na planilha`)) : null;
  return el("div", { class: "qp-it", "data-qp": l.chave }, ...linhaApostaQp(l), cmp, tags, peDiferenteQp(l, ocupado, origem));
}
function grupoSemNomeQp(cartaoId, g, ocupado) {
  const k = `${cartaoId}|${g.chave}`;
  const aberto = qpDet.has(k);
  const linhaPl = (p) => el("div", { class: "qp-pl" }, el("div", { class: "d" }, p.dia, p.hora ? el("br") : null, p.hora), el("div", {}, el("div", { class: "j", text: p.jogo }), p.mercado ? el("div", { class: "m", text: p.mercado }) : null), p.res ? el("span", { class: "qp-rp", style: `--t:${COR_TAG[p.resTipo] ?? COR_TAG.cinza}`, text: p.res }) : el("span"));
  const det = aberto ? el("div", { class: "qp-det" }, el("h4", { text: `IDs na casa (${g.ids.length})` }), el("div", { class: "qp-ids" }, ...g.ids.map((id) => el("code", { text: id }))), el("h4", { text: `Na planilha com mesmo valor e data (${g.nPl})` }), ...verMaisQp(`${k}|pl`, g.planilha, linhaPl, 3), g.planilhaFora ? el("div", { class: "qp-sec-t", text: `+${g.planilhaFora} na planilha` }) : null, el("p", { class: "qp-sec-t", style: "margin-top:8px", text: "Valor e data iguais: não dá para separar qual é qual. Se precisar, confira na casa pelo id." })) : null;
  const bc = aberto ? el("button", { type: "button", class: "qp-btn", text: "Copiar ids", onclick: () => copiarTexto(bc, g.ids.join(", ")) }) : null;
  const alternar = () => {
    if (aberto) qpDet.delete(k);
    else {
      qpDet.add(k);
      qpDifFechado.add(cartaoId);
    }
    render();
  };
  return el("div", { class: "qp-it", "data-qp": g.chave }, el("div", { class: "qp-l1" }, seloCasaQp(g.casa), el("span", { text: g.cabeca })), el("div", { class: "qp-jogo", text: g.titulo }), el("div", { class: "qp-frase" }, ...g.frase.map((p) => typeof p === "string" ? p : el("b", { text: p.b }))), el("div", { class: "qp-tags" }, tagQp("ambar", "? Sem nome do jogo"), tagQp("roxo", `${g.nCasa} casa × ${g.nPl} planilha`)), det, el("div", { class: "qp-bot" }, el("button", { type: "button", class: "qp-link", "data-detalhes": "", text: aberto ? "Ocultar detalhes ▴" : "Detalhes ▾", onclick: alternar }), bc, el("button", { type: "button", class: "qp-btn", text: "Marcar ok", disabled: ocupado, onclick: () => marcarIgnoradas([g]) })));
}
function itemSemJogoQp(cartaoId, x, ocupado) {
  const lanc = x.tipo === "LANCADA_A_MAO";
  const k = `${cartaoId}|sel|${x.chave}`;
  const tudo = qpVer.has(k);
  const sels = x.selecoes.length ? el("div", { class: "qp-sel" }, ...(tudo ? x.selecoes : x.selecoes.slice(0, 3)).map((s) => el("div", {}, el("b", { text: s.nome }), s.mercados.length ? el("span", { text: ` · ${s.mercados.join(" · ")}` }) : null))) : null;
  const mais = x.selecoes.length > 3 && !tudo ? el("button", { type: "button", class: "qp-link", text: `+${x.selecoes.length - 3} seleções ▾`, onclick: () => (qpVer.add(k), render()) }) : null;
  const bc = x.copiar ? el("button", { type: "button", class: "qp-btn", text: "Copiar", onclick: () => copiarTexto(bc, x.copiar) }) : null;
  return el("div", { class: "qp-it", "data-qp": x.chave }, el("div", { class: "qp-l1" }, seloCasaQp(x.casa), el("span", { text: x.quando }), tagQp(lanc ? "teal" : "laranja", lanc ? "✋ Lançada à mão" : "↗ Fora da lista")), el("div", { class: "qp-jogo", text: x.titulo }), x.mercado ? el("div", { class: "qp-merc", text: x.mercado }) : null, sels, el("div", { class: `qp-bot${mais ? " esp" : ""}` }, mais, el("span", { class: "qp-bot-d" }, bc, el("button", { type: "button", class: "qp-btn", text: "Marcar ok", disabled: ocupado, onclick: () => marcarIgnoradas([x]) }))));
}
function corpoSecoesQp(c, ocupado) {
  if (!c.secoes.length) return [el("div", { class: "qp-texto", text: "Nada aqui. ✓" }), c.nota ? el("div", { class: "qp-nota", text: c.nota }) : null];
  const out = [];
  for (const s of c.secoes) {
    const n = s.grupos?.length ?? s.itens.length;
    out.push(el("div", { class: "qp-sec", "data-sec": s.id }, el("span", { text: s.titulo }), el("span", { class: "qp-pill", text: String(n) })));
    if (s.texto) out.push(el("p", { class: "qp-sec-t", text: s.texto }));
    const chave = `${c.id}|${s.id}`;
    if (s.id === "dif" && qpDifFechado.has(c.id)) out.push(el("button", { type: "button", class: "qp-vermais", "data-ver": chave, text: `Ver ${n} ${n === 1 ? "aposta" : "apostas"}`, onclick: () => (qpDifFechado.delete(c.id), render()) }));
    else if (s.grupos) out.push(...s.grupos.map((g) => grupoSemNomeQp(c.id, g, ocupado)));
    else if (s.id === "dif") out.push(...verMaisQp(chave, s.itens, (l) => itemDifSobraQp(l, ocupado, c.id)));
    else if (c.id === "semjogo") out.push(...verMaisQp(chave, s.itens, (x) => itemSemJogoQp(c.id, x, ocupado)));
    else out.push(...corpoListaQp({ itens: s.itens }));
  }
  if (st.qpErro && st.qpOrigem === c.id) out.push(el("div", { class: "qp-erro", role: "alert", text: st.qpErro }));
  if (c.nota) out.push(el("div", { class: "qp-nota", text: c.nota }));
  return out;
}
function quadroPlanilhaEl(r) {
  const q = quadroPlanilha(r, { atualizadoEm: st.resumo?.criadoEm ?? null, ignoradas: st.ign, feitos: st.feitosPl, lidos: st.lidos });
  const ocupado = !!st.qpGravando;
  const cartao = (c) => {
    const k = `qp-${c.id}`;
    const corpo = c.secoes ? corpoSecoesQp(c, ocupado) : c.id === "diferente" ? [...c.itens.length ? corpoDiferenteQp(c, ocupado) : [el("div", { class: "qp-texto", text: "Resultados iguais aos da casa. ✓" })], listaIgnoradasQp(q, ocupado)] : c.id === "semres" && c.atualizar?.length ? [botoesAtualizarQp(c.atualizar), ...corpoListaQp(c)] : corpoListaQp(c);
    return el("details", { class: "card qp-c", "data-k": k, "data-cor": c.cor, style: `--c:${COR_QP[c.cor] ?? COR_QP.cinza}`, open: abertosUi.has(k), ontoggle: (e) => {
      const s = e.currentTarget.querySelector(".qp-seta");
      if (s) s.textContent = e.currentTarget.open ? "▾" : "▸";
    } }, el("summary", {}, el("span", { class: "qp-ico", "aria-hidden": "true", text: c.icone }), el("span", { class: "qp-txt" }, el("b", { text: c.titulo }), el("small", { text: c.sub })), el("span", { class: "qp-n", text: String(c.n) }), el("span", { class: "qp-seta", "aria-hidden": "true", text: abertosUi.has(k) ? "▾" : "▸" })), el("div", { class: "qp-corpo" }, ...corpo));
  };
  return el("div", { id: "quadro-planilha" }, el("div", { class: "qp-cab" }, el("div", { class: "sec", text: "Planilha" }), q.atualizado ? el("span", { class: "qp-hora", text: `Atualizado ${q.atualizado}` }) : null), el("div", { class: "card qp-topo", id: "qp-topo" }, el("div", { class: "qp-topo-l" }, el("span", { class: "qp-ico", style: "--c:var(--ok)", "aria-hidden": "true", text: "✓" }), el("div", {}, el("h3", { text: "Leitura concluída" }), el("p", { text: q.frase }))), el("div", { class: "qp-barra", role: "img", "aria-label": q.barra.map((b) => b.texto).join(", ") }, ...q.barra.map((b) => el("i", { style: `--c:${COR_QP[b.cor]};flex:${b.n}` }))), el("div", { class: "qp-leg" }, ...q.barra.map((b) => el("span", { style: `--c:${COR_QP[b.cor]}`, text: b.texto })))), q.paraPlanilhar ? el("div", { class: "card qp-plan", id: "qp-para-planilhar" }, el("span", { text: `${q.paraPlanilhar} → ` }), el("button", { type: "button", class: "qp-link", id: "qp-abrir-planilhar", text: "abra o Planilhar", onclick: (e) => chrome.runtime.sendMessage({ tipo: "planilhador-iniciar", botao: "planilhar" }).then((r2) => {
    if (r2 && !r2.ok) e.target.textContent = r2.erro || "Não consegui abrir";
  }, (x) => e.target.textContent = String(x?.message ?? x)) })) : null, ...q.cartoes.map(cartao), q.notas.length ? el("div", { class: "qp-notas" }, ...q.notas.map((t) => el("div", { text: t }))) : null, st.qpAviso ? el("div", { class: "qp-aviso", id: "qp-aviso", role: "status" }, el("span", { text: st.qpAviso.texto }), st.qpAviso.chaves.length ? el("button", { type: "button", class: "qp-link", text: "Desfazer", disabled: ocupado, onclick: () => corrigirNaPlanilha(q.cartoes.filter((c) => c.id === "diferente" || c.secoes).flatMap((c) => c.itens).filter((l) => l.tipo === "DIFERENTE" && st.qpAviso.chaves.includes(l.chaveCorr)), true, st.qpOrigem ?? "diferente") }) : null) : null);
}
function itemRelatorio(i) {
  const filhos = [el("div", { class: "rf-it-titulo", text: i.titulo })];
  if (i.detalhe) filhos.push(el("div", { class: "rf-it-linha", text: i.detalhe }));
  if (i.dif) filhos.push(el("div", { class: "rf-it-linha aviso", text: i.dif }));
  if (i.copiar) {
    const b = el("button", { class: "btn-mini", text: "Copiar", onclick: () => navigator.clipboard?.writeText(i.copiar).then(() => b.textContent = "Copiado ✓").catch(() => b.textContent = "Selecione e copie") });
    filhos.push(el("div", { class: "rf-copiar" }, el("span", { class: "rf-copiar-txt", text: i.copiar }), b));
  }
  if (i.candidata && !i.copiar) filhos.push(el("div", { class: "rf-it-linha fraco", text: i.candidata }));
  if (i.pxId) {
    const b = el("button", { class: "btn-mini", text: "É de outra conta", "data-px": i.pxId, onclick: async () => {
      b.disabled = true;
      b.textContent = "Gravando…";
      try {
        const j = await postar("/api/prostake/outra-conta", { id: i.pxId, outra: true });
        if (j.relatorio && st.final) {
          st.final = [...st.final.filter((f) => !/^ProStake /.test(f.casa)), ...linhasProstake(j.relatorio)];
          st.relFinal = { ...j.relatorio, dinheiro: j.relatorio.dinheiro ?? st.relFinal?.dinheiro };
          salvarEstado();
          render();
        } else b.textContent = "Gravado ✓ (vale na próxima conferência)";
      } catch (e) {
        b.disabled = false;
        b.textContent = `Erro: ${e.message}`;
      }
    } });
    filhos.push(el("div", { class: "rf-acoes" }, b));
  }
  return el("div", { class: "rf-item rf-it" }, ...filhos);
}
let caixaDosFiltros = null;
function caixaFiltros() {
  if (!caixaDosFiltros) {
    caixaDosFiltros = el("div", { id: "filtros" });
    montarFiltros(caixaDosFiltros, { appUrl: st.appUrl, aoRefazer: (rel) => {
      if (!st.final) return;
      st.final = [...st.final.filter((f) => !/^ProStake /.test(f.casa)), ...linhasProstake(rel)];
      if (rel) st.relFinal = { ...rel, dinheiro: rel.dinheiro ?? st.relFinal?.dinheiro };
      salvarEstado();
      render();
    } });
  }
  return caixaDosFiltros;
}
function blocoManuais() {
  if (!st.manuais) return el("div", { class: "card casas" }, el("div", { class: "frase falhou", id: "manuais-erro", text: `Não consegui ler: ${st.erroManuais ?? "sem resposta"}` }));
  const linhas = st.manuais.map((m) => {
    if (m.problema) return el("div", { class: "casa manual", "data-manual": m.chave }, el("div", { class: "l1" }, el("b", { class: "nome", text: m.nome }), el("span", { class: "frase falhou", text: m.problema })));
    const r = st.respManuais[m.chave] ?? {};
    const situacao = r.igual ? "igual" : r.texto?.trim() ? "novo" : m.atualizadoHoje ? "hoje" : "velho";
    return el("div", { class: "casa manual", "data-manual": m.chave, title: situacao === "velho" ? "não atualizado hoje" : "" }, el("div", { hidden: true }, el("b", { class: "nome", text: m.nome }), el("span", { class: `frase ${situacao === "velho" ? "confira" : ""}`, text: `${moeda(m.valor, m.moeda)}${situacao === "velho" ? " · não atualizado hoje" : situacao === "hoje" ? " · atualizado hoje" : ""}` })), el("div", { class: "tab-man" }, el("b", { text: m.nome.replace(/\s*\(.*\)$/, "") }), el("span", { class: "num antes mut", style: "text-align:right", text: moeda(m.valor, m.moeda) }), el("input", { class: `inp${r.texto?.trim() ? " mudou" : ""}`, id: `manual-${m.chave}`, inputmode: "decimal", "aria-label": `${m.nome}: valor de agora`, placeholder: "igual", value: r.texto ?? "", disabled: st.gravando, oninput: (e) => st.respManuais[m.chave] = { texto: e.target.value } }), el("button", { class: `selo ${r.texto?.trim() ? "mudou" : r.igual || m.atualizadoHoje ? "ok" : ""}`, id: `igual-${m.chave}`, title: "Confirmar que continua igual", disabled: st.gravando, text: r.texto?.trim() ? "mudou" : r.igual ? "Igual ✓" : m.atualizadoHoje ? "✓" : "Igual", onclick: () => (st.respManuais[m.chave] = r.igual ? {} : { igual: true }, render()) })));
  });
  return el("div", { class: "card casas", id: "manuais" }, el("div", { class: "man-cab" }, el("span", { text: "Onde" }), el("span", { text: "Último" }), el("span", { text: "Agora" }), el("span", {})), ...linhas, el("div", { class: "frase andamento", text: "Digite só o que mudou; em branco, continua igual. Grava ao Confirmar. Sem resposta, fica o último valor (marcado “não atualizado hoje”)." }), blocoRetidos());
}
function linhaCasa(g, porCasa) {
  const casa = casaDe(g);
  if (!casa) return el("div", { class: "casa falhou", "data-casa": g.chave }, el("div", { class: "l1" }, el("span", { class: "st falhou", text: ICONE.falhou }), el("b", { class: "nome", text: g.host })), el("div", { class: "frase falhou" }, "Página sem casa: abra a janela da extensão e vincule em Páginas sem casa."));
  const l = linhaDaCasa({ g, casa, resultado: porCasa[g.casaId], saldo: st.saldo[g.chave], previa: st.previa[g.chave] });
  const m = g.saldo?.moeda ?? casa.moeda;
  const nomes = { ok: "ok", confira: "confira", falhou: "falhou", andamento: "em andamento", nova: "casa nova" };
  const dif = l.antes != null && l.agora != null ? Math.round((l.agora - l.antes) * 100) / 100 : null;
  const quad = (rot, txt, cls = "") => el("div", { class: `q ${cls}` }, el("small", { text: rot }), el("b", { text: txt }));
  return el("div", { class: `casa ${l.icone}`, "data-casa": g.casaId, "data-icone": l.icone }, el("div", { class: "l1 q-casa" }, el("span", { class: "nome" }, el("span", { class: `st ${l.icone}`, text: ICONE[l.icone], title: nomes[l.icone] }), el("b", { text: casa.nome })), el("div", { class: "q3" }, quad("Antes", l.antes == null ? "—" : moeda(l.antes, m), "antes"), quad("Agora", l.agora == null ? l.icone === "falhou" ? "não lida" : "—" : moeda(l.agora, m), `saldo ${l.agora == null ? l.icone === "falhou" ? "erro-t" : "mut" : "agora"}`), quad("Diferença", dif == null ? "—" : dif === 0 ? "igual" : `${dif > 0 ? "+" : "−"}${moeda(Math.abs(dif), m)}`, dif == null || dif === 0 ? "mut" : dif > 0 ? "pos" : "neg"))), l.frase ? el("div", { class: `frase ${l.icone}` }, l.frase, "") : null, g.leitor === "universal" && g.candidatos.length ? escolherSaldo(g, casa) : null, l.icone === "nova" ? el("ul", { class: "nova-falta" }, ...checklistCasaNova(g, casa).map((t) => el("li", { text: t }))) : null, el("div", { class: "amostra-l" }, el("button", { class: "lk amostra", text: "Baixar amostra anônima", title: "Salva na pasta Downloads um texto da página sem dados pessoais, para o Claude conferir a leitura", onclick: () => baixarAmostra(g) })), el("details", { class: "det", "data-k": `det:${g.chave}`, open: abertosUi.has(`det:${g.chave}`) }, el("summary", { text: "Detalhes técnicos" }), el("ul", {}, ...l.detalhes.map((d) => el("li", { text: d })))));
}
function checklistCasaNova(g, casa) {
  const lembradas = (st.lembradas ?? []).filter((p) => p.casaId === casa.id);
  const paginas = lembradas.length ? lembradas : g.paginas.map((pg) => ({ url: pg.url, aba: pg.aba, casaId: casa.id }));
  return prontidaoCasa({ casa, paginas, status: null }).itens.filter((i) => !i.ok).map((i) => i.texto);
}
function baixarAmostra(g) {
  const { texto, nome } = amostraDe(g);
  const a = el("a", { href: URL.createObjectURL(new Blob([texto], { type: "text/plain;charset=utf-8" })), download: nome });
  document.body.append(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 3e4);
}
function escolherSaldo(g, casa) {
  const feito = st.saldo[g.chave]?.status === "gravado";
  return el("div", { class: "frase andamento", "data-escolher": g.chave }, feito ? "Saldo gravado." : "Toque no saldo certo (nada é gravado sem você tocar): ", ...feito ? [] : g.candidatos.map((c) => el("button", { class: "lk", text: ` ${moeda(c.valor, c.moeda ?? casa.moeda)} `, onclick: () => gravarCandidato(g, casa, c) })));
}
async function gravarCandidato(g, casa, c) {
  try {
    const r = await postar("/api/leituras", { casaId: g.casaId, leitor: "universal", saldo: { valor: c.valor, moeda: c.moeda ?? casa.moeda } });
    st.saldo[g.chave] = { status: "gravado", anterior: r.saldo?.anterior, novo: r.saldo?.novo };
  } catch (e) {
    st.saldo[g.chave] = { status: "erro", erro: e.message };
  }
  salvarEstado();
  render();
}
function abrirNoApp() {
  chrome.runtime.sendMessage({ tipo: "abrir-resumo" }).catch(() => {
  });
}
chrome.storage.onChanged.addListener((mud, area) => {
  if (area === "session" && mud.progresso) st.progresso = mud.progresso.newValue ?? null, render();
  if (area === "local" && mud.paginas) st.lembradas = Array.isArray(mud.paginas.newValue) ? mud.paginas.newValue : [], render();
  if (area === "local" && mud.resumoPainel) novoResumo(mud.resumoPainel.newValue ?? null, null);
  if (area === "session" && mud.planilhadorPedido) {
    st.planPedido = mud.planilhadorPedido.newValue ?? null;
    st.planVista = !!st.planPedido;
    if (st.plan?.fonte?.chave?.startsWith("p:")) st.plan = null;
    render();
    autoPlanilhador();
  }
  if (area === "session" && mud.planilhadorErro) st.planErro = mud.planilhadorErro.newValue ?? null, render(), avisarPopup();
  if (area === "local" && mud.resumoPlanilhador) {
    st.planResumo = mud.resumoPlanilhador.newValue ?? null;
    render();
    autoPlanilhador();
  }
  if (area === "local" && mud.sites) st.sites = mud.sites.newValue ?? {}, novoResumo(st.resumo, null);
  if (area === "local" && mud.opcoes) {
    const o = { ...OPCOES_PADRAO, ...mud.opcoes.newValue ?? {} };
    st.desdePl = desdePlanilhar(o.planilharDesde);
    render();
  }
  if (area === "local" && mud.planilhasDesmarcadas) {
    const nv = Array.isArray(mud.planilhasDesmarcadas.newValue) ? mud.planilhasDesmarcadas.newValue : [];
    if (JSON.stringify(nv) !== JSON.stringify(st.plDesmarcadas)) st.plDesmarcadas = nv, render();
  }
});
carregar().catch((e) => {
  document.getElementById("cab").textContent = `Erro: ${e.message}`;
});
function corpoConferir(p, fonte, ocupado) {
  const out = [];
  const l = p.lista;
  const f = st.confFiltro ??= {};
  const planilhas = l?.planilhas ?? [];
  const refazer = () => pedirPlanilhador("conferir", p.fonte ?? fonte, p.marcadas);
  const dia = (id, rotulo, v) => el("label", { class: "conf-dia" }, el("small", { text: rotulo }), el("input", { type: "date", class: "inp", id, value: v ?? "", disabled: ocupado, onchange: (e) => (f[id === "conf-de" ? "de" : "ate"] = e.target.value || void 0, refazer()) }));
  if (l) {
    out.push(el("div", { class: "conf-filtro", id: "conf-filtro" }, dia("conf-de", "De (dia do jogo)", f.de ?? l.de), dia("conf-ate", "Até", f.ate ?? l.ate)), el("div", { class: "pl-destinos", id: "conf-planilhas" }, el("small", { text: "Conferir nas planilhas" }), el("div", { class: "pl-cxs" }, ...planilhas.map((x) => el("label", { class: `pl-cx${x.marcada ? " on" : ""}` }, el("input", { type: "checkbox", "data-planilha": x.id, checked: x.marcada, disabled: ocupado, onchange: (e) => (f.planilhas = planilhas.filter((y) => y.id === x.id ? e.target.checked : y.marcada).map((y) => y.id), refazer()) }), el("span", { text: x.nome }), el("em", { text: x.moeda === "USD" ? "US$" : "R$" }))))));
  }
  if (p.resultado) out.push(el("div", { class: `rf-item ${p.resultado.ok ? "ok" : "aviso"}`, id: "conf-resultado" }, el("b", { text: p.resultado.ok ? `✓ ${p.resultado.feitas} feita(s) e conferida(s) na planilha` : "Parado" }), ...p.resultado.linhas.map((t) => el("div", { class: "plan-res", text: t }))));
  if (!l) return out;
  if (l.alerta) out.push(el("div", { class: "rf-item aviso", id: "plan-alerta", text: l.alerta }));
  out.push(el("div", { class: "rf-linha", id: "plan-titulo" }, el("b", { text: l.titulo })));
  for (const g of l.grupos) {
    if (!g.itens.length) continue;
    const k = `conf-${g.grupo}`;
    out.push(el("details", { class: `rf-grupo${g.grupo === "NAO_VERIFICAVEL" ? " fraco" : ""}`, id: k, "data-k": k, open: abertosUi.has(k) || g.grupo !== "NAO_VERIFICAVEL" }, el("summary", {}, el("span", { text: g.nome }), el("span", { class: "rf-v", text: String(g.itens.length) })), ...g.itens.map((i) => i.gravar ? el("label", { class: "item plan-item", "data-chave": i.chave }, el("input", { type: "checkbox", checked: p.marcadas[i.chave] === true, disabled: ocupado, onchange: (ev) => (p.marcadas[i.chave] = ev.target.checked, p.confirmando = false, render()) }), el("span", {}, el("b", { text: i.titulo }), ...i.linhas.map((t) => el("small", { text: t })))) : el("div", { class: "rf-item conf-item", "data-chave": i.chave }, el("b", { text: i.titulo }), ...i.linhas.map((t) => el("div", { text: t })), i.planilhar ? el("button", { class: "btn-mini", text: "Abrir o Planilhar", disabled: ocupado, onclick: () => pedirPlanilhador("planilhar", fonte) }) : null))));
  }
  const itens = itensConferir(l, p.marcadas);
  const velhas = casasAntigas(fonte);
  if (p.confirmando && itens.length) {
    out.push(el("div", { class: "rf-item aviso", id: "conf-previa", role: "dialog", "aria-label": "Prévia do Conferir" }, el("b", { text: `Vai mudar ${itens.length} ${itens.length === 1 ? "linha" : "linhas"} no ProStake:` }), ...previaConferir(l, itens).map((t) => el("div", { text: t })), el("div", { class: "plan-botoes" }, el("button", { class: "btn", id: "conf-confirmar", text: "Confirmar", disabled: ocupado, onclick: gravarConferir }), el("button", { class: "btn peq", id: "conf-cancelar", text: "Cancelar", disabled: ocupado, onclick: () => (p.confirmando = false, render()) }))));
  } else if ((l.grupos ?? []).some((g) => g.itens.some((i) => i.gravar))) {
    const n = itens.length;
    out.push(el("button", { class: "btn", id: "conf-gravar", text: p.gravando || (l.alerta ? "Travado: leitura do ProStake antiga" : velhas ? "Travado: leitura das casas antiga" : n > 50 ? `Marque no máximo 50 (${n} marcadas)` : n ? `Corrigir/apagar ${n} no ProStake…` : "Marque o que quer mudar"), disabled: ocupado || !n || n > 50 || !!l.alerta || velhas, onclick: () => (p.confirmando = true, render()) }), el("div", { class: "rf-item fraco", text: "Tudo começa desmarcado. Antes de mudar, relê o ProStake (o que mudou desde a lista não vai) e depois confere linha a linha. Duplicada: apaga só a linha marcada." }));
  }
  return out;
}
async function conferirDeNovo(fonte) {
  const p = st.plan;
  if (!p || p.carregando || p.gravando) return;
  p.carregando = true;
  p.resultado = null;
  render();
  try {
    const ps = await lerProstakeAgora(true);
    chrome.runtime.sendMessage({ tipo: "prostake-fim" }).catch(() => {
    });
    await pedirPlanilhador("conferir", { ...fonte, paginas: [...(fonte.paginas ?? []).filter((x) => x?.fonte !== "prostake"), ps] }, p.marcadas);
  } catch (e) {
    if (st.plan === p) p.carregando = false, p.erro = e.message, render();
  }
}
async function gravarConferir() {
  const p = st.plan;
  if (!p?.lista || p.gravando || p.botao !== "conferir" || casasAntigas(p.fonte)) return;
  p.gravando = "Relendo o ProStake antes de mudar…";
  p.confirmando = false;
  render();
  const { fonte } = p;
  const linhas = [];
  let ok = true;
  let feitas = 0;
  let enviou = false;
  let releuConf = false;
  try {
    const marcadas = itensConferir(p.lista, p.marcadas);
    const ps = await lerProstakeAgora(true);
    const pedido = pedidoPlanilhador(fonte.grupos, [ps], { desde: await desdeAtual() });
    pedido.conferirModo = modoConferir({ ...st.confFiltro, de: p.lista.de, ate: p.lista.ate, planilhas: p.lista.planilhas.filter((x) => x.marcada).map((x) => x.id) }, fonte.criadoEm ? new Date(fonte.criadoEm).toISOString() : null);
    const agora = listaConferir(await postar("/api/planilhador", pedido));
    if (!agora) throw new Error("a extensão não devolveu a conferência");
    if (agora.alerta) throw new Error("a leitura do ProStake veio antiga");
    const atuais = new Map(itensConferir(agora, Object.fromEntries(marcadas.map((m) => [m.chave, true]))).map((m) => [m.chave, m]));
    const itens = marcadas.filter((m) => JSON.stringify(atuais.get(m.chave)) === JSON.stringify(m));
    if (itens.length < marcadas.length) linhas.push(`${marcadas.length - itens.length} marcada(s) mudaram na planilha desde a lista: não mexi nelas.`);
    if (!itens.length) linhas.push("Nada para mudar.");
    else {
      p.gravando = `Mudando ${itens.length} no ProStake…`;
      render();
      enviou = true;
      await chrome.storage.local.set({ ultimoGravarEm: Date.now() }).catch(() => {
      });
      const g = await chrome.runtime.sendMessage({ tipo: "prostake-gravar", itens, rapido: true }).catch((e) => ({ erro: String(e?.message ?? e) }));
      const feitasIds = new Set((g?.itens ?? []).filter((i) => i.ok).map((i) => i.chave));
      const recusa = g?.erro ?? (g?.itens ?? []).find((i) => !i.ok)?.erro ?? (!g?.itens ? "sem resposta da página do ProStake" : null);
      const mandadas = itens.filter((i) => feitasIds.has(i.chave));
      if (mandadas.length) {
        p.gravando = "Conferindo na planilha linha a linha…";
        render();
        const lidas = await chrome.runtime.sendMessage({ tipo: "prostake-conferir", desde: (/* @__PURE__ */ new Date()).toISOString(), ids: mandadas.map((m) => m.id) }).catch((e) => ({ erro: String(e?.message ?? e) }));
        const conf = conferirConferidas(mandadas, lidas);
        feitas = conf.filter((c) => c.ok).length;
        releuConf = !!lidas && !lidas.erro && Array.isArray(lidas.corrigidas);
        for (const c of conf) linhas.push(`${previaConferir(p.lista, mandadas.filter((m) => m.chave === c.chave))[0] ?? c.chave}: ${c.texto}`);
        if (!releuConf) ok = false, linhas.unshift(`PAREI: ${mandadas.length} mandada(s) ao ProStake, mas não consegui reler a planilha para conferir. Confira no ProStake.`);
        else if (conf.some((c) => !c.ok)) ok = false, linhas.unshift("PAREI: uma linha não bateu com a planilha. Confira no ProStake.");
      }
      if (recusa) ok = false, linhas.unshift(`PAREI: o ProStake não confirmou uma linha (${recusa}). ${mandadas.length && !releuConf ? `${mandadas.length} mandada(s) antes disso, sem conferir` : `${feitas} feita(s) e conferida(s) antes disso`}; o resto não foi mudado.`);
    }
  } catch (e) {
    ok = false;
    linhas.unshift(`PAREI: ${e.message}. ${enviou ? "Confira no ProStake o que mudou." : "Nada foi mudado."}`);
  }
  chrome.runtime.sendMessage({ tipo: "prostake-fim" }).catch(() => {
  });
  const resultado = { ok, feitas, linhas };
  if (enviou) {
    try {
      const ps = await lerProstakeAgora(true);
      const nova = { ...fonte, paginas: [...(fonte.paginas ?? []).filter((x) => x?.fonte !== "prostake"), ps] };
      st.plan = { ...p, gravando: null };
      await pedirPlanilhador("conferir", nova);
      if (st.plan?.botao === "conferir") st.plan.resultado = resultado;
      chrome.runtime.sendMessage({ tipo: "prostake-fim" }).catch(() => {
      });
      return render();
    } catch {
    }
  }
  if (st.plan === p) p.gravando = null, p.resultado = resultado;
  render();
}
