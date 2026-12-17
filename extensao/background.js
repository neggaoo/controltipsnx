import "./fundo.js";
import { fatiasIds, casasParaExtensao, ehPerfilExtra, normPerfil, AVISO_PERFIL_EXTRA, trocarVersao, textoVersaoNova, APP_PADRAO, criarJanelaMinimizada, manterMinimizada, passosDaVez, aplicarVirada, etapasProvaCasas, textoProvaCasas, vereditoProvaCasa, PAUSA_DIRETA_STAKE_MS, PAUSA_DIRETA_MS, STATUS_BETBY, decidirFalhaDireta, passouDoCorte, corteProstake, ehMyBetsDuel, desdePlanilhar, juntarApostasProstake, paginasParaPlanilhar, faltaParaPlanilhar, faltaParcialPlanilhar, passosSoApostas, serveAoPlanilhador, juntarRedeProstake, recortarProstake, desdesDosFiltros, planilhasDoRecorte, DEFINIDO_REPETIR_MS, ESPERAS_REPETIR, esperaRede, AVISO_REDE_NAO_CHEGOU, AVISO_TRANSACOES_NAO_CHEGARAM, avisoSemLogin, OPCOES_PADRAO, PROIBIDO, causaDoErro, decidirDefinido, alvoDefinido, ativasStake, somarFaltaram, repetirLeitura, motivoRepetir, escolherPaginas, resumoDefinido, limparDuplicadas, planejarLeitura, prontoDaCasa, pularDetalhe, regraDaCasa, vincularPaginas, amostraAntes, leitorDoSite, sitesDaPagina, estadoSaldo, ordemDeComeco, etapasDasFases, nomeDaFase, limitesEsperaSaldo, juntarCacheDetalhes, cacheDaCasa, caudaBetby, caudaDefinido, itensDefinido, guardaDefinido, alvoDoPlanilhar, stakeCobreDesde, pendenteStakeMaisAntiga, alvoDosBotoes, pendentesDaLeitura, atualizarCobreBotao, prazoOffscreen, CONFIG_CHAVES, copiaDaConfig, copiaConfigLigada, juntarRestauro, permissoesFaltando } from "./regras.js";
import { confirmarListaVazia, pareceSemLogin } from "./regras.js";
import { agruparPaginas, diario as D } from "./leitores.js";
import { mudarDiario } from "./diario-loja.js";
const paginaNaoLida = (l) => {
  try {
    return !!l?.texto && agruparPaginas([{ ...l, lidaEm: l.lidaEm ?? (/* @__PURE__ */ new Date()).toISOString() }], [], {}).some((g) => g.paginas.some((x) => !x.ok));
  } catch {
    return false;
  }
};
const listaVaziaNaPagina = (l) => {
  try {
    return !!l?.texto && agruparPaginas([{ ...l, lidaEm: l.lidaEm ?? (/* @__PURE__ */ new Date()).toISOString() }], [], {}).some((g) => g.listaVazia === true);
  } catch {
    return false;
  }
};
const ESPERA_MAX = 12e3;
const ESPERA_QUADRO_VISIVEL = 2e4;
const CONCORRENCIA = 3;
const ESTIMATIVA_PADRAO = 8e3;
const VALIDADE_LOTE = 15 * 6e4;
let rodando = false;
let gravandoProstake = false;
let usandoPs = 0;
let fechandoPs = null;
const psOcupado = () => gravandoProstake || usandoPs > 0 || rodando;
let parar = false;
let cauteloso = true;
let rapidoVez = true;
const MAX_DETALHES = 60;
async function guardarNoDiario({ paginas = [], casas = [], sites = {}, opcoes = {}, ps = null }) {
  try {
    const agora = (/* @__PURE__ */ new Date()).toISOString();
    const grupos = paginas.length ? agruparPaginas(paginas, casas, sites) : [];
    const deslogadas = [...new Set(paginas.filter((p) => p?.casaId && pareceSemLogin(p.texto)).map((p) => p.casaId))];
    const rede = Array.isArray(ps?.rede) && !ps.problema ? ps.rede : null;
    await mudarDiario((d) => {
      D.registrarLeitura(d, grupos, casas, { agora, desde: desdePlanilhar(opcoes.planilharDesde), deslogadas });
      if (!rede) return;
      try {
        D.conferirComPlanilha(d, rede, { agora, corte: ps.diag?.corte ?? null });
      } catch (e) {
        console.warn("diário: ProStake fora do formato", e);
      }
    });
  } catch (e) {
    console.warn("diário por conta:", e);
  }
}
async function gravadasNoDiario(r) {
  const linhas = [...r?.novas ?? [], ...r?.corrigidas ?? []];
  if (!linhas.length) return;
  const l = await LOTE.get(["resumoPlanilhador", "resumoPainel"]).catch(() => ({}));
  const planilhas = [l?.resumoPlanilhador, l?.resumoPainel].flatMap((x) => x?.paginas ?? []).filter((p) => p?.fonte === "prostake").flatMap((p) => p.rede ?? []).find((x) => x?.operacao === "prostake:planilhas");
  if (planilhas) await guardarNoDiario({ ps: { rede: [planilhas, { operacao: "prostake:apostas", corpo: linhas }], diag: { corte: new Date(Date.now() + 366 * 864e5).toISOString() } } });
}
async function config() {
  const { appUrl = APP_PADRAO, paginas = [], opcoes = {}, sites = {}, semResultado = [] } = await chrome.storage.local.get(["appUrl", "paginas", "opcoes", "sites", "semResultado"]);
  return { appUrl: appUrl.replace(/\/+$/, ""), paginas, opcoes: { ...OPCOES_PADRAO, ...opcoes }, sites, semResultado };
}
async function painel(appUrl) {
  try {
    const r = await fetch(`${appUrl}/api/extensao/painel`, { credentials: "include" });
    if (r.status === 401) return { erro: "Tente de novo.", status: 401 };
    if (!r.ok) return { erro: `A extensão respondeu com erro (${r.status}).`, status: r.status };
    const j = await r.json();
    const { opcoes = {} } = await chrome.storage.local.get("opcoes");
    return { ...j, perfil: normPerfil(opcoes.perfil), casas: casasParaExtensao(j.casas, opcoes.perfil) };
  } catch {
    return { erro: "Não consegui abrir os seus dados. Feche e abra o navegador.", status: 0 };
  }
}
async function atualizarIcone() {
  const { appUrl, opcoes } = await config();
  if (!opcoes.numeroNoIcone) return chrome.action.setBadgeText({ text: "" });
  const p = await painel(appUrl);
  if (p.erro) return;
  await chrome.action.setBadgeBackgroundColor({ color: "#e3b66b" });
  await chrome.action.setBadgeText({ text: p.aConfirmar > 0 ? String(Math.min(p.aConfirmar, 999)) : "" });
}
async function agendar() {
  const { opcoes } = await config();
  await chrome.alarms.create("icone", { periodInMinutes: 30 });
  await chrome.alarms.clear("lembrete");
  if (opcoes.lembrete && /^\d{2}:\d{2}$/.test(opcoes.lembreteHora)) {
    const [h, m] = opcoes.lembreteHora.split(":").map(Number);
    const quando = /* @__PURE__ */ new Date();
    quando.setHours(h, m, 0, 0);
    if (quando.getTime() <= Date.now()) quando.setDate(quando.getDate() + 1);
    await chrome.alarms.create("lembrete", { when: quando.getTime(), periodInMinutes: 24 * 60 });
  }
}
const dormir = (ms) => new Promise((r) => setTimeout(r, ms));
const PAUSA_MIN = 1e3;
const PAUSA_MAX = 3e3;
const pausaHumana = () => cauteloso ? dormir(PAUSA_MIN + Math.random() * (PAUSA_MAX - PAUSA_MIN)) : Promise.resolve();
const ESPERA_TOPO = 1e4;
const ESPERA_SALDO = 12e3;
async function acessoDaPagina() {
  const nomes = String(document.cookie ?? "").split(";").map((c) => c.split("=")[0].trim()).filter(Boolean);
  let ls = -1;
  try {
    ls = localStorage.length;
  } catch {
  }
  let sa = "?";
  try {
    if (typeof document.hasStorageAccess === "function") {
      const v = await Promise.race([document.hasStorageAccess(), new Promise((r) => setTimeout(() => r("t"), 1500))]);
      sa = v === "t" ? "tempo" : v ? "sim" : "nao";
    }
  } catch {
    sa = "erro";
  }
  return { ckN: nomes.length, ck: nomes.map((n) => n.replace(/[^\w.-]/g, "").slice(0, 24)).slice(0, 15).join(","), ls, sa };
}
function etapasAcessoAba(lidas) {
  const out = [];
  for (const p of lidas ?? []) {
    const a = p?.acesso;
    if (!a) continue;
    let h = "?";
    try {
      h = new URL(p.url).hostname.replace(/^www\./, "");
    } catch {
    }
    if (a.erro) {
      out.push({ nome: `aba ${h} acesso erro ${a.erro}`.slice(0, 80), ms: 1 });
      continue;
    }
    out.push({ nome: `aba ${h} acesso ck${a.ckN ?? 0} ls${a.ls ?? "?"} sa ${a.sa ?? "?"}`.slice(0, 80), ms: 1 });
    if (a.ck) out.push({ nome: `aba ${h} ckn ${a.ck}`.slice(0, 80), ms: 1 });
  }
  return out.slice(0, 4);
}
const quadroDaAba = /* @__PURE__ */ new Map();
const alvoDe = (tabId) => quadroDaAba.has(tabId) ? { tabId, frameIds: [quadroDaAba.get(tabId)] } : { tabId };
chrome.declarativeNetRequest?.getSessionRules?.().then((rs) => {
  const ids = rs.map((r) => r.id).filter((id) => id >= 1e5 && ![...quadroDaAba.keys()].some((t) => regraDoQuadro(t) === id) && !abrindoQuadro.has(id));
  if (ids.length) return chrome.declarativeNetRequest.updateSessionRules({ removeRuleIds: ids });
}).catch(() => {
});
const abrindoQuadro = /* @__PURE__ */ new Set();
const semQuadro = /* @__PURE__ */ new Set();
const ID_QUADRO = "cc-quadro";
const ESPERA_QUADRO = 8e3;
const regraDoQuadro = (tabId) => 1e5 + tabId % 1e9;
async function acharQuadro(tabId) {
  const rs = await chrome.scripting.executeScript({ target: { tabId, allFrames: true }, args: [ID_QUADRO], func: (id) => {
    try {
      return window !== window.top && window.parent === window.top && window.frameElement?.id === id && location.protocol.startsWith("http");
    } catch {
      return false;
    }
  } }).catch(() => []);
  return rs.find((r) => r.result === true && r.frameId !== 0)?.frameId ?? null;
}
async function abrirNoQuadro(tabId, url) {
  const u = new URL(url);
  const regra = regraDoQuadro(tabId);
  if (semQuadro.has(u.hostname)) {
    await chrome.tabs.update(tabId, { url });
    await dormir(300);
    return false;
  }
  abrindoQuadro.add(regra);
  try {
    await chrome.declarativeNetRequest.updateSessionRules({ removeRuleIds: [regra], addRules: [{ id: regra, priority: 1, action: { type: "modifyHeaders", responseHeaders: [{ header: "x-frame-options", operation: "remove" }, { header: "content-security-policy", operation: "remove" }] }, condition: { requestDomains: [u.hostname], resourceTypes: ["main_frame", "sub_frame"], tabIds: [tabId] } }] });
    await chrome.tabs.update(tabId, { url: `${u.origin}/robots.txt` });
    await dormir(200);
    await esperarCarregar(tabId);
    await chrome.scripting.executeScript({ target: { tabId }, args: [url, ID_QUADRO], func: (src, id) => {
      const el = document.createElement("iframe");
      el.id = id;
      el.style.cssText = "position:fixed;left:0;top:0;width:1280px;height:1300px;border:0;background:#fff";
      el.src = src;
      document.documentElement.append(el);
    } });
    for (const fim = Date.now() + ESPERA_QUADRO; Date.now() < fim; await dormir(200)) {
      const f = await acharQuadro(tabId);
      if (f == null) continue;
      quadroDaAba.set(tabId, f);
      return true;
    }
  } catch {
  }
  registrarFrente(url, "o quadro não abriu, lida direto na aba");
  await soltarQuadro(tabId);
  await chrome.tabs.update(tabId, { url });
  await dormir(300);
  return false;
}
async function soltarQuadro(tabId) {
  quadroDaAba.delete(tabId);
  abrindoQuadro.delete(regraDoQuadro(tabId));
  await chrome.declarativeNetRequest?.updateSessionRules({ removeRuleIds: [regraDoQuadro(tabId)] }).catch(() => {
  });
}
async function irPara(tabId, url) {
  if (!quadroDaAba.has(tabId)) return chrome.tabs.update(tabId, { url });
  await rodarNaAba(tabId, () => void (window.__ccVelha = true)).catch(() => {
  });
  await chrome.scripting.executeScript({ target: { tabId }, args: [url, ID_QUADRO], func: (src, id) => void (document.getElementById(id).src = src) });
  for (const fim = Date.now() + 1e4; Date.now() < fim; await dormir(200)) if (await rodarNaAba(tabId, () => !window.__ccVelha).catch(() => false) === true) return;
}
async function rodarNaAba(tabId, func, args = []) {
  const [r] = await chrome.scripting.executeScript({ target: alvoDe(tabId), func, args });
  return r?.result;
}
const SITE_ESCUTA = /(^|\.)prostakemanager\.com$|^prostake\.localhost$|(^|\.)stake\.|(^|\.)duel\.[a-z]+$|(^|\.)auge\.bet$|(^|\.)jogai\.bet$|(^|\.)p2p\.me$|(^|\.)(1win\.[a-z.]+|1w[a-z0-9]{2,8}\.[a-z]+)$/i;
const ID_ESCUTA = "cc-escuta";
async function garantirEscuta(paginas) {
  try {
    const origem = (p) => {
      try {
        const u = new URL(p.url);
        return SITE_ESCUTA.test(u.hostname) && /^https?:$/.test(u.protocol) ? `${u.protocol}//${u.hostname}/*` : "";
      } catch {
        return "";
      }
    };
    const comPermissao = [...new Set(paginas.map(origem).filter(Boolean))];
    const [atual] = await chrome.scripting.getRegisteredContentScripts({ ids: [ID_ESCUTA] }).catch(() => []);
    if (!comPermissao.length) {
      if (atual) await chrome.scripting.unregisterContentScripts({ ids: [ID_ESCUTA] }).catch(() => {
      });
      return;
    }
    const def = { id: ID_ESCUTA, matches: comPermissao, js: ["escuta.js"], runAt: "document_start", world: "MAIN", allFrames: true, persistAcrossSessions: true };
    if (!atual) await chrome.scripting.registerContentScripts([def]);
    else if (!atual.allFrames || JSON.stringify([...atual.matches ?? []].sort()) !== JSON.stringify([...comPermissao].sort())) await chrome.scripting.updateContentScripts([def]);
  } catch {
  }
}
async function tirarRede(tabId, url) {
  if (!SITE_ESCUTA.test(new URL(url).hostname)) return void 0;
  try {
    const [r] = await chrome.scripting.executeScript({ target: alvoDe(tabId), world: "MAIN", func: () => window.__ccEscuta ? window.__ccEscuta.tirar() : [] });
    return Array.isArray(r?.result) ? r.result : [];
  } catch {
    return [];
  }
}
const REGRA_QUADRO = 9101;
const ID_ESCUTA_QUADRO = "cc-escuta-quadro";
async function temOffscreen() {
  const c = await chrome.runtime.getContexts?.({ contextTypes: ["OFFSCREEN_DOCUMENT"] }).catch(() => null);
  return Array.isArray(c) ? c.length > 0 : !!await chrome.offscreen.hasDocument?.().catch(() => false);
}
async function limparProvaQuadro() {
  const casasUsando = provandoCasas || casasNoQuadro > 0;
  await chrome.declarativeNetRequest?.updateSessionRules({ removeRuleIds: casasUsando ? [REGRA_QUADRO] : [REGRA_QUADRO, 9102] }).catch(() => {
  });
  await chrome.scripting.unregisterContentScripts({ ids: casasUsando ? [ID_ESCUTA_QUADRO] : [ID_ESCUTA_QUADRO, "cc-escuta-quadro-casas"] }).catch(() => {
  });
  if (!casasUsando && chrome.offscreen && await temOffscreen()) await chrome.offscreen.closeDocument().catch(() => {
  });
}
let provandoQuadro = false;
let provandoCasas = false;
let casasNoQuadro = 0;
let criandoOffscreen = null;
async function garantirOffscreen() {
  if (await temOffscreen()) return;
  criandoOffscreen ??= chrome.offscreen.createDocument({ url: "offscreen.html", reasons: ["IFRAME_SCRIPTING"], justification: "Ler a página da casa num quadro invisível, sem abrir abas (só leitura)." }).catch(async (e) => {
    if (!await temOffscreen()) throw e;
  }).finally(() => {
    criandoOffscreen = null;
  });
  await criandoOffscreen;
}
const paraOffscreen = (msg) => comPrazoOffscreen(chrome.runtime.sendMessage({ ...msg, alvo: "offscreen" }), prazoOffscreen(msg), msg.tipo);
function comPrazoOffscreen(p, ms, tipo) {
  let t;
  const estourou = new Promise((_, falha) => {
    t = setTimeout(() => {
      quadroPs = null;
      chrome.offscreen.closeDocument().catch(() => {
      });
      falha(new Error(`o documento invisível não respondeu em ${Math.round(ms / 1e3)} s (${tipo}); fechei para a próxima tentativa`));
    }, ms);
  });
  return Promise.race([p, estourou]).finally(() => clearTimeout(t));
}
async function provaQuadroProstake(url) {
  await semProstakeNoExtra();
  if (rodando || provandoQuadro || psOcupado()) return { ok: false, etapa: "início", texto: "Há uma leitura ou um Gravar em andamento: tente quando terminar." };
  provandoQuadro = true;
  try {
    await fecharQuadroPs();
    return await provaQuadroProstakeAgora(url);
  } finally {
    provandoQuadro = false;
  }
}
async function provaQuadroProstakeAgora(url) {
  await semProstakeNoExtra();
  const t0 = Date.now();
  const u = new URL(url);
  const origem = `${u.protocol}//${u.hostname}/*`;
  const local = /^http:\/\/[^/]+\.localhost(:\d+)?\//.test(url);
  if (!local && !await chrome.permissions.contains({ origins: [origem] }).catch(() => false)) return { ok: false, etapa: "permissão", texto: 'Sem permissão para o ProStake: ligue "Ler o ProStake" nas Configurações.' };
  if (!chrome.offscreen?.createDocument) return { ok: false, etapa: "navegador", texto: "Este navegador não tem documento invisível (offscreen)." };
  const r = { ok: false, etapa: "abrir", respondeu: false, sessao: false };
  try {
    await chrome.declarativeNetRequest.updateSessionRules({ removeRuleIds: [REGRA_QUADRO], addRules: [{ id: REGRA_QUADRO, priority: 1, action: { type: "modifyHeaders", responseHeaders: [{ header: "x-frame-options", operation: "remove" }, { header: "content-security-policy", operation: "remove" }] }, condition: { requestDomains: [u.hostname], resourceTypes: ["sub_frame"], tabIds: [chrome.tabs.TAB_ID_NONE] } }] });
    await chrome.scripting.unregisterContentScripts({ ids: [ID_ESCUTA_QUADRO] }).catch(() => {
    });
    await chrome.scripting.registerContentScripts([{ id: ID_ESCUTA_QUADRO, matches: [origem], js: ["escuta.js"], runAt: "document_start", world: "MAIN", allFrames: true, persistAcrossSessions: false }]);
    await garantirOffscreen();
    const nonce = crypto.randomUUID();
    const ab = await paraOffscreen({ tipo: "quadro-abrir", url, nonce });
    if (ab?.erro) throw new Error(ab.erro);
    r.etapa = "sessão";
    for (const fim = Date.now() + PROSTAKE_ESPERA; Date.now() < fim; ) {
      const s = await paraOffscreen({ tipo: "quadro-pedir", pedido: { tipo: "sessao" }, ms: 3e3 }).catch(() => null);
      if (s && !s.erro) r.respondeu = true;
      if (s?.ok) {
        r.sessao = true;
        break;
      }
      await dormir(400);
    }
    r.sessaoMs = Date.now() - t0;
    if (!r.respondeu) return { ...r, texto: `A escuta não respondeu dentro do quadro em ${Math.round(r.sessaoMs / 1e3)} s (o quadro não abriu ou a escuta não entrou nele). Reserva: janela própria que nunca vem para a frente.` };
    if (!r.sessao) return { ...r, texto: "O ProStake abriu no quadro, mas SEM a sua sessão (o navegador isolou o login). Reserva: janela própria que nunca vem para a frente." };
    r.etapa = "leitura";
    const cfg = await paraOffscreen({ tipo: "quadro-pedir", pedido: { tipo: "planilhas" }, ms: 2e4 });
    const pend = await paraOffscreen({ tipo: "quadro-pedir", pedido: { tipo: "apostas", filtros: [["result", "eq.pending"]] }, ms: 2e4 });
    if (!cfg || cfg.erro || !pend || pend.erro) return { ...r, texto: `Sessão OK no quadro, mas a leitura falhou: ${cfg?.erro ?? pend?.erro ?? "sem resposta"}.` };
    Object.assign(r, { ok: true, etapa: "fim", planilhas: cfg.planilhas?.length ?? 0, pendentes: pend.apostas?.length ?? 0, totalMs: Date.now() - t0 });
    return { ...r, texto: `FUNCIONOU sem aba: sessão em ${(r.sessaoMs / 1e3).toFixed(1)} s; ${r.planilhas} planilha(s) e ${r.pendentes} pendente(s) lidas em ${(r.totalMs / 1e3).toFixed(1)} s no total.` };
  } catch (e) {
    return { ...r, texto: `Falhou na etapa "${r.etapa}": ${String(e?.message ?? e).slice(0, 160)}` };
  } finally {
    await paraOffscreen({ tipo: "quadro-fechar" }).catch(() => {
    });
    await limparProvaQuadro();
  }
}
limparProvaQuadro().catch(() => {
});
const REGRA_QUADRO_CASAS = 9102;
const ID_ESCUTA_QUADRO_CASAS = "cc-escuta-quadro-casas";
const ehStake = (h) => /(^|\.)stake\./i.test(h);
const ehBetby = (h) => /(^|\.)duel\.[a-z]+$|(^|\.)auge\.bet$|(^|\.)jogai\.bet$/i.test(h);
const opDaLista = (h) => ehStake(h) ? "FetchActiveSportBets" : ehBetby(h) ? "betby:apostas" : "1win:apostas";
async function provaQuadroCasas() {
  if (rodando || provandoQuadro || provandoCasas || psOcupado()) return { ok: false, texto: "Há uma leitura ou um Gravar em andamento: tente quando terminar." };
  if (!chrome.offscreen?.createDocument) return { ok: false, texto: "Este navegador não tem documento invisível (offscreen)." };
  provandoCasas = provandoQuadro = true;
  const t0 = Date.now();
  try {
    await fecharQuadroPs().catch(() => {
    });
    const { appUrl, paginas: guardadas, sites } = await config();
    const pn = await painel(appUrl);
    if (pn.erro) return { ok: false, texto: `A extensão não respondeu (${String(pn.erro).slice(0, 100)}): sem a lista das casas marcadas não testei.` };
    const paginas = vincularPaginas(limparDuplicadas(guardadas), pn.casas, sites);
    const ler = [...new Map(paginasParaPlanilhar(escolherPaginas(paginas, pn.casas).ler, pn.casas).map((p) => [p.url, p])).values()].slice(0, 6);
    if (!ler.length) return { ok: false, texto: faltaParaPlanilhar(paginas, pn.casas) };
    const resultados = [];
    const comPerm = [];
    for (const p of ler) {
      const u = new URL(p.url);
      const origem = `${u.protocol}//${u.hostname}/*`;
      if (await chrome.permissions.contains({ origins: [origem] }).catch(() => false)) comPerm.push({ url: p.url, host: u.hostname, origem });
      else resultados.push({ host: u.hostname, ms: 1, erro: "sem permissão para o site" });
    }
    if (comPerm.length) {
      await chrome.declarativeNetRequest.updateSessionRules({ removeRuleIds: [REGRA_QUADRO_CASAS], addRules: [{ id: REGRA_QUADRO_CASAS, priority: 1, action: { type: "modifyHeaders", responseHeaders: [{ header: "x-frame-options", operation: "remove" }, { header: "content-security-policy", operation: "remove" }] }, condition: { requestDomains: [...new Set(comPerm.map((x) => x.host))], resourceTypes: ["sub_frame"], tabIds: [chrome.tabs.TAB_ID_NONE] } }] });
      await chrome.scripting.unregisterContentScripts({ ids: [ID_ESCUTA_QUADRO_CASAS] }).catch(() => {
      });
      await chrome.scripting.registerContentScripts([{ id: ID_ESCUTA_QUADRO_CASAS, matches: [...new Set(comPerm.map((x) => x.origem))], js: ["escuta.js"], runAt: "document_start", world: "MAIN", allFrames: true, persistAcrossSessions: false }]);
      await garantirOffscreen();
      resultados.push(...await Promise.all(comPerm.map((x, i) => provarUmaCasa(x.url, `c${i}`))));
    }
    const totalMs = Date.now() - t0;
    await enviarTempos(appUrl, { botao: "casa", rapido: true, semAba: true, totalMs, etapas: etapasProvaCasas(resultados) });
    return { ok: resultados.length > 0 && resultados.every((r) => vereditoProvaCasa(r).startsWith("OK")), texto: textoProvaCasas(resultados, totalMs) };
  } catch (e) {
    return { ok: false, texto: `A prova falhou: ${String(e?.message ?? e).slice(0, 160)}` };
  } finally {
    await paraOffscreen({ tipo: "quadro-fechar", chave: "*" }).catch(() => {
    });
    await chrome.declarativeNetRequest.updateSessionRules({ removeRuleIds: [REGRA_QUADRO_CASAS] }).catch(() => {
    });
    await chrome.scripting.unregisterContentScripts({ ids: [ID_ESCUTA_QUADRO_CASAS] }).catch(() => {
    });
    provandoCasas = provandoQuadro = false;
    await limparProvaQuadro();
  }
}
async function provarUmaCasa(url, chave) {
  const t0 = Date.now();
  const host = new URL(url).hostname;
  const r = { host, ms: 0, estado: null };
  const pedir = (pedido, ms = 5e3) => paraOffscreen({ tipo: "quadro-pedir", chave, pedido, ms }).catch((e) => ({ erro: String(e?.message ?? e) }));
  const estado = async () => {
    const s = await pedir({ tipo: "estado-casa" }, 3e3);
    return s && !s.erro && s.ops ? s : null;
  };
  try {
    const ab = await paraOffscreen({ tipo: "quadro-abrir", chave, url, nonce: crypto.randomUUID() });
    if (ab?.erro) throw new Error(ab.erro);
    const op = opDaLista(host);
    for (const fim = Date.now() + 15e3; Date.now() < fim; await dormir(400)) {
      const s = await estado();
      if (!s) continue;
      r.estado = s;
      if (r.primeiraMs == null && Object.values(s.ops).some((o) => o.ok > 0)) r.primeiraMs = Date.now() - t0;
      if ((s.ops[op]?.ok ?? 0) > 0) break;
    }
    if (r.estado && ehStake(host)) {
      const t1 = Date.now();
      const c = await pedir({ tipo: "clicar-aba", rotulo: "Definido" });
      const d = { clicou: !!c?.ok, lista: false, ms: 0 };
      if (c?.ok) for (const fim = Date.now() + 8e3; Date.now() < fim && !d.lista; await dormir(400)) d.lista = ((await estado())?.ops.SportSportList?.ok ?? 0) > 0;
      if (d.lista) {
        await dormir(PAUSA_DIRETA_STAKE_MS);
        d.direta = await pedir({ tipo: "proxima-definido", k: 1 }, 25e3);
      }
      d.ms = Date.now() - t1;
      r.definido = d;
    }
    const b = r.estado && ehBetby(host) ? (await estado())?.betby : null;
    if (b) {
      const t1 = Date.now();
      r.betby = { status: b.status, total: b.total, ms: 0 };
      if (Number(b.total) > Number(b.limite)) {
        await dormir(PAUSA_DIRETA_MS);
        r.betby.direta = await pedir({ tipo: "proxima-betby", k: 1, status: b.status }, 25e3);
      }
      r.betby.ms = Date.now() - t1;
    }
    r.estado = await estado() ?? r.estado;
  } catch (e) {
    r.erro = String(e?.message ?? e).slice(0, 80);
  }
  r.ms = Date.now() - t0;
  return r;
}
const UMWIN_HOST = /(^|\.)(1win\.[a-z.]+|1w[a-z0-9]{2,8}\.[a-z]+)$/i;
const QUADRO_CASA_ESPERA_MS = 25e3;
function casaDoQuadro(url) {
  try {
    const u = new URL(url);
    if (/(^|\.)duel\./i.test(u.hostname) && /^\/transactions\/(bets-sports|deposits|withdrawals)\/?$/.test(u.pathname)) return "duel-tx";
    return ehMyBetsDuel(url) ? "duel" : UMWIN_HOST.test(u.hostname) ? "1win" : null;
  } catch {
    return null;
  }
}
async function prepararQuadroCasas(paginas) {
  const hosts = [...new Set(paginas.map((p) => new URL(p.url).hostname))];
  const ok = [];
  casasNoQuadro++;
  const origemDe = (h) => {
    const u = new URL(paginas.find((p) => new URL(p.url).hostname === h).url);
    return `${u.protocol}//${u.host}/*`;
  };
  for (const h of hosts) if (await chrome.permissions.contains({ origins: [origemDe(h)] }).catch(() => false)) ok.push(h);
  if (!ok.length) {
    casasNoQuadro = Math.max(0, casasNoQuadro - 1);
    return /* @__PURE__ */ new Set();
  }
  try {
    await chrome.declarativeNetRequest.updateSessionRules({ removeRuleIds: [REGRA_QUADRO_CASAS], addRules: [{ id: REGRA_QUADRO_CASAS, priority: 1, action: { type: "modifyHeaders", responseHeaders: [{ header: "x-frame-options", operation: "remove" }, { header: "content-security-policy", operation: "remove" }] }, condition: { requestDomains: ok, resourceTypes: ["sub_frame"], tabIds: [chrome.tabs.TAB_ID_NONE] } }] });
    await chrome.scripting.unregisterContentScripts({ ids: [ID_ESCUTA_QUADRO_CASAS] }).catch(() => {
    });
    await chrome.scripting.registerContentScripts([{ id: ID_ESCUTA_QUADRO_CASAS, matches: ok.map(origemDe), js: ["escuta.js"], runAt: "document_start", world: "MAIN", allFrames: true, persistAcrossSessions: false }]);
    await garantirOffscreen();
    return new Set(ok);
  } catch {
    await encerrarQuadroCasas([]);
    return /* @__PURE__ */ new Set();
  }
}
async function encerrarQuadroCasas(chaves) {
  for (const c of chaves) await paraOffscreen({ tipo: "quadro-fechar", chave: c }).catch(() => {
  });
  casasNoQuadro = Math.max(0, casasNoQuadro - 1);
  if (casasNoQuadro || provandoCasas) return;
  await chrome.declarativeNetRequest.updateSessionRules({ removeRuleIds: [REGRA_QUADRO_CASAS] }).catch(() => {
  });
  await chrome.scripting.unregisterContentScripts({ ids: [ID_ESCUTA_QUADRO_CASAS] }).catch(() => {
  });
  if (!quadroPs && !abrindoQuadroPs && !gravandoProstake && !provandoQuadro) await limparProvaQuadro();
}
async function lerCasaNoQuadro(pagina, chave, diag) {
  const casa = casaDoQuadro(pagina.url);
  const agora = () => (/* @__PURE__ */ new Date()).toISOString();
  const pedir = (pedido, ms = 5e3) => paraOffscreen({ tipo: "quadro-pedir", chave, pedido, ms }).catch((e) => ({ erro: String(e?.message ?? e) }));
  const estado = async () => {
    const s = await pedir({ tipo: "estado-casa" }, 3e3);
    return s && !s.erro && s.ops ? s : null;
  };
  const falha = (motivo) => (diag.motivo = String(motivo).slice(0, 120), null);
  const t0 = Date.now();
  try {
    const ab = await paraOffscreen({ tipo: "quadro-abrir", chave, url: pagina.url, nonce: crypto.randomUUID() });
    if (ab?.erro) return falha(`não abriu: ${ab.erro}`);
    const op = casa === "duel" ? "betby:apostas" : casa === "duel-tx" ? "duel:transacoes" : "1win:apostas";
    let s = null;
    let n = 0;
    let ultima = -1;
    let mudouEm = 0;
    let desdeEscuta = 0;
    let desfecho = "esperar";
    while (!parar) {
      const e = await estado();
      if (e) s = e;
      if (s && !desdeEscuta) desdeEscuta = Date.now();
      n = s ? (s.ops[op]?.ok ?? 0) + (s.ops[op]?.falhou ?? 0) : 0;
      if (n !== ultima) [ultima, mudouEm] = [n, Date.now()];
      if (casa === "duel") desfecho = n > 0 && s?.betby ? "ler" : "esperar";
      else if (casa === "duel-tx") desfecho = n > 0 ? "ler" : "esperar";
      else if (desdeEscuta) desfecho = esperaRede({ contagem: n, quietoMs: Date.now() - mudouEm, decorridoMs: Date.now() - desdeEscuta });
      if (desfecho === "ler") break;
      if (desfecho === "nao-chegou" || Date.now() - t0 >= QUADRO_CASA_ESPERA_MS) return falha(s ? `a lista não chegou (${op} ${n})` : "sem escuta no quadro");
      await dormir(300);
    }
    if (parar) return falha("parado");
    if ((s.ops[op]?.falhou ?? 0) > 0) return falha("a escuta não copiou a lista");
    const espera = { respostas: n, ms: Date.now() - t0, desfecho: "quadro" };
    const tirar = async () => {
      const r = await pedir({ tipo: "tirar" }, 1e4);
      if (!Array.isArray(r)) throw new Error(`cópias: ${r?.erro ?? "sem resposta"}`);
      return r;
    };
    const textoDe = async () => {
      const t2 = await pedir({ tipo: "texto" }, 1e4);
      if (typeof t2?.texto !== "string" || !t2.texto.trim()) throw new Error("página sem texto no quadro");
      return t2;
    };
    if (casa === "duel-tx") {
      const d = await pedir({ tipo: "duel-tx-100" }, 25e3);
      if (!d?.ok) throw new Error(`100 linhas: ${d?.erro ?? "sem resposta"}`);
      const pronto = prontoDaCasa(pagina.url);
      let t2 = await textoDe();
      for (const fim = Date.now() + (d.qtd === 0 ? 3e3 : 8e3); pronto && !pronto.test(t2.texto) && Date.now() < fim && !parar; t2 = await textoDe()) await dormir(400);
      if (pronto && !pronto.test(t2.texto)) return falha("a tabela não desenhou no quadro (sem o saldo do topo)");
      diag.paginas = `tx ${d.qtd ?? "-"}/${d.porPagina}`;
      const rede = await tirar();
      if (d.qtd != null && !rede.some((c) => c?.operacao === "duel:transacoes" && Array.isArray(c?.corpo?.data) && c.corpo.data.length === d.qtd)) return falha("a cópia das 100 linhas não veio");
      return [{ url: pagina.url, titulo: pagina.titulo ?? t2.titulo, texto: t2.texto, rede, espera, lidaEm: agora() }];
    }
    if (casa === "1win") {
      const t2 = await textoDe();
      return [{ url: pagina.url, titulo: pagina.titulo ?? t2.titulo, texto: t2.texto, rede: await tirar(), espera, lidaEm: agora() }];
    }
    const paginasDiretas = async (status, b) => {
      if (b.total != null && b.total <= b.limite) return 1;
      let k = 1;
      for (; k < MAX_PAGINAS_MYBETS && !parar; k++) {
        await dormir(PAUSA_DIRETA_MS + Math.random() * 1e3);
        const d = await pedir({ tipo: "proxima-betby", k, status }, 25e3);
        if (!d?.ok) throw new Error(`página ${k + 1} (${status || "All"}): ${d?.erro ?? "sem resposta"}`);
        if (d.fim || !d.qtd) return k + 1;
      }
      if (parar) throw new Error("parado");
      return k;
    };
    if (s.betby.status !== STATUS_BETBY.Open) return falha(`a página abriu em outra lista (${s.betby.status || "All"})`);
    const pOpen = await paginasDiretas(STATUS_BETBY.Open, s.betby);
    const t = await textoDe();
    const lidaOpen = { url: pagina.url, titulo: pagina.titulo ?? t.titulo, aba: "Open", texto: t.texto, rede: await tirar(), espera, lidaEm: agora() };
    await dormir(PAUSA_DIRETA_MS + Math.random() * 1e3);
    const all = await pedir({ tipo: "lista-betby", status: STATUS_BETBY.All }, 25e3);
    if (!all?.ok) return falha(`lista All: ${all?.erro ?? "sem resposta"}`);
    const pAll = all.fim ? 1 : await paginasDiretas(STATUS_BETBY.All, { total: all.total, limite: all.limite });
    const lidaAll = { url: pagina.url, titulo: lidaOpen.titulo, aba: "All", texto: t.texto, rede: await tirar(), espera: { ...espera, ms: Date.now() - t0 }, lidaEm: agora() };
    diag.paginas = `open ${pOpen} all ${pAll}`;
    return [lidaOpen, lidaAll];
  } catch (e) {
    return falha(String(e?.message ?? e));
  } finally {
    diag.ms = Date.now() - t0;
    await paraOffscreen({ tipo: "quadro-fechar", chave }).catch(() => {
    });
  }
}
function enviarTempos(appUrl, t) {
  const corpo = { ...t, rapido: t.rapido === true, versao: chrome.runtime.getManifest().version, totalMs: Math.max(0, Math.round(t.totalMs || 0)), etapas: (t.etapas ?? []).filter((e) => e && e.ms > 0).slice(0, 60).map((e) => ({ nome: String(e.nome).trim().slice(0, 80) || "?", ms: Math.round(e.ms) })) };
  return fetch(`${appUrl}/api/extensao/tempos`, { method: "POST", credentials: "include", headers: { "Content-Type": "application/json" }, body: JSON.stringify(corpo) }).catch(() => {
  });
}
async function tirarFormatos(tabId, url) {
  if (!SITE_ESCUTA.test(new URL(url).hostname)) return void 0;
  try {
    const [r] = await chrome.scripting.executeScript({ target: alvoDe(tabId), world: "MAIN", func: () => window.__ccEscuta?.formatos ? window.__ccEscuta.formatos() : [] });
    return Array.isArray(r?.result) && r.result.length ? r.result.slice(0, 40) : void 0;
  } catch {
    return void 0;
  }
}
const PROSTAKE_URL = "https://prostakemanager.com/";
const PROSTAKE_ESPERA = 45e3;
async function semProstakeNoExtra() {
  const { opcoes = {} } = await chrome.storage.local.get("opcoes");
  if (ehPerfilExtra(opcoes)) throw new Error(AVISO_PERFIL_EXTRA);
}
async function lerProstake(url = PROSTAKE_URL, appUrl = APP_PADRAO) {
  await semProstakeNoExtra();
  const origem = `${new URL(url).protocol}//${new URL(url).hostname}/*`;
  const tem = /^http:\/\/[^/]+\.localhost(:\d+)?\//.test(url) || await chrome.permissions.contains({ origins: [origem] }).catch(() => false);
  if (!tem) return { url, fonte: "prostake", texto: "", problema: 'Sem permissão para o ProStake: ligue "Ler o ProStake" nas Configurações da extensão.', lidaEm: (/* @__PURE__ */ new Date()).toISOString() };
  let tab;
  const t0 = Date.now();
  const diag = { abriuMs: 0, planilhasMs: null, apostasMs: null, fechouMs: 0, escuta: false, ultimo: null };
  try {
    const { escolhidas, desdes } = await recorteDoApp(appUrl);
    tab = await abrirAbaFundo(url, rapidoVez);
    diag.abriuMs = Date.now() - t0;
    const fim = Date.now() + PROSTAKE_ESPERA;
    let pronto = false;
    let falhou = false;
    let estavelDesde = 0;
    let ultimoN = "";
    while (Date.now() < fim && !parar) {
      await new Promise((r2) => setTimeout(r2, 500));
      const [r] = await chrome.scripting.executeScript({ target: { tabId: tab.id }, world: "MAIN", func: () => ({ escuta: !!window.__ccEscuta?.estado, p: window.__ccEscuta?.estado?.("prostake:planilhas") ?? null, a: window.__ccEscuta?.estado?.("prostake:apostas") ?? null, caminho: location.pathname, titulo: document.title, pronta: document.readyState }) }).catch((e) => [{ result: { erro: String(e?.message ?? e).slice(0, 120) } }]);
      const s = r?.result ?? {};
      diag.ultimo = s.erro ? { erro: s.erro } : { caminho: String(s.caminho ?? "").slice(0, 80), titulo: String(s.titulo ?? "").slice(0, 80), pronta: s.pronta };
      diag.escuta ||= !!s.escuta;
      if (s.p?.ok > 0 && diag.planilhasMs == null) diag.planilhasMs = Date.now() - t0;
      if (s.a?.ok > 0 && diag.apostasMs == null) diag.apostasMs = Date.now() - t0;
      if (s.a?.falhou > 0 || s.p?.falhou > 0) {
        falhou = true;
        break;
      }
      if (s.p?.ok > 0 && s.a?.ok > 0) {
        const n = `${s.p.itens}|${s.a.itens}|${s.a.ok}`;
        if (n !== ultimoN) ultimoN = n, estavelDesde = Date.now();
        else if (Date.now() - estavelDesde >= 4e3) {
          pronto = true;
          break;
        }
      }
    }
    const junta = juntarRedeProstake(await tirarRede(tab.id, url) ?? []);
    const rede = recortarProstake(junta, { agora: Date.now(), escolhidas, desdes });
    const nAp = (r) => r.find((x) => x.operacao === "prostake:apostas")?.corpo?.length ?? 0;
    diag.tamanho = { antesKb: Math.round(JSON.stringify(junta).length / 1e3), depoisKb: Math.round(JSON.stringify(rede).length / 1e3), apostasAntes: nAp(junta), apostasDepois: nAp(rede), escolhidas: !!escolhidas };
    diag.fechouMs = Date.now() - t0;
    const segs = (ms) => `${Math.round(ms / 1e3)} s`;
    const onde = diag.ultimo?.erro ? `a extensão não conseguiu ler a aba (${diag.ultimo.erro})` : diag.ultimo ? `a aba estava em "${diag.ultimo.caminho}"${diag.ultimo.titulo ? ` (${diag.ultimo.titulo})` : ""}` : "a aba não respondeu";
    const problema = pronto ? null : parar ? "Leitura parada pela janela da extensão antes de o ProStake responder." : falhou ? "A página do ProStake recebeu as apostas, mas a extensão não conseguiu copiar a resposta (grande demais ou fora do formato)." : !diag.escuta ? `A escuta da extensão não estava na página do ProStake (sem permissão do site?). Desligue e ligue "Ler o ProStake" nas Configurações; ${onde}.` : diag.planilhasMs == null ? `O ProStake não pediu as planilhas em ${segs(PROSTAKE_ESPERA)}: entre no ProStake neste navegador (login) e tente de novo; ${onde}.` : `O ProStake mandou as planilhas mas não as apostas em ${segs(PROSTAKE_ESPERA)}; ${onde}.`;
    return { url, fonte: "prostake", texto: pronto ? "ProStake" : "", rede, diag, ...problema ? { problema } : {}, lidaEm: (/* @__PURE__ */ new Date()).toISOString() };
  } catch (e) {
    diag.fechouMs = Date.now() - t0;
    return { url, fonte: "prostake", texto: "", diag, problema: `ProStake: ${String(e?.message ?? e).slice(0, 150)}`, lidaEm: (/* @__PURE__ */ new Date()).toISOString() };
  } finally {
    if (tab) await chrome.tabs.remove(tab.id).catch(() => {
    });
    if (!rodando) await fecharJanelaFundo().catch(() => {
    });
  }
}
async function recorteDoApp(appUrl) {
  const cfg = await fetch(`${appUrl}/api/prostake`, { credentials: "include", signal: AbortSignal.timeout(1e4) }).then((r) => r.ok ? r.json() : null).catch(() => null);
  return { escolhidas: planilhasDoRecorte(cfg), desdes: desdesDosFiltros(cfg?.filtros) };
}
const urlProstakeDe = (opcoes) => typeof opcoes?.prostakeUrl === "string" && /^http:\/\/prostake\.localhost:\d{2,5}\/$/.test(opcoes.prostakeUrl) ? opcoes.prostakeUrl : PROSTAKE_URL;
async function gravarNoProstake(url, itens) {
  await semProstakeNoExtra();
  const origem = `${new URL(url).protocol}//${new URL(url).hostname}/*`;
  const tem = /^http:\/\/[^/]+\.localhost(:\d+)?\//.test(url) || await chrome.permissions.contains({ origins: [origem] }).catch(() => false);
  if (!tem) return { erro: 'Sem permissão para o ProStake: ligue "Ler o ProStake" nas Configurações da extensão. Nada foi gravado.' };
  let tab;
  try {
    tab = await chrome.tabs.create({ url, active: false });
    let pronto = false;
    for (const fim = Date.now() + PROSTAKE_ESPERA; Date.now() < fim && !pronto; ) {
      await dormir(500);
      const [r2] = await chrome.scripting.executeScript({ target: { tabId: tab.id }, world: "MAIN", func: () => !!window.__ccEscuta?.temSessaoProstake?.() }).catch(() => [{}]);
      pronto = r2?.result === true;
    }
    if (!pronto) return { erro: `O ProStake não abriu com a sua sessão em ${Math.round(PROSTAKE_ESPERA / 1e3)} s (entre no ProStake neste navegador). Nada foi gravado.` };
    const [r] = await chrome.scripting.executeScript({ target: { tabId: tab.id }, world: "MAIN", func: (lista) => window.__ccEscuta.gravarProstake(lista), args: [itens] });
    return r?.result && typeof r.result === "object" ? r.result : { erro: "A página do ProStake não respondeu ao gravar: confira no ProStake o que entrou." };
  } catch (e) {
    return { erro: `Erro ao gravar no ProStake: ${String(e?.message ?? e).slice(0, 150)}, confira no ProStake o que entrou.` };
  } finally {
    if (tab) await chrome.tabs.remove(tab.id).catch(() => {
    });
  }
}
let janelaFundo = null;
let criandoJanela = null;
async function garantirJanelaFundo() {
  if (!janelaFundo && !criandoJanela) {
    const { janelaFundo: guardada } = await chrome.storage.session.get("janelaFundo").catch(() => ({}));
    if (guardada && !janelaFundo && !criandoJanela) janelaFundo = guardada;
  }
  if (janelaFundo && !await chrome.windows.get(janelaFundo.id).catch(() => null)) janelaFundo = null;
  if (janelaFundo && await manterMinimizada(chrome.windows, janelaFundo.id)) return janelaFundo;
  if (janelaFundo) throw new Error("o navegador não deixou a janela minimizada");
  criandoJanela ??= (async () => {
    const w = await criarJanelaMinimizada(chrome.windows);
    janelaFundo = { id: w.id, inicial: w.tabs?.[0]?.id ?? null };
    await chrome.storage.session.set({ janelaFundo }).catch(() => {
    });
    return janelaFundo;
  })().finally(() => criandoJanela = null);
  return criandoJanela;
}
async function abrirNaJanelaFundo(url, windowId) {
  const tab = await chrome.tabs.create({ url, active: false, windowId });
  if (await manterMinimizada(chrome.windows, windowId)) return tab;
  await chrome.tabs.remove(tab.id).catch(() => {
  });
  throw new Error("o navegador não deixou a janela minimizada");
}
async function abrirAbaFundo(url, rapido) {
  if (rapido) {
    try {
      const j = await garantirJanelaFundo();
      const tab = await abrirNaJanelaFundo(url, j.id);
      if (j.inicial != null) {
        const inicial = j.inicial;
        j.inicial = null;
        chrome.tabs.remove(inicial).catch(() => {
        });
      }
      return tab;
    } catch (e) {
      try {
        await dormir(800);
        const j = await garantirJanelaFundo();
        const tab = await abrirNaJanelaFundo(url, j.id);
        if (j.inicial != null) {
          const inicial = j.inicial;
          j.inicial = null;
          chrome.tabs.remove(inicial).catch(() => {
          });
        }
        return tab;
      } catch {
        throw new Error(`a janela própria da extensão não abriu (${String(e?.message ?? e).slice(0, 80)}): para não abrir abas na sua janela, não li esta página. Tente de novo; se repetir, desligue o "Modo rápido" nas Configurações.`);
      }
    }
  }
  return chrome.tabs.create({ url, active: false });
}
async function fecharJanelaFundo(forcar = false) {
  const j = janelaFundo ?? (await chrome.storage.session.get("janelaFundo").catch(() => ({}))).janelaFundo;
  if (!j) return;
  if (!forcar && abaPs) return;
  janelaFundo = null;
  await chrome.storage.session.remove("janelaFundo").catch(() => {
  });
  await chrome.windows.remove(j.id).catch(() => {
  });
}
let abaPs = null;
const rodarMain = (tabId, func, args = []) => chrome.scripting.executeScript({ target: { tabId }, world: "MAIN", func, args }).then(([r]) => r?.result);
async function abaProstake(url) {
  await semProstakeNoExtra();
  if (!abaPs) abaPs = (await chrome.storage.session.get("abaPs").catch(() => ({}))).abaPs ?? null;
  if (abaPs?.url === url && await rodarMain(abaPs.tabId, () => !!window.__ccEscuta?.temSessaoProstake?.()).catch(() => false)) {
    await chrome.alarms.create("fechar-prostake", { delayInMinutes: 2 });
    return abaPs.tabId;
  }
  await fecharAbaProstake();
  const origem = `${new URL(url).protocol}//${new URL(url).hostname}/*`;
  const tem = /^http:\/\/[^/]+\.localhost(:\d+)?\//.test(url) || await chrome.permissions.contains({ origins: [origem] }).catch(() => false);
  if (!tem) throw new Error('Sem permissão para o ProStake: ligue "Ler o ProStake" nas Configurações da extensão.');
  const tab = await abrirAbaFundo(url, true);
  abaPs = { tabId: tab.id, url };
  await chrome.storage.session.set({ abaPs }).catch(() => {
  });
  await chrome.alarms.create("fechar-prostake", { delayInMinutes: 2 });
  for (const fim = Date.now() + PROSTAKE_ESPERA; Date.now() < fim; ) {
    await dormir(200);
    if (await rodarMain(tab.id, () => !!window.__ccEscuta?.temSessaoProstake?.()).catch(() => false)) return tab.id;
  }
  await fecharAbaProstake();
  throw new Error(`o ProStake não abriu com a sua sessão em ${Math.round(PROSTAKE_ESPERA / 1e3)} s (entre no ProStake neste navegador)`);
}
function fecharAbaProstake() {
  return fechandoPs ??= fecharAbaProstakeAgora().finally(() => fechandoPs = null);
}
async function fecharAbaProstakeAgora() {
  await fecharQuadroPs().catch(() => {
  });
  const a = abaPs ?? (await chrome.storage.session.get("abaPs").catch(() => ({}))).abaPs;
  abaPs = null;
  await chrome.storage.session.remove("abaPs").catch(() => {
  });
  await chrome.alarms.clear("fechar-prostake").catch(() => {
  });
  if (a) await chrome.tabs.remove(a.tabId).catch(() => {
  });
  if (!rodando) await fecharJanelaFundo();
}
let quadroPs = null;
let quadroFalhou = null;
let abrindoQuadroPs = 0;
async function usarQuadroPs() {
  const { opcoes } = await config();
  return opcoes.modoRapido !== false && opcoes.prostakeSemAba === true && !!chrome.offscreen?.createDocument && !provandoQuadro;
}
async function abrirQuadroPs(url) {
  await semProstakeNoExtra();
  const u = new URL(url);
  const origem = `${u.protocol}//${u.hostname}/*`;
  const local = /^http:\/\/[^/]+\.localhost(:\d+)?\//.test(url);
  if (!local && !await chrome.permissions.contains({ origins: [origem] }).catch(() => false)) throw new Error("sem permissão para o ProStake");
  await chrome.declarativeNetRequest.updateSessionRules({ removeRuleIds: [REGRA_QUADRO], addRules: [{ id: REGRA_QUADRO, priority: 1, action: { type: "modifyHeaders", responseHeaders: [{ header: "x-frame-options", operation: "remove" }, { header: "content-security-policy", operation: "remove" }] }, condition: { requestDomains: [u.hostname], resourceTypes: ["sub_frame"], tabIds: [chrome.tabs.TAB_ID_NONE] } }] });
  await chrome.scripting.unregisterContentScripts({ ids: [ID_ESCUTA_QUADRO] }).catch(() => {
  });
  await chrome.scripting.registerContentScripts([{ id: ID_ESCUTA_QUADRO, matches: [origem], js: ["escuta.js"], runAt: "document_start", world: "MAIN", allFrames: true, persistAcrossSessions: false }]);
  await garantirOffscreen();
  const ab = await paraOffscreen({ tipo: "quadro-abrir", url, nonce: crypto.randomUUID() });
  if (ab?.erro) throw new Error(ab.erro);
  for (const fim = Date.now() + PROSTAKE_ESPERA; Date.now() < fim; ) {
    const s = await paraOffscreen({ tipo: "quadro-pedir", pedido: { tipo: "sessao" }, ms: 3e3 }).catch(() => null);
    if (s?.ok) {
      quadroPs = { url };
      return;
    }
    await dormir(300);
  }
  throw new Error(`o ProStake não abriu com a sua sessão no quadro em ${Math.round(PROSTAKE_ESPERA / 1e3)} s`);
}
async function fecharQuadroPs() {
  const tinha = quadroPs;
  quadroPs = null;
  if (tinha || chrome.offscreen && await temOffscreen()) {
    await paraOffscreen({ tipo: "quadro-fechar" }).catch(() => {
    });
    await limparProvaQuadro();
  }
}
async function canalPs(url) {
  await semProstakeNoExtra();
  if (fechandoPs) await Promise.race([fechandoPs.catch(() => {
  }), dormir(1e4)]);
  quadroFalhou = null;
  abrindoQuadroPs++;
  try {
    const c = await canalPsQuadro(url);
    if (c) return c;
  } finally {
    abrindoQuadroPs = Math.max(0, abrindoQuadroPs - 1);
  }
  return canalPsAba(url);
}
async function canalPsQuadro(url) {
  if (await usarQuadroPs()) {
    try {
      const vivo = quadroPs?.url === url && (await paraOffscreen({ tipo: "quadro-pedir", pedido: { tipo: "sessao" }, ms: 3e3 }).catch(() => null))?.ok;
      if (!vivo) {
        await fecharQuadroPs();
        await abrirQuadroPs(url);
      }
      quadroFalhou = null;
      await chrome.alarms.create("fechar-prostake", { delayInMinutes: 2 });
      return { tipo: "quadro", chamar: async (pedido) => {
        const r = await paraOffscreen({ tipo: "quadro-pedir", pedido, ms: pedido.tipo === "gravar" ? 18e4 : 6e4 }).catch((e) => ({ erro: String(e?.message ?? e) }));
        if (pedido.tipo === "gravar" && r?.erro && !Array.isArray(r?.itens)) return { erro: `o Gravar pelo quadro invisível não respondeu (${String(r.erro).slice(0, 60)}): confira no ProStake o que entrou e NÃO repita antes disso` };
        if (pedido.tipo !== "gravar" && (!r || r.erro)) fecharQuadroPs().catch(() => {
        });
        return r;
      } };
    } catch (e) {
      quadroFalhou = String(e?.message ?? e).slice(0, 150);
      await fecharQuadroPs();
    }
  }
  return null;
}
async function canalPsAba(url) {
  const tabId = await abaProstake(url);
  return { tipo: "aba", chamar: (pedido) => pedido.tipo === "planilhas" ? rodarMain(tabId, () => window.__ccEscuta.lerPlanilhasProstake()) : pedido.tipo === "apostas" ? rodarMain(tabId, (f) => window.__ccEscuta.lerBetsProstake(f), [pedido.filtros]) : pedido.tipo === "apostas-grupo" ? rodarMain(tabId, (id, desde) => window.__ccEscuta.lerBetsGrupo(id, desde), [pedido.bankrollId, pedido.desde ?? null]) : rodarMain(tabId, (lista, n) => window.__ccEscuta.gravarProstake(lista, n), [pedido.itens, pedido.paralelo]) };
}
async function lerProstakeRapido(url, desdeIso, aoPendentes) {
  await semProstakeNoExtra();
  const t0 = Date.now();
  const canal = await canalPs(url);
  const diag = { rapido: true, canal: canal.tipo, ...quadroFalhou ? { quadroFalhou } : {}, sessaoMs: Date.now() - t0 };
  const cfg = await canal.chamar({ tipo: "planilhas" });
  if (!cfg || cfg.erro) throw new Error(`planilhas do ProStake: ${cfg?.erro ?? "sem resposta"}`);
  const pend = await canal.chamar({ tipo: "apostas", filtros: [["result", "eq.pending"]] });
  if (!pend || pend.erro) throw new Error(`pendentes do ProStake: ${pend?.erro ?? "sem resposta"}`);
  aoPendentes?.(pend.apostas);
  const corte = corteProstake(desdeIso, pend.apostas);
  const rec = await canal.chamar({ tipo: "apostas", filtros: [["bet_date", `gte.${corte}`]] });
  if (!rec || rec.erro) throw new Error(`apostas do ProStake: ${rec?.erro ?? "sem resposta"}`);
  const apostas = juntarApostasProstake(pend.apostas, rec.apostas);
  Object.assign(diag, { fechouMs: Date.now() - t0, corte, apostas: apostas.length, tamanhoKb: Math.round(JSON.stringify(apostas).length / 1e3) });
  return { url, fonte: "prostake", texto: "ProStake", rede: [{ operacao: "prostake:planilhas", corpo: cfg.planilhas }, { operacao: "prostake:apostas", corpo: apostas }], diag, lidaEm: (/* @__PURE__ */ new Date()).toISOString() };
}
async function lerProstakeInteiroQuadro(url, appUrl) {
  await semProstakeNoExtra();
  const t0 = Date.now();
  quadroFalhou = null;
  abrindoQuadroPs++;
  let canal;
  try {
    canal = await canalPsQuadro(url);
  } finally {
    abrindoQuadroPs = Math.max(0, abrindoQuadroPs - 1);
  }
  if (!canal) throw new Error(quadroFalhou ? `quadro invisível: ${quadroFalhou}` : "quadro invisível desligado");
  const chamar = async (pedido) => (await chrome.alarms.create("fechar-prostake", { delayInMinutes: 2 }), canal.chamar(pedido));
  const { escolhidas, desdes } = await recorteDoApp(appUrl);
  const cfg = await chamar({ tipo: "planilhas" });
  if (!cfg || cfg.erro || !Array.isArray(cfg.planilhas)) throw new Error(`planilhas do ProStake: ${cfg?.erro ?? "sem resposta"}`);
  const pend = await chamar({ tipo: "apostas", filtros: [["result", "eq.pending"]] });
  if (!pend || pend.erro || !Array.isArray(pend.apostas)) throw new Error(`pendentes do ProStake: ${pend?.erro ?? "sem resposta"}`);
  const todas = await chamar({ tipo: "apostas", filtros: [["created_at", "gte.2000-01-01T00:00:00Z"]] });
  if (!todas || todas.erro || !Array.isArray(todas.apostas)) throw new Error(`apostas do ProStake: ${todas?.erro ?? "sem resposta"}`);
  const junta = [{ operacao: "prostake:planilhas", corpo: cfg.planilhas }, { operacao: "prostake:apostas", corpo: juntarApostasProstake(todas.apostas, pend.apostas) }];
  const rede = recortarProstake(junta, { agora: Date.now(), escolhidas, desdes });
  const nAp = (r) => r.find((x) => x.operacao === "prostake:apostas")?.corpo?.length ?? 0;
  const diag = { canal: "quadro", inteiro: true, fechouMs: Date.now() - t0, tamanho: { antesKb: Math.round(JSON.stringify(junta).length / 1e3), depoisKb: Math.round(JSON.stringify(rede).length / 1e3), apostasAntes: nAp(junta), apostasDepois: nAp(rede), escolhidas: !!escolhidas } };
  return { url, fonte: "prostake", texto: "ProStake", rede, diag, lidaEm: (/* @__PURE__ */ new Date()).toISOString() };
}
async function conferirProstakeRapido(url, desdeIso, ids) {
  await semProstakeNoExtra();
  const canal = await canalPs(url);
  const novas = await canal.chamar({ tipo: "apostas", filtros: [["created_at", `gte.${desdeIso}`]] });
  if (!novas || novas.erro) return { erro: novas?.erro ?? "sem resposta da página do ProStake" };
  const corrigidas = [];
  for (const pedaco of fatiasIds(ids)) {
    const r = await canal.chamar({ tipo: "apostas", filtros: [["id", `in.(${pedaco.join(",")})`]] });
    if (!r || r.erro) return { erro: r?.erro ?? "sem resposta da página do ProStake" };
    corrigidas.push(...r.apostas);
  }
  return { novas: novas.apostas, corrigidas };
}
async function rodarEmQuadros(tabId, func, args = []) {
  const rs = await chrome.scripting.executeScript({ target: { tabId, allFrames: true }, func, args });
  const casa = quadroDaAba.get(tabId);
  if (casa != null) return rs.filter((r) => r.frameId !== 0).map((r) => r.frameId === casa ? { ...r, frameId: 0 } : r).sort((a, b) => a.frameId - b.frameId);
  return rs.sort((a, b) => a.frameId - b.frameId);
}
const RE_SPORTSBOOK = /My Bets|\bStake\b|Ticket ID/i;
async function textoDosQuadros(tabId, naoSelFonte = "", moedaTopo = "", cupomRotulo = "") {
  const rs = await rodarEmQuadros(tabId, copiarPagina, [naoSelFonte, moedaTopo, cupomRotulo]).catch(() => []);
  const sombra = await rodarNaAba(tabId, sombraSportsbook, ["texto"]).catch(() => "");
  return rs.filter((r) => typeof r.result === "string" && r.result.trim() && (r.frameId === 0 || RE_SPORTSBOOK.test(r.result))).flatMap((r) => r.frameId === 0 && sombra ? [r.result, sombra] : [r.result]).join("\n\n");
}
function sombraSportsbook(acao, rotulo = "", proibidoFonte = "") {
  const raizes = [];
  const visitar = (r) => {
    for (const el of r.querySelectorAll("*")) if (el.shadowRoot) {
      raizes.push(el.shadowRoot);
      visitar(el.shadowRoot);
    }
  };
  visitar(document);
  const textoDe = (r) => [...r.children].map((c) => c.innerText ?? "").filter((t) => t.trim()).join("\n");
  const visivel = (el) => el.getClientRects().length > 0 && getComputedStyle(el).visibility !== "hidden";
  const temBotao = (r, t) => [...r.querySelectorAll("button, [role=tab], [role=button], a, li, span, div")].some((e) => (e.innerText ?? "").trim() === t && visivel(e));
  const doSb = raizes.filter((r) => /\bMy Bets\b/.test(textoDe(r)) && temBotao(r, "All") && temBotao(r, "Open")).sort((a, b) => a.querySelectorAll("*").length - b.querySelectorAll("*").length);
  if (acao === "texto") {
    const out = [];
    for (const t of doSb.map(textoDe)) if (!out.some((o) => o.includes(t))) out.push(t);
    return out.join("\n\n");
  }
  const proibido = new RegExp(proibidoFonte || "$^", "i");
  for (const r of doSb) {
    const els = [...r.querySelectorAll("[role=tab], button, [role=button]"), ...r.querySelectorAll("a, [role=option], li, span, div, p")];
    for (const el of els) {
      if ((el.innerText ?? "").trim() !== rotulo || !visivel(el)) continue;
      const alvo = el.closest("button, a, [role=tab], [role=button], [role=option], li") ?? el;
      const textoAlvo = (alvo.innerText ?? "").trim();
      if (textoAlvo !== rotulo || proibido.test(textoAlvo) || proibido.test(alvo.getAttribute("aria-label") ?? "")) continue;
      if (alvo.matches("button[type=submit], input[type=submit]")) continue;
      const a = alvo.closest("a[href]");
      let outra = false;
      try {
        outra = !!a && new URL(a.href, location.href).pathname !== location.pathname;
      } catch {
        outra = true;
      }
      if (outra) continue;
      if (acao === "clicar") alvo.click();
      return true;
    }
  }
  return false;
}
function urlsDaPagina() {
  const out = [];
  const visitar = (raiz) => {
    for (const el of raiz.querySelectorAll("script[src],iframe[src],link[href],img[src]")) out.push(el.src || el.href || "");
    for (const el of raiz.querySelectorAll("*")) if (el.shadowRoot) visitar(el.shadowRoot);
  };
  try {
    visitar(document);
  } catch {
  }
  try {
    for (const e of performance.getEntriesByType("resource")) out.push(e.name);
  } catch {
  }
  return out.slice(0, 2e3).map((u) => String(u).slice(0, 300));
}
function quadrosGrandes() {
  const todos = [];
  const visitar = (raiz) => {
    for (const el of raiz.querySelectorAll("*")) {
      if (el.tagName === "IFRAME") todos.push(el);
      if (el.shadowRoot) visitar(el.shadowRoot);
    }
  };
  visitar(document);
  return todos.map((f) => ({ src: f.src, area: f.getBoundingClientRect().width * f.getBoundingClientRect().height })).filter((q) => (/^https:\/\//.test(q.src) || /^http:\/\/(127\.0\.0\.1|[^/]*localhost)(:\d+)?\//.test(q.src)) && q.area > 200 * 200);
}
function diagnosticoQuadros() {
  const out = [];
  const visitar = (raiz, sombra) => {
    for (const el of raiz.querySelectorAll("*")) {
      if (el.tagName === "IFRAME") {
        const r = el.getBoundingClientRect();
        let host = "(sem src)";
        try {
          if (el.src) host = new URL(el.src).hostname;
        } catch {
        }
        out.push(`${host} ${r.width | 0}x${r.height | 0}${sombra ? " [sh]" : ""}`);
      }
      if (el.shadowRoot) visitar(el.shadowRoot, true);
    }
  };
  visitar(document, false);
  let sb = 0;
  const contar = (r) => {
    for (const el of r.querySelectorAll("*")) if (el.shadowRoot) {
      if (/My Bets/i.test(el.shadowRoot.textContent ?? "")) sb++;
      contar(el.shadowRoot);
    }
  };
  contar(document);
  return `quadros: ${out.slice(0, 10).join(", ") || "nenhum"}; sportsbook na sombra: ${sb}; aba ${document.visibilityState}; ${document.readyState}`;
}
const listaDoFiltro = (aba) => aba === "Settled" ? "a lista de encerradas" : "a lista de abertas";
async function motivoSemFiltro(tabId, aba) {
  const rs = await rodarEmQuadros(tabId, quadrosGrandes).catch(() => null);
  const quadros = (rs ? rs.flatMap((r) => r.result ?? []) : await rodarNaAba(tabId, quadrosGrandes).catch(() => null) ?? []).sort((a, b) => b.area - a.area);
  if (!quadros.length) {
    const d = await rodarNaAba(tabId, diagnosticoQuadros).catch(() => null);
    if (/sportsbook na sombra: [1-9]/.test(d ?? "")) return `Não achei o filtro "${aba}" no sportsbook (ele carregou, sem esse filtro): ${listaDoFiltro(aba)} não foi lida. [diagnóstico: ${d}]`;
    return `Não achei o filtro "${aba}": a página não mostrou o quadro do sportsbook (não carregou a tempo?), ${listaDoFiltro(aba)} não foi lida. [diagnóstico: ${d ?? "sem resposta"}]`;
  }
  const sem = [];
  const o = new URL(quadros[0].src).origin;
  if (!await chrome.permissions.contains({ origins: [`${o}/*`] }).catch(() => false)) sem.push(new URL(o).hostname);
  if (sem.length) return `O quadro do sportsbook (${sem.join(", ")}) está SEM permissão: ${listaDoFiltro(aba)} não foi lida. Abra a My Bets, espere os cartões aparecerem, clique no ícone da extensão e em "Dar permissão do quadro".`;
  return `Não achei o filtro "${aba}" dentro do quadro do sportsbook (com permissão: ${[...new Set(quadros.map((q) => new URL(q.src).hostname))].join(", ")}), ${listaDoFiltro(aba)} não foi lida. Baixe a amostra da Duel no resumo.`;
}
function amostraDaPagina(prontoFonte, prontoFlags) {
  const t = document.body?.innerText ?? "";
  return { n: t.length, pronto: !!prontoFonte && new RegExp(prontoFonte, prontoFlags).test(t) };
}
function copiarPagina(naoSelFonte = "", moedaTopo = "", cupomRotulo = "") {
  if (!document.body) return "";
  const sel = window.getSelection();
  const antes = [];
  for (let i = 0; i < sel.rangeCount; i++) antes.push(sel.getRangeAt(i));
  sel.removeAllRanges();
  const r = document.createRange();
  r.selectNodeContents(document.body);
  sel.addRange(r);
  const texto = sel.toString();
  sel.removeAllRanges();
  for (const a of antes) sel.addRange(a);
  const extra = [];
  let semIcone = false;
  if (naoSelFonte) {
    const re = new RegExp(naoSelFonte);
    const naoSel = (el) => {
      for (let p = el, n = 0; p && n < 8; p = p.parentElement, n++) {
        const cs = getComputedStyle(p);
        if (cs.userSelect === "none" || cs.webkitUserSelect === "none") return true;
      }
      return false;
    };
    for (const el of document.body.querySelectorAll("*")) {
      const t = (el.innerText ?? "").replace(/\s+/g, " ").trim();
      if (!t || t.length > 30 || !re.test(t) || el.getClientRects().length === 0) continue;
      if (el.getBoundingClientRect().top > 160 || el.closest("[role=dialog], [aria-modal=true], dialog[open]")) continue;
      if ([...el.children].some((c) => (c.innerText ?? "").replace(/\s+/g, " ").trim() === t)) continue;
      if (naoSel(el) && !extra.includes(t)) extra.push(t);
      if (extra.length >= 5) break;
    }
    const soltos = [];
    const visitar = (raiz) => {
      const w = document.createTreeWalker(raiz, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT);
      for (let n = w.nextNode(); n && soltos.length <= 400; n = w.nextNode()) {
        if (n.nodeType === 1) {
          if (n.shadowRoot) visitar(n.shadowRoot);
          continue;
        }
        const t = (n.textContent ?? "").replace(/\s+/g, " ").trim();
        const el = n.parentElement;
        if (!t || t.length > 30 || !el || /^(SCRIPT|STYLE|NOSCRIPT)$/.test(el.tagName) || el.getClientRects().length === 0) continue;
        if (el.checkVisibility && !el.checkVisibility({ visibilityProperty: true, opacityProperty: true })) continue;
        if (el.getBoundingClientRect().top > 160 || el.closest("[role=dialog], [aria-modal=true], dialog[open]")) continue;
        soltos.push({ t: t.replace(/^(\d+)\.(\d{2})$/, "$1,$2"), el });
      }
    };
    visitar(document.body);
    if (!extra.length) {
      for (let i = 0; i + 1 < soltos.length; i++) {
        const par = `${soltos[i].t} ${soltos[i + 1].t}`;
        if (re.test(par) && naoSel(soltos[i + 1].el) && !extra.includes(par)) extra.push(par);
      }
    }
    if (!extra.length && moedaTopo) {
      const valores = [];
      for (const { t, el } of soltos) {
        const m = /^(\d{1,3}(?:[.,]\d{3})*|\d+)[.,](\d{2})$/.exec(t);
        const caixa = el.closest("div, span, a, button") ?? el;
        const comIcone = [caixa, caixa.parentElement].some((c) => c && c.querySelector("svg, img") && (c.innerText ?? c.textContent ?? "").trim().length <= 30);
        if (!m || !naoSel(el) || !comIcone) continue;
        const v = `${m[1].replace(/[.,]/g, "").replace(/\B(?=(\d{3})+$)/g, ".")},${m[2]}`;
        if (!valores.includes(v)) valores.push(v);
      }
      if (!valores.length) {
        const numericos = [...new Set(soltos.filter(({ t }) => /^[\d.,+\-−\s]+$|USDC|USDT|US\$|R\$|\$/.test(t)).map(({ t }) => t))];
        const m = numericos.length === 1 ? /^(\d{1,3}(?:[.,]\d{3})*|\d+)[.,](\d{2})$/.exec(numericos[0]) : null;
        const naoZero = !!m && !(/^0+$/.test(m[1].replace(/[.,]/g, "")) && m[2] === "00");
        if (naoZero && soltos.filter(({ t }) => t === numericos[0]).every(({ el }) => naoSel(el))) {
          valores.push(`${m[1].replace(/[.,]/g, "").replace(/\B(?=(\d{3})+$)/g, ".")},${m[2]}`);
          semIcone = true;
        }
      }
      if (valores.length === 1) extra.push(`${moedaTopo} ${valores[0]}`);
    }
  }
  const base = texto || document.body.innerText || "";
  if (cupomRotulo && moedaTopo) {
    let doTopo = extra.length === 1 ? (/(\d[\d.]*,\d{2})$/.exec(extra[0]) ?? [])[1] ?? null : extra.length ? "?" : null;
    const cupom = valorDoCupom(cupomRotulo, moedaTopo);
    if (semIcone && cupom !== void 0 && cupom !== doTopo) doTopo = null;
    const zero = (v) => /^0+,00$/.test(v ?? "");
    let saldo = null;
    if (doTopo && doTopo !== "?" && !zero(doTopo)) saldo = doTopo;
    else if (doTopo !== "?" && cupom && !zero(cupom)) saldo = cupom;
    else if (zero(doTopo) && zero(cupom)) saldo = "0,00";
    else if (zero(doTopo) && cupom === void 0) saldo = "0,00";
    return saldo ? `${moedaTopo} ${saldo}

${base}` : base;
  }
  return extra.length === 1 ? `${extra[0]}

${base}` : base;
  function valorDoCupom(rotulo, moeda) {
    const re = new RegExp(`${moeda}\\s*(\\d{1,3}(?:[.\\s]\\d{3})*,\\d{2}|\\d+[.,]\\d{2})`);
    let achado = null;
    let titulo = false;
    const visitar = (raiz) => {
      const w = document.createTreeWalker(raiz, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT);
      for (let n = w.nextNode(); n && !achado; n = w.nextNode()) {
        if (n.nodeType === 1) {
          if (n.shadowRoot) visitar(n.shadowRoot);
          continue;
        }
        if (!(n.textContent ?? "").trim().startsWith(rotulo) || !n.parentElement || n.parentElement.getClientRects().length === 0) continue;
        titulo = true;
        for (let p = n.parentElement, k = 0; p && k < 5; p = p.parentElement, k++) {
          const t = (p.innerText ?? p.textContent ?? "").replace(/\s+/g, " ");
          if (t.length > 300) break;
          const reG = new RegExp(re.source, "g");
          let m = null;
          for (let x = reG.exec(t); x; x = reG.exec(t)) {
            if (/(aposta|ganho|vitória|valor|retorno)\W*$/i.test(t.slice(Math.max(0, x.index - 25), x.index))) continue;
            m = x;
            break;
          }
          if (m) {
            achado = m[1].replace(/\s/g, ".").replace(/^(\d+)\.(\d{2})$/, "$1,$2");
            break;
          }
          if (re.test(t)) break;
        }
      }
    };
    visitar(document.body);
    return titulo ? achado : void 0;
  }
}
function textosDoTopo(cupomRotulo = "") {
  const out = [];
  const naoSel = (el) => {
    for (let p = el, n = 0; p && n < 8; p = p.parentElement, n++) {
      const cs = getComputedStyle(p);
      if (cs.userSelect === "none" || cs.webkitUserSelect === "none") return true;
    }
    return false;
  };
  const visitar = (raiz, sombra) => {
    const w = document.createTreeWalker(raiz, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT);
    for (let n = w.nextNode(); n && out.length < 60; n = w.nextNode()) {
      if (n.nodeType === 1) {
        if (n.shadowRoot) visitar(n.shadowRoot, true);
        if (n.tagName === "IFRAME" && n.getBoundingClientRect().top <= 160) out.push(`(quadro ${n.getBoundingClientRect().width | 0}x${n.getBoundingClientRect().height | 0})`);
        continue;
      }
      const t = (n.textContent ?? "").replace(/\s+/g, " ").trim();
      const el = n.parentElement;
      if (!t || t.length > 30 || !el || /^(SCRIPT|STYLE|NOSCRIPT)$/.test(el.tagName) || el.getClientRects().length === 0) continue;
      if (el.getBoundingClientRect().top > 160) continue;
      if (!/^[\d.,+\-−\s]+$|USDC|USDT|US\$|R\$|\$/.test(t)) continue;
      out.push(`${t}${naoSel(el) ? " [ns]" : ""}${sombra ? " [sh]" : ""}`);
    }
  };
  visitar(document.body, false);
  if (cupomRotulo) {
    const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    for (let n = w.nextNode(); n; n = w.nextNode()) {
      if (!(n.textContent ?? "").trim().startsWith(cupomRotulo) || !n.parentElement) continue;
      let caixa = n.parentElement;
      for (let p = n.parentElement, k = 0; p && k < 5; p = p.parentElement, k++) {
        const t = p.innerText ?? p.textContent ?? "";
        if (t.length > 300) break;
        caixa = p;
        if (/USDC\s*\d/.test(t)) break;
      }
      const nums = ((caixa.innerText ?? "").match(/USDC|US\$|R\$|\d[\d.,]*/g) ?? []).slice(0, 12);
      out.push(`cupom: ${nums.join(" ") || "(sem valor)"}${n.parentElement.getClientRects().length ? "" : " [oculto]"}`);
      break;
    }
    if (!out.some((x) => x.startsWith("cupom:"))) out.push("cupom: (título não achado)");
  }
  return out;
}
function textosDeControles() {
  const out = /* @__PURE__ */ new Set();
  const temCampo = (el) => {
    for (let p = el.parentElement, n = 0; p && n < 2; p = p.parentElement, n++) if (p.querySelector("input:not([type=hidden]), select, textarea")) return true;
    return false;
  };
  for (const el of document.querySelectorAll("button, [role=button], input[type=button], input[type=submit], option")) {
    const t = (el.tagName === "INPUT" ? el.value : el.innerText ?? "").replace(/\s+/g, " ").trim();
    if (!t || t.length > 40) continue;
    if (el.closest("header, nav, [role=banner], [role=navigation]")) continue;
    if (el.tagName === "OPTION" || temCampo(el)) out.add(t);
    if (out.size >= 200) break;
  }
  return [...out];
}
function temRotulo(rotulo, exigirFonte = "") {
  if (exigirFonte && !new RegExp(exigirFonte, "i").test(document.body?.innerText ?? "")) return false;
  return [...document.querySelectorAll("[role=tab], button, [role=button], a, li, span, div")].some((el) => (el.innerText ?? "").trim() === rotulo && el.getClientRects().length > 0 && getComputedStyle(el).visibility !== "hidden");
}
function clicarAba(rotulo, proibidoFonte, noDialogo = false, textoJanela = "", rotaFonte = "") {
  const proibido = new RegExp(proibidoFonte, "i");
  const rota = rotaFonte ? new RegExp(rotaFonte, "i") : null;
  const visivel = (el) => el.getClientRects().length > 0 && getComputedStyle(el).visibility !== "hidden";
  const bateJanela = (j, spec) => {
    if (!spec) return true;
    if (!spec.startsWith("=")) return (j.innerText ?? "").includes(spec);
    const t = spec.slice(1);
    return [...j.querySelectorAll("*")].some((e) => (e.innerText ?? "").trim() === t && ![...e.children].some((c) => (c.innerText ?? "").trim() === t));
  };
  const janelas = noDialogo ? [...document.querySelectorAll("[role=dialog], [aria-modal=true], dialog[open]")].filter((j) => visivel(j) && bateJanela(j, textoJanela)) : [];
  if (noDialogo && !janelas.length) return false;
  const raiz = janelas.at(-1) ?? document;
  const fortes = [...raiz.querySelectorAll("[role=tab], button, [role=button]")];
  const fracos = [...raiz.querySelectorAll("a, [role=option], li, span, div, p")];
  const outraPagina = (el) => {
    const a = el.closest("a[href]");
    if (!a) return false;
    try {
      const u = new URL(a.href, location.href);
      if (u.pathname === location.pathname) return false;
      return !(rota && u.origin === location.origin && rota.test(u.pathname));
    } catch {
      return true;
    }
  };
  for (const el of [...fortes, ...fracos]) {
    if ((el.innerText ?? "").trim() !== rotulo || !visivel(el)) continue;
    const alvo = el.closest("button, a, [role=tab], [role=button], [role=option], li") ?? el;
    const textoAlvo = (alvo.innerText ?? "").trim();
    if (textoAlvo !== rotulo || proibido.test(textoAlvo) || proibido.test(alvo.getAttribute("aria-label") ?? "")) continue;
    if (alvo.matches("button[type=submit], input[type=submit]") || outraPagina(alvo)) continue;
    alvo.click();
    return true;
  }
  return false;
}
const MARCA_DETALHES_OT = "===== detalhes das resolvidas (abertos pela extensão) =====";
async function abrirResolvidasOddsTurbo(proibidoFonte, max, msPorCartao, msTotal, cache = {}) {
  const proibido = new RegExp(proibidoFonte, "i");
  const naoClicar = /encerrar|cash ?out|compartilhar|share|repetir|apostar/i;
  const dormir2 = (ms) => new Promise((r) => setTimeout(r, ms));
  const visivel = (el) => el.getClientRects().length > 0 && getComputedStyle(el).visibility !== "hidden";
  const linhas = (el) => (el?.innerText ?? "").split("\n").map((l) => l.trim()).filter(Boolean);
  const RE_CAB = /^R\$\s?\d[\d.]*,\d{2}\s+Simples$/i;
  const RE_SIT = /^(Ganha|Ganhou|Perdida|Perdeu|Devolvida|Anulada|Reembolsada|Cancelada)$/i;
  const RE_COD = /(?:^|\n)([A-Z0-9]{6,12})(?:\s*·\s*|\n)\d{2}\/\d{2}\/\d{2},?\s+\d{1,2}:\d{2}(?=\n|$)/g;
  const codigos = (t) => [...String(t ?? "").matchAll(RE_COD)].map((m) => m[1]);
  const dialogos = () => [...document.querySelectorAll("[role=dialog], [aria-modal=true], dialog[open]")].filter(visivel);
  const curto = (el) => {
    const ls = linhas(el);
    return ls.length >= 3 && ls.length <= 6 && RE_CAB.test(ls[0]) && RE_SIT.test(ls.at(-1)) && !codigos(el.innerText).length;
  };
  const cartoes = () => {
    const todos = [...document.querySelectorAll("div, li, article, section, a, button")].filter((el) => visivel(el) && curto(el));
    return todos.filter((el) => !todos.some((o) => o !== el && el.contains(o)));
  };
  const estrutura = (el) => el ? `${el.tagName.toLowerCase()}${el.getAttribute("role") ? `[${el.getAttribute("role")}]` : ""}${el.closest("a[href]") ? " link" : ""}` : "-";
  const outraPagina = (el) => {
    const a = el.closest("a[href]");
    if (!a) return false;
    try {
      const u = new URL(a.href, location.href);
      return u.origin !== location.origin || !/minhas-apostas|aposta|bilhete|bet/i.test(u.pathname);
    } catch {
      return true;
    }
  };
  const t0 = Date.now();
  const total = cartoes().length;
  const vistos = new Set(codigos(document.body.innerText));
  const detalhes = [];
  const diag = [];
  let falhas = 0;
  const quantos = /* @__PURE__ */ new Map();
  for (const el of cartoes()) quantos.set(linhas(el).join("|"), (quantos.get(linhas(el).join("|")) ?? 0) + 1);
  const novos = [];
  const usados = [];
  let doCache = 0;
  let cliques = 0;
  const feitos = /* @__PURE__ */ new Map();
  const proximo = () => {
    const vistosK = /* @__PURE__ */ new Map();
    const lista = cartoes();
    for (let j = 0; j < lista.length; j++) {
      const el = lista[j];
      const k = linhas(el).join("|");
      const i = vistosK.get(k) ?? 0;
      vistosK.set(k, i + 1);
      if (i >= (feitos.get(k) ?? 0)) return { c: el, k, viz: lista[j + 1] ? linhas(lista[j + 1]).join("|") : "" };
    }
    return null;
  };
  for (let n = 0; cliques < max && Date.now() - t0 < msTotal; n++) {
    const p = proximo();
    if (!p) break;
    const c = p.c;
    feitos.set(p.k, (feitos.get(p.k) ?? 0) + 1);
    const ls = linhas(c);
    const sel = ls[1] ?? "";
    const kc = `${p.k}§${p.viz}`;
    const guardado = cache && typeof cache === "object" && p.viz ? cache[kc] : null;
    const codsG = typeof guardado?.texto === "string" ? codigos(guardado.texto) : [];
    if (guardado?.unico === true && quantos.get(p.k) === 1 && codsG.length && guardado.texto.includes(sel) && !codsG.some((k) => vistos.has(k))) {
      for (const k of codsG) vistos.add(k);
      detalhes.push(guardado.texto);
      usados.push(kc);
      doCache++;
      continue;
    }
    if (proibido.test(c.innerText) || naoClicar.test(c.innerText) || outraPagina(c)) {
      diag.push(`${n + 1}: pulado`);
      continue;
    }
    cliques++;
    const caminho = location.pathname + location.search;
    const nJanelas = dialogos().length;
    const linhasAntes = ls.length;
    c.click();
    let texto = "";
    let onde = "";
    for (const fim = Date.now() + msPorCartao; Date.now() < fim && !texto; ) {
      await dormir2(150);
      const novo = (t) => codigos(t).some((k) => !vistos.has(k)) && t.includes(sel);
      const js = dialogos().filter((j) => novo(j.innerText ?? ""));
      if (js.length) [texto, onde] = [js.at(-1).innerText, "janela"];
      for (let el = c.isConnected ? c : null, k = 0; !texto && el && k < 4; el = el.parentElement, k++) if (novo(el.innerText ?? "")) [texto, onde] = [el.innerText, k ? `abaixo${k}` : "no cartão"];
      if (!texto && location.pathname + location.search !== caminho && novo(document.body.innerText)) [texto, onde] = [document.body.innerText, "rota"];
    }
    if (n === 0 || !texto) diag.push(`${n + 1}: ${estrutura(c)} → ${texto ? onde : "nada"} (janelas ${nJanelas}→${dialogos().length}, rota ${location.pathname + location.search === caminho ? "igual" : "mudou"}, linhas ${linhasAntes}→${linhas(c).length})`);
    if (texto) {
      if (texto.length > 3e3) {
        const m = [...texto.matchAll(RE_COD)].find((x) => !vistos.has(x[1]));
        if (m) {
          const antes = texto.slice(Math.max(0, m.index - 4e3), m.index);
          const cabecas = [...antes.matchAll(/(?:^|\n)R\$\s?\d[\d.]*,\d{2}\s+Simples(?=\n)/gi)];
          const ini = cabecas.length ? Math.max(0, m.index - 4e3) + cabecas.at(-1).index : Math.max(0, m.index - 1500);
          texto = texto.slice(ini, m.index + m[0].length + 1);
        }
      }
      for (const k of codigos(texto)) vistos.add(k);
      detalhes.push(texto);
      novos.push({ k: kc, texto, unico: quantos.get(p.k) === 1 && !!p.viz });
      falhas = 0;
    } else falhas++;
    if (dialogos().length > nJanelas) {
      const j = dialogos().at(-1);
      const x = [...j.querySelectorAll("button, [role=button]")].find((b) => /fechar|close/i.test(b.getAttribute("aria-label") ?? "") || /^(×|✕|x|fechar|close)$/i.test((b.innerText ?? "").trim()));
      if (x && !proibido.test(x.innerText ?? "")) x.click();
      else document.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape", code: "Escape", keyCode: 27, bubbles: true }));
      for (let i = 0; i < 10 && dialogos().length > nJanelas; i++) await dormir2(150);
      if (dialogos().length > nJanelas) {
        diag.push("janela não fechou: parei");
        break;
      }
    } else if (location.pathname + location.search !== caminho) {
      history.back();
      for (let i = 0; i < 25 && (location.pathname + location.search !== caminho || !cartoes().length); i++) await dormir2(200);
      if (location.pathname + location.search !== caminho || !cartoes().length) {
        diag.push("não voltou à lista: parei");
        break;
      }
    } else if (texto && c.isConnected && codigos(c.innerText).length && !proibido.test(linhas(c)[0] ?? "")) {
      c.click();
      await dormir2(250);
    }
    if (falhas >= 2 && !detalhes.length) {
      diag.push("2 cartões sem detalhe: parei");
      break;
    }
    await dormir2(250 + Math.random() * 400);
  }
  if (doCache) diag.push(`do cache ${doCache}`);
  return { detalhes, cartoes: total, diag: diag.join("; ").slice(0, 280), novos, usados, doCache };
}
function diagnosticoAba(rotulo) {
  const out = [];
  for (const el of document.querySelectorAll("*")) {
    if ((el.innerText ?? "").trim() !== rotulo || [...el.children].some((c) => (c.innerText ?? "").trim() === rotulo)) continue;
    const a = el.closest("a[href]");
    let caminho = "";
    try {
      caminho = a ? new URL(a.href, location.href).pathname : "";
    } catch {
    }
    const vis = el.getClientRects().length > 0 && getComputedStyle(el).visibility !== "hidden";
    out.push(`${el.tagName.toLowerCase()}${el.getAttribute("role") ? `[${el.getAttribute("role")}]` : ""}${a ? ` a=${caminho.replace(/[^\w/-]/g, "").slice(0, 60)}` : ""}${vis ? "" : " oculto"} em ${location.pathname.replace(/[^\w/-]/g, "").slice(0, 60)}`);
    if (out.length >= 4) break;
  }
  return out.join("; ") || "nenhum elemento com esse texto";
}
function rotaDestino(caminho, rotaFonte) {
  const idioma = /^\/[a-z]{2}(-[a-z]{2})?(?=\/)/i.exec(location.pathname)?.[0] ?? "";
  const alvo = idioma + caminho;
  return new RegExp(rotaFonte, "i").test(alvo) ? location.origin + alvo : null;
}
function temJanela(texto, exigir = []) {
  const visivel = (el) => el.getClientRects().length > 0 && getComputedStyle(el).visibility !== "hidden";
  const bateJanela = (j, spec) => {
    if (!spec) return true;
    if (!spec.startsWith("=")) return (j.innerText ?? "").includes(spec);
    const t = spec.slice(1);
    return [...j.querySelectorAll("*")].some((e) => (e.innerText ?? "").trim() === t && ![...e.children].some((c) => (c.innerText ?? "").trim() === t));
  };
  return [...document.querySelectorAll("[role=dialog], [aria-modal=true], dialog[open]")].some((j) => visivel(j) && bateJanela(j, texto) && exigir.every((x) => bateJanela(j, "=" + x)));
}
function fecharJanela(proibidoFonte, texto) {
  const proibido = new RegExp(proibidoFonte, "i");
  const visivel = (el) => el.getClientRects().length > 0 && getComputedStyle(el).visibility !== "hidden";
  const bateJanela = (j, spec) => {
    if (!spec) return true;
    if (!spec.startsWith("=")) return (j.innerText ?? "").includes(spec);
    const t = spec.slice(1);
    return [...j.querySelectorAll("*")].some((e) => (e.innerText ?? "").trim() === t && ![...e.children].some((c) => (c.innerText ?? "").trim() === t));
  };
  const janela = [...document.querySelectorAll("[role=dialog], [aria-modal=true], dialog[open]")].filter((j) => visivel(j) && bateJanela(j, texto)).at(-1);
  if (!janela) return false;
  for (const b of janela.querySelectorAll("button, [role=button]")) {
    const rot = (b.getAttribute("aria-label") ?? b.getAttribute("title") ?? "").trim();
    const txt = (b.innerText ?? "").trim();
    const ehX = /^(fechar|close)$/i.test(rot) || ["×", "✕", "✖", "X", "x"].includes(txt);
    if (!ehX || !visivel(b) || proibido.test(rot) || b.matches("[type=submit]")) continue;
    b.click();
    return true;
  }
  return false;
}
function estadoJanela(textoJanela) {
  const visivel = (el) => el.getClientRects().length > 0 && getComputedStyle(el).visibility !== "hidden";
  const bateJanela = (j, spec) => {
    if (!spec) return true;
    if (!spec.startsWith("=")) return (j.innerText ?? "").includes(spec);
    const t2 = spec.slice(1);
    return [...j.querySelectorAll("*")].some((e) => (e.innerText ?? "").trim() === t2 && ![...e.children].some((c) => (c.innerText ?? "").trim() === t2));
  };
  const janela = [...document.querySelectorAll("[role=dialog], [aria-modal=true], dialog[open]")].filter((j) => visivel(j) && bateJanela(j, textoJanela)).at(-1);
  if (!janela) return null;
  const t = janela.innerText ?? "";
  const m = /\bPage (\d+) of (\d+)\b/i.exec(t);
  const marcada = [...janela.querySelectorAll("[role=tab][aria-selected=true]")].map((e) => (e.innerText ?? "").trim());
  return { rotulo: m ? `Page ${m[1]} of ${m[2]}` : null, lista: t.replace(/\bPage \d+ of \d+\b/gi, "").trim(), marcada };
}
function proximoDefinido(proibidoFonte) {
  const proibido = new RegExp(proibidoFonte, "i");
  const visivel = (el) => el.getClientRects().length > 0 && getComputedStyle(el).visibility !== "hidden";
  const norm = (t) => (t ?? "").replace(/\s+/g, " ").trim();
  const RE = /^\d+ resultados? \| Página (\d+)$/i;
  const rotulo = [...document.querySelectorAll("body *")].find((el) => RE.test(norm(el.innerText)) && visivel(el) && ![...el.children].some((c) => RE.test(norm(c.innerText))));
  if (!rotulo) return null;
  const n = +RE.exec(norm(rotulo.innerText))[1];
  for (let p = rotulo.parentElement, k = 0; p && k < 3; p = p.parentElement, k++) {
    const b = [...p.querySelectorAll("button, [role=button], a")].find((x) => norm(x.innerText) === "Próximo" && visivel(x));
    if (!b) continue;
    if (b.disabled || b.getAttribute("aria-disabled") === "true" || b.matches("[type=submit]")) return null;
    if (proibido.test(norm(b.innerText)) || proibido.test(b.getAttribute("aria-label") ?? "")) return null;
    const a = b.closest("a[href]");
    if (a) {
      try {
        if (new URL(a.href, location.href).pathname !== location.pathname) return null;
      } catch {
        return null;
      }
    }
    b.click();
    return n;
  }
  return null;
}
function paginaDefinido() {
  const norm = (t) => (t ?? "").replace(/\s+/g, " ").trim();
  const RE = /^\d+ resultados? \| Página (\d+)$/i;
  const el = [...document.querySelectorAll("body *")].find((e) => RE.test(norm(e.innerText)) && ![...e.children].some((c) => RE.test(norm(c.innerText))));
  return el ? +RE.exec(norm(el.innerText))[1] : null;
}
function proximaPagina(proibidoFonte, textoJanela) {
  const proibido = new RegExp(proibidoFonte, "i");
  const visivel = (el) => el.getClientRects().length > 0 && getComputedStyle(el).visibility !== "hidden";
  const bateJanela = (j, spec) => {
    if (!spec) return true;
    if (!spec.startsWith("=")) return (j.innerText ?? "").includes(spec);
    const t = spec.slice(1);
    return [...j.querySelectorAll("*")].some((e) => (e.innerText ?? "").trim() === t && ![...e.children].some((c) => (c.innerText ?? "").trim() === t));
  };
  const janela = [...document.querySelectorAll("[role=dialog], [aria-modal=true], dialog[open]")].filter((j) => visivel(j) && bateJanela(j, textoJanela)).at(-1);
  if (!janela) return null;
  const RE = /^Page (\d+) of (\d+)$/i;
  const rotulo = [...janela.querySelectorAll("*")].find((el) => RE.test((el.innerText ?? "").trim()) && visivel(el) && ![...el.children].some((c) => RE.test((c.innerText ?? "").trim())));
  if (!rotulo) return null;
  const [, n, m] = RE.exec(rotulo.innerText.trim());
  if (+n >= +m) return null;
  for (let p = rotulo.parentElement, k = 0; p && k < 3 && janela.contains(p); p = p.parentElement, k++) {
    const depois = [...p.querySelectorAll("button, [role=button]")].filter((b2) => visivel(b2) && !b2.disabled && b2.getAttribute("aria-disabled") !== "true" && !rotulo.contains(b2) && rotulo.compareDocumentPosition(b2) & Node.DOCUMENT_POSITION_FOLLOWING);
    if (!depois.length) continue;
    const rot = (b2) => `${b2.getAttribute("aria-label") ?? ""} ${b2.getAttribute("title") ?? ""}`;
    const ehNext = (x) => /next|pr[oó]xim|seguinte|forward/i.test(rot(x)) || /^([›>→»❯]|next|pr[oó]xima)$/i.test((x.innerText ?? "").trim());
    const b = depois.find(ehNext) ?? (k === 0 ? depois.at(-1) : null);
    if (!b) continue;
    const txt = (b.innerText ?? "").trim();
    if (txt && !ehNext(b)) return null;
    if (/close|fechar|^\s*x\s*$/i.test(rot(b)) || ["×", "✕", "✖", "X", "x"].includes(txt)) return null;
    if (proibido.test(txt) || proibido.test(rot(b)) || b.matches("[type=submit]")) return null;
    b.click();
    return rotulo.innerText.trim();
  }
  return null;
}
function linhasDaJanela(textoJanela) {
  const visivel = (el) => el.getClientRects().length > 0 && getComputedStyle(el).visibility !== "hidden";
  const bateJanela = (j, spec) => {
    if (!spec) return true;
    if (!spec.startsWith("=")) return (j.innerText ?? "").includes(spec);
    const t = spec.slice(1);
    return [...j.querySelectorAll("*")].some((e) => (e.innerText ?? "").trim() === t && ![...e.children].some((c) => (c.innerText ?? "").trim() === t));
  };
  const janela = [...document.querySelectorAll("[role=dialog], [aria-modal=true], dialog[open]")].filter((j) => visivel(j) && bateJanela(j, textoJanela)).at(-1);
  if (!janela) return null;
  const RE_D = /^\d{2}\/\d{2}\/\d{2} \d{1,2}:\d{2} ?(am|pm)$/i;
  const tx = (e) => (e.textContent ?? "").trim();
  const ehFolha = (e) => RE_D.test(tx(e)) && ![...e.children].some((c) => RE_D.test(tx(c)));
  return [...janela.querySelectorAll("*")].filter((e) => ehFolha(e) && visivel(e)).map((d) => {
    let r = d;
    while (r.parentElement && r.parentElement !== janela && [...r.parentElement.querySelectorAll("*")].filter(ehFolha).length === 1 && !/\bPROFIT\b|Page \d+ of \d+/i.test(r.parentElement.textContent ?? "")) r = r.parentElement;
    return (r.innerText ?? "").split(/[\t\n]+/).map((x) => x.trim()).filter(Boolean);
  });
}
function abrirDetalheLinha(textoJanela, k, esperadas, proibidoFonte) {
  const proibido = new RegExp(proibidoFonte, "i");
  const visivel = (el2) => el2.getClientRects().length > 0 && getComputedStyle(el2).visibility !== "hidden";
  const bateJanela = (j, spec) => {
    if (!spec) return true;
    if (!spec.startsWith("=")) return (j.innerText ?? "").includes(spec);
    const t = spec.slice(1);
    return [...j.querySelectorAll("*")].some((e) => (e.innerText ?? "").trim() === t && ![...e.children].some((c) => (c.innerText ?? "").trim() === t));
  };
  const janela = [...document.querySelectorAll("[role=dialog], [aria-modal=true], dialog[open]")].filter((j) => visivel(j) && bateJanela(j, textoJanela)).at(-1);
  if (!janela) return false;
  const RE_D = /^\d{2}\/\d{2}\/\d{2} \d{1,2}:\d{2} ?(am|pm)$/i;
  const tx = (e) => (e.textContent ?? "").trim();
  const ehFolha = (e) => RE_D.test(tx(e)) && ![...e.children].some((c) => RE_D.test(tx(c)));
  const datas = [...janela.querySelectorAll("*")].filter((e) => ehFolha(e) && visivel(e));
  const d = datas[k];
  if (!d) return false;
  let r = d;
  while (r.parentElement && r.parentElement !== janela && [...r.parentElement.querySelectorAll("*")].filter(ehFolha).length === 1 && !/\bPROFIT\b|Page \d+ of \d+/i.test(r.parentElement.textContent ?? "")) r = r.parentElement;
  const celulas = (r.innerText ?? "").split(/[\t\n]+/).map((x) => x.trim()).filter(Boolean);
  if (JSON.stringify(celulas) !== JSON.stringify(esperadas)) return false;
  const rot = (e) => `${e.getAttribute("aria-label") ?? ""} ${e.getAttribute("title") ?? ""} ${e.getAttribute("alt") ?? ""}`;
  const cands = [...r.querySelectorAll("button, [role=button], a, svg, img, [aria-label], [title]")].filter(visivel);
  let alvo = cands.find((e) => /info|detail|detalhe/i.test(rot(e)));
  if (!alvo) {
    const clicaveis = cands.filter((e) => e.matches("button, [role=button], a"));
    const icones = cands.filter((e) => e.matches("svg, img") && !e.closest("button, [role=button], a"));
    const unicos = [...clicaveis, ...icones];
    if (unicos.length !== 1) return false;
    alvo = unicos[0];
  }
  const fora = alvo.closest("button, [role=button], a");
  const el = fora && r.contains(fora) ? fora : alvo;
  const texto = (el.innerText ?? el.textContent ?? "").trim();
  if (texto && !/^(i|ⓘ|ℹ|ℹ️)$/i.test(texto)) return false;
  if (proibido.test(texto) || proibido.test(rot(el)) || el.matches && el.matches("[type=submit]")) return false;
  const a = el.closest("a[href]");
  if (a) {
    try {
      if (new URL(a.href, location.href).pathname !== location.pathname) return false;
    } catch {
      return false;
    }
  }
  if (typeof el.click === "function") el.click();
  else el.dispatchEvent(new MouseEvent("click", { bubbles: true, cancelable: true, view: window }));
  return true;
}
function textoDetalhe() {
  const visivel = (el) => el.getClientRects().length > 0 && getComputedStyle(el).visibility !== "hidden";
  const tem = (e) => {
    const t = e.textContent ?? "";
    return /Bet Amount/i.test(t) && /Payout/i.test(t) && /Bet Id/i.test(t);
  };
  if (!tem(document.body)) return null;
  const x = [...document.body.querySelectorAll("*")].filter((e) => tem(e) && ![...e.children].some(tem) && visivel(e)).at(-1);
  if (!x) return null;
  const s = (x.innerText ?? "").replace(/\s+/g, " ");
  if (!/Bet Amount:? \$[\d,]+\.\d{2}/i.test(s) || !/Payout:? \$[\d,]+\.\d{2}/i.test(s) || !/Bet Id:? [0-9a-z]{8,}/i.test(s)) return null;
  return (x.innerText ?? "").slice(0, 2e3);
}
function fecharDetalhe(proibidoFonte) {
  const proibido = new RegExp(proibidoFonte, "i");
  const visivel = (el) => el.getClientRects().length > 0 && getComputedStyle(el).visibility !== "hidden";
  const tem = (e) => {
    const t = e.textContent ?? "";
    return /Bet Amount/i.test(t) && /Payout/i.test(t) && /Bet Id/i.test(t);
  };
  const x = [...document.body.querySelectorAll("*")].filter((e) => tem(e) && ![...e.children].some(tem) && visivel(e)).at(-1);
  if (!x) return false;
  const rot = (b) => `${b.getAttribute("aria-label") ?? ""} ${b.getAttribute("title") ?? ""}`.trim();
  for (let p = x, k = 0; p && p !== document.body && k < 12; p = p.parentElement, k++) {
    if (/\bPROFIT\b|Page \d+ of \d+/i.test(p.textContent ?? "")) return false;
    const botoes = [...p.querySelectorAll("button, [role=button]")].filter((b2) => visivel(b2) && !b2.matches("[type=submit]"));
    const rotulado = botoes.find((b2) => /^(fechar|close)$/i.test(rot(b2)) || ["×", "✕", "✖", "X", "x"].includes((b2.innerText ?? "").trim()));
    const icone = botoes.find((b2) => !(b2.innerText ?? "").trim() && b2.querySelector("svg, img") && !rot(b2));
    const b = rotulado ?? icone;
    if (!b) continue;
    if (proibido.test(rot(b)) || proibido.test((b.innerText ?? "").trim())) return false;
    b.click();
    return true;
  }
  return false;
}
function escolher100() {
  for (const s of document.querySelectorAll("select")) {
    const op = [...s.options].find((o) => o.textContent.trim() === "100");
    if (op && s.value !== op.value) {
      s.value = op.value;
      s.dispatchEvent(new Event("change", { bubbles: true }));
      return true;
    }
  }
  return false;
}
function seletorLinhasDuel(acao) {
  const OPC = /^(15|30|45|60|75|90|100)$/;
  const txt = (el) => (el.innerText ?? "").trim();
  const vis = (el) => el.getClientRects().length > 0 && getComputedStyle(el).visibility !== "hidden";
  for (const s of document.querySelectorAll("select")) {
    const textos = [...s.options].map((o) => o.textContent.trim());
    if (!textos.includes("100") || !textos.includes("15")) continue;
    if (acao === "ver") return s.options[s.selectedIndex]?.textContent.trim() ?? null;
    const op2 = [...s.options].find((o) => o.textContent.trim() === "100");
    if (s.value !== op2.value) {
      s.value = op2.value;
      s.dispatchEvent(new Event("input", { bubbles: true }));
      s.dispatchEvent(new Event("change", { bubbles: true }));
    }
    return true;
  }
  const todos = [...document.querySelectorAll("body *")].filter(vis);
  const cab = todos.find((el) => txt(el) === "Bet ID");
  if (!cab) return acao === "ver" ? null : false;
  const yCab = cab.getBoundingClientRect().top;
  const folha = (el) => ![...el.children].some((c) => txt(c) === txt(el));
  const clicar = (el) => {
    const alvo = el.closest("button, [role=button], [role=combobox], [aria-haspopup], [role=option], li") ?? el;
    for (const t of ["pointerdown", "mousedown", "pointerup", "mouseup", "click"]) alvo.dispatchEvent(new MouseEvent(t, { bubbles: true, cancelable: true, view: window }));
    return true;
  };
  const gatilhos = todos.filter((el) => OPC.test(txt(el)) && folha(el) && !el.closest("table, thead, tbody, tr") && el.getBoundingClientRect().bottom <= yCab + 2);
  gatilhos.sort((a, b) => b.getBoundingClientRect().bottom - a.getBoundingClientRect().bottom);
  const gatilho = gatilhos[0] ?? null;
  if (acao === "ver") return gatilho ? txt(gatilho) : null;
  if (acao === "abrir") return gatilho ? clicar(gatilho) : false;
  const op = todos.filter((el) => txt(el) === "100" && folha(el) && el !== gatilho && !gatilho?.contains(el)).at(-1);
  return op ? clicar(op) : false;
}
function rolarListaFim() {
  const raizes = [document];
  for (const el of document.querySelectorAll("*")) if (el.shadowRoot && /My Bets/.test(el.shadowRoot.textContent ?? "")) raizes.push(el.shadowRoot);
  let rolou = false;
  for (const r of raizes) {
    const ult = [...r.querySelectorAll("*")].filter((el) => !el.children.length && /^Ticket ID/.test((el.textContent ?? "").trim())).at(-1);
    if (!ult) continue;
    ult.scrollIntoView({ block: "end" });
    for (let p = ult.parentElement; p; p = p.parentElement) if (p.scrollHeight > p.clientHeight + 10 && /auto|scroll/.test(getComputedStyle(p).overflowY)) p.scrollTop = p.scrollHeight;
    rolou = true;
  }
  if (rolou) window.scrollTo(0, document.documentElement.scrollHeight);
  return rolou;
}
function clicarMostrarMais() {
  const raizes = [document];
  const visitar = (r) => {
    for (const el of r.querySelectorAll("*")) if (el.shadowRoot) {
      raizes.push(el.shadowRoot);
      visitar(el.shadowRoot);
    }
  };
  visitar(document);
  const ROTULO = /^(Show more|Load more|Mostrar mais|Ver mais|Carregar mais)$/i;
  const visivel = (el) => el.getClientRects().length > 0 && getComputedStyle(el).visibility !== "hidden";
  for (const r of [...raizes.slice(1), document]) {
    if (!/Ticket ID/.test(r === document ? document.body?.innerText ?? "" : r.textContent ?? "")) continue;
    for (const el of r.querySelectorAll("button, [role=button], a, div, span")) {
      if (!ROTULO.test((el.innerText ?? "").trim()) || !visivel(el)) continue;
      if ([...el.querySelectorAll("button, [role=button], a, div, span")].some((f) => ROTULO.test((f.innerText ?? "").trim()) && visivel(f))) continue;
      const alvo = el.closest("button, [role=button], a") ?? el;
      if (!ROTULO.test((alvo.innerText ?? "").trim())) continue;
      if (alvo.matches("button[type=submit], input[type=submit]")) continue;
      const a = alvo.closest("a[href]");
      try {
        if (a) {
          const u = new URL(a.href, location.href);
          if (u.origin !== location.origin || u.pathname !== location.pathname || u.search !== location.search || u.hash && u.hash !== location.hash) continue;
        }
      } catch {
        continue;
      }
      el.click();
      return true;
    }
  }
  return false;
}
function tamanhoDoTexto() {
  return (document.body?.innerText ?? "").length;
}
function clicarCarregarMaisTexto(proibidoFonte) {
  const ROTULO = /^(Carregar mais|Carregar mais apostas|Mostrar mais|Ver mais apostas|Load more|Show more)$/i;
  const proibido = new RegExp(proibidoFonte, "i");
  const visivel = (el) => el.getClientRects().length > 0 && getComputedStyle(el).visibility !== "hidden";
  const texto = (el) => (el.innerText ?? "").trim();
  for (const el of document.querySelectorAll("button, [role=button], a")) {
    const t = texto(el);
    if (!ROTULO.test(t) || proibido.test(t) || !visivel(el) || el.disabled || el.getAttribute("aria-disabled") === "true") continue;
    if (el.matches("button[type=submit], input[type=submit]")) continue;
    if ([...el.querySelectorAll("button, [role=button], a")].some((f) => ROTULO.test(texto(f)) && visivel(f))) continue;
    if (el.matches("a[href]")) {
      try {
        const u = new URL(el.href, location.href);
        if (u.origin !== location.origin || u.pathname !== location.pathname || u.search !== location.search) continue;
      } catch {
        continue;
      }
    }
    el.click();
    return true;
  }
  return false;
}
async function escolher100Duel(tabId, pronto) {
  const ver = () => rodarNaAba(tabId, seletorLinhasDuel, ["ver"]).catch(() => null);
  if (await ver() === "100") return null;
  for (let tentativa = 0; tentativa < 2 && !parar; tentativa++) {
    if (tentativa) await pausaHumana();
    if (!await rodarNaAba(tabId, seletorLinhasDuel, ["abrir"]).catch(() => false)) return "Não achei o seletor de linhas (15/30/…/100) da tabela Sports da Duel: li só as linhas visíveis; resultado que não aparecer nelas fica “resultado a conferir”.";
    for (const fim = Date.now() + 3e3; Date.now() < fim; ) {
      await dormir(300);
      if (await rodarNaAba(tabId, seletorLinhasDuel, ["escolher"]).catch(() => false)) break;
    }
    for (const fim = Date.now() + 8e3; Date.now() < fim; ) {
      await dormir(400);
      if (await ver() === "100") {
        await esperarPronto(tabId, pronto);
        return null;
      }
    }
  }
  return "Não consegui escolher 100 linhas na tabela Sports da Duel: li só as linhas visíveis; resultado que não aparecer nelas fica “resultado a conferir”.";
}
const MAX_PAGINAS_MYBETS = 30;
async function paginarMyBets(tabId, corteMs = null, direta = null) {
  const maisAntiga = async () => {
    const [r] = await chrome.scripting.executeScript({ target: alvoDe(tabId), world: "MAIN", func: () => window.__ccEscuta?.maisAntiga?.("betby:apostas") ?? null }).catch(() => []);
    return r?.result ?? null;
  };
  const contar = async () => {
    const [r] = await chrome.scripting.executeScript({ target: alvoDe(tabId), world: "MAIN", func: () => window.__ccEscuta?.contar?.("betby:apostas") ?? -1 }).catch(() => []);
    return typeof r?.result === "number" ? r.result : -1;
  };
  let n = await contar();
  if (n < 0) return 0;
  let paginas = 1;
  let motivo = "limite";
  if (corteMs != null && passouDoCorte(await maisAntiga(), corteMs)) return { paginas, motivo: "corte" };
  if (direta) {
    const r = await myBetsDireta(tabId, direta.status);
    if (r) return r;
  }
  for (let semNada = 0; paginas < MAX_PAGINAS_MYBETS && semNada < 2 && !parar; ) {
    await dormir(600 + Math.random() * 900);
    await rodarEmQuadros(tabId, rolarListaFim).catch(() => []);
    await dormir(300 + Math.random() * 400);
    await rodarEmQuadros(tabId, clicarMostrarMais).catch(() => []);
    let m = n;
    for (const fim = Date.now() + 5e3; m === n && Date.now() < fim; ) {
      await dormir(300);
      m = await contar();
    }
    if (m > n) {
      n = m;
      paginas++;
      semNada = 0;
      if (corteMs != null && passouDoCorte(await maisAntiga(), corteMs)) {
        motivo = "corte";
        break;
      }
    } else semNada++;
    if (semNada >= 2) motivo = "fim";
  }
  return { paginas, motivo: parar ? "parado" : motivo };
}
async function myBetsDireta(tabId, status, aoPagina = null) {
  const chamar = (func, args = []) => chrome.scripting.executeScript({ target: alvoDe(tabId), world: "MAIN", func, args }).then(([r]) => r?.result).catch((e) => ({ erro: String(e?.message ?? e).slice(0, 80) }));
  const info = await chamar(() => window.__ccEscuta?.infoBetby?.() ?? null);
  if (!info || info.erro || typeof status === "string" && info.status !== status) return null;
  const diag = [];
  const fim = (paginas2, motivo) => ({ paginas: paginas2, motivo, direta: diag.join(" ").slice(0, 300) });
  if (info.total != null && info.total <= info.limite) return fim(1, "fim");
  let paginas = 1;
  while (paginas < MAX_PAGINAS_MYBETS && !parar) {
    await dormir(PAUSA_DIRETA_MS + Math.random() * 1e3);
    const d = await chamar((k, s) => window.__ccEscuta?.proximaBetby?.(k, s) ?? { erro: "sem-escuta" }, [paginas, status ?? null]) ?? { erro: "sem resposta" };
    diag.push(d.ok ? `p${paginas + 1}:${d.qtd}` : `p${paginas + 1}:${d.erro}`);
    if (d.ok) {
      paginas++;
      const ultimaPg = !!d.fim || !d.qtd;
      const daGuarda = aoPagina ? aoPagina(d.itens, ultimaPg) : false;
      if (ultimaPg) return fim(paginas, "fim");
      if (daGuarda) return fim(paginas, "guarda");
      continue;
    }
    const falha = decidirFalhaDireta({ paginas, status: d.status, erro: d.erro });
    return falha === "clicar" ? null : fim(paginas, falha);
  }
  return fim(paginas, parar ? "parado" : "limite");
}
async function betbyDiretoAba(tabId, chaveGuarda = null) {
  const chamar = (func, args = []) => chrome.scripting.executeScript({ target: alvoDe(tabId), world: "MAIN", func, args }).then(([r]) => r?.result).catch((e) => ({ erro: String(e?.message ?? e).slice(0, 80) }));
  const info = await chamar(() => window.__ccEscuta?.infoBetby?.() ?? null);
  if (!info || info.erro) return { aviso: `My Bets: a página não pediu a lista (${info?.erro ?? "sem pedido"}), só o que ela mostrou foi lido.` };
  const problemas = [];
  const { betbyGuarda } = chaveGuarda ? await chrome.storage.local.get("betbyGuarda").catch(() => ({})) : {};
  const guarda = chaveGuarda ? betbyGuarda?.[chaveGuarda] ?? null : null;
  let todas = null;
  let cauda = null;
  let motivoTodas = null;
  const aoPaginaTodas = (itens, ultimaPg = false) => {
    if (!todas || !Array.isArray(itens)) return todas = null, false;
    todas.push(...itens);
    if (ultimaPg) return false;
    const c = caudaBetby(itens, guarda, Date.now(), todas.map((x) => String(x?.id)));
    if (c) cauda = c.cauda;
    return !!c;
  };
  const nome = (s) => s === STATUS_BETBY.Open ? "Em aberto" : s === STATUS_BETBY.All ? "Todas" : s;
  const resto = async (status) => {
    const r = await myBetsDireta(tabId, status, status === STATUS_BETBY.All ? aoPaginaTodas : null);
    if (status === STATUS_BETBY.All) motivoTodas = r?.motivo ?? null;
    if (!r) problemas.push(`"${nome(status)}": a página seguinte não veio`);
    else if (["recusou", "direta-falhou", "limite"].includes(r.motivo)) problemas.push(`"${nome(status)}": parou na página ${r.paginas} (${r.motivo}${r.direta ? `: ${r.direta}` : ""})`);
  };
  await resto(info.status);
  for (const status of [STATUS_BETBY.Open, STATUS_BETBY.All]) {
    if (parar) break;
    if (status === info.status) continue;
    await dormir(PAUSA_DIRETA_MS + Math.random() * 1e3);
    const l = await chamar((s) => window.__ccEscuta?.listaBetby?.(s) ?? { erro: "sem-escuta" }, [status]) ?? { erro: "sem resposta" };
    if (!l.ok) {
      problemas.push(`"${nome(status)}": ${l.erro ?? "sem resposta"}`);
      continue;
    }
    if (status === STATUS_BETBY.All) {
      todas = Array.isArray(l.itens) ? [...l.itens] : null;
      const c = todas && !l.fim ? caudaBetby(l.itens, guarda, Date.now()) : null;
      if (c) {
        cauda = c.cauda;
        motivoTodas = "guarda";
        continue;
      }
      if (l.fim) motivoTodas = "fim";
    }
    if (!l.fim) await resto(status);
  }
  if (chaveGuarda && todas && ["fim", "guarda"].includes(motivoTodas)) {
    const itens = motivoTodas === "guarda" ? [...todas, ...cauda ?? []] : todas;
    const nova = { em: motivoTodas === "guarda" && guarda ? guarda.em : Date.now(), itens, fim: true };
    const { betbyGuarda: atual } = await chrome.storage.local.get("betbyGuarda").catch(() => ({}));
    await chrome.storage.local.set({ betbyGuarda: { ...atual ?? {}, [chaveGuarda]: nova } }).catch(() => {
    });
  }
  return { aviso: problemas.length ? `My Bets: ${problemas.join("; ")}, as apostas mais antigas podem não ter sido lidas.` : null, ...cauda?.length ? { cauda } : {} };
}
async function esperarPronto(tabId, pronto, max = ESPERA_MAX) {
  const inicio = Date.now();
  let ultimo = -1;
  let iguais = 0;
  while (Date.now() - inicio < max) {
    await dormir(400);
    const a = await rodarNaAba(tabId, amostraDaPagina, [pronto?.source ?? "", pronto?.flags ?? ""]).catch(() => null) ?? { n: 0, pronto: false };
    const perto = ultimo >= 0 && Math.abs(a.n - ultimo) <= (pronto ? Math.max(40, ultimo * 0.015) : 5);
    iguais = a.n > 100 && perto ? iguais + 1 : 0;
    ultimo = a.n;
    if (a.pronto && iguais >= 1) return true;
    if (iguais >= (pronto ? 5 : 3) && Date.now() - inicio >= 2e3) return true;
  }
  return false;
}
async function esperarSaldo(tabId, url, anterior = null) {
  const texto = async () => await rodarNaAba(tabId, copiarPagina).catch(() => "") ?? "";
  if (estadoSaldo(url, "") === null) return null;
  const t0 = Date.now();
  const { zeroMs, recarregarNoZero } = limitesEsperaSaldo(anterior, url);
  const janela = async () => {
    let e = "carregando";
    let zeroDesde = 0;
    for (const fim = Date.now() + ESPERA_SALDO; !parar; await dormir(500)) {
      e = estadoSaldo(url, await texto());
      if (e === "ok" || e === "sem-login") return e;
      zeroDesde = e === "zero" ? zeroDesde || Date.now() : 0;
      if (zeroDesde && Date.now() - zeroDesde >= zeroMs) return e;
      if (Date.now() >= fim) return e === "zero" ? "carregando" : e;
    }
    return e === "zero" ? "carregando" : e;
  };
  let estado = await janela();
  let recarregou = false;
  if ((estado === "carregando" || estado === "zero" && recarregarNoZero) && !parar) {
    recarregou = true;
    await rodarNaAba(tabId, () => void setTimeout(() => location.reload(), 0)).catch(() => {
    });
    await dormir(1500);
    await esperarCarregar(tabId);
    estado = await janela();
    if (!parar) await esperarPronto(tabId, prontoDaCasa(url));
  }
  return { estado, ms: Date.now() - t0, recarregou };
}
async function esperarCarregar(tabId) {
  const fim = Date.now() + ESPERA_MAX;
  while (Date.now() < fim) {
    const t = await chrome.tabs.get(tabId);
    if (quadroDaAba.has(tabId) ? await rodarNaAba(tabId, () => document.readyState).catch(() => null) === "complete" : t.status === "complete") return;
    await dormir(300);
  }
}
let filaVisivel = Promise.resolve();
async function mostrarAba(tabId) {
  const t = await chrome.tabs.update(tabId, { active: true }).catch(() => null);
  if (!t) return "?";
  const estado = () => rodarNaAba(tabId, () => document.visibilityState).catch(() => null);
  if (rapidoVez) {
    registrarFrente(t.url ?? "", "não trouxe para a frente");
    return await estado() ?? "?";
  }
  for (const fim = Date.now() + 1500; Date.now() < fim; await dormir(250)) if (await estado() === "visible") return "visible";
  const w = await chrome.windows.get(t.windowId).catch(() => null);
  if (w?.state === "minimized") desminimizadas.add(t.windowId);
  await chrome.windows.update(t.windowId, { focused: true, ...w?.state === "minimized" ? { state: "normal" } : {} }).catch(() => {
  });
  for (const fim = Date.now() + 3e3; Date.now() < fim; await dormir(250)) if (await estado() === "visible") return "visible";
  return await estado() ?? "?";
}
const desminimizadas = /* @__PURE__ */ new Set();
async function respostasNaEscuta(tabId) {
  const [r] = await chrome.scripting.executeScript({ target: alvoDe(tabId), world: "MAIN", func: () => window.__ccEscuta?.total?.() ?? -1 }).catch(() => []);
  return typeof r?.result === "number" ? r.result : -1;
}
function registrarFrente(url, oque) {
  let host = "";
  try {
    host = new URL(url).hostname;
  } catch {
  }
  console.info(`[janela própria] ${host}: ${oque}`);
}
function comAbaVisivel(fn) {
  const vez = filaVisivel.then(fn, fn).finally(async () => {
    for (const id of desminimizadas) await chrome.windows.update(id, { state: "minimized" }).catch(() => {
    });
    desminimizadas.clear();
  });
  filaVisivel = vez.catch(() => {
  });
  return vez;
}
function guardarErroPlan(id, erro) {
  return chrome.storage.session.set({ planilhadorErro: { id, erro: String(erro ?? "erro sem descrição").slice(0, 300), em: Date.now() } }).catch(() => {
  });
}
async function avisarApp(appTabId, msg) {
  if (appTabId != null) await chrome.tabs.sendMessage(appTabId, msg).catch(() => {
  });
}
const nomeDe = (p) => p.titulo || new URL(p.url).hostname;
async function lerUmaPagina(pagina, aoMudar, ctx = {}, fase = () => {
}) {
  const lidas = [];
  const agora = () => (/* @__PURE__ */ new Date()).toISOString();
  const pronto = prontoDaCasa(pagina.url);
  let tab;
  try {
    if (rapidoVez) {
      tab = await abrirAbaFundo("about:blank", true);
      await abrirNoQuadro(tab.id, pagina.url);
    } else tab = await abrirAbaFundo(pagina.url, false);
    await esperarCarregar(tab.id);
    fase("esperar pronto");
    let estavel = await esperarPronto(tab.id, pronto);
    if (!estavel && rapidoVez) {
      registrarFrente(pagina.url, "esperou escondida");
      estavel = await esperarPronto(tab.id, pronto, 8e3) || await respostasNaEscuta(tab.id) > 0;
    } else if (!estavel) {
      estavel = await comAbaVisivel(async () => {
        await mostrarAba(tab.id);
        return esperarPronto(tab.id, pronto, 8e3);
      });
    }
    fase("esperar saldo");
    const saldoEspera = await esperarSaldo(tab.id, pagina.url, pagina.casaId ? ctx.saldosApp?.[pagina.casaId] ?? null : null);
    fase("ler");
    const instavel = (ok) => ok ? {} : { problema: "leitura instável (a página não parou de mudar), confira" };
    const endereco = () => rodarNaAba(tab.id, () => location.pathname);
    const inicio = await endereco();
    let problemaLinhas = null;
    if (/(^|\.)duel\./i.test(new URL(pagina.url).hostname)) {
      if (/\/transactions\/bets-sports\/?$/.test(new URL(pagina.url).pathname)) problemaLinhas = await escolher100Duel(tab.id, pronto);
      else if (await rodarNaAba(tab.id, escolher100)) await esperarPronto(tab.id, pronto);
    }
    let clicou = false;
    const regra = regraDaCasa(pagina.url, { titulo: (quadroDaAba.has(tab.id) ? await rodarNaAba(tab.id, () => document.title) : (await chrome.tabs.get(tab.id)).title) ?? "", texto: await rodarNaAba(tab.id, copiarPagina) });
    if (ctx.soApostas) regra.passos = passosSoApostas(regra.passos);
    const passosTodos = regra.passos.length;
    regra.passos = passosDaVez(regra, pagina.url, ctx.urlsDaVez);
    const semRepetir = regra.passos.length < passosTodos;
    if (regra.esperarTopo && regra.naoSelecionavel) {
      for (const fim = Date.now() + ESPERA_TOPO; Date.now() < fim; await dormir(500)) {
        const topo = (await rodarNaAba(tab.id, copiarPagina, [regra.naoSelecionavel.source, regra.moedaTopo ?? "", regra.cupom ?? ""]) ?? "").split("\n")[0];
        if (regra.naoSelecionavel.test(topo) && !/(^|\D)0,00$/.test(topo)) break;
      }
    }
    let cliques = 0;
    const antesDeClicar = async () => {
      if (cliques++) await pausaHumana();
    };
    const copiar = () => regra.quadros ? textoDosQuadros(tab.id, regra.naoSelecionavel?.source ?? "", regra.moedaTopo ?? "", regra.cupom ?? "") : rodarNaAba(tab.id, copiarPagina, [regra.naoSelecionavel?.source ?? "", regra.moedaTopo ?? "", regra.cupom ?? ""]);
    let esperaDiag = null;
    const ler = async (extra) => avisoSemLogin(await lerPagina(extra));
    const lerPagina = async (extra) => ({ url: pagina.url, titulo: pagina.titulo, texto: await copiar(), rede: await tirarRede(tab.id, pagina.url), ...esperaDiag ? { espera: esperaDiag } : {}, ...saldoEspera ? { saldoEspera } : {}, formatos: await tirarFormatos(tab.id, pagina.url), ...ehStake(new URL(pagina.url).hostname) ? { acesso: await rodarNaAba(tab.id, acessoDaPagina).then((v) => v ?? { erro: `vazio ${typeof v}` }).catch((e) => ({ erro: String(e?.message ?? e).slice(0, 60) })) } : {}, controles: await rodarNaAba(tab.id, textosDeControles).catch(() => []), ...leitorDoSite(pagina.url) ? {} : { sites: sitesDaPagina(await rodarNaAba(tab.id, urlsDaPagina).catch(() => []), new URL(pagina.url).hostname) }, ...regra.moedaTopo ? { topo: await rodarNaAba(tab.id, textosDoTopo, [regra.cupom ?? ""]).catch(() => []) } : {}, lidaEm: agora(), ...extra });
    let semRede = false;
    if (regra.esperarRede && !(regra.redeMinimo && ctx.soApostas)) {
      const contarOp = async () => {
        const [r] = await chrome.scripting.executeScript({ target: alvoDe(tab.id), world: "MAIN", func: (op) => window.__ccEscuta?.contar?.(op) ?? -1, args: [regra.esperarRede] }).catch(() => []);
        return typeof r?.result === "number" ? r.result : -1;
      };
      const t0r = Date.now();
      let ultima = -1;
      let mudouEm = t0r;
      while (!parar) {
        const n = await contarOp();
        if (n < 0) {
          esperaDiag = { respostas: -1, ms: Date.now() - t0r, desfecho: "sem-escuta" };
          break;
        }
        if (n !== ultima) [ultima, mudouEm] = [n, Date.now()];
        const d = esperaRede({ contagem: n, quietoMs: Date.now() - mudouEm, decorridoMs: Date.now() - t0r, ...regra.redeMinimo || regra.redeBasta ? { minimo: regra.redeMinimo ?? regra.redeBasta } : {} });
        esperaDiag = { respostas: n, ms: Date.now() - t0r, desfecho: d };
        if (d === "ler") break;
        if (d === "nao-chegou") {
          semRede = true;
          break;
        }
        await dormir(300);
      }
    }
    if (regra.betbyDireto) {
      const { aviso = null, cauda = null } = semRede ? {} : await betbyDiretoAba(tab.id, String(pagina.casaId ?? new URL(pagina.url).hostname));
      lidas.push(await ler(semRede ? { problema: [instavel(estavel).problema, AVISO_REDE_NAO_CHEGOU].filter(Boolean).join(" | ") } : { ...instavel(estavel), ...aviso ? { aviso } : {} }));
      const lb = lidas.at(-1);
      if (cauda?.length && Array.isArray(lb?.rede)) lb.rede.push({ operacao: "betby:apostas", corpo: { results: cauda } });
      clicou = true;
    }
    if (regra.lerAntes) {
      let maisDiag = null;
      if (regra.carregarMais && !parar) {
        maisDiag = { cliques: 0, fim: "max" };
        for (let k = 0; k < regra.carregarMais && !parar; k++) {
          const antes = await rodarNaAba(tab.id, tamanhoDoTexto).catch(() => 0) ?? 0;
          await antesDeClicar();
          if (!await rodarNaAba(tab.id, clicarCarregarMaisTexto, [PROIBIDO.source]).catch(() => false)) {
            maisDiag.fim = "sem-botao";
            break;
          }
          maisDiag.cliques++;
          let cresceu = false;
          for (const fim = Date.now() + 8e3; !cresceu && Date.now() < fim; ) {
            await dormir(400);
            cresceu = (await rodarNaAba(tab.id, tamanhoDoTexto).catch(() => 0) ?? 0) > antes;
          }
          if (!cresceu) {
            maisDiag.fim = "nao-cresceu";
            break;
          }
        }
        if (maisDiag.cliques) await esperarPronto(tab.id, null);
      }
      const base = { ...instavel(estavel), ...maisDiag ? { carregarMais: maisDiag } : {} };
      lidas.push(await ler(semRede ? { problema: [base.problema, AVISO_REDE_NAO_CHEGOU].filter(Boolean).join(" | ") } : base));
      clicou = true;
    }
    const abaAmostra = amostraAntes(regra, pagina.url);
    if (abaAmostra) lidas.push(await ler({ aba: abaAmostra, soAmostra: true, ...instavel(estavel) }));
    let janelaAberta = null;
    let primeiraAbaLida = false;
    const clicadas = /* @__PURE__ */ new Set();
    const comDetalhes = async () => {
      const conhecidas = await ctx.completas?.();
      if (!conhecidas) return { problema: "Não consegui a lista da extensão das apostas já completas: o (i) não foi aberto (as apostas entram pelo PROFIT e completam numa próxima leitura)." };
      const detalhes = [];
      const linhas = await rodarNaAba(tab.id, linhasDaJanela, [janelaAberta]) ?? [];
      for (let k = 0; k < linhas.length; k++) {
        if (pularDetalhe(linhas[k], conhecidas)) continue;
        if ((ctx.abertos = (ctx.abertos ?? 0) + 1) > MAX_DETALHES) return { detalhes, problema: `Abri o (i) de ${MAX_DETALHES} apostas (o máximo por vez); as outras completam na próxima.` };
        if (await rodarNaAba(tab.id, textoDetalhe)) return { detalhes, problema: "Já havia uma janela de detalhes aberta, não abri o (i)." };
        await antesDeClicar();
        if (!await rodarNaAba(tab.id, abrirDetalheLinha, [janelaAberta, k, linhas[k], PROIBIDO.source])) return { detalhes, problema: `Não achei o (i) da aposta de ${linhas[k][0]}, parei de abrir o (i) (as outras entram pelo PROFIT).` };
        let texto = null;
        for (const fim = Date.now() + 6e3; !texto && Date.now() < fim; ) {
          await dormir(300);
          texto = await rodarNaAba(tab.id, textoDetalhe);
        }
        if (!texto) return { detalhes, problema: `Cliquei no (i) da aposta de ${linhas[k][0]}, mas a janela de detalhes não apareceu, parei de abrir o (i).` };
        detalhes.push({ linha: linhas[k], texto });
        await antesDeClicar();
        const fechou = await rodarNaAba(tab.id, fecharDetalhe, [PROIBIDO.source]);
        let aberta = true;
        for (const fim = Date.now() + 5e3; fechou && aberta && Date.now() < fim; ) {
          await dormir(300);
          aberta = !!await rodarNaAba(tab.id, textoDetalhe);
        }
        if (!fechou || aberta) return { detalhes, problema: "Não consegui fechar a janela de detalhes no X, parei de abrir o (i)." };
        const depois = await rodarNaAba(tab.id, linhasDaJanela, [janelaAberta]);
        if (JSON.stringify(depois) !== JSON.stringify(linhas)) return { detalhes, problema: "Depois de fechar os detalhes, a lista da History mudou ou fechou, parei de abrir o (i)." };
      }
      return { detalhes };
    };
    const lerComDetalhes = async (passo, extra) => {
      const lida = await ler(extra);
      if (!passo.detalhes || !janelaAberta) return lida;
      const { detalhes, problema } = await comDetalhes();
      if (detalhes?.length) lida.detalhes = detalhes;
      if (problema) lida.problema = [lida.problema, problema].filter(Boolean).join(" | ");
      return lida;
    };
    const definidoMaisAntigas = async (aba) => {
      const alvoApp = await ctx.stakeAlvo?.();
      const alvo = ctx.soApostas ? alvoDosBotoes({ botao: ctx.botao, alvoApp, pendenteStake: await ctx.pendenteStake?.(), desdePlanilhar: ctx.desdePlanilhar }) : alvoApp;
      if (!alvo) return;
      const { definidoBuscado: feito } = ctx.soApostas ? {} : await chrome.storage.local.get("definidoBuscado").catch(() => ({}));
      if (feito?.alvo === alvo && feito.v === 2 && Date.now() - feito.em < DEFINIDO_REPETIR_MS) return;
      const primeira = lidas.at(-1);
      if (!Array.isArray(primeira?.rede)) return;
      const semFalha = (rede) => Array.isArray(rede) && !rede.some((r) => r?.falhou);
      let ultimaRede = primeira.rede;
      let paginas = 1;
      let motivo;
      const diretaDiag = [];
      let direta = ctx.direta !== false;
      const ativas = ativasStake(lidas.map((l) => l?.rede));
      let faltaram = 0;
      const decidir = () => {
        const resumo = resumoDefinido(ultimaRede);
        faltaram = somarFaltaram(faltaram, resumo);
        return decidirDefinido({ alvo, resumo, paginas, ativas, faltaram });
      };
      const chaveGuarda = String(pagina.casaId ?? new URL(pagina.url).hostname);
      const { definidoGuarda } = await chrome.storage.local.get("definidoGuarda").catch(() => ({}));
      const guarda = definidoGuarda?.[chaveGuarda] ?? null;
      let daGuarda = 0;
      let usouGuarda = false;
      while (!parar && (motivo = decidir()) === "seguir") {
        const c = caudaDefinido(itensDefinido(primeira.rede), guarda, Date.now(), alvo);
        if (c) {
          if (c.cauda.length) primeira.rede.push({ operacao: "SportSportList", corpo: { data: { user: { sportBetList: c.cauda } } } });
          daGuarda = c.cauda.length;
          usouGuarda = true;
          diretaDiag.push(`guarda:${daGuarda}`);
          motivo = c.motivo;
          break;
        }
        if (direta) {
          await dormir(PAUSA_DIRETA_STAKE_MS + Math.random() * 1e3);
          const [r] = await chrome.scripting.executeScript({ target: alvoDe(tab.id), world: "MAIN", func: (k) => window.__ccEscuta?.proximaDefinido?.(k) ?? { erro: "sem-escuta" }, args: [paginas] }).catch((e) => [{ result: { erro: String(e?.message ?? e).slice(0, 80) } }]);
          const d = r?.result ?? { erro: "sem resposta" };
          diretaDiag.push(d.ok ? `p${paginas + 1}:${d.qtd}` : `p${paginas + 1}:${d.erro}`);
          if (d.ok) {
            const rede2 = await tirarRede(tab.id, pagina.url);
            if (!semFalha(rede2)) {
              motivo = "falhou";
              break;
            }
            primeira.rede.push(...rede2);
            ultimaRede = rede2;
            paginas++;
            continue;
          }
          const falha = decidirFalhaDireta({ paginas, status: d.status, erro: d.erro });
          if (falha !== "clicar") {
            motivo = falha;
            break;
          }
          direta = false;
        }
        await dormir(PAUSA_MIN + Math.random() * (PAUSA_MAX - PAUSA_MIN));
        const antes = await rodarNaAba(tab.id, proximoDefinido, [PROIBIDO.source]).catch(() => null);
        if (antes == null) {
          motivo = "sem-botao";
          break;
        }
        let n = null;
        for (const fim = Date.now() + 8e3; n !== antes + 1 && Date.now() < fim; ) {
          await dormir(300);
          n = await rodarNaAba(tab.id, paginaDefinido).catch(() => null);
        }
        if (n !== antes + 1) {
          motivo = "nao-andou";
          break;
        }
        await esperarPronto(tab.id, null);
        for (const fim = Date.now() + 3e3; Date.now() < fim; await dormir(250)) {
          const [r] = await chrome.scripting.executeScript({ target: alvoDe(tab.id), world: "MAIN", func: () => window.__ccEscuta?.contar?.("SportSportList") ?? 0 }).catch(() => []);
          if (r?.result > 0) break;
        }
        const rede = await tirarRede(tab.id, pagina.url);
        if (!semFalha(rede)) {
          motivo = "falhou";
          break;
        }
        primeira.rede.push(...rede);
        ultimaRede = rede;
        paginas++;
      }
      if (parar) motivo = "parado";
      if (["chegou", "fim"].includes(motivo)) {
        const vistos = /* @__PURE__ */ new Set();
        const itens = itensDefinido(primeira.rede).filter((x) => {
          const id = x?.bet?.id;
          if (typeof id !== "string" || vistos.has(id)) return false;
          vistos.add(id);
          return true;
        });
        const valida = guarda && Number.isFinite(guarda.em) && Date.now() - guarda.em <= 24 * 60 * 60 * 1e3 && (guarda.itens?.length ?? 0) > itens.length;
        const nova = !usouGuarda && paginas === 1 && valida ? null : guardaDefinido(itens, motivo, usouGuarda ? guarda.em : Date.now());
        const { definidoGuarda: atual } = await chrome.storage.local.get("definidoGuarda").catch(() => ({}));
        if (nova) await chrome.storage.local.set({ definidoGuarda: { ...atual ?? {}, [chaveGuarda]: nova } }).catch(() => {
        });
      }
      const atrasada = await tirarRede(tab.id, pagina.url);
      if (semFalha(atrasada)) primeira.rede.push(...atrasada);
      if (!ctx.soApostas && ["chegou", "fim", "limite"].includes(motivo)) await chrome.storage.local.set({ definidoBuscado: { alvo, em: Date.now(), v: 2 } }).catch(() => {
      });
      const aviso = motivo === "limite" ? `Passei ${paginas} páginas do "${aba}" e não cheguei às apostas de ${alvo.slice(0, 10)}: as pendentes mais antigas que isso ficam como estão (confira na Stake).` : ["sem-botao", "nao-andou", "falhou", "recusou", "direta-falhou"].includes(motivo) ? `Não consegui ler a página seguinte do "${aba}": as encerradas mais antigas não foram lidas (parou na página ${paginas}: ${{ recusou: "a Stake recusou o pedido da página seguinte, tente de novo mais tarde", "direta-falhou": `o pedido direto da página seguinte falhou (${diretaDiag.at(-1) ?? "?"})`, "sem-botao": "sem botão Próximo", "nao-andou": "a página não avançou em 8 s", falhou: "a resposta da página não foi copiada" }[motivo]}; alvo ${String(alvo).slice(0, 10)}).` : null;
      if (aviso && primeira.texto) primeira.problema = [primeira.problema, aviso].filter(Boolean).join(" | ");
      primeira.definido = { paginas, motivo: String(motivo ?? ""), alvo: String(alvo).slice(0, 30), direta: diretaDiag.join(" ").slice(0, 300) };
    };
    let quadroFalhou2 = false;
    for (const passo of regra.passos) {
      if (passo.quadros && passo.seQuadroOk && quadroFalhou2) continue;
      if (passo.fechar) {
        if (janelaAberta) {
          await antesDeClicar();
          await rodarNaAba(tab.id, fecharJanela, [PROIBIDO.source, janelaAberta]).catch(() => false);
        }
        continue;
      }
      const aba = passo.aba ?? passo.abrir;
      aoMudar(`${nomeDe(pagina)}: ${aba}`);
      if (passo.quadros) {
        const acharFiltro = async (ms) => {
          for (const fim = Date.now() + ms; Date.now() < fim; ) {
            const rs = await rodarEmQuadros(tab.id, temRotulo, [aba, RE_SPORTSBOOK.source]).catch(() => []);
            const achado = rs.find((r) => r.result && r.frameId !== 0);
            if (achado) return achado;
            if (await rodarNaAba(tab.id, sombraSportsbook, ["ver", aba, PROIBIDO.source]).catch(() => false)) return { frameId: 0, sombra: true };
            await dormir(500);
          }
          return null;
        };
        clicou = true;
        const soAm = passo.soAmostra ? { soAmostra: true } : {};
        lidas.push(await comAbaVisivel(async () => {
          const vis = await mostrarAba(tab.id);
          let alvo = await acharFiltro(ESPERA_MAX);
          if (!alvo && !/SEM permissão/.test(await motivoSemFiltro(tab.id, aba))) alvo = await acharFiltro(ESPERA_QUADRO_VISIVEL);
          if (!alvo) return { ...soAm, url: pagina.url, titulo: pagina.titulo, aba, texto: "", lidaEm: agora(), problema: `${await motivoSemFiltro(tab.id, aba)} [${rapidoVez ? `janela minimizada, não trazida para a frente (Modo rápido): ${vis}` : `aba trazida para a frente: ${vis}`}]` };
          await antesDeClicar();
          const [r] = alvo.sombra ? [{ result: await rodarNaAba(tab.id, sombraSportsbook, ["clicar", aba, PROIBIDO.source]).catch(() => false) }] : await chrome.scripting.executeScript({ target: { tabId: tab.id, frameIds: [alvo.frameId] }, func: clicarAba, args: [aba, PROIBIDO.source, false, ""] });
          if (!r?.result) return { ...soAm, url: pagina.url, titulo: pagina.titulo, aba, texto: "", lidaEm: agora(), problema: `Achei o filtro "${aba}" no quadro do sportsbook, mas não consegui clicar, ${listaDoFiltro(aba)} não foi lida.` };
          let ultimo = -1;
          let iguais = 0;
          for (const fim = Date.now() + ESPERA_MAX; iguais < 2 && Date.now() < fim; ) {
            await dormir(500);
            const n = (await textoDosQuadros(tab.id)).length;
            iguais = n === ultimo ? iguais + 1 : 0;
            ultimo = n;
          }
          let avisoMyBets = null;
          if (passo.paginar) {
            const pg = await paginarMyBets(tab.id, null, ctx.direta !== false ? { status: STATUS_BETBY[aba] } : null);
            if (pg && ["recusou", "direta-falhou"].includes(pg.motivo)) avisoMyBets = `My Bets "${aba}": ${pg.motivo === "recusou" ? "a casa recusou o pedido da página seguinte" : "o pedido direto da página seguinte falhou"} (parou na página ${pg.paginas}: ${pg.direta}), as apostas mais antigas podem não ter sido lidas.`;
          }
          const lidaMb = { ...await ler({ aba, ...instavel(iguais >= 2) }), ...soAm };
          if (avisoMyBets) lidaMb.aviso = [lidaMb.aviso, avisoMyBets].filter(Boolean).join(" | ");
          return lidaMb;
        }));
        if (lidas.at(-1)?.problema) quadroFalhou2 = true;
        continue;
      }
      const specJanela = passo.abrir ? (passo.tituloExato ? "=" : "") + passo.abrir : null;
      if (passo.abrir && await rodarNaAba(tab.id, temJanela, [specJanela, passo.exigir ?? []])) {
        janelaAberta = specJanela;
        continue;
      }
      const antesClique = passo.noDialogo && janelaAberta ? await rodarNaAba(tab.id, estadoJanela, [janelaAberta]) : null;
      await antesDeClicar();
      let clicouAba = !!await rodarNaAba(tab.id, clicarAba, [aba, PROIBIDO.source, !!passo.noDialogo, passo.noDialogo ? janelaAberta ?? "" : "", passo.rota ?? ""]).catch(() => false);
      if (clicouAba && passo.rota) {
        const rotaRe = new RegExp(passo.rota, "i");
        let chegou = false;
        for (let i = 0; i < 20 && !chegou; i++) {
          chegou = rotaRe.test(await endereco().catch(() => "") ?? "");
          if (!chegou) await dormir(200);
        }
        clicouAba = chegou;
      }
      let diag = "";
      if (!clicouAba && passo.rota && passo.caminho && passo.avisarSe && clicadas.has(passo.avisarSe)) {
        diag = await rodarNaAba(tab.id, diagnosticoAba, [aba]).catch(() => "") ?? "";
        const destino = await rodarNaAba(tab.id, rotaDestino, [passo.caminho, passo.rota]).catch(() => null);
        if (destino) {
          try {
            await irPara(tab.id, destino);
            await dormir(300);
            await esperarCarregar(tab.id);
            clicouAba = new RegExp(passo.rota, "i").test(await endereco().catch(() => "") ?? "");
          } catch {
            clicouAba = false;
          }
          if (!clicouAba) {
            await irPara(tab.id, pagina.url).catch(() => {
            });
            await dormir(300);
            await esperarCarregar(tab.id).catch(() => {
            });
            await esperarPronto(tab.id, pronto).catch(() => {
            });
          }
        }
      }
      if (!clicouAba) {
        if (!passo.abrir) {
          if (passo.avisarSe && clicadas.has(passo.avisarSe)) lidas.push({ url: pagina.url, titulo: pagina.titulo, aba, texto: "", lidaEm: agora(), problema: `Não consegui clicar na aba "${aba}", ${passo.falta ?? "as apostas encerradas não foram lidas (as pendentes não fecham)"}.${diag ? ` [diagnóstico: ${diag}]` : ""}` });
          continue;
        }
        if (passo.opcional) break;
        lidas.push({ url: pagina.url, titulo: pagina.titulo, aba, texto: "", lidaEm: agora(), problema: `Não achei o botão "${aba}" visível nesta página, essa parte não foi lida.` });
        break;
      }
      if (passo.abrir) {
        await esperarPronto(tab.id, null);
        if (!await rodarNaAba(tab.id, temJanela, [specJanela, passo.exigir ?? []])) {
          lidas.push({ url: pagina.url, titulo: pagina.titulo, aba, texto: "", lidaEm: agora(), problema: `Cliquei em "${aba}", mas não apareceu uma janela com esse título, parei aqui (nenhum outro clique).` });
          break;
        }
        janelaAberta = specJanela;
        continue;
      }
      clicou = true;
      clicadas.add(aba);
      if (passo.paginar && antesClique) {
        let est = antesClique;
        const jaMarcada = (antesClique.marcada ?? []).includes(aba);
        for (const fim = Date.now() + 8e3; !jaMarcada && est && est.lista === antesClique.lista && Date.now() < fim; ) {
          await dormir(300);
          est = await rodarNaAba(tab.id, estadoJanela, [janelaAberta]);
        }
        const mudou = est && est.lista !== antesClique.lista;
        const marcadas = est?.marcada ?? [];
        if (!mudou && (marcadas.length ? !marcadas.includes(aba) : primeiraAbaLida)) {
          lidas.push({ url: pagina.url, titulo: pagina.titulo, aba, texto: "", lidaEm: agora(), problema: `Cliquei em "${aba}", mas a lista não mudou, não li (podia ser a lista da aba anterior).` });
          continue;
        }
        if (est?.rotulo && !/^Page 1 of/i.test(est.rotulo)) {
          lidas.push({ url: pagina.url, titulo: pagina.titulo, aba, texto: "", lidaEm: agora(), problema: `"${aba}" abriu em ${est.rotulo}, não na página 1, não li.` });
          continue;
        }
      }
      const ok = await esperarPronto(tab.id, null);
      lidas.push(await lerComDetalhes(passo, { aba, ...instavel(ok), ...passo.soAmostra ? { soAmostra: true } : {} }));
      if (passo.abrirResolvidas) {
        fase("detalhes");
        await antesDeClicar();
        const { detalhesOT } = await chrome.storage.local.get("detalhesOT").catch(() => ({}));
        const prefixoOT = `${pagina.casaId ?? pagina.url}¦`;
        const r = await chrome.scripting.executeScript({ target: alvoDe(tab.id), func: abrirResolvidasOddsTurbo, args: [PROIBIDO.source, 20, 2500, 3e4, cacheDaCasa(detalhesOT, prefixoOT)] }).then(([x]) => x?.result ?? null).catch((e) => ({ detalhes: [], cartoes: 0, diag: `falhou: ${String(e?.message ?? e).slice(0, 100)}` }));
        const lida = lidas.at(-1);
        if (lida && r) {
          if (r.detalhes?.length) lida.texto = `${lida.texto ?? ""}

${MARCA_DETALHES_OT}

${r.detalhes.join("\n\n")}
`;
          lida.resolvidas = { abertas: r.detalhes?.length ?? 0, cartoes: Number(r.cartoes) || 0, diag: String(r.diag ?? "").slice(0, 280), ...r.doCache ? { doCache: r.doCache } : {} };
        }
        if (r && (r.novos?.length || r.usados?.length)) {
          const { detalhesOT: atual } = await chrome.storage.local.get("detalhesOT").catch(() => ({}));
          const pre = (l) => (Array.isArray(l) ? l : []).map((x) => typeof x === "string" ? prefixoOT + x : { ...x, k: prefixoOT + x.k });
          await chrome.storage.local.set({ detalhesOT: juntarCacheDetalhes(atual, pre(r.novos), pre(r.usados)) }).catch(() => {
          });
        }
      }
      if (passo.noDialogo) primeiraAbaLida = true;
      if (passo.maisAntigas) await definidoMaisAntigas(aba);
      for (let pg = 0; passo.paginar && janelaAberta && pg < 20; pg++) {
        const listaAntes = (await rodarNaAba(tab.id, estadoJanela, [janelaAberta]))?.lista;
        await antesDeClicar();
        const antes = await rodarNaAba(tab.id, proximaPagina, [PROIBIDO.source, janelaAberta]);
        if (!antes) break;
        let est = null;
        for (const fim = Date.now() + 8e3; Date.now() < fim; ) {
          await dormir(300);
          est = await rodarNaAba(tab.id, estadoJanela, [janelaAberta]);
          if (est && est.rotulo !== antes && est.lista !== listaAntes) break;
        }
        const agoraRot = est?.rotulo ?? null;
        const n0 = +(/(\d+) of/.exec(antes)?.[1] ?? NaN);
        const n1 = +(/(\d+) of/.exec(agoraRot ?? "")?.[1] ?? NaN);
        if (n1 !== n0 + 1 || est.lista === listaAntes) {
          lidas.push({ url: pagina.url, titulo: pagina.titulo, aba, texto: "", lidaEm: agora(), problema: `Cliquei na seta de página de "${aba}", mas não foi de ${antes} para a seguinte, parei (as outras páginas não foram lidas).` });
          break;
        }
        const okPg = await esperarPronto(tab.id, null);
        lidas.push(await lerComDetalhes(passo, { aba, pagina: agoraRot, ...instavel(okPg) }));
      }
      if (await endereco() !== inicio) {
        await irPara(tab.id, pagina.url);
        await dormir(300);
        await esperarCarregar(tab.id);
        await esperarPronto(tab.id, pronto);
      }
    }
    if (!clicou && !(semRepetir && abaAmostra)) lidas.push(await ler({ ...instavel(estavel), ...semRede && regra.redeMinimo ? { aviso: AVISO_TRANSACOES_NAO_CHEGARAM } : {} }));
    if (problemaLinhas) for (const l of lidas) l.aviso = [l.aviso, problemaLinhas].filter(Boolean).join(" | ");
  } catch (e) {
    const c = causaDoErro(e?.message);
    if (tab && quadroDaAba.has(tab.id) && /frame/i.test(String(e?.message ?? ""))) {
      semQuadro.add(new URL(pagina.url).hostname);
      c.tipo = "temporario";
    }
    lidas.push({ url: pagina.url, titulo: pagina.titulo, texto: "", lidaEm: agora(), problema: c.texto, causa: c.tipo });
  } finally {
    if (tab) {
      await soltarQuadro(tab.id);
      await chrome.tabs.remove(tab.id).catch(() => {
      });
    }
  }
  return lidas;
}
let filaTent = Promise.resolve();
function mudarTentativas(fn) {
  filaTent = filaTent.then(async () => {
    const { tentativas = {}, entrega = null } = await chrome.storage.local.get(["tentativas", "entrega"]);
    const nova = fn(tentativas, entrega);
    await chrome.storage.local.set(nova === void 0 ? { tentativas } : { tentativas, entrega: nova });
  }).catch(() => {
  });
  return filaTent;
}
const falhaEm = (t, casas, motivo, estados = ["lendo"]) => {
  for (const k of casas ?? []) if (estados.includes(t[k]?.estado)) t[k] = { estado: "falhou", motivo, em: Date.now() };
};
const LOTE = chrome.storage.local;
const sessaoLote = chrome.storage.session.get("sessaoLote").then(async ({ sessaoLote: marca }) => {
  if (marca) return;
  await LOTE.remove(["leituras", "resumoPainel"]);
  await chrome.storage.session.set({ sessaoLote: Date.now() });
}).catch(() => {
});
const checagem = sessaoLote.then(() => LOTE.get("leituras")).catch(() => ({})).then(({ leituras } = {}) => mudarTentativas((t, entrega) => {
  if (entrega?.estado === "lendo") {
    falhaEm(t, entrega.casas, "A leitura foi interrompida no meio (o navegador encerrou a extensão). Atualize de novo.");
    return { ...entrega, estado: "interrompida", em: Date.now() };
  }
  if (entrega?.estado === "esperando" && leituras?.lote !== entrega.lote) {
    falhaEm(t, entrega.casas, "A leitura não chegou à tela Meus dados (o navegador foi fechado antes). Atualize de novo.", ["lida"]);
    return { ...entrega, estado: "expirou", em: Date.now() };
  }
})).then(() => chrome.storage.session.get("progresso")).then(({ progresso } = {}) => progresso?.rodando && chrome.storage.session.set({ progresso: { ...progresso, rodando: false } })).catch(() => {
});
const esperasRecebi = /* @__PURE__ */ new Map();
function aguardarRecebi(lote, ms) {
  return new Promise((res) => {
    const t = setTimeout(() => {
      esperasRecebi.delete(lote);
      res(false);
    }, ms);
    esperasRecebi.set(lote, () => (clearTimeout(t), esperasRecebi.delete(lote), res(true)));
  });
}
const loteAindaPendente = (lote) => sessaoLote.then(() => LOTE.get("leituras")).then(({ leituras }) => leituras?.lote === lote, () => false);
async function entregarAoApp(appTabId, appUrl, lote) {
  let espera = aguardarRecebi(lote, 12e3);
  const viva = appTabId != null && await chrome.tabs.update(appTabId, { active: true }).then(() => true, () => false);
  if (viva) await avisarApp(appTabId, { tipo: "tem-leituras" });
  if (await espera) return true;
  if (!await loteAindaPendente(lote)) return true;
  espera = aguardarRecebi(lote, 25e3);
  const [t] = await chrome.tabs.query({ url: `${appUrl}/atualizar*` }).catch(() => []);
  if (t) {
    await chrome.tabs.update(t.id, { active: true }).catch(() => {
    });
    await chrome.tabs.reload(t.id).catch(() => {
    });
  }
  return espera;
}
async function abaDoApp(appUrl, ativar = true) {
  const meus = chrome.runtime.getURL("dados.html");
  const t = (await chrome.tabs.query({})).find((x) => x.url?.startsWith(meus));
  if (t) {
    if (ativar) await chrome.tabs.update(t.id, { active: true });
    return t.id;
  }
  const nova = await chrome.tabs.create({ url: meus, active: ativar });
  return nova.id;
}
const chaveCasa = (p) => p.casaId ?? `site:${new URL(p.url).hostname.replace(/^www\./, "")}`;
async function atualizarTudo(appTabIdPedido, { pular = [], roobetCompletas, soCasa = null, pelaJanela = false, noPainel = false, aoComecar, soPlanilhar = null } = {}) {
  if (rodando) return { ok: false, erro: "Já está atualizando." };
  if (provandoCasas) return { ok: false, erro: "O teste das casas sem aba está rodando: espere terminar." };
  rodando = true;
  parar = false;
  let casasDaVez = [];
  let paraEntregar = null;
  let appTabIdVez = null;
  let psAdiantado = null;
  let aoPendPs = () => {
  };
  const pendPsVez = new Promise((r) => aoPendPs = r);
  try {
    await checagem;
    const { appUrl, paginas: guardadas, opcoes, sites, semResultado } = await config();
    if (soPlanilhar && ehPerfilExtra(opcoes)) return { ok: false, erro: AVISO_PERFIL_EXTRA };
    if (!guardadas.length) return { ok: false, erro: 'Nenhuma página lembrada. Abra a página da casa e clique em "Adicionar esta página".' };
    const pn = await painel(appUrl);
    if (pn.erro && pn.status === 401) return { ok: false, erro: pn.erro };
    const semPainel = !!pn.erro;
    if (semPainel && opcoes.modoRapido !== false && !soCasa) return { ok: false, erro: `A extensão não respondeu (${String(pn.erro).slice(0, 120)}). Sem a lista das casas marcadas não li nenhuma casa, tente de novo em instantes.` };
    const paginas = semPainel ? limparDuplicadas(guardadas) : vincularPaginas(limparDuplicadas(guardadas), pn.casas, sites);
    if (!semPainel && JSON.stringify(paginas) !== JSON.stringify(guardadas)) await chrome.storage.local.set({ paginas });
    if (soPlanilhar && semPainel) return { ok: false, erro: pn.erro || "A extensão não respondeu: sem as suas casas o planilhador não roda." };
    const escolha = soPlanilhar ? { ler: paginasParaPlanilhar(escolherPaginas(paginas, pn.casas).ler, pn.casas), pular: [] } : semPainel ? { ler: soCasa ? paginas.filter((p) => p.casaId === soCasa) : paginas, pular: opcoes.lerComErro ? [] : semResultado } : escolherPaginas(paginas, pn.casas, { soCasa, pularErro: opcoes.lerComErro ? [] : semResultado });
    if (!escolha.ler.length) return { ok: false, erro: soPlanilhar ? faltaParaPlanilhar(paginas, pn.casas) : soCasa ? "Esta casa não tem página lembrada." : "Nenhuma casa marcada para o Atualizar tudo." };
    if (soPlanilhar) noPainel = true;
    const appTabId = noPainel ? null : appTabIdPedido ?? await abaDoApp(appUrl, !pelaJanela);
    appTabIdVez = appTabId;
    const { ler, puladas } = planejarLeitura(escolha.ler, pelaJanela ? escolha.pular : pular);
    const comProstake = (opcoes.prostake === true || !!soPlanilhar) && !soCasa && !ehPerfilExtra(opcoes);
    const urlProstake = urlProstakeDe(opcoes);
    await garantirEscuta(comProstake ? [...ler, { url: urlProstake }] : ler);
    if (pelaJanela && !ler.length) return { ok: false, erro: `Nada para ler: ${puladas.length} página(s) pulada(s) (${[...new Set(puladas.map((p) => p.motivo))].join("; ")}). Ligue "Ler casas com erro" nas Configurações para ler mesmo assim.` };
    cauteloso = opcoes.cauteloso !== false;
    rapidoVez = opcoes.modoRapido !== false;
    const concorrencia = Math.min(5, Math.max(1, Math.round(Number(opcoes.concorrencia) || CONCORRENCIA)));
    let completas = roobetCompletas === null ? null : Array.isArray(roobetCompletas) ? roobetCompletas : void 0;
    let stakeAlvo;
    const ctx = { saldosApp: Object.fromEntries((pn.casas ?? []).filter((c) => c?.id && typeof c.saldoAtual === "number").map((c) => [c.id, c.saldoAtual])), emJogoApp: Object.fromEntries((pn.casas ?? []).filter((c) => c?.id).map((c) => [c.id, Number(c.emApostas) || 0])), soApostas: !!soPlanilhar, urlsDaVez: ler.map((p) => p.url), botao: soPlanilhar?.botao ?? null, direta: opcoes.leituraDireta !== false, casasQuadro: rapidoVez && opcoes.casasSemAba === true && !!chrome.offscreen?.createDocument, txSemAba: opcoes.atualizarSemAba !== false, duelTxQuadro: opcoes.duelTxQuadro === true, desdePlanilhar: desdePlanilhar(opcoes.planilharDesde), pendenteStake: async () => {
      if (!soPlanilhar || !psAdiantado) return null;
      const l = await Promise.race([pendPsVez, dormir(18e4).then(() => null)]);
      return pendenteStakeMaisAntiga(l, pn.casas);
    }, stakeAlvo: async () => {
      if (stakeAlvo === void 0) stakeAlvo = await fetch(`${appUrl}/api/leituras/stake`, { credentials: "include" }).then((r) => r.ok ? r.json() : null).then((j) => alvoDefinido(j)).catch(() => null);
      return stakeAlvo;
    }, completas: async () => {
      if (completas === void 0) {
        completas = await fetch(`${appUrl}/api/leituras/roobet`, { credentials: "include" }).then((r) => r.ok ? r.json() : null).then((j) => Array.isArray(j?.chaves) ? j.chaves.filter((c) => typeof c === "string") : null).catch(() => null);
      }
      return completas;
    } };
    if (rapidoVez && ler.some((p) => /(^|\.)stake\./i.test(new URL(p.url).hostname))) ctx.stakeAlvo().catch(() => {
    });
    const { tempos: anteriores = {} } = await chrome.storage.local.get("tempos");
    const comeco = Date.now();
    const resultados = new Array(ler.length).fill([]);
    const tempos = new Array(ler.length).fill(0);
    const atuais = /* @__PURE__ */ new Map();
    let proxima = 0;
    let feitas = 0;
    const previsto = (i) => i < 0 ? PROSTAKE_ESPERA : anteriores[ler[i].url] ?? ESTIMATIVA_PADRAO;
    const restante = () => {
      let ms = 0;
      for (let i = 0; i < ler.length; i++) if (!tempos[i]) ms += previsto(i);
      for (const [i, a] of atuais) ms -= Math.min(Date.now() - a.inicio, previsto(i));
      return Math.max(1, Math.round(ms / Math.min(concorrencia, Math.max(1, ler.length - feitas)) / 1e3));
    };
    const porCasa = {};
    for (const p of ler) {
      const k = chaveCasa(p);
      porCasa[k] ??= { estado: "fila", rotulo: "", total: 0, feitas: 0 };
      porCasa[k].total++;
    }
    casasDaVez = soPlanilhar ? [] : Object.keys(porCasa);
    if (!soPlanilhar) await mudarTentativas((t) => {
      for (const k of casasDaVez) t[k] = { estado: "lendo", em: Date.now() };
      return { estado: "lendo", casas: casasDaVez, em: Date.now() };
    });
    aoComecar?.();
    const gravarProgresso = (fim = false) => chrome.storage.session.set({ progresso: { rodando: !fim, parando: parar, feitas, total: ler.length, porCasa, soCasa, botao: soPlanilhar ? ["corrigir", "conferir"].includes(soPlanilhar.botao) ? soPlanilhar.botao : "planilhar" : soCasa ? "casa" : "atualizar" } }).catch(() => {
    });
    const avisar = () => {
      gravarProgresso();
      return avisarApp(appTabId, { tipo: "progresso", feito: feitas, total: ler.length, atual: [...atuais.values()].map((a) => a.rotulo).join(" · "), restanteSeg: restante(), decorridoSeg: Math.round((Date.now() - comeco) / 1e3), calma: true });
    };
    const relogio = setInterval(avisar, 1e3);
    const lerPs = async () => {
      const t0ps = Date.now();
      let ps;
      let rapidoFalhou = null;
      try {
        ps = null;
        if (soPlanilhar && rapidoVez) {
          try {
            ps = await lerProstakeRapido(urlProstake, desdePlanilhar(opcoes.planilharDesde), aoPendPs);
          } catch (e) {
            ps = null;
            rapidoFalhou = String(e?.message ?? e).slice(0, 150);
          }
        }
        let inteiroFalhou = null;
        if (!ps && !soPlanilhar && rapidoVez && opcoes.atualizarSemAba !== false) {
          try {
            ps = await lerProstakeInteiroQuadro(urlProstake, appUrl);
          } catch (e) {
            ps = null;
            inteiroFalhou = String(e?.message ?? e).slice(0, 150);
          }
        }
        if (!ps) ps = await lerProstake(urlProstake, appUrl);
        if (rapidoFalhou) ps.diag = { ...ps.diag ?? {}, rapidoFalhou };
        if (inteiroFalhou) ps.diag = { ...ps.diag ?? {}, inteiroFalhou };
      } catch (e) {
        ps = { url: urlProstake, fonte: "prostake", texto: "", problema: `ProStake: ${String(e?.message ?? e).slice(0, 150)}`, lidaEm: (/* @__PURE__ */ new Date()).toISOString() };
      }
      ps.diag = { ...ps.diag ?? {}, etapaMs: Date.now() - t0ps, ...psAdiantado ? { emParalelo: true } : {} };
      aoPendPs(ps.problema ? null : pendentesDaLeitura([ps]));
      return ps;
    };
    let psMs = null;
    let psNome = "ler ProStake";
    if (rapidoVez && comProstake && !parar) {
      psAdiantado = Promise.resolve().then(lerPs);
      psAdiantado.catch(() => {
      });
    }
    const vaiAoQuadro = (p) => ctx.casasQuadro && !provandoQuadro && (casaDoQuadro(p.url) === "duel-tx" ? ctx.direta && !ctx.soApostas && ctx.txSemAba && ctx.duelTxQuadro : casaDoQuadro(p.url) === "duel" ? ctx.direta : casaDoQuadro(p.url) === "1win" && ctx.soApostas);
    const paraQuadro = ler.filter(vaiAoQuadro);
    const hostsQuadro = paraQuadro.length ? await prepararQuadroCasas(paraQuadro) : null;
    const chavesQuadro = [];
    const ordem = ordemDeComeco(ler, anteriores, ESTIMATIVA_PADRAO);
    const fasesPorPagina = [];
    const trabalhador = async () => {
      while (proxima < ler.length && !parar) {
        const i = ordem[proxima++];
        const p = ler[i];
        const k = chaveCasa(p);
        const t0 = Date.now();
        atuais.set(i, { rotulo: nomeDe(p), inicio: t0 });
        Object.assign(porCasa[k], { estado: "lendo", rotulo: nomeDe(p) });
        avisar();
        const marcas = [{ nome: "abrir", t: t0 }];
        const fase = (nome) => marcas.push({ nome: String(nome).slice(0, 36), t: Date.now() });
        const aoMudar = (rotulo) => {
          atuais.set(i, { rotulo, inicio: t0 });
          porCasa[k].rotulo = rotulo;
          fase(nomeDaFase(rotulo));
        };
        let lidas2 = null;
        if (hostsQuadro?.has(new URL(p.url).hostname) && vaiAoQuadro(p)) {
          const chave = `l${i}`;
          chavesQuadro.push(chave);
          const dq = {};
          aoMudar(`${nomeDe(p)}: quadro invisível`);
          lidas2 = await lerCasaNoQuadro(p, chave, dq);
          if (!lidas2 && parar) lidas2 = [{ url: p.url, titulo: p.titulo, texto: "", problema: "Leitura parada pela janela da extensão (não lida).", lidaEm: (/* @__PURE__ */ new Date()).toISOString() }];
          if (!lidas2) {
            aoMudar(`${nomeDe(p)}: pela aba (quadro: ${dq.motivo})`);
            lidas2 = await lerUmaPagina(p, aoMudar, ctx, fase);
            for (const l of lidas2) l.aviso = [l.aviso, `quadro invisível falhou (${dq.motivo}); lida pela aba`].filter(Boolean).join(" | ");
          }
        }
        if (!lidas2) lidas2 = await lerUmaPagina(p, aoMudar, ctx, fase);
        for (let r = 0; r < ESPERAS_REPETIR.length && !parar && repetirLeitura(lidas2); r++) {
          aoMudar(`${nomeDe(p)}: o navegador estava ocupado, tentando de novo (${r + 2}ª vez)`);
          await dormir(ESPERAS_REPETIR[r]);
          lidas2 = await lerUmaPagina(p, aoMudar, ctx, fase);
          if (!repetirLeitura(lidas2)) for (const l of lidas2) l.aviso = [l.aviso, `lida na ${r + 2}ª tentativa (antes: navegador ocupado)`].filter(Boolean).join(" | ");
        }
        const motivos = [];
        for (let r = 0; r < ESPERAS_REPETIR.length && !parar; r++) {
          const m = motivoRepetir(lidas2, r === 0 ? paginaNaoLida : () => false);
          if (!m) break;
          motivos.push(m);
          aoMudar(`${nomeDe(p)}: ${m}, lendo de novo (${r + 2}ª vez)`);
          await dormir(ESPERAS_REPETIR[r]);
          if (parar) break;
          const novas = await lerUmaPagina(p, aoMudar, ctx, fase);
          const vazias = (ls) => ls.filter((l) => !l.soAmostra && !l.texto).length;
          if (vazias(novas) <= vazias(lidas2)) lidas2 = novas;
        }
        if (!parar && p.casaId && ctx.emJogoApp?.[p.casaId] > 0 && lidas2.some(listaVaziaNaPagina)) {
          aoMudar(`${nomeDe(p)}: nenhuma aposta aberta, conferindo de novo`);
          await dormir(6e3);
          lidas2 = confirmarListaVazia(lidas2, await lerUmaPagina(p, aoMudar, ctx, fase).catch(() => []), listaVaziaNaPagina);
        }
        if (motivos.length && !parar) {
          const ainda = motivoRepetir(lidas2, paginaNaoLida);
          const nota = ainda ? `falhou ${motivos.length + 1} vezes (${ainda})` : `lida na ${motivos.length + 1}ª tentativa (antes: ${motivos[0]})`;
          for (const l of lidas2) l.aviso = [l.aviso, nota].filter(Boolean).join(" | ");
        }
        resultados[i] = p.casaId ? lidas2.map((l) => ({ ...l, casaId: p.casaId })) : lidas2;
        tempos[i] = Math.max(1, Date.now() - t0);
        fasesPorPagina.push({ pagina: nomeDe(p), fases: marcas.map((m, j) => ({ nome: m.nome, ms: (marcas[j + 1]?.t ?? Date.now()) - m.t })) });
        atuais.delete(i);
        feitas++;
        const c = porCasa[k];
        c.feitas++;
        const vazia = lidas2.find((l) => !l.texto && !l.soAmostra);
        if (vazia || !lidas2.length) c.erro = vazia?.problema ?? "Página vazia.";
        if (c.feitas >= c.total) {
          Object.assign(c, { estado: c.erro ? "erro" : "pronta", rotulo: "" });
          if (!soPlanilhar) mudarTentativas((t) => {
            t[k] = c.erro ? { estado: "falhou", motivo: c.erro, em: Date.now() } : { estado: "lida", em: Date.now() };
          });
        }
        avisar();
      }
    };
    try {
      await Promise.all(Array.from({ length: Math.min(concorrencia, ler.length) }, trabalhador));
    } finally {
      clearInterval(relogio);
      if (hostsQuadro?.size) await encerrarQuadroCasas(chavesQuadro);
    }
    const lidas = resultados.flat();
    if (!soPlanilhar) await chrome.storage.local.set({ tempos: { ...anteriores, ...Object.fromEntries(ler.map((p, i) => [p.url, tempos[i]])) } });
    if (!soPlanilhar) {
      const { statusCasas = {} } = await chrome.storage.local.get("statusCasas");
      for (const [k, c] of Object.entries(porCasa)) if (c.feitas) statusCasas[k] = { em: Date.now(), ok: !c.erro, aviso: c.erro };
      await chrome.storage.local.set({ statusCasas });
    }
    const naoLidas = parar ? ordem.slice(proxima).map((i) => ler[i]).map((p) => ({ url: p.url, nome: nomeDe(p), motivo: "parado pela janela da extensão" })) : [];
    const lote = crypto.randomUUID();
    const leituras = { lote, criadoEm: Date.now(), paginas: lidas, totalMs: Date.now() - comeco, tempos: ler.map((p, i) => ({ url: p.url, nome: nomeDe(p), ms: tempos[i] })).filter((t) => t.ms).sort((a, b) => b.ms - a.ms), puladas: [...puladas.map((p) => ({ url: p.url, nome: nomeDe(p), motivo: p.motivo })), ...naoLidas], prostake: comProstake && !parar ? "lendo" : opcoes.prostake === true ? "nao-lido" : "desligado", ...soPlanilhar ? { planilhador: soPlanilhar.id, botao: soPlanilhar.botao } : {}, ...soPlanilhar && !semPainel ? { faltaPlanilhar: faltaParcialPlanilhar(paginas, pn.casas, escolha.ler) } : {}, rapido: rapidoVez };
    const guardarLote = (l) => LOTE.set(soPlanilhar ? { resumoPlanilhador: l } : noPainel ? { resumoPainel: l } : { leituras: l });
    const guardarCasas = async () => {
      try {
        await guardarLote(leituras);
      } catch (e) {
        const mb = (JSON.stringify(leituras).length / 1e6).toFixed(1);
        throw new Error(`a leitura das casas (${mb} MB) não coube na memória da extensão: ${String(e?.message ?? e).slice(0, 120)}`);
      }
    };
    const casasProntas = async () => {
      if (!soPlanilhar) await mudarTentativas((t) => {
        for (const [k, c] of Object.entries(porCasa)) if (t[k]?.estado === "lendo") t[k] = c.feitas ? { estado: "lida", em: Date.now() } : { estado: "falhou", motivo: "Não foi lida (a leitura parou antes desta casa).", em: Date.now() };
        return { estado: noPainel ? "no-painel" : "esperando", lote, casas: casasDaVez, em: Date.now() };
      });
      await gravarProgresso(true);
    };
    if (noPainel) {
      await guardarCasas();
      await casasProntas();
    }
    let psLido = null;
    if (leituras.prostake === "lendo") {
      const ps = psLido = await (psAdiantado ?? lerPs());
      psMs = ps?.diag?.etapaMs ?? null;
      psNome = `ler ProStake${psAdiantado ? " (junto)" : ""}${ps?.diag?.canal ? ` ${ps.diag.canal}` : ""}${ps?.diag?.quadroFalhou ? ` [quadro: ${ps.diag.quadroFalhou}]` : ""}`.slice(0, 80);
      try {
        await guardarLote({ ...leituras, paginas: [...lidas, ps], prostake: "lido" });
      } catch (e) {
        const mb = (JSON.stringify(ps).length / 1e6).toFixed(1);
        const aviso = { url: ps.url, fonte: "prostake", texto: "", diag: ps.diag, problema: `a leitura do ProStake (${mb} MB) não coube na memória da extensão: ${String(e?.message ?? e).slice(0, 120)}`, lidaEm: ps.lidaEm };
        await guardarLote({ ...leituras, paginas: [...lidas, aviso], prostake: "lido" }).catch((e2) => soPlanilhar ? guardarErroPlan(soPlanilhar.id, `a leitura não coube na memória da extensão: ${String(e2?.message ?? e2).slice(0, 120)}`) : noPainel ? void 0 : guardarCasas());
      }
    } else if (!noPainel) await guardarCasas();
    await guardarNoDiario({ paginas: lidas, casas: semPainel ? [] : pn.casas, sites, opcoes, ps: psLido });
    if (!noPainel) await casasProntas();
    paraEntregar = noPainel ? null : { appTabId, appUrl, lote };
    enviarTempos(appUrl, { rapido: rapidoVez, botao: soPlanilhar ? ["corrigir", "conferir"].includes(soPlanilhar.botao) ? soPlanilhar.botao : "planilhar" : soCasa ? "casa" : "atualizar", totalMs: Date.now() - comeco, etapas: [{ nome: "ler casas", ms: leituras.totalMs }, ...leituras.tempos.map((t) => ({ nome: String(t.nome ?? "?"), ms: t.ms })), ...psMs != null ? [{ nome: psNome, ms: psMs }] : [], ...etapasAcessoAba(lidas), ...etapasDasFases(fasesPorPagina, Math.max(0, 60 - 1 - leituras.tempos.length - (psMs != null ? 1 : 0) - etapasAcessoAba(lidas).length))] });
    atualizarIcone().catch(() => {
    });
    return { ok: true, lidas: lidas.length };
  } catch (e) {
    await mudarTentativas((t, entrega) => {
      falhaEm(t, casasDaVez, `Erro na extensão: ${String(e?.message ?? e).slice(0, 200)}`, ["lendo", "lida"]);
      return casasDaVez.length ? { ...entrega ?? {}, estado: "interrompida", casas: casasDaVez, em: Date.now() } : void 0;
    });
    await avisarApp(appTabIdVez, { tipo: "erro", erro: `A leitura parou com erro: ${String(e?.message ?? e).slice(0, 200)}` });
    throw e;
  } finally {
    if (psAdiantado) await Promise.race([psAdiantado.catch(() => {
    }), dormir(6e4)]);
    rodando = false;
    parar = false;
    await fecharJanelaFundo().catch(() => {
    });
    const { progresso } = await chrome.storage.session.get("progresso").catch(() => ({}));
    if (progresso?.rodando) await chrome.storage.session.set({ progresso: { ...progresso, rodando: false } }).catch(() => {
    });
    if (paraEntregar) entregarAoApp(paraEntregar.appTabId, paraEntregar.appUrl, paraEntregar.lote).catch(() => {
    });
  }
}
async function motorVelho() {
  if (rodando || psOcupado() || provandoCasas) return null;
  const { acao, nova } = await trocarVersao({ clique: true }).catch(() => ({ acao: "nada" }));
  if (acao === "nada") return null;
  return acao === "recarregar" ? `Trocando para a ${nova}: aperte F5 e clique de novo.` : `${textoVersaoNova(nova)} Clique no ícone da extensão e em "Recarregar agora".`;
}
chrome.storage.local.get("avisarRecarga").then(async ({ avisarRecarga } = {}) => {
  if (!avisarRecarga) return;
  await chrome.storage.local.remove("avisarRecarga");
  if (chrome.runtime.getManifest().version === avisarRecarga) chrome.notifications.create("recarregou", { type: "basic", iconUrl: "icones/icone-128.png", title: "Extensão atualizada", message: `Agora é a ${avisarRecarga}. Pode clicar em Atualizar.` });
}).catch(() => {
});
const amostrasAuto = /* @__PURE__ */ new Set();
chrome.runtime.onMessage.addListener((msg, sender, responder) => {
  if (sender.id !== chrome.runtime.id) return;
  if (msg?.tipo === "iniciar") {
    const pular = Array.isArray(msg.pular) ? msg.pular.filter((u) => typeof u === "string").slice(0, 100) : [];
    const rc = "roobetCompletas" in msg ? Array.isArray(msg.roobetCompletas) ? msg.roobetCompletas.filter((c) => typeof c === "string" && c.length <= 40).slice(0, 5e3) : null : void 0;
    const soCasa = typeof msg.soCasa === "string" && msg.soCasa.length <= 64 ? msg.soCasa : null;
    let respondeu = false;
    const responda = (r) => {
      if (!respondeu) respondeu = true, responder(r);
    };
    const comecar = () => atualizarTudo(sender.tab?.id, { pular, roobetCompletas: rc, soCasa, pelaJanela: !sender.tab, noPainel: (!sender.tab || !!sender.url?.startsWith(chrome.runtime.getURL("popup.html"))) && msg.noPainel === true, aoComecar: () => responda({ ok: true, iniciado: true }) }).then(responda, (e) => responda({ ok: false, erro: String(e?.message ?? e) }));
    motorVelho().then((erro) => erro ? responda({ ok: false, erro }) : comecar());
    return true;
  }
  if (msg?.tipo === "planilhador-iniciar" && ["planilhar", "corrigir", "conferir"].includes(msg.botao)) {
    if (msg.doApp === true) {
      const abriu = chrome.sidePanel && sender.tab?.windowId != null ? chrome.sidePanel.open({ windowId: sender.tab.windowId }).then(() => true, () => false) : Promise.resolve(false);
      const r0 = responder;
      responder = (r) => void abriu.then((painel2) => r0({ ...r, painel: painel2 }));
    }
    let pedidoVez = null;
    (async () => {
      if (rodando) return responder({ ok: false, erro: "Já está lendo: espere terminar." });
      const velho = await motorVelho();
      if (velho) return responder({ ok: false, erro: velho });
      if (provandoCasas) return responder({ ok: false, erro: "O teste das casas sem aba está rodando: espere terminar." });
      const pedido = { botao: msg.botao, id: crypto.randomUUID(), em: Date.now() };
      pedidoVez = pedido;
      await chrome.storage.session.set({ planilhadorPedido: pedido });
      const { resumoPainel } = await sessaoLote.then(() => LOTE.get("resumoPainel"));
      const { appUrl, paginas, opcoes } = await config();
      const pn = await painel(appUrl);
      const cobre = pn.erro ? false : atualizarCobreBotao({ botao: pedido.botao, paginas: resumoPainel?.paginas, casas: pn.casas, desdePlanilhar: desdePlanilhar(opcoes.planilharDesde) });
      const precisa = pn.erro ? [] : [...new Set(paginasParaPlanilhar(escolherPaginas(paginas, pn.casas).ler, pn.casas).map((p) => p.casaId))];
      const lidas = new Set((resumoPainel?.paginas ?? []).map((p) => p?.casaId).filter(Boolean));
      if (!rodando && !pn.erro && cobre && serveAoPlanilhador(resumoPainel) && precisa.every((c) => lidas.has(c))) {
        await LOTE.set({ resumoPlanilhador: { ...resumoPainel, planilhador: pedido.id, botao: pedido.botao, reaproveitada: true } });
        return responder({ ok: true, reaproveitada: true });
      }
      let respondeu = false;
      const responda = (r) => {
        if (!respondeu) respondeu = true, responder(r);
      };
      const falhou = (erro) => (guardarErroPlan(pedido.id, erro), responda({ ok: false, erro }));
      atualizarTudo(null, { soPlanilhar: pedido, aoComecar: () => responda({ ok: true, iniciado: true }) }).then((r) => r && r.ok === false ? falhou(r.erro) : responda(r), (e) => falhou(String(e?.message ?? e)));
    })().catch((e) => {
      if (pedidoVez) guardarErroPlan(pedidoVez.id, String(e?.message ?? e));
      responder({ ok: false, erro: String(e?.message ?? e) });
    });
    return true;
  }
  const doPainelLateral = !!sender.url?.startsWith(chrome.runtime.getURL("painel.html"));
  const doGrupo = false;
  if (msg?.tipo === "prostake-ler" && doPainelLateral && msg.rapido === true) {
    usandoPs++;
    config().then(async ({ appUrl, opcoes, paginas }) => {
      await garantirEscuta([...paginas, { url: urlProstakeDe(opcoes) }]);
      try {
        return await lerProstakeRapido(urlProstakeDe(opcoes), desdePlanilhar(opcoes.planilharDesde));
      } catch (e) {
        const ps = await lerProstake(urlProstakeDe(opcoes), appUrl);
        return { ...ps, diag: { ...ps.diag ?? {}, rapidoFalhou: String(e?.message ?? e).slice(0, 150) } };
      }
    }).then(responder, (e) => responder({ fonte: "prostake", texto: "", problema: String(e?.message ?? e).slice(0, 200) })).finally(() => usandoPs = Math.max(0, usandoPs - 1));
    return true;
  }
  if (msg?.tipo === "prostake-conferir" && doPainelLateral) {
    if (!(typeof msg.desde === "string" && !Number.isNaN(Date.parse(msg.desde)) && Array.isArray(msg.ids) && msg.ids.length <= 2e3 && msg.ids.every((i) => /^[A-Za-z0-9-]{1,64}$/.test(String(i))))) return void responder({ erro: "pedido de conferência inválido (ids ou data)" });
    usandoPs++;
    config().then(({ opcoes }) => conferirProstakeRapido(urlProstakeDe(opcoes), new Date(msg.desde).toISOString(), msg.ids.map(String))).then((r) => (gravadasNoDiario(r), r)).then(responder, (e) => responder({ erro: String(e?.message ?? e).slice(0, 200) })).finally(() => usandoPs = Math.max(0, usandoPs - 1));
    return true;
  }
  if (msg?.tipo === "prova-quadro" && sender.url?.startsWith(chrome.runtime.getURL("popup.html"))) {
    config().then(({ opcoes }) => provaQuadroProstake(urlProstakeDe(opcoes))).then(responder, (e) => responder({ ok: false, texto: String(e?.message ?? e).slice(0, 200) }));
    return true;
  }
  if (msg?.tipo === "prova-casas" && sender.url?.startsWith(chrome.runtime.getURL("popup.html"))) {
    provaQuadroCasas().then(responder, (e) => responder({ ok: false, texto: String(e?.message ?? e).slice(0, 200) }));
    return true;
  }
  if (msg?.tipo === "prostake-fim" && (doPainelLateral || doGrupo)) {
    if (psOcupado()) return void (chrome.alarms.create("fechar-prostake", { delayInMinutes: 1 }), responder(false));
    fecharAbaProstake().finally(() => responder(true));
    return true;
  }
  if (msg?.tipo === "prostake-ler" && doPainelLateral) {
    usandoPs++;
    config().then(async ({ appUrl, opcoes, paginas }) => (rapidoVez = opcoes.modoRapido !== false, await garantirEscuta([...paginas, { url: urlProstakeDe(opcoes) }]), lerProstake(urlProstakeDe(opcoes), appUrl))).then(responder, (e) => responder({ fonte: "prostake", texto: "", problema: String(e?.message ?? e).slice(0, 200) })).finally(() => usandoPs = Math.max(0, usandoPs - 1));
    return true;
  }
  if (msg?.tipo === "prostake-gravar" && doPainelLateral && Array.isArray(msg.itens) && msg.itens.some((i) => i?.tipo === "corrigir-grupo" || i?.tipo === "excluir-grupo")) return void responder({ erro: "item inválido" });
  if (msg?.tipo === "prostake-gravar" && doPainelLateral && Array.isArray(msg.itens) && msg.itens.some((i) => /-conferir$/.test(String(i?.tipo)))) {
    const conf = msg.itens.filter((i) => /-conferir$/.test(String(i?.tipo)));
    const ok = conf.length === msg.itens.length && conf.length <= 50 && conf.every((i) => ["corrigir-conferir", "excluir-conferir"].includes(i.tipo) && typeof i.id === "string" && typeof i.bankrollId === "string" && typeof i.trava === "string" && (i.travaLucro === void 0 || typeof i.travaLucro === "number" && Number.isFinite(i.travaLucro))) && new Set(conf.map((i) => i.id)).size === conf.length;
    if (!ok) return void responder({ erro: "lista do Conferir inválida (nada foi gravado)" });
  }
  if (msg?.tipo === "prostake-gravar" && doPainelLateral && Array.isArray(msg.itens) && msg.itens.length && msg.itens.length <= 200) {
    if (gravandoProstake) {
      responder({ erro: "já está gravando no ProStake (outro Gravar em andamento)" });
      return;
    }
    if (provandoCasas) return void responder({ erro: "o teste das casas sem aba está rodando: espere terminar (nada foi gravado)" });
    gravandoProstake = true;
    config().then(async ({ opcoes, paginas }) => {
      await garantirEscuta([...paginas, { url: urlProstakeDe(opcoes) }]);
      if (msg.rapido !== true) return gravarNoProstake(urlProstakeDe(opcoes), msg.itens);
      const canal = await canalPs(urlProstakeDe(opcoes));
      const r = await canal.chamar({ tipo: "gravar", itens: msg.itens, paralelo: msg.itens.length > 1 ? 4 : 1 });
      return r && typeof r === "object" ? r : { erro: "A página do ProStake não respondeu ao gravar: confira no ProStake o que entrou." };
    }).then(responder, (e) => responder({ erro: String(e?.message ?? e).slice(0, 200) })).finally(() => gravandoProstake = false);
    return true;
  }
  if (msg?.tipo === "parar") {
    if (rodando) parar = true;
    responder(rodando);
    return;
  }
  if (msg?.tipo === "restaurarConfig") {
    restaurarConfig().then(responder, () => responder({ feito: false }));
    return true;
  }
  if (msg?.tipo === "guardarConfig") {
    guardarConfigNoApp().then(() => responder(true), () => responder(false));
    return true;
  }
  if (msg?.tipo === "planilhador-vivo") {
    responder({ rodando });
    return;
  }
  if (msg?.tipo === "painel") {
    config().then(({ appUrl }) => painel(appUrl)).then(responder);
    return true;
  }
  if (msg?.tipo === "icone") {
    atualizarIcone().finally(() => responder(true));
    return true;
  }
  if (msg?.tipo === "status-casas" && (sender.tab || sender.url?.startsWith(chrome.runtime.getURL("painel.html")))) {
    (async () => {
      const { statusCasas = {} } = await chrome.storage.local.get("statusCasas");
      const novos = msg.casas && typeof msg.casas === "object" ? msg.casas : {};
      for (const [k, v] of Object.entries(novos).slice(0, 200)) if (k.length <= 120 && v && typeof v.ok === "boolean") statusCasas[k] = { em: Date.now(), ok: v.ok, aviso: typeof v.aviso === "string" ? v.aviso.slice(0, 300) : void 0 };
      const loteMsg = typeof msg.lote === "string" ? msg.lote : null;
      await mudarTentativas((t, entrega) => {
        if (entrega?.estado === "lendo" || loteMsg && entrega?.lote && loteMsg !== entrega.lote) return;
        const chaves = Object.keys(t);
        if (chaves.length > 300) for (const k of chaves.sort((a, b) => (t[a]?.em ?? 0) - (t[b]?.em ?? 0)).slice(0, chaves.length - 300)) delete t[k];
        for (const [k, v] of Object.entries(novos).slice(0, 200)) {
          if (k.length > 120 || !v || typeof v.ok !== "boolean") continue;
          const estado = ["ok", "falhou", "confirmar"].includes(v.estado) ? v.estado : v.ok ? "ok" : "falhou";
          const motivo = typeof v.motivo === "string" ? v.motivo.slice(0, 300) : typeof v.aviso === "string" ? v.aviso.slice(0, 300) : void 0;
          t[k] = { estado, motivo, em: Date.now() };
        }
      });
      const semResultado = Array.isArray(msg.semResultado) ? msg.semResultado.filter((u) => typeof u === "string" && u.length <= 2e3).slice(0, 100) : void 0;
      await chrome.storage.local.set(semResultado ? { statusCasas, semResultado } : { statusCasas });
      responder(true);
    })();
    return true;
  }
  if (msg?.tipo === "pegar-leituras") {
    sessaoLote.then(() => LOTE.get("leituras")).then(({ leituras }) => {
      if (leituras && !(Date.now() - (leituras.criadoEm ?? 0) < VALIDADE_LOTE)) {
        LOTE.remove("leituras");
        mudarTentativas((t, entrega) => {
          if (entrega?.lote !== leituras.lote) return;
          falhaEm(t, entrega.casas, "A leitura não chegou à tela Meus dados em 15 min e foi descartada (saldo velho não é gravado). Atualize de novo.", ["lida"]);
          return { ...entrega, estado: "expirou", em: Date.now() };
        });
        return responder(null);
      }
      responder(leituras ?? null);
    });
    return true;
  }
  if (msg?.tipo === "amostra-auto") {
    responder(false);
    return false;
  }
  if (false) {
    const chave = `${msg.lote}|${msg.host}`;
    if (amostrasAuto.has(chave) || typeof msg.texto !== "string" || !/^amostra-casa-[a-z0-9._-]+\.txt$/i.test(msg.nome ?? "")) {
      responder(false);
      return false;
    }
    amostrasAuto.add(chave);
    const LIM = 5e5;
    const texto = msg.texto.length > LIM ? `${msg.texto.slice(0, LIM)}

----- (amostra cortada: passou de ${LIM} caracteres) -----
` : msg.texto;
    const baixar = () => chrome.downloads.download({ url: `data:text/plain;charset=utf-8,${encodeURIComponent(texto)}`, filename: msg.nome, conflictAction: "uniquify", saveAs: false }).then(() => responder(true), () => {
      amostrasAuto.delete(chave);
      responder(false);
    });
    config().then(({ appUrl }) => fetch(`${appUrl}/api/extensao/amostras`, { method: "POST", credentials: "include", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ host: String(msg.host ?? ""), texto: msg.texto }), signal: AbortSignal.timeout(2e4) })).then((r) => r.ok ? responder(true) : baixar(), baixar);
    return true;
  }
  if (msg?.tipo === "grupo-diagnostico") {
    if (!sender.url?.startsWith(chrome.runtime.getURL("grupo.html"))) return void responder({ erro: "só a página do grupo envia o diagnóstico" });
    const corpo = JSON.stringify({ tipo: "corrigir-grupo", dados: msg.dados ?? null });
    if (corpo.length > 2e6) return void responder({ erro: "diagnóstico grande demais (mais de 2 MB)" });
    config().then(({ appUrl }) => fetch(`${appUrl}/api/extensao/diagnosticos`, { method: "POST", credentials: "include", headers: { "Content-Type": "application/json" }, body: corpo, signal: AbortSignal.timeout(2e4) })).then(async (r) => r.ok ? responder({ ok: true, ...await r.json().catch(() => ({})) }) : responder({ erro: r.status === 401 ? "a extensão pediu login (entre na extensão neste navegador)" : `a extensão respondeu ${r.status}` })).catch((e) => responder({ erro: `a extensão não respondeu (${String(e?.message ?? e).slice(0, 80)})` }));
    return true;
  }
  if (msg?.tipo === "abrir-resumo") {
    const doPainel = sender.url?.startsWith(chrome.runtime.getURL("painel.html"));
    (doPainel ? sessaoLote.then(() => LOTE.get("resumoPainel")).then(({ resumoPainel }) => resumoPainel && LOTE.set({ leituras: resumoPainel })) : Promise.resolve()).then(config).then(async ({ appUrl }) => avisarApp(await abaDoApp(appUrl), { tipo: "tem-leituras" })).finally(() => responder(true));
    return true;
  }
  if (msg?.tipo === "recebi") {
    esperasRecebi.get(msg.lote)?.();
    mudarTentativas((t, entrega) => entrega?.lote && entrega.lote === msg.lote && entrega.estado !== "entregue" && entrega.estado !== "no-painel" ? { ...entrega, estado: "entregue", em: Date.now() } : void 0);
    sessaoLote.then(() => LOTE.get("leituras")).then(({ leituras }) => {
      if (leituras?.lote === msg.lote) LOTE.remove("leituras");
      responder(true);
    });
    return true;
  }
});
async function virarPadrao() {
  const { opcoes } = await chrome.storage.local.get("opcoes");
  const nova = aplicarVirada(opcoes);
  if (nova) await chrome.storage.local.set({ opcoes: nova });
}
chrome.runtime.onInstalled.addListener(() => virarPadrao().catch(() => {
}).then(agendar).then(atualizarIcone).catch(() => {
}));
let copiaTimer = null;
let copiaExtra = null;
function agendarCopiaConfig() {
  clearTimeout(copiaTimer);
  copiaTimer = setTimeout(() => guardarConfigNoApp().catch(() => {
  }), 4e3);
}
const urlDoApp = (l) => String(l?.appUrl ?? APP_PADRAO).replace(/\/+$/, "");
async function guardarConfigNoApp() {
  if (copiaExtra) return copiaExtra();
  const local = await chrome.storage.local.get([...CONFIG_CHAVES, "appUrl", "restaurarPendente", "copiaConfigTeste", "configRestaurada"]);
  const appUrl = urlDoApp(local);
  if (!copiaConfigLigada(appUrl, local) || local.restaurarPendente) return;
  const { origins = [] } = await chrome.permissions.getAll().catch(() => ({}));
  const pendentes = Array.isArray(local.configRestaurada?.permissoes) ? local.configRestaurada.permissoes : [];
  const fixas = new Set(chrome.runtime.getManifest().host_permissions ?? []);
  const corpo = copiaDaConfig(local, [...origins, ...pendentes].filter((o) => !fixas.has(o)), chrome.runtime.getManifest().version);
  if (!Object.keys(corpo.chaves).length) return;
  try {
    const r = await fetch(`${appUrl}/api/extensao/config`, { method: "POST", credentials: "include", headers: { "Content-Type": "application/json" }, body: JSON.stringify(corpo), signal: AbortSignal.timeout(15e3) });
    const j = await r.json().catch(() => ({}));
    if (!r.ok) throw new Error(r.status === 401 ? "sem login na extensão" : typeof j.error === "string" ? j.error : `erro ${r.status}`);
    await chrome.storage.local.set({ copiaConfig: { em: j.em } });
  } catch (e) {
    const { copiaConfig } = await chrome.storage.local.get("copiaConfig").catch(() => ({}));
    await chrome.storage.local.set({ copiaConfig: { ...copiaConfig?.em ? { em: copiaConfig.em } : {}, erro: String(e?.message ?? e).slice(0, 80), suja: true } }).catch(() => {
    });
  }
}
let restaurando = null;
function restaurarConfig() {
  return restaurando ??= restaurarConfigJa().finally(() => restaurando = null);
}
async function restaurarConfigJa() {
  const local = await chrome.storage.local.get(["appUrl", "restaurarPendente", "copiaConfigTeste"]);
  if (!local.restaurarPendente) return { feito: false };
  const appUrl = urlDoApp(local);
  if (!copiaConfigLigada(appUrl, local)) {
    await chrome.storage.local.remove("restaurarPendente");
    return { feito: false };
  }
  try {
    const r = await fetch(`${appUrl}/api/extensao/config`, { credentials: "include", cache: "no-store", signal: AbortSignal.timeout(15e3) });
    if (r.status === 404) {
      await chrome.storage.local.remove(["restaurarPendente", "restauroErro"]);
      agendarCopiaConfig();
      return { feito: false, nada: true };
    }
    if (!r.ok) {
      await chrome.storage.local.set({ restauroErro: r.status === 401 ? "Feche e abra o navegador para eu restaurar as suas páginas e configurações." : `Não consegui restaurar as configurações: a extensão respondeu com erro (${r.status}).` });
      return { feito: false };
    }
    const copia = await r.json();
    const atual = await chrome.storage.local.get(CONFIG_CHAVES);
    const novo = juntarRestauro(atual, copia);
    const { origins = [] } = await chrome.permissions.getAll().catch(() => ({}));
    const faltam = permissoesFaltando(copia, origins);
    await chrome.storage.local.set({ ...novo, configRestaurada: { em: copia.em, paginas: Array.isArray(copia.chaves?.paginas) ? copia.chaves.paginas.length : 0, permissoes: faltam, faltam: faltam.length } });
    await chrome.storage.local.remove(["restaurarPendente", "restauroErro"]);
    await virarPadrao().catch(() => {
    });
    agendarCopiaConfig();
    return { feito: true };
  } catch {
    await chrome.storage.local.set({ restauroErro: "Não consegui falar com a extensão para restaurar as configurações (tento de novo ao abrir a extensão)." }).catch(() => {
    });
    return { feito: false };
  }
}
chrome.runtime.onInstalled.addListener((d) => {
  if (d?.reason === "install") chrome.storage.local.set({ restaurarPendente: true }).then(restaurarConfig).catch(() => {
  });
});
chrome.runtime.onStartup.addListener(() => restaurarConfig().catch(() => {
}));
chrome.storage.onChanged.addListener((mud, area) => {
  if (area === "local" && CONFIG_CHAVES.some((k) => k in mud)) agendarCopiaConfig();
});
chrome.permissions.onAdded?.addListener(() => agendarCopiaConfig());
chrome.permissions.onRemoved?.addListener(() => agendarCopiaConfig());
chrome.runtime.onStartup?.addListener(() => virarPadrao().catch(() => {
}));
chrome.runtime.onStartup.addListener(() => agendar().then(atualizarIcone).catch(() => {
}));
chrome.storage.onChanged.addListener((mud, area) => {
  if (area === "local" && mud.opcoes) agendar().then(atualizarIcone).catch(() => {
  });
});
chrome.alarms.onAlarm.addListener((a) => {
  if (a.name === "icone") {
    atualizarIcone().catch(() => {
    });
    chrome.storage.local.get("copiaConfig").then(({ copiaConfig }) => copiaConfig?.suja ? guardarConfigNoApp() : null).catch(() => {
    });
    trocarVersao({ ocupada: rodando || psOcupado() || provandoCasas || !!quadroPs }).catch(() => {
    });
  }
  if (a.name === "fechar-prostake") psOcupado() ? chrome.alarms.create("fechar-prostake", { delayInMinutes: 1 }) : fecharAbaProstake().catch(() => {
  });
  if (a.name === "lembrete") chrome.notifications.create("lembrete", { type: "basic", iconUrl: "icones/icone-128.png", title: "Hora do Atualizar tudo", message: "Abra a extensão e atualize as casas marcadas." });
});
chrome.notifications.onClicked.addListener(async (id) => {
  if (id !== "lembrete") return;
  const { appUrl } = await config();
  await abaDoApp(appUrl);
  chrome.notifications.clear(id);
});
chrome.runtime.onMessage.addListener((msg, sender, responder) => {
  if (msg?.tipo === "amigos-ocupado") return void responder({ ocupado: rodando || gravandoProstake || provandoCasas });
  if (msg?.tipo !== "amigos-planilhas" || sender.id !== chrome.runtime.id || !sender.url?.startsWith(chrome.runtime.getURL(""))) return;
  (async () => {
    if (rodando || gravandoProstake || provandoCasas) return { erro: "Já está lendo: espere terminar." };
    rodando = true;
    try {
      await chrome.storage.local.set({ amigosDeteccao: { estado: "lendo", em: Date.now() } });
      const { appUrl, paginas, opcoes } = await config();
      const url = urlProstakeDe(opcoes);
      parar = false;
      await garantirEscuta([...paginas, { url }]);
      const ps = await lerProstake(url, appUrl);
      if (ps.problema) throw new Error(ps.problema);
      const r = await fetch(`${appUrl}/api/amigos/planilhas`, { method: "POST", body: JSON.stringify({ respostas: ps.rede }) });
      const j = await r.json();
      if (!r.ok) throw new Error(j.error);
      await chrome.storage.local.set({ amigosPlanilhas: j.planilhas, amigosDeteccao: null });
      return j;
    } catch (e) {
      const erro = String(e?.message ?? e).slice(0, 300);
      await chrome.storage.local.set({ amigosDeteccao: { estado: "erro", erro } });
      return { erro };
    } finally {
      rodando = false;
      await fecharJanelaFundo().catch(() => {
      });
    }
  })().then(responder, (e) => responder({ erro: String(e?.message ?? e).slice(0, 200) }));
  return true;
});
const NOME_COPIA = "banca-copia.json";
const CHAVES_COPIA_BANCA = ["amigosPlanilhas", "amigosPronto"];
const dataUrlJson = (texto) => `data:application/json;charset=utf-8,${encodeURIComponent(texto)}`;
async function copiaEmArquivo() {
  const local = await chrome.storage.local.get(["paginas", "sites", "opcoes", "amigosPronto", "amigosPasso", "amigosPlanilhas", "amigosOutro", "planilhasDesmarcadas", "ignorados", "ignoradasPlanilha", "planForaOk", "diario", "copiaArquivo"]);
  if (local.amigosPronto !== true || !(local.paginas ?? []).length) return;
  if (local.copiaArquivo?.pausada) return;
  const { appUrl } = await config();
  const dados = await fetch(`${appUrl}/api/amigos/copia`).then((r) => r.ok ? r.json() : null).catch(() => null);
  const { copiaArquivo, ...resto } = local;
  if (!dados?.tabelas) {
    await chrome.storage.local.set({ copiaConfig: { ...copiaArquivo?.em ? { em: copiaArquivo.em } : {}, onde: `em Downloads (${copiaArquivo?.nome || NOME_COPIA})`, erro: "não consegui juntar os dados", suja: true } });
    return;
  }
  const texto = JSON.stringify({ ...dados, local: resto });
  const nome = copiaArquivo?.nome || null;
  try {
    const id = await chrome.downloads.download({ url: dataUrlJson(texto), filename: nome ?? NOME_COPIA, conflictAction: nome ? "overwrite" : "uniquify", saveAs: false });
    const item = await esperarDownload(id);
    if (item?.state !== "complete") throw new Error(item?.error ? `o navegador recusou (${item.error})` : "o arquivo não terminou");
    const final = String(item.filename ?? "").split("/").pop().split(String.fromCharCode(92)).pop() || nome || NOME_COPIA;
    await chrome.storage.local.set({ copiaArquivo: { nome: final, em: (/* @__PURE__ */ new Date()).toISOString() }, copiaConfig: { em: (/* @__PURE__ */ new Date()).toISOString(), onde: `em Downloads (${final})` } });
    chrome.downloads.erase({ id }).catch(() => {
    });
  } catch (e) {
    const erro = String(e?.message ?? e).slice(0, 80);
    if (/USER_CANCELED/.test(erro)) {
      await chrome.storage.local.set({ copiaArquivo: { ...copiaArquivo ?? {}, pausada: true }, copiaConfig: { ...copiaArquivo?.em ? { em: copiaArquivo.em } : {}, onde: `em Downloads (${nome ?? NOME_COPIA})`, erro: "pausada: o navegador pergunta onde salvar cada arquivo" } });
      return;
    }
    await chrome.storage.local.set({ copiaConfig: { ...copiaArquivo?.em ? { em: copiaArquivo.em } : {}, onde: `em Downloads (${nome ?? NOME_COPIA})`, erro, suja: true } });
  }
}
async function esperarDownload(id) {
  for (let i = 0; i < 100; i++) {
    const [item] = await chrome.downloads.search({ id });
    if (!item || item.state !== "in_progress") return item;
    await new Promise((r) => setTimeout(r, 200));
  }
  return null;
}
copiaExtra = copiaEmArquivo;
const DADOS_COPIA_MS = 6 * 36e5;
chrome.storage.onChanged.addListener((mud, area) => {
  if (area !== "local") return;
  if (CHAVES_COPIA_BANCA.some((k) => k in mud)) return agendarCopiaConfig();
  if ("statusCasas" in mud || "ultimoGravarEm" in mud) chrome.storage.local.get("copiaArquivo").then(({ copiaArquivo }) => !copiaArquivo?.em || Date.now() - Date.parse(copiaArquivo.em) > DADOS_COPIA_MS ? agendarCopiaConfig() : null).catch(() => {
  });
});
