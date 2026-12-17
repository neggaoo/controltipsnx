export const APP_PADRAO = "https://app.invalid";
const semAcentoPerfil = (s) => String(s ?? "").normalize("NFD").replace(new RegExp("\\p{M}", "gu"), "");
export function normPerfil(p) {
  const s = String(p ?? "").replace(/\s+/g, " ").trim().slice(0, 40);
  return /^principal$/i.test(semAcentoPerfil(s)) || !semAcentoPerfil(s).replace(/[^a-z0-9]/gi, "") ? "" : s;
}
export const chavePerfil = (p) => semAcentoPerfil(normPerfil(p)).toLowerCase().replace(/[^a-z0-9]/g, "");
export const ehPerfilExtra = (opcoes) => !!chavePerfil(opcoes?.perfil);
export const casasDoPerfil = (casas, perfil) => (Array.isArray(casas) ? casas : []).filter((c) => chavePerfil(c?.perfil) === chavePerfil(perfil));
export const casasParaExtensao = (casas, perfil) => (Array.isArray(casas) ? casas : []).map((c) => chavePerfil(c?.perfil) === chavePerfil(perfil) ? c : { ...c, arquivada: true, incluirNoAtualizar: false, outroPerfil: true });
export const AVISO_PERFIL_EXTRA = "Este é um perfil extra: aqui a extensão só lê as casas e grava na extensão. O ProStake, o Planilhar e o Corrigir rodam só no perfil principal.";
export const OPCOES_PADRAO = { perfil: "", concorrencia: 3, cauteloso: true, lerComErro: false, numeroNoIcone: true, lembrete: false, lembreteHora: "09:00", resumoNoPainel: true, prostake: true, modoRapido: true, prostakeSemAba: true, leituraDireta: true, gravarUmaVolta: true, casasSemAba: true, atualizarSemAba: true, planilharHistorico: true };
export const ROTA_STAKE_ATIVO = "^(/[a-z]{2}(-[a-z]{2})?)?/my-bets/sports/?$";
export const ROTA_STAKE_DEFINIDO = "^(/[a-z]{2}(-[a-z]{2})?)?/my-bets/sports/settled/?$";
export const ROTA_STAKE_RETIRADAS = "^(/[a-z]{2}(-[a-z]{2})?)?/transactions/withdrawals/?$";
export const ROTA_STAKE_BONUS = "^(/[a-z]{2}(-[a-z]{2})?)?/transactions/(?!deposits/?$|withdrawals/?$)[a-z-]+/?$";
export const rotaPermitida = (passo, caminho) => !!passo?.rota && new RegExp(passo.rota, "i").test(caminho);
export const RE_SITE_LUMOS = /(^|\.)(auge\.bet|jogai\.bet)$/i;
export const ABAS_AUTORIZADAS = [{ casa: /(^|\.)stake\./i, passos: [{ aba: "Ativo", rota: ROTA_STAKE_ATIVO }, { aba: "Definido", maisAntigas: true, rota: ROTA_STAKE_DEFINIDO, caminho: "/my-bets/sports/settled", avisarSe: "Ativo" }, { aba: "Depósitos" }, { aba: "Retiradas", rota: ROTA_STAKE_RETIRADAS, caminho: "/transactions/withdrawals", avisarSe: "Depósitos", falta: "os saques não foram lidos (o saldo pode cair sem explicação)" }], lerAntesAmostra: { rota: ROTA_STAKE_BONUS, aba: "Bônus" } }, { casa: /(^|\.)duel\./i, url: /[?&]bt-path=(\/|%2F)bets/i, quadros: true, passos: [{ aba: "Open", quadros: true, paginar: true }, { aba: "All", quadros: true, seQuadroOk: true, paginar: true }] }, { casa: /(^|\.)duel\./i, abas: [], pronto: /^Transactions$[\s\S]*^Time$(?:\n+[^\n]+){1,2}\n+\$[\d,]+\.\d{2}$/m }, { casa: RE_SITE_LUMOS, url: /\/sportsbook\/bets\/?(?:[?#]|$)/i, abas: [], esperarRede: "betby:apostas", betbyDireto: true }, { casa: RE_SITE_LUMOS, url: /\/transactions?\/?(?:[?#]|$)/i, abas: [], esperarRede: "augebet:transacoes", redeMinimo: 1 }, { casa: RE_SITE_LUMOS, abas: [] }, { casa: /(^|\.)oddsturbo\.com$/i, umaVezPorCaminho: /^\/minhas-apostas\/?$/i, nomeCaminho: "Minhas Apostas", lerAntes: true, passos: [{ aba: "Em Aberto" }, { aba: "Resolvidas", abrirResolvidas: true }] }, { casa: /(^|\.)velvetspin\.[a-z]+$/i, lerAntes: true, passos: [], carregarMais: 15 }, { casa: /(^|\.)golazo44\.com$/i, url: /\/my-bets\/active-wagers\/?(?:[?#]|$)/i, abas: [], pronto: /^(?:Saldo|Balance)\s*\n\s*\$[\s\S]*^(?:INFO\s*\n\s*\S|Suas apostas ativas aparecerão aqui|Your active wagers will show up here)/m }, { casa: /(^|\.)golazo44\.com$/i, abas: [] }, { casa: /(^|\.)p2p\.me$/i, url: /\/transactions\/?(?:[?#]|$)/i, abas: [], pronto: /^ID:\s?\d+$/m }, { casa: /(^|\.)p2p\.me$/i, abas: [] }, { casa: /(^|\.)1win\./i, conteudo: ({ titulo = "", texto = "" }) => (texto.match(/^Aposta\s*(?:\n\s*)?\/\s*(?:\n\s*)?(Possível vitória|Ganhos)\s*$/gim) ?? []).length >= 2 && /^USDC[  ]\d/m.test(texto) || /^Histórico de apostas$/im.test(texto) && (/^Histórico de transações$/im.test(texto) || /\bUSDC\b/.test(texto)) && (/\b1win\b/i.test(titulo) || /\b1win\b/i.test(texto) || /^Histórico de transações$/im.test(texto) && /\bUSDC\b/.test(texto)), lerAntes: true, naoSelecionavel: /^USDC\s+[\d.]*\d,\d{2}$/, moedaTopo: "USDC", esperarTopo: true, esperarRede: "1win:apostas", passos: [{ abrir: "Histórico de transações", opcional: true }, { aba: "Depósitos", noDialogo: true }, { aba: "Saques", noDialogo: true }, { fechar: true }], cupom: "Cupom de apostas" }, { casa: /(^|\.)roobet\./i, umaVezPorSite: true, passos: [{ abrir: "History", tituloExato: true, exigir: ["Deposits", "Withdrawals"] }, { aba: "Deposits", noDialogo: true, paginar: true }, { aba: "Withdrawals", noDialogo: true, paginar: true }, { aba: "Bets", noDialogo: true, paginar: true, detalhes: true }, { fechar: true }] }];
const RE_DATA_ROOBET = /^(\d{2})\/(\d{2})\/(\d{2}) (\d{1,2}):(\d{2}) ?(am|pm)$/i;
const RE_LUCRO_ROOBET = /^(-)?\s*\$([\d,]+\.\d{2})$/;
export function chaveLinhaRoobet(celulas) {
  const c = celulas.map((x) => String(x).trim());
  const d = RE_DATA_ROOBET.exec(c[0] ?? "");
  const l = c.map((x) => RE_LUCRO_ROOBET.exec(x)).find(Boolean);
  if (!d || !l) return null;
  const [, mm, dd, aa, h, mi, ap] = d;
  const data = new Date(2e3 + +aa, +mm - 1, +dd, +h % 12 + (/pm/i.test(ap) ? 12 : 0), +mi);
  const lucro = (l[1] ? -1 : 1) * Number(l[2].replace(/,/g, ""));
  return `${data.toISOString().slice(0, 16)}|${lucro.toFixed(2)}`;
}
export function pularDetalhe(celulas, conhecidas) {
  const k = chaveLinhaRoobet(celulas);
  if (!k) return true;
  const i = conhecidas.indexOf(k);
  if (i < 0) return false;
  conhecidas.splice(i, 1);
  return true;
}
export const PAUSA_DIRETA_STAKE_MS = 2e3;
export const PAUSA_DIRETA_MS = 1500;
export const STATUS_BETBY = { Open: "open", All: "" };
export function decidirFalhaDireta({ paginas, status, erro }) {
  if (paginas <= 1) return "clicar";
  return [401, 403, 429].includes(status) || String(erro ?? "").startsWith("graphql:") ? "recusou" : "direta-falhou";
}
export const DEFINIDO_MAX_PAGINAS = 40;
export const DEFINIDO_FOLGA_MS = 24 * 60 * 60 * 1e3;
export const ESPERA_REDE_MS = 12e3;
export const SILENCIO_REDE_MS = 3e3;
export const RESPOSTAS_REDE = 3;
export function esperaRede({ contagem, quietoMs, decorridoMs, minimo = RESPOSTAS_REDE }) {
  if (contagem >= minimo) return "ler";
  if (contagem > 0 && quietoMs >= SILENCIO_REDE_MS) return "ler";
  if (decorridoMs >= ESPERA_REDE_MS) return contagem > 0 ? "ler" : "nao-chegou";
  return "esperar";
}
export const AVISO_TRANSACOES_NAO_CHEGARAM = "a lista de depósitos e saques não chegou da casa: depósito ou saque novo pode não ter entrado; leia de novo";
export const AVISO_REDE_NAO_CHEGOU = "a lista de apostas não chegou da casa (a página parecia pronta): as apostas desta casa NÃO foram lidas; leia de novo";
export const AVISO_SEM_LOGIN = "a casa está SEM LOGIN no navegador (a página mostra Entrar / Criar conta): entre na casa e leia de novo — nada desta página foi lido";
const LINHAS_CADASTRO = ["criar conta", "cadastre-se", "cadastrar", "registrar", "registre-se"];
export function pareceSemLogin(texto) {
  const l = new Set(String(texto ?? "").split(/\r?\n/).map((x) => x.trim().toLowerCase()));
  return l.has("entrar") && LINHAS_CADASTRO.some((x) => l.has(x)) && !l.has("sair");
}
export function avisoSemLogin(lida) {
  if (!lida || !pareceSemLogin(lida.texto)) return lida;
  const troca = (v) => typeof v === "string" ? v.replace(AVISO_REDE_NAO_CHEGOU, AVISO_SEM_LOGIN).replace(AVISO_TRANSACOES_NAO_CHEGARAM, AVISO_SEM_LOGIN) : v;
  const problema = troca(lida.problema);
  const aviso = troca(lida.aviso);
  return problema === lida.problema && aviso === lida.aviso ? lida : { ...lida, ...lida.problema !== void 0 ? { problema } : {}, ...lida.aviso !== void 0 ? { aviso } : {} };
}
export const DEFINIDO_REPETIR_MS = 4 * 60 * 60 * 1e3;
export function resumoDefinido(rede) {
  const listas = (Array.isArray(rede) ? rede : []).filter((r) => r?.operacao === "SportSportList" && Array.isArray(r.corpo?.data?.user?.sportBetList));
  if (!listas.length) return null;
  const itens = listas.at(-1).corpo.data.user.sportBetList;
  const ts = itens.map((x) => Date.parse(x?.bet?.updatedAt)).filter(Number.isFinite);
  return { qtd: itens.length, maisAntiga: ts.length ? Math.min(...ts) : null };
}
export const DEFINIDO_LIMITE = 20;
export function somarFaltaram(faltaram, resumo) {
  return resumo ? faltaram + Math.max(0, DEFINIDO_LIMITE - resumo.qtd) : faltaram;
}
export function ativasStake(redes) {
  let n = null;
  for (const rede of Array.isArray(redes) ? redes : []) for (const r of Array.isArray(rede) ? rede : []) {
    const c = r?.operacao === "ActiveBetCount_User" ? r.corpo?.data?.user?.activeSportBetCount : void 0;
    if (Number.isInteger(c) && c >= 0) n = c;
  }
  return n;
}
export function alvoDefinido(r) {
  const ts = [r?.maisAntiga, r?.desde, r?.planilha].filter((d) => typeof d === "string" && Number.isFinite(Date.parse(d)));
  if (!ts.length) return null;
  return ts.reduce((a, b) => Date.parse(b) < Date.parse(a) ? b : a);
}
export function alvoDoPlanilhar(alvoApp, desdeIso) {
  const ts = [alvoApp, desdeIso].filter((d) => typeof d === "string" && Number.isFinite(Date.parse(d)));
  return ts.length ? ts.reduce((a, b) => Date.parse(b) < Date.parse(a) ? b : a) : null;
}
export function stakeCobreDesde(paginas, desdeIso) {
  const t = Date.parse(desdeIso ?? "");
  if (!Number.isFinite(t)) return true;
  for (const p of paginas ?? []) {
    let host = "";
    try {
      host = new URL(p?.url ?? "").hostname;
    } catch {
      continue;
    }
    if (!/(^|\.)stake\./i.test(host) || !/^(definido|settled)$/i.test(String(p?.aba ?? "").trim())) continue;
    const listas = (Array.isArray(p.rede) ? p.rede : []).filter((r) => r?.operacao === "SportSportList" && Array.isArray(r.corpo?.data?.user?.sportBetList));
    if (!listas.length) continue;
    if (listas.at(-1).corpo.data.user.sportBetList.length < DEFINIDO_LIMITE) continue;
    const ts = listas.flatMap((l) => l.corpo.data.user.sportBetList.map((x) => Date.parse(x?.bet?.updatedAt))).filter(Number.isFinite);
    if (!ts.length || Math.min(...ts) > t) return false;
  }
  return true;
}
const nomeCasaPs = (s) => String(s ?? "").replace(/\s*\(.*\)\s*$/, "").toLowerCase().replace(/[^a-z0-9]/g, "");
export function pendenteStakeMaisAntiga(pendentes, casas) {
  const nomes = new Set((casas ?? []).filter((c) => c?.leitor === "stake" && c.nome).map((c) => nomeCasaPs(c.nome)));
  nomes.add("stake");
  let min = null;
  for (const b of Array.isArray(pendentes) ? pendentes : []) {
    if (b?.result !== "pending" || !nomes.has(nomeCasaPs(b.bookmaker))) continue;
    const t = Date.parse(b.bet_date ?? "");
    if (Number.isFinite(t) && (min === null || t < min)) min = t;
  }
  return min === null ? null : new Date(min).toISOString();
}
export function alvoDosBotoes({ botao, alvoApp, pendenteStake, desdePlanilhar: desdePlanilhar2 }) {
  const ts = [alvoApp, pendenteStake, botao === "planilhar" ? desdePlanilhar2 : null].filter((d) => typeof d === "string" && Number.isFinite(Date.parse(d)));
  return ts.length ? ts.reduce((a, b) => Date.parse(b) < Date.parse(a) ? b : a) : null;
}
export function pendentesDaLeitura(paginas) {
  const ps = (paginas ?? []).find((p) => p?.fonte === "prostake");
  const ap = (Array.isArray(ps?.rede) ? ps.rede : []).filter((r) => r?.operacao === "prostake:apostas" && Array.isArray(r.corpo)).flatMap((r) => r.corpo);
  return ap.filter((b) => b?.result === "pending");
}
export function atualizarCobreBotao({ botao, paginas, casas, desdePlanilhar: desdePlanilhar2 }) {
  const alvo = alvoDosBotoes({ botao, alvoApp: null, pendenteStake: pendenteStakeMaisAntiga(pendentesDaLeitura(paginas), casas), desdePlanilhar: desdePlanilhar2 });
  return alvo ? stakeCobreDesde(paginas, alvo) : true;
}
export function decidirDefinido({ alvo, resumo, paginas, ativas = null, faltaram = 0 }) {
  const t = Date.parse(alvo ?? "");
  if (!Number.isFinite(t)) return "sem-alvo";
  if (!resumo) return "sem-escuta";
  if (resumo.qtd < DEFINIDO_LIMITE && !(Number.isInteger(ativas) && faltaram <= ativas)) return "fim";
  if (resumo.maisAntiga === null && resumo.qtd > 0) return "sem-data";
  if (resumo.maisAntiga === null) return paginas >= DEFINIDO_MAX_PAGINAS + 1 ? "limite" : "seguir";
  if (resumo.maisAntiga <= t - DEFINIDO_FOLGA_MS) return "chegou";
  if (paginas >= DEFINIDO_MAX_PAGINAS + 1) return "limite";
  return "seguir";
}
export const DEFINIDO_CACHE_MS = 24 * 60 * 60 * 1e3;
export const STATUS_FINAL_STAKE = /* @__PURE__ */ new Set(["settled", "settledManual", "cashout", "cancelled"]);
const idDefinido = (x) => typeof x?.bet?.id === "string" ? x.bet.id : null;
export function itensDefinido(rede) {
  return (Array.isArray(rede) ? rede : []).filter((r) => r?.operacao === "SportSportList" && Array.isArray(r.corpo?.data?.user?.sportBetList)).flatMap((r) => r.corpo.data.user.sportBetList);
}
export function caudaDefinido(frescos, guarda, agora, alvo) {
  if (!guarda || !Array.isArray(guarda.itens) || !Number.isFinite(guarda.em) || agora < guarda.em || agora - guarda.em > DEFINIDO_CACHE_MS) return null;
  const t = Date.parse(alvo ?? "");
  const cobre = guarda.fim === true || Number.isFinite(guarda.maisAntiga) && Number.isFinite(t) && guarda.maisAntiga <= t - DEFINIDO_FOLGA_MS;
  if (!cobre) return null;
  const ids = (Array.isArray(frescos) ? frescos : []).map(idDefinido);
  if (!ids.length || ids.some((id) => !id)) return null;
  const naGuarda = new Set(guarda.itens.map(idDefinido));
  const lidos = new Set(ids);
  for (let i = 0; i < ids.length; i++) {
    if (!naGuarda.has(ids[i])) continue;
    const acima = new Set(ids.slice(0, i));
    const seq = guarda.itens.filter((x) => !acima.has(idDefinido(x)));
    const j = seq.findIndex((x) => idDefinido(x) === ids[i]);
    const resto = ids.length - i;
    if (j !== 0 || resto > seq.length) continue;
    let bate = true;
    for (let k = 0; k < resto && bate; k++) bate = idDefinido(seq[j + k]) === ids[i + k];
    if (!bate) continue;
    const cauda = seq.slice(j + resto).filter((x) => !lidos.has(idDefinido(x)));
    if (cauda.some((x) => !idDefinido(x) || !STATUS_FINAL_STAKE.has(x.bet.status))) return null;
    return { cauda, motivo: guarda.fim === true ? "fim" : "chegou" };
  }
  return null;
}
export function guardaDefinido(itens, motivo, em) {
  const ts = itens.map((x) => Date.parse(x?.bet?.updatedAt)).filter(Number.isFinite);
  return { em, itens, fim: motivo === "fim", maisAntiga: ts.length ? Math.min(...ts) : null };
}
export const STATUS_FINAL_BETBY = /* @__PURE__ */ new Set(["won", "lost", "refund", "refunded", "void", "cashout", "cashed_out", "canceled", "cancelled", "half_won", "half_lost"]);
const stBetby = (x) => typeof x?.status === "string" ? x.status.trim().toLowerCase().replace(/[\s-]+/g, "_") : "";
const idBetby = (x) => x?.id != null && String(x.id) !== "" ? String(x.id) : null;
export function caudaBetby(pagina, guarda, agora, vistos = null) {
  if (!guarda || guarda.fim !== true || !Array.isArray(guarda.itens) || !Number.isFinite(guarda.em) || agora < guarda.em || agora - guarda.em > DEFINIDO_CACHE_MS) return null;
  const ids = (Array.isArray(pagina) ? pagina : []).map(idBetby);
  if (!ids.length || ids.some((id) => !id)) return null;
  const viu = /* @__PURE__ */ new Set([...vistos ?? [], ...ids]);
  const naGuarda = new Set(guarda.itens.map(idBetby));
  for (let i = 0; i < ids.length; i++) {
    if (ids.slice(0, i).some((id) => naGuarda.has(id))) return null;
    const j = guarda.itens.findIndex((x) => idBetby(x) === ids[i]);
    if (j < 0 || j + (ids.length - i) > guarda.itens.length) continue;
    let bate = true;
    for (let k = 0; i + k < ids.length && bate; k++) bate = idBetby(guarda.itens[j + k]) === ids[i + k];
    if (!bate || guarda.itens.slice(0, j).some((x) => !viu.has(idBetby(x)))) continue;
    const cauda = guarda.itens.slice(j + ids.length - i);
    if (cauda.some((x) => !idBetby(x) || !STATUS_FINAL_BETBY.has(stBetby(x)))) return null;
    return { cauda };
  }
  return null;
}
export const PROIBIDO = /apostar|place bet|bet now|sacar|cash ?out|withdraw$|depositar|deposit$|b[oô]nus|resgatar|claim|confirmar|confirm|enviar|send|comprar|buy|vender|sell|sair|log ?out|excluir|delete/i;
export function planejarLeitura(paginas, pular = []) {
  const ler = [];
  const puladas = [];
  const pularSet = new Set(pular);
  const url = (p) => {
    try {
      return new URL(p.url);
    } catch {
      return null;
    }
  };
  const ehDuel = (u) => /(^|\.)duel\./i.test(u.hostname);
  const ehTx = (u) => /\/transactions\//.test(u.pathname);
  const duelComTx = new Set(paginas.map(url).filter((u) => u && ehDuel(u) && ehTx(u)).map((u) => u.origin));
  const sitesSemLeitor = /* @__PURE__ */ new Set();
  const caminhosLidos = /* @__PURE__ */ new Set();
  for (const p of paginas) {
    const u = url(p);
    if (!u) {
      ler.push(p);
      continue;
    }
    if (pularSet.has(p.url) && !leitorDoSite(p.url)) puladas.push({ ...p, motivo: "não deu resultado na última vez (casa ainda sem leitor)" });
    else if (ehDuel(u) && duelComTx.has(u.origin) && !ehTx(u) && !ehMyBetsDuel(p.url)) puladas.push({ ...p, motivo: "o saldo da Duel já vem nas páginas de Transactions" });
    else if (umaPorCaminho(u)?.umaVezPorCaminho.test(u.pathname)) {
      const r = umaPorCaminho(u);
      const k = `${p.casaId ?? u.hostname.replace(/^www\./, "")}|${r.nomeCaminho}`;
      if (caminhosLidos.has(k)) puladas.push({ ...p, motivo: `mesma casa: as páginas ${r.nomeCaminho} fazem os mesmos passos (lida uma vez só)` });
      else caminhosLidos.add(k), ler.push(p);
    } else if (!ABAS_AUTORIZADAS.some((r) => r.casa.test(u.hostname))) {
      const site = u.hostname.replace(/^www\./, "");
      if (sitesSemLeitor.has(site)) puladas.push({ ...p, motivo: "mesma casa: uma página basta para o saldo" });
      else sitesSemLeitor.add(site), ler.push(p);
    } else if (ABAS_AUTORIZADAS.find((r) => r.casa.test(u.hostname))?.umaVezPorSite) {
      const site = u.hostname.replace(/^www\./, "");
      if (sitesSemLeitor.has(site)) puladas.push({ ...p, motivo: "mesma casa: a janela History já lê tudo numa página só" });
      else sitesSemLeitor.add(site), ler.push(p);
    } else ler.push(p);
  }
  return { ler, puladas };
}
const umaPorCaminho = (u) => ABAS_AUTORIZADAS.find((r) => r.umaVezPorCaminho && r.casa.test(u.hostname));
export function ordemDeComeco(ler, anteriores = {}, padrao = 0) {
  const t = (i) => Number(anteriores[ler[i].url] ?? padrao) || 0;
  return ler.map((_, i) => i).sort((a, b) => t(b) - t(a) || a - b);
}
export function nomeDaFase(rotulo) {
  const s = String(rotulo);
  const i = s.indexOf(": ");
  return (i >= 0 ? s.slice(i + 2) : s).replace(/\s*\(.*$/, "").trim().slice(0, 36) || "?";
}
export function etapasDasFases(porPagina, max = 30) {
  const out = [];
  const total = (p) => p.fases.reduce((s, f) => s + (f.ms > 0 ? f.ms : 0), 0);
  for (const { pagina, fases } of [...porPagina].sort((a, b) => total(b) - total(a))) for (const f of fases) if (f.ms > 0 && out.length < max) out.push({ nome: `fase ${String(pagina).slice(0, 40)}: ${f.nome}`.slice(0, 80), ms: Math.round(f.ms) });
  return out;
}
const bateRegra = (x, url) => x.casa.test(new URL(url).hostname) && (!x.url || x.url.test(url));
export const ehMyBetsDuel = (url) => /(^|\.)duel\./i.test(new URL(url).hostname) && /[?&]bt-path=(\/|%2F)bets/i.test(url);
export function prontoDaCasa(url) {
  return ABAS_AUTORIZADAS.find((x) => bateRegra(x, url))?.pronto ?? null;
}
const RE_VALOR_BR = /^(\d{1,3}(?:\.\d{3})*|\d+),(\d{2})$/;
const RE_SEM_LOGIN = /^(Entrar|Login|Cadastre-se|Cadastrar|Registrar|Criar conta)$/i;
const SALDO_DO_TOPO = [{ casa: /(^|\.)oddsturbo\.com$/i, valor: (cheias, iDep) => {
  const m = /^R\$\s?(.+)$/.exec(cheias[iDep - 1] ?? "");
  return m && RE_VALOR_BR.test(m[1]) ? m[1] : null;
} }, { casa: /(^|\.)velvetspin\.[a-z]+$/i, valor: (cheias, iDep) => {
  const m = /^R\$\s?(.+)$/.exec(cheias[iDep - 1] ?? "");
  return m && RE_VALOR_BR.test(m[1]) ? m[1] : null;
} }, { casa: RE_SITE_LUMOS, fora: /\/transactions?\/?(?:[?#]|$)/i, valor: (cheias, iDep) => {
  const i = cheias.lastIndexOf("BRL", iDep);
  return i >= 0 && RE_VALOR_BR.test(cheias[i + 1] ?? "") ? cheias[i + 1] : null;
} }];
export function limitesEsperaSaldo(anterior, url = "") {
  let host = "";
  try {
    host = new URL(url).hostname;
  } catch {
  }
  return anterior === 0 && /(^|\.)oddsturbo\.com$/.test(host) ? { zeroMs: 3e3, recarregarNoZero: false } : { zeroMs: 6e3, recarregarNoZero: true };
}
export function cacheDaCasa(cache, prefixo, agora = Date.now(), validadeMs = 24 * 36e5) {
  const out = {};
  for (const [k, v] of Object.entries(cache && typeof cache === "object" ? cache : {})) if (k.startsWith(prefixo) && Number.isFinite(v?.em) && v.em >= agora - validadeMs) out[k.slice(prefixo.length)] = v;
  return out;
}
export function juntarCacheDetalhes(atual, novos = [], usados = [], agora = Date.now(), max = 300) {
  const c = { ...atual && typeof atual === "object" ? atual : {} };
  for (const k of Array.isArray(usados) ? usados : []) if (c[k]) c[k] = { ...c[k], em: agora };
  for (const x of Array.isArray(novos) ? novos : []) if (x && typeof x.k === "string" && typeof x.texto === "string" && x.texto.length <= 6e3) c[x.k] = { texto: x.texto, unico: x.unico === true, em: agora };
  return Object.fromEntries(Object.entries(c).sort(([, a], [, b]) => (b?.em ?? 0) - (a?.em ?? 0)).slice(0, max));
}
export function estadoSaldo(url, texto) {
  let host = "";
  try {
    host = new URL(url).hostname;
  } catch {
    return null;
  }
  const r = SALDO_DO_TOPO.find((x) => x.casa.test(host) && !(x.fora && x.fora.test(url)));
  if (!r) return null;
  const cheias = String(texto ?? "").split("\n").map((l) => l.trim()).filter(Boolean);
  const iDep = cheias.indexOf("Depositar");
  const v = iDep > 0 ? r.valor(cheias, iDep) : null;
  if (v) return /^0+,00$/.test(v) ? "zero" : "ok";
  if (iDep < 0 && cheias.slice(0, 40).some((l) => RE_SEM_LOGIN.test(l))) return "sem-login";
  return "carregando";
}
const brl = (n) => Number(n).toLocaleString("pt-BR", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
export function saldoZeroSuspeito(saldo, anterior, { confirmado = false, explicado = false, motivo = null } = {}) {
  if (!saldo || saldo.valor !== 0 || !(typeof anterior === "number" && anterior > 0)) return null;
  if (confirmado || explicado) return null;
  const rs = saldo.moeda === "BRL" ? "R$ " : "";
  return `saldo lido ${rs}0,00 (antes ${rs}${brl(anterior)}): ${motivo ?? "a página não tinha carregado o saldo"}, não gravei. Tente de novo`;
}
const chavePg = (p) => `${p?.url}§${p?.aba ?? ""}`;
const esperasDaCasa = (g, paginas) => {
  const daCasa = new Set((g?.paginas ?? []).map(chavePg));
  return (Array.isArray(paginas) ? paginas : []).filter((p) => p && daCasa.has(chavePg(p)) && p.saldoEspera).map((p) => p.saldoEspera);
};
export function zeroConfirmadoNaTela(g, paginas) {
  return !!g?.saldo && g.saldo.valor === 0 && esperasDaCasa(g, paginas).some((e) => e.estado === "zero");
}
export function zeroExplicavel(g) {
  return (g?.apostas ?? []).length > 0 || (g?.transacoes ?? []).some((t) => t?.tipo === "SAQUE");
}
export function motivoZero(g, paginas) {
  if (esperasDaCasa(g, paginas).some((e) => e.estado === "carregando")) return "o saldo do topo da página não apareceu (nem depois de recarregar)";
  return "a página não mostrou o saldo no topo e nenhuma aposta aberta ou saque desta leitura explica a queda";
}
export function abasDaCasa(url) {
  return regraDaCasa(url).passos.filter((p) => p.aba).map((p) => p.aba);
}
export function regraDaCasa(url, pagina) {
  const r = ABAS_AUTORIZADAS.find((x) => bateRegra(x, url)) ?? (pagina ? ABAS_AUTORIZADAS.find((x) => x.conteudo?.(pagina)) : void 0);
  if (!r) return { lerAntes: false, passos: [], naoSelecionavel: null, moedaTopo: null, esperarTopo: false, quadros: false };
  return { lerAntes: !!r.lerAntes, passos: r.passos ?? r.abas.map((aba) => ({ aba })), naoSelecionavel: r.naoSelecionavel ?? null, moedaTopo: r.moedaTopo ?? null, esperarTopo: !!r.esperarTopo, quadros: !!r.quadros, cupom: r.cupom ?? null, ...r.esperarRede ? { esperarRede: r.esperarRede } : {}, ...r.redeMinimo ? { redeMinimo: r.redeMinimo } : {}, ...r.redeBasta ? { redeBasta: r.redeBasta } : {}, ...r.betbyDireto ? { betbyDireto: true } : {}, ...r.lerAntesAmostra ? { lerAntesAmostra: r.lerAntesAmostra } : {}, ...r.carregarMais ? { carregarMais: r.carregarMais } : {} };
}
export function passosDaVez(regra, url, urlsDaVez) {
  const ehStakeRegra = (regra?.passos ?? []).some((p) => p.aba === "Definido" && p.maisAntigas);
  if (!amostraAntes(regra, url) && !ehStakeRegra) return regra.passos;
  let u0;
  try {
    u0 = new URL(url);
  } catch {
    return regra.passos;
  }
  const temNaVez = (re) => (urlsDaVez ?? []).some((x) => {
    try {
      const u = new URL(x);
      return u.hostname === u0.hostname && x !== url && re.test(u.pathname);
    } catch {
      return false;
    }
  });
  const RE_TX = /\/transactions\/(deposits|withdrawals)\/?$/i;
  const RE_APOSTAS = /\/my-bets(\/|$)/i;
  const sem = (re) => regra.passos.filter((p) => !re.test(p.aba ?? ""));
  const tirar = [];
  if (!RE_TX.test(u0.pathname) && temNaVez(RE_TX)) tirar.push("Depósitos", "Retiradas");
  if (!RE_APOSTAS.test(u0.pathname) && ehStakeRegra && temNaVez(RE_APOSTAS)) tirar.push("Ativo", "Definido");
  return tirar.length ? sem(new RegExp(`^(${tirar.join("|")})$`)) : regra.passos;
}
export function amostraAntes(regra, url) {
  const a = regra?.lerAntesAmostra;
  if (!a) return null;
  try {
    return new RegExp(a.rota, "i").test(new URL(url).pathname) ? a.aba : null;
  } catch {
    return null;
  }
}
const SUGESTOES = [{ casa: RE_SITE_LUMOS, paginas: [{ caminho: "/sportsbook/bets", tem: /\/sportsbook\/bets\/?$/, titulo: "Minhas apostas" }] }, { casa: /(^|\.)stake\./i, paginas: [{ caminho: "/sports/my-bets", tem: /\/my-bets(\/|$)/, titulo: "Minhas Apostas (Stake)" }] }, { casa: /(^|\.)golazo44\.com$/i, paginas: [{ caminho: "/my-bets/active-wagers", tem: /\/my-bets\/active-wagers\/?$/, titulo: "Apostas pendentes (Golazo44)" }] }, { casa: /(^|\.)duel\./i, paginas: [{ caminho: "/transactions/bets-sports", tem: /\/transactions\/bets-sports\/?$/, titulo: "Transactions, Sports (Duel)" }, { caminho: "/transactions/deposits", tem: /\/transactions\/deposits\/?$/, titulo: "Transactions, Deposits (Duel)" }, { caminho: "/transactions/withdrawals", tem: /\/transactions\/withdrawals\/?$/, titulo: "Transactions, Withdrawals (Duel)" }] }];
export function paginasSugeridas(paginas) {
  const porSite = /* @__PURE__ */ new Map();
  for (const p of paginas) {
    const u = new URL(p.url);
    const regra = SUGESTOES.find((r) => r.casa.test(u.hostname));
    if (!regra) continue;
    if (!porSite.has(u.origin)) porSite.set(u.origin, { regra, caminhos: [] });
    porSite.get(u.origin).caminhos.push(u.pathname);
  }
  const out = [];
  for (const [origin, { regra, caminhos }] of porSite) for (const s of regra.paginas) if (!caminhos.some((c) => s.tem.test(c))) out.push({ url: `${origin}${s.caminho}`, titulo: s.titulo });
  return out;
}
const compacto = (s) => s.normalize("NFD").replace(new RegExp("\\p{M}", "gu"), "").toLowerCase().replace(/[^a-z0-9]/g, "");
const baseNome = (n) => n.replace(/\s*\(.*\)\s*$/, "").trim();
const hostDe = (url) => {
  try {
    return new URL(url).hostname.toLowerCase().replace(/^www\./, "");
  } catch {
    return "";
  }
};
const SITES_CONHECIDOS = [{ chave: "stake", casa: /(^|\.)stake\./i }, { chave: "duel", casa: /(^|\.)duel\./i }, { chave: "roobet", casa: /(^|\.)roobet\./i }, { chave: "augebet", casa: /(^|\.)auge\.bet$/i }, { chave: "jogai", casa: /(^|\.)jogai\.bet$/i }, { chave: "1win", casa: /^(www\.)?1w[a-z0-9-]*\./i }];
export function casaDoSite(url, casas, sites = {}) {
  const host = hostDe(url);
  if (!host) return null;
  const ativas = casas.filter((c) => !c.arquivada);
  if (sites[host] && ativas.some((c) => c.id === sites[host])) return sites[host];
  const k = SITES_CONHECIDOS.find((x) => x.casa.test(host));
  if (k) {
    const doLeitor = ativas.filter((c) => c.leitor === k.chave);
    if (doLeitor.length === 1) return doLeitor[0].id;
    const achadas2 = ativas.filter((c) => compacto(baseNome(c.nome)) === k.chave);
    return achadas2.length === 1 && !doLeitor.length ? achadas2[0].id : null;
  }
  const partes = host.split(".");
  const formas = new Set([partes.join(""), partes.slice(0, -1).join(""), ...partes.length === 2 ? [partes[0]] : []].map(compacto).filter((f) => f.length >= 3));
  const achadas = ativas.filter((c) => formas.has(compacto(baseNome(c.nome))));
  return achadas.length === 1 ? achadas[0].id : null;
}
const chaveUrl = (url) => {
  try {
    const u = new URL(url);
    u.hash = "";
    return u.href.replace(/\/+$/, "");
  } catch {
    return url;
  }
};
const IDIOMA_RE = /^\/(pt|en|es|fr|de|it|ru|tr|ja|ko|zh|pl|nl|br)(-[a-z]{2})?(?=\/)/i;
const chaveLimpeza = (url) => {
  try {
    const u = new URL(url);
    return u.hostname.toLowerCase().replace(/^www\./, "") + u.pathname.replace(IDIOMA_RE, "").replace(/\/+$/, "") + u.search;
  } catch {
    return String(url ?? "");
  }
};
export function limparDuplicadas(paginas) {
  const grupos = /* @__PURE__ */ new Map();
  for (const p of paginas) {
    const k = chaveLimpeza(p.url);
    (grupos.get(k) ?? grupos.set(k, []).get(k)).push(p);
  }
  const out = [];
  for (const g of grupos.values()) {
    const comCasa = g.filter((p) => p.casaId);
    if (!comCasa.length) {
      out.push(g[0]);
      continue;
    }
    const vistas = /* @__PURE__ */ new Set();
    for (const p of comCasa) if (!vistas.has(p.casaId)) vistas.add(p.casaId), out.push(p);
  }
  return out;
}
export function vincularPaginas(paginas, casas, sites = {}) {
  const valida = new Set(casas.map((c) => c.id));
  return paginas.map((p) => {
    if (p.casaId && valida.has(p.casaId)) return p;
    const casaId = casaDoSite(p.url, casas, sites);
    const { casaId: _velha, ...resto } = p;
    return casaId ? { ...resto, casaId } : resto;
  });
}
export function contasIrmas(casa, casas) {
  const base = compacto(baseNome(casa.nome));
  return casas.filter((c) => c.id !== casa.id && !c.arquivada && compacto(baseNome(c.nome)) === base);
}
export function trocarConta({ paginas, sites, deId, paraId }) {
  const hosts = deId === paraId ? [] : [...new Set(paginas.filter((p) => p.casaId === deId).map((p) => hostDe(p.url)).filter(Boolean))];
  if (!hosts.length) return { paginas, sites, hosts };
  const novosSites = { ...sites };
  for (const h of hosts) novosSites[h] = paraId;
  return { paginas: paginas.map((p) => p.casaId === deId ? { ...p, casaId: paraId } : p), sites: novosSites, hosts };
}
export const paginaParaConferir = (paginas) => paginas.find((p) => tipoDaPagina(p) === "apostas") ?? paginas[0] ?? null;
export function tipoDaPagina({ url = "", titulo = "" }) {
  const t = `${url.replace(/^https?:[/][/][^/?#]+/i, "")} ${titulo}`;
  if (/my-?bets|bt-path=(\/|%2F)bets|bets-sports|apostas|bet-?history|\bbets?\b/i.test(t)) return "apostas";
  if (/transa[cç]|deposit|withdraw|saque|dep[oó]sito|retirada|wallet|carteira|history|hist[oó]rico/i.test(t)) return "transacoes";
  return "saldo";
}
export function tiposQueFaltam(paginas) {
  const tem = new Set(paginas.map(tipoDaPagina));
  if (tem.size) tem.add("saldo");
  return ["saldo", "apostas", "transacoes"].filter((t) => !tem.has(t));
}
export function paginaNaoServe(url, faltam = []) {
  let u;
  try {
    u = new URL(url);
  } catch {
    return null;
  }
  const caminho = u.pathname.replace(/\/+$/, "").replace(/^\/(pt|pt-br|br|en|es)(?=\/|$)/i, "").toLowerCase();
  if (!/^\/(sports?|esportes?|sportsbook|live|ao-?vivo|in-?play|live-?betting)$/.test(caminho)) return null;
  let resto = `${u.search}${u.hash}`;
  try {
    resto = decodeURIComponent(resto);
  } catch {
  }
  if (/my-?bets|bt-path=\/?bets|bet-?history|apostas|\bbets?\b|transa[cç]|deposit|withdraw|saque|wallet|carteira|history|hist[oó]rico|balance|saldo|account|conta|profile|perfil|cashier/i.test(resto)) return null;
  const nomes = { apostas: '"Minhas apostas" (o histórico das suas apostas)', transacoes: '"Transações" (depósitos e saques)', saldo: "a página da carteira (com o saldo)" };
  const abrir = (faltam.length ? faltam : ["apostas", "transacoes"]).map((t) => nomes[t]).filter(Boolean);
  return `Esta é a página inicial de esportes (${u.pathname}): ela não mostra as suas apostas, o saldo nem as transações, então não foi lembrada. Abra ${abrir.join(" ou ")} e clique em "Adicionar esta página" de novo.`;
}
export function sugerirNome(url) {
  const partes = hostDe(url).split(".").filter(Boolean);
  const n = partes.length >= 2 ? partes[partes.length - 2] : partes[0] ?? "";
  return n ? n[0].toUpperCase() + n.slice(1) : "";
}
export function moedaDoTexto(texto = "") {
  const reais2 = (texto.match(/R\$/g) ?? []).length;
  const dolar = (texto.match(/US\$|\bUSDT\b|\bUSDC\b|(?<![A-Za-z])\$/g) ?? []).length;
  if (!reais2 && !dolar) return null;
  return reais2 >= dolar ? "BRL" : "USD";
}
const NAO_CASAS = /(^|\.)(claude\.ai|anthropic\.com|chatgpt\.com|openai\.com|google\.[a-z.]+|gmail\.com|youtube\.com|github\.com|vercel\.app|vercel\.com|whatsapp\.com|telegram\.org|facebook\.com|instagram\.com|x\.com|twitter\.com|reddit\.com|wikipedia\.org|linkedin\.com|microsoft\.com|live\.com|outlook\.com|notion\.so|globo\.com|uol\.com\.br|mercadolivre\.com\.br|amazon\.[a-z.]+|polymarket\.com)$/i;
const SITE_DE_APOSTA = /bet|casino|cassino|stake|duel|^1w|sportsbook|apostas?/i;
const VOCABULARIO = [/apost/i, /\bodds?\b/i, /\bbets?\b|bet ?slip|my bets/i, /cassino|casino/i, /esportes|sportsbook|\bsports\b/i, /dep[oó]sit/i, /\bsaques?\b|\bsacar\b|withdraw/i];
export function ofereceAdicionarCasa(url, texto = "", ignorados = []) {
  const host = hostDe(url);
  if (!host || NAO_CASAS.test(host) || ignorados.includes(host)) return false;
  if (!moedaDoTexto(texto)) return false;
  const termos = VOCABULARIO.filter((re) => re.test(texto)).length;
  return termos >= (SITE_DE_APOSTA.test(host.split(".").slice(0, -1).join(".")) ? 1 : 2);
}
export function textoTentativa(t) {
  if (!t) return null;
  if (t.estado === "ok") return { tipo: "ok", texto: "ok" };
  if (t.estado === "falhou") return { tipo: "falhou", texto: `falhou — ${t.motivo || "sem detalhe"}` };
  if (t.estado === "confirmar") return { tipo: "confirmar", texto: `espera confirmação — ${t.motivo || "abra o resumo na extensão"}` };
  if (t.estado === "lida") return { tipo: "andamento", texto: "lida — esperando a tela Meus dados gravar" };
  return { tipo: "andamento", texto: "lendo…" };
}
export function escolherPaginas(paginas, casas, { soCasa = null, pularErro = [] } = {}) {
  const incluidas = new Set(casas.filter((c) => c.incluirNoAtualizar && !c.arquivada).map((c) => c.id));
  const existentes = new Set(casas.map((c) => c.id));
  const ler = paginas.filter((p) => soCasa ? p.casaId === soCasa : !p.casaId || !existentes.has(p.casaId) ? true : incluidas.has(p.casaId));
  return { ler, pular: soCasa ? [] : pularErro };
}
export function agruparPorCasa(paginas, casas) {
  const porCasa = /* @__PURE__ */ new Map();
  const semCasa = [];
  const ids = new Set(casas.map((c) => c.id));
  for (const p of paginas) {
    if (p.casaId && ids.has(p.casaId)) porCasa.set(p.casaId, [...porCasa.get(p.casaId) ?? [], p]);
    else semCasa.push(p);
  }
  const linhas = casas.filter((c) => !c.arquivada && (porCasa.has(c.id) || c.incluirNoAtualizar)).map((casa) => ({ casa, paginas: porCasa.get(casa.id) ?? [] })).sort((a, b) => Number(b.casa.incluirNoAtualizar) - Number(a.casa.incluirNoAtualizar) || a.casa.nome.localeCompare(b.casa.nome, "pt-BR"));
  return { linhas, semCasa };
}
export function paginasSemCasaVisiveis(semCasa, casas, sites = {}) {
  if (!Array.isArray(casas) || !casas.length) return [];
  const arquivadas = casas.filter((c) => c.arquivada).map((c) => ({ ...c, arquivada: false }));
  const porHost = /* @__PURE__ */ new Map();
  for (const p of Array.isArray(semCasa) ? semCasa : []) {
    const host = hostDe(p?.url) ?? String(p?.url ?? "");
    if (arquivadas.length && !casaDoSite(p.url, casas, sites) && casaDoSite(p.url, arquivadas, sites)) continue;
    porHost.set(host, [...porHost.get(host) ?? [], p]);
  }
  return [...porHost].sort(([a], [b]) => a.localeCompare(b, "pt-BR")).map(([host, paginas]) => ({ host, titulo: paginas[0].titulo || host, paginas }));
}
const ERROS_TEMPORARIOS = [[/Tabs cannot be (edited|queried|dragged) right now|user may be dragging a tab/i, "o navegador estava ocupado (uma aba sendo arrastada ou a janela em uso)"], [/No tab with id|tab was closed|Frame with ID \d+ (is showing error page|was removed)|The frame was removed/i, "a aba de leitura foi fechada ou recarregada no meio da leitura"], [/Could not establish connection|Receiving end does not exist|message port closed/i, "a página recarregou no meio da leitura"], [/net::ERR_(INTERNET_DISCONNECTED|NETWORK_CHANGED|CONNECTION_(RESET|CLOSED|TIMED_OUT|REFUSED)|TIMED_OUT|NAME_NOT_RESOLVED)|Failed to fetch/i, "a internet caiu ou o site não respondeu"]];
const ERROS_PERMISSAO = /Cannot access contents of (url|the page)|must request permission|Missing host permission|permission (is|was) (required|denied)|Cannot access a chrome/i;
export function causaDoErro(mensagem) {
  const m = String(mensagem ?? "");
  for (const [re, texto] of ERROS_TEMPORARIOS) if (re.test(m)) return { tipo: "temporario", texto: `Não consegui ler: ${texto} (${m}).` };
  if (ERROS_PERMISSAO.test(m)) return { tipo: "permissao", texto: `Sem permissão para ler este site (${m}). Dê a permissão na janela da extensão e tente de novo.` };
  return { tipo: "outro", texto: `Não consegui ler (${m || "erro sem mensagem"}).` };
}
export const ESPERAS_REPETIR = [2e3, 5e3];
export function repetirLeitura(lidas) {
  const uteis = lidas.filter((l) => !l.soAmostra);
  return uteis.length > 0 && uteis.every((l) => !l.texto) && uteis.some((l) => l.causa === "temporario");
}
const RE_NAO_REPETIR = /parada pela janela|sem permiss|entre na conta|sem login|fa[çc]a login|n[ãa]o est[áa] logad/i;
export function confirmarListaVazia(lidas, novas, vazia) {
  const uteis = (ls) => (Array.isArray(ls) ? ls : []).filter((l) => l?.texto && !l.soAmostra);
  if (!uteis(novas).length) return lidas.map((l) => vazia(l) ? { ...l, aviso: [l.aviso, "a lista de apostas veio vazia e não deu para confirmar: o em jogo continua o da leitura anterior"].filter(Boolean).join(" | ") } : l);
  return novas.map((l) => vazia(l) ? { ...l, semAbertasConfirmada: true } : l);
}
export function motivoRepetir(lidas, falhou = () => false) {
  const uteis = (Array.isArray(lidas) ? lidas : []).filter((l) => l && !l.soAmostra);
  if (!uteis.length) return null;
  if (uteis.some((l) => l.causa === "permissao" || RE_NAO_REPETIR.test(`${l.problema ?? ""} ${l.aviso ?? ""}`) || pareceSemLogin(l.texto) || l.saldoEspera?.estado === "sem-login")) return null;
  const vazia = uteis.find((l) => !l.texto);
  if (vazia) return `${vazia.aba ? `a aba ${vazia.aba}` : "a página"} voltou sem nada${vazia.problema ? ` (${String(vazia.problema).slice(0, 120)})` : ""}`;
  if (uteis.some((l) => l.saldoEspera?.estado === "carregando")) return "o saldo do topo não apareceu";
  const naoLida = uteis.find((l) => falhou(l));
  if (naoLida) return `${naoLida.aba ? `a aba ${naoLida.aba}` : "a página"} não foi reconhecida pelo leitor`;
  return null;
}
export function envioFimDoConfirmar(paginas, confirmadas) {
  const ps = (paginas ?? []).find((p) => p?.fonte === "prostake") ?? null;
  const problema = ps ? ps.problema || (!ps.rede?.length ? "a escuta não guardou nada do ProStake" : null) : null;
  return { fechamento: { conferidas: Object.keys(confirmadas ?? {}).filter((k) => confirmadas[k]) }, prostake: ps && !problema ? { respostas: ps.rede } : null, prostakeProblema: problema };
}
export function juntarRedeProstake(rede) {
  const out = [];
  for (const op of ["prostake:planilhas", "prostake:apostas"]) {
    const itens = rede.filter((r) => r?.operacao === op);
    const boas = itens.filter((r) => Array.isArray(r.corpo));
    if (!boas.length || boas.length < itens.length) {
      if (itens.length) out.push({ operacao: op, falhou: true });
      continue;
    }
    const porId = /* @__PURE__ */ new Map();
    for (const r of boas) for (const x of r.corpo) porId.set(x?.id ?? `sem-id-${porId.size}`, x);
    out.push({ operacao: op, corpo: [...porId.values()] });
  }
  return out;
}
export function recortarProstake(rede, { agora = Date.now(), escolhidas = null, desdes = null } = {}) {
  const pl = rede.find((r) => r?.operacao === "prostake:planilhas" && Array.isArray(r.corpo));
  const ap = rede.find((r) => r?.operacao === "prostake:apostas" && Array.isArray(r.corpo));
  if (!pl || !ap || rede.some((r) => r?.falhou)) return rede;
  const nome = (s) => String(s ?? "").trim().toLowerCase();
  const lista = Array.isArray(escolhidas) && escolhidas.length ? escolhidas.map(String) : null;
  const nomes = lista ? new Set(lista.map(nome)) : null;
  const ids = new Set(pl.corpo.filter((c) => c && c.is_deleted !== true && (!nomes || nomes.has(nome(c.name)))).map((c) => String(c.id ?? "")));
  const AJUSTE = /^\s*ajuste\s+(de\s+)?saldo\s*$/i;
  const RESOLVIDA = /* @__PURE__ */ new Set(["green", "red", "void", "half_green", "half_red", "cashout"]);
  const num3 = (v) => typeof v === "number" && Number.isFinite(v) ? v : typeof v === "string" && v.trim() !== "" && Number.isFinite(Number(v)) ? Number(v) : null;
  const criada = (b) => Date.parse(typeof b.created_at === "string" ? b.created_at : b.bet_date);
  const b3 = new Date(agora - 3 * 36e5);
  const iniMes = Date.UTC(b3.getUTCFullYear(), b3.getUTCMonth(), 1, 3);
  const reset = /* @__PURE__ */ new Map();
  for (const b of ap.corpo) {
    if (!b || typeof b !== "object" || !AJUSTE.test(String(b.event_name ?? ""))) continue;
    const k = String(b.bankroll_id ?? "");
    const t = criada(b);
    if (Number.isFinite(t) && !(reset.get(k) >= t)) reset.set(k, t);
  }
  const nomeDe = new Map(pl.corpo.filter(Boolean).map((c) => [String(c.id ?? ""), nome(c.name)]));
  const desdeDe = (k) => desdes && Number.isFinite(desdes[nomeDe.get(k)]) ? desdes[nomeDe.get(k)] : Infinity;
  const corte = (k) => reset.has(k) ? Math.min(iniMes, reset.get(k), desdeDe(k)) - 15 * 864e5 : -Infinity;
  const corta2 = (s) => typeof s === "string" && s.length > 160 ? s.slice(0, 160) : s;
  const apostas = [];
  const anteriores = /* @__PURE__ */ new Map();
  let fora = 0;
  for (const b of ap.corpo) {
    if (!b || typeof b !== "object") {
      apostas.push(b);
      continue;
    }
    const k = String(b.bankroll_id ?? "");
    if (!ids.has(k)) {
      fora++;
      continue;
    }
    const data = Date.parse(b.bet_date);
    const c = corte(k);
    const antiga = RESOLVIDA.has(b.result) && typeof b.bet_date === "string" && Number.isFinite(data) && num3(b.bet_amount) != null && !AJUSTE.test(String(b.event_name ?? "")) && data < c && !(criada(b) >= c);
    if (antiga) {
      const a = anteriores.get(k) ?? { bankroll_id: k, quantidade: 0, lucro: 0 };
      a.quantidade++;
      a.lucro += num3(b.profit_loss) ?? 0;
      anteriores.set(k, a);
      continue;
    }
    apostas.push({ id: b.id, bet_date: b.bet_date, bookmaker: b.bookmaker, event_name: corta2(b.event_name), market: corta2(b.market), odds: b.odds, bet_amount: b.bet_amount, result: b.result, profit_loss: b.profit_loss, created_at: b.created_at, bankroll_id: b.bankroll_id, units_bet: b.units_bet, commission: b.commission });
  }
  return [...rede.filter((r) => r !== ap && r?.operacao !== "prostake:recorte"), { operacao: "prostake:apostas", corpo: apostas }, { operacao: "prostake:recorte", corpo: { versao: 1, escolhidas: lista, anteriores: [...anteriores.values()], fora, em: new Date(agora).toISOString() } }];
}
export function situacaoProstake(resumo, agora = Date.now(), perfilExtra = false) {
  if (perfilExtra && (!resumo?.prostake || resumo.prostake === "desligado")) return { estado: "desligado", icone: "confira", texto: "ProStake só no perfil principal." };
  const ps = (resumo?.paginas ?? []).find((p) => p?.fonte === "prostake");
  if (ps) {
    const problema = ps.problema || (!ps.rede?.length ? "a escuta não guardou nada do ProStake" : null);
    if (problema) return { estado: "falhou", icone: "falhou", texto: `não lido — ${problema}` };
    const n = (op) => ps.rede.find((r) => r.operacao === op)?.corpo?.length ?? 0;
    const seg = ps.diag?.fechouMs ? ` em ${Math.max(1, Math.round(ps.diag.fechouMs / 1e3))} s` : "";
    const antigas = (ps.rede.find((r) => r.operacao === "prostake:recorte")?.corpo?.anteriores ?? []).reduce((s, a) => s + (Number(a?.quantidade) || 0), 0);
    const t = ps.diag?.tamanho;
    const tam = (kb) => kb >= 1e3 ? `${(kb / 1e3).toFixed(1).replace(".", ",")} MB` : `${kb} KB`;
    const extra = [antigas ? `+${antigas.toLocaleString("pt-BR")} antigas resolvidas só somadas` : "", t ? `${tam(t.antesKb)} → ${tam(t.depoisKb)}` : "", t && t.escolhidas === false ? "sem recorte por planilha: a extensão não respondeu quais planilhas usar" : ""].filter(Boolean).join("; ");
    return { estado: "lido", icone: "ok", texto: `lido${seg}: ${n("prostake:planilhas")} planilha(s), ${n("prostake:apostas").toLocaleString("pt-BR")} aposta(s)${extra ? ` (${extra})` : ""}. O lucro do mês (planilha × app) e as apostas a conferir aparecem ao Confirmar.` };
  }
  if (resumo?.prostake === "lendo" && agora - (resumo.criadoEm ?? agora) > 3 * 6e4) return { estado: "nao-lido", icone: "falhou", texto: "não lido — a leitura do ProStake foi interrompida (o navegador encerrou a extensão no meio). Atualize de novo." };
  if (resumo?.prostake === "lendo") return { estado: "lendo", icone: "andamento", texto: "lendo… (as casas já podem ser confirmadas)." };
  if (resumo?.prostake === "desligado") return { estado: "desligado", icone: "confira", texto: "ProStake desligado nas Configurações." };
  return { estado: "nao-lido", icone: "confira", texto: "não lido nesta rodada (leitura parada no meio ou de uma casa só)." };
}
export function lerValorBr(texto) {
  const t = String(texto ?? "").trim().replace(/\s|R\$|US\$|\$/g, "");
  if (!t) return null;
  const norm = t.includes(",") || /^\d{1,3}(\.\d{3})+$/.test(t) ? t.replace(/\./g, "").replace(",", ".") : t;
  if (!/^-?\d+(\.\d{1,2})?$/.test(norm)) return null;
  return Number(norm);
}
const valorManual = (v, m) => new Intl.NumberFormat("pt-BR", { style: "currency", currency: m === "USD" ? "USD" : "BRL" }).format(v ?? 0);
export function respostasManuais(manuais, respostas = {}) {
  const corpo = {};
  const erros = [];
  const semResposta = [];
  for (const m of manuais ?? []) {
    if (m.problema) continue;
    const r = respostas[m.chave];
    if (r?.igual) (corpo.iguais ??= []).push(m.chave);
    else if (r?.texto != null && String(r.texto).trim()) {
      const v = lerValorBr(r.texto);
      if (v == null || v < 0) erros.push({ chave: m.chave, texto: `${m.nome}: valor inválido ("${String(r.texto).trim()}")` });
      else corpo[m.chave] = v;
    } else semResposta.push(m);
  }
  return { corpo, erros, semResposta };
}
export function tituloManuais(manuais) {
  const nomes = (manuais ?? []).map((m) => ({ banco: "Banco", phantom: "Phantom", p2p: "P2P" })[m.chave]).filter(Boolean);
  if (!nomes.length) return "Banco";
  return nomes.length === 1 ? nomes[0] : `${nomes.slice(0, -1).join(", ")} e ${nomes.at(-1)}`;
}
export function linhaManuais(manuais) {
  const problemas = (manuais ?? []).filter((m) => m.problema);
  const hoje = (manuais ?? []).filter((m) => !m.problema && m.atualizadoHoje);
  const velhos = (manuais ?? []).filter((m) => !m.problema && !m.atualizadoHoje);
  const partes = [];
  if (hoje.length) partes.push(hoje.map((m) => `${m.nome} ${valorManual(m.valor, m.moeda)}`).join(", "));
  if (velhos.length) partes.push(`não atualizado hoje: ${velhos.map((m) => `${m.nome} (fica ${valorManual(m.valor, m.moeda)})`).join(", ")}`);
  for (const m of problemas) partes.push(`${m.nome}: ${m.problema}`);
  return { texto: partes.join(" · ") || "nada para perguntar", erro: velhos.length > 0 || problemas.length > 0 };
}
export function desdesDosFiltros(filtros) {
  if (!Array.isArray(filtros)) return null;
  const out = {};
  for (const f of filtros) {
    const datas = [f?.desde, ...(f?.casas ?? []).filter((c) => c?.incluida !== false).map((c) => c?.desde)].map((d) => typeof d === "string" ? Date.parse(d) : NaN).filter(Number.isFinite);
    if (typeof f?.planilha === "string" && datas.length) out[f.planilha.trim().toLowerCase()] = Math.min(...datas);
  }
  return out;
}
export const casasNaoLidas = (casas) => (casas ?? []).filter((c) => !c.ok).map((c) => c.nome);
const num2 = (v) => Math.abs(v).toLocaleString("pt-BR", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
export function textoBateDinheiro(bate, dif) {
  const v = dif == null || Math.abs(dif) < 5e-3 ? "" : ` · ${dif > 0 ? "sobram" : "faltam"} R$${num2(dif)}`;
  return `${bate ? "✓ Bate" : "⚠ Não bate"}${v}`;
}
const reais = (v, comSinal3 = true) => `${comSinal3 ? v < 0 ? "−" : "+" : v < 0 ? "−" : ""}R$ ${num2(v)}`;
const dolares = (v) => `US$ ${v < 0 ? "−" : ""}${num2(v)}`;
const diaMes = (iso) => new Date(iso).toLocaleDateString("pt-BR", { day: "2-digit", month: "2-digit", timeZone: "America/Sao_Paulo" });
const ROTULO_ITEM = [["SO_NA_CASA", "Falta planilhar"], ["DIFERENTE", "Resultado diferente"], ["FALTA_MARCAR", "Falta marcar o resultado na planilha"], ["SO_NA_PLANILHA", "Só na planilha (não achei na casa)"], ["SEM_RESULTADO_NA_CASA", "A extensão ainda não leu o resultado da casa"], ["NAO_CASOU", "Não consegui casar"]];
const FRASE_ITEM = { SO_NA_CASA: (n) => `Planilhar ${n === 1 ? "esta aposta" : `estas ${n} apostas`}`, DIFERENTE: () => "Corrigir na planilha", FALTA_MARCAR: () => "Marcar o resultado na planilha", SO_NA_PLANILHA: () => "Ver se é de outra conta (botão) ou se falta na casa", SEM_RESULTADO_NA_CASA: () => "Nada a fazer: a extensão ainda não leu o resultado", NAO_CASOU: () => "Conferir à mão (não consegui casar)" };
const num2s = (v) => Number(v).toFixed(2).replace(".", ",");
const diaHora = (iso) => {
  const t = Date.parse(iso);
  if (!Number.isFinite(t)) return "";
  const d = new Date(t - 3 * 36e5);
  const p2 = (x) => String(x).padStart(2, "0");
  const dia = `${p2(d.getUTCDate())}/${p2(d.getUTCMonth() + 1)}`;
  return d.getUTCHours() || d.getUTCMinutes() ? `${dia} ${p2(d.getUTCHours())}:${p2(d.getUTCMinutes())}` : dia;
};
function itemOqueFazer(i, moedaPl) {
  const u = moedaPl === "BRL" ? "R$" : "US$";
  if (!i.jogo) return { casa: i.casa, texto: i.texto, titulo: `${i.casa} · ${i.texto}`, detalhe: "", dif: "", copiar: null, pxId: null, candidata: null, bruto: i, moedaPl };
  const valor = typeof i.valor === "number" ? `${u} ${num2s(i.valor)}` : "";
  const odd = typeof i.odd === "number" ? `@ ${num2s(i.odd)}` : "";
  return { casa: i.casa, texto: i.texto, titulo: [i.casa, diaHora(i.data), i.jogo].filter(Boolean).join(" · "), detalhe: [i.mercado, [valor, odd].filter(Boolean).join(" ")].filter(Boolean).join(" · "), dif: i.dif ?? "", copiar: i.copiar?.texto ?? null, pxId: (i.tipo === "SO_NA_PLANILHA" || i.tipo === "SEM_RESULTADO_NA_CASA") && i.pxId ? i.pxId : null, candidata: i.candidata?.texto ? `mais parecida: ${i.candidata.texto}, ${i.candidata.motivo}` : i.candidata?.motivo ?? null, bruto: i, moedaPl };
}
export function relatorioFinal({ relatorio, casas = [], erros = [], desde = null, ignoradas = null }) {
  const planilhasTodas = Array.isArray(relatorio?.planilhas) ? relatorio.planilhas : [];
  const arr2 = (v) => Math.round(v * 100) / 100;
  const sobraDe = (p) => {
    const m = p?.lucroMes;
    if (p?.bateu || !m || typeof m.app !== "number" || typeof m.planilha !== "number") return 0;
    const resto = m.app - m.planilha - (m.arredondamento ?? 0) - (m.foraDaConta ?? 0);
    const semRes = arr2((Array.isArray(p.itens) ? p.itens : []).filter((i) => i.tipo === "SEM_RESULTADO_NA_CASA").reduce((s, i) => s + (i.impacto ?? 0), 0));
    return resto - semRes >= 0.015 ? arr2(resto) : 0;
  };
  const comSobra = planilhasTodas.filter((p) => sobraDe(p) > 0);
  const ficaNaSobra = (p, i) => comSobra.includes(p) && i.tipo !== "SO_NA_CASA";
  const sobras = comSobra.map((p) => ({ nome: p.planilha?.nome ?? "", moeda: p.planilha?.moeda === "BRL" ? "BRL" : "USD", valor: sobraDe(p), texto: `${p.planilha?.nome ?? ""} ✓ Bate · sobram ${p.planilha?.moeda === "BRL" ? "R$" : "US$"} ${num2s(sobraDe(p))}`, itens: (Array.isArray(p.itens) ? p.itens : []).filter((i) => ficaNaSobra(p, i) && i.tipo !== "SEM_RESULTADO_NA_CASA").map((i) => itemOqueFazer(i, p.planilha?.moeda)) }));
  const ign = ignoradas && typeof ignoradas === "object" ? ignoradas : {};
  const ignorada = (i) => {
    if (i.tipo !== "DIFERENTE") return false;
    const e = Object.prototype.hasOwnProperty.call(ign, chaveIgnorar(i)) ? ign[chaveIgnorar(i)] : null;
    return !!e && (e.sinal == null || e.sinal === sinalIgnorar(i));
  };
  const todosComIgnoradas = planilhasTodas.flatMap((p) => (Array.isArray(p.itens) ? p.itens : []).filter((i) => !ficaNaSobra(p, i)).map((i) => ({ ...i, planilha: p.planilha?.nome ?? "", moedaPl: p.planilha?.moeda })));
  const ignoradosItens = todosComIgnoradas.filter(ignorada);
  const todos = todosComIgnoradas.filter((i) => !ignorada(i));
  const corte = Date.parse(desde ?? "");
  const ehAntes = (i) => i.tipo === "SO_NA_CASA" && Number.isFinite(corte) && Date.parse(i.data ?? "") < corte;
  const naoLidas = casasNaoLidas(casas);
  const ehNaoLida = (i) => naoLidas.includes(i.casa);
  const nAntes = todos.filter(ehAntes).length;
  const itens = todos.filter((i) => !ehAntes(i) && !ehNaoLida(i));
  const conhecidos = new Set(ROTULO_ITEM.map(([t]) => t));
  const grupos = [...ROTULO_ITEM, ["?", "Outros itens"]].map(([tipo, rotulo]) => {
    const l = itens.filter((i) => tipo === "?" ? !conhecidos.has(i.tipo) : i.tipo === tipo);
    return { tipo, rotulo, frase: FRASE_ITEM[tipo]?.(l.length) ?? "", itens: l.map((i) => itemOqueFazer(i, i.moedaPl)) };
  }).filter((g) => g.itens.length);
  const outras = planilhasTodas.filter((p) => p.outrasContas?.quantidade).map((p) => {
    const o = p.outrasContas;
    return `${o.quantidade} ${o.quantidade === 1 ? "aposta" : "apostas"} de outras contas, ${p.planilha?.moeda === "BRL" ? "R$" : "US$"} ${num2s(o.valor ?? 0)}`;
  });
  const antes = nAntes ? `${nAntes} ${nAntes === 1 ? "aposta" : "apostas"} de antes de ${diaMes(corte)} fora da conferência (o Planilhador também não grava)` : "";
  const infos = planilhasTodas.flatMap((p) => Array.isArray(p.informativos) ? p.informativos : []);
  const restritas = [...new Set(infos.filter((i) => i.tipo === "CASA_RESTRITA").map((i) => String(i.casa ?? "").trim()))].filter(Boolean).map((c) => `${c} · resultado não disponível (conta restrita)`);
  const cashouts = infos.filter((i) => i.tipo === "CASHOUT_FORA");
  const foraDaLista0 = cashouts.length ? [`${cashouts.length === 1 ? "1 cash out" : `${cashouts.length} cash outs`} fora da planilha (${cashouts.map((i) => i.jogo).filter(Boolean).join(", ")}): em "Fora da lista"`] : [];
  const lancadas = infos.filter((i) => i.tipo === "LANCADA_A_MAO").map((i) => [String(i.casa ?? "").trim(), diaHora(i.data), i.jogo, i.mercado].filter(Boolean).join(" · ") + " · lançada à mão (a casa não mostra o jogo)");
  const semJogo = infos.filter((i) => i.tipo === "SEM_JOGO_FORA").map((i) => [String(i.casa ?? "").trim(), diaHora(i.data), i.jogo].filter(Boolean).join(" · ") + " · sem o jogo na casa: em “Fora da lista” do Planilhar (planilhe à mão se quiser)");
  const foraDaLista = [...foraDaLista0, ...lancadas, ...semJogo];
  const planilha = relatorio ? { conferidas: planilhasTodas.reduce((s, p) => s + (p.comparacao?.app?.total ?? 0), 0), grupos, sobras, outrasContas: outras.join(" · "), antes, restritas, foraDaLista, mes: typeof relatorio.mes === "string" ? relatorio.mes : null, nomes: planilhasTodas.map((p) => p.planilha?.nome ?? "").filter(Boolean), outrasN: planilhasTodas.filter((p) => p.outrasContas?.quantidade).map((p) => ({ quantidade: p.outrasContas.quantidade, valor: p.outrasContas.valor ?? 0, moeda: p.planilha?.moeda === "BRL" ? "BRL" : "USD" })), cashoutsL: cashouts.map((i) => ({ casa: String(i.casa ?? "").trim(), jogo: i.jogo ?? "" })), semJogoN: infos.filter((i) => i.tipo === "SEM_JOGO_FORA").length, semJogoInfos: planilhasTodas.flatMap((p) => (Array.isArray(p.informativos) ? p.informativos : []).filter((i) => i.tipo === "LANCADA_A_MAO" || i.tipo === "SEM_JOGO_FORA").map((i) => ({ ...i, moedaPl: p.planilha?.moeda }))), ignoradosItens: ignoradosItens.map((i) => itemOqueFazer(i, i.moedaPl)) } : null;
  const d = relatorio?.dinheiro;
  let lucro = null;
  if (d?.motivo) lucro = { motivo: d.motivo };
  else if (d && d.status === "DIFERENCA" && naoLidas.length) lucro = { motivo: `Leitura incompleta (não lida: ${naoLidas.join(", ")}): rode o Atualizar de novo.`, incompleta: true };
  else if (d && typeof d.lucroPlanilha === "number") {
    const aMais = Number(d.sobraInfo ?? (d.status === "DIFERENCA" && Number(d.semExplicacao) > 0 ? d.semExplicacao : 0)) || 0;
    const bate = d.status === "BATEU" || aMais > 0;
    const sem = !bate && Math.abs(d.semExplicacao ?? 0) >= 0.05 ? `sem explicação ${reais(d.semExplicacao)}` : "";
    const sobra = aMais > 0 ? `sobra ${reais(aMais).replace(/^\+/, "")} a mais (só informação)` : bate && Math.abs(d.sobra ?? 0) >= 0.05 ? `${reais(Math.abs(d.sobra)).replace(/^\+/, "")} de arredondamento e cotação` : "";
    const aj = Array.isArray(d.ajustes) && d.ajustes.length ? d.ajustes : null;
    lucro = { planilha: reais(d.lucroPlanilha), real: reais(d.lucroReal), bate, diferencaTexto: bate ? "Bate" : reais(d.diferenca), sobra, explicacao: sem, ajustes: aj ? { total: reais(aj.reduce((s, a) => s + a.valor, 0)), linhas: aj.map((a) => `${diaMes(a.data)} · ${a.planilha} · ${a.moeda === "USD" ? `${dolares(a.valorMoeda)} = ` : ""}${reais(a.valor)}`) } : null };
  }
  const falhas = casas.filter((c) => !c.ok).length;
  const falta = d?.status === "DIFERENCA" && !(Number(d.semExplicacao) > 0);
  const problemas = itens.length + falhas + erros.length + (falta && !naoLidas.length ? 1 : 0);
  return { titulo: problemas ? `${problemas} ${problemas === 1 ? "coisa" : "coisas"} para ver` : "Tudo certo", problemas, casas: { lista: casas, falhas }, planilha, lucro, erros };
}
export function chaveIgnorar(i) {
  const b = i?.bruto ?? i ?? {};
  return b.apostaId ? `${b.casaId ?? b.casa ?? ""}|${b.apostaId}` : `${b.casa ?? ""}|${b.data ?? ""}|${b.jogo ?? ""}|${b.valor ?? ""}`;
}
export function sinalIgnorar(i) {
  const b = i?.bruto ?? i ?? {};
  return b.tipo === "DIFERENTE" ? `DIFERENTE|${b.dif ?? ""}` : String(b.tipo ?? "");
}
export const chaveCorrigir = (i) => {
  const b = i?.bruto ?? i ?? {};
  return `${chaveIgnorar(b)}|${b.gravar?.id ?? ""}`;
};
export const chavePlanilhada = (i) => `${String((i?.bruto ?? i)?.casa ?? "").trim()}|${(i?.bruto ?? i)?.apostaId ?? ""}`;
const MESES_CURTOS = ["jan", "fev", "mar", "abr", "mai", "jun", "jul", "ago", "set", "out", "nov", "dez"];
const RES_NOME = { green: "green", red: "red", void: "anulada", half_green: "½ green", half_red: "½ red", cashout: "cashout", pending: "pendente" };
const menos = (t) => t.replace(/^-/, "−");
const v2 = (v) => menos(num2s(v));
const comSinal2 = (v) => v > 4e-3 ? `+${num2s(v)}` : v < -4e-3 ? `−${num2s(Math.abs(v))}` : num2s(0);
const plural = (n, um, varios) => `${n} ${n === 1 ? um : varios}`;
const diaHoraCheio = (ms) => {
  if (!Number.isFinite(ms)) return "";
  const d = new Date(ms - 3 * 36e5);
  const p2 = (x) => String(x).padStart(2, "0");
  return `${p2(d.getUTCDate())}/${p2(d.getUTCMonth() + 1)} ${p2(d.getUTCHours())}:${p2(d.getUTCMinutes())}`;
};
function resultadoDaCasa(dif) {
  const m = /^(.+?) \((-?\d+(?:\.\d+)?)\)$/.exec(String(dif ?? "").trim());
  const nome = (m ? m[1] : String(dif ?? "").trim()) || "";
  const v = m ? Number(m[2]) : null;
  const tipo = /aberta/i.test(nome) ? "ambar" : /green|ganh/i.test(nome) ? "verde" : /red|perd/i.test(nome) ? "vermelho" : "cinza";
  return { texto: v == null ? nome : `${nome} ${tipo === "verde" ? comSinal2(v) : v2(v)}`, tipo };
}
function linhaQuadro(o) {
  const i = o.bruto ?? o;
  const u = o.moedaPl === "BRL" ? "R$" : "US$";
  const res = resultadoDaCasa(i.dif);
  const odd = typeof i.odd === "number" ? `@${num2s(i.odd)}` : "";
  const r = i.resultados;
  return { chave: chaveIgnorar(i), chaveCorr: chaveCorrigir(i), sinal: sinalIgnorar(i), tipo: i.tipo, casa: String(i.casa ?? "").trim(), quando: i.data ? diaHora(i.data) : "", valor: typeof i.valor === "number" ? `${u} ${num2s(i.valor)}` : "", resultado: res.texto, resTipo: res.tipo, jogo: i.jogo || o.texto || "", mercado: [i.mercado, odd].filter(Boolean).join(" "), copiar: i.copiar?.texto ?? null, pxId: o.pxId ?? null, antes: r ? `${RES_NOME[r.planilha.res] ?? r.planilha.res} ${v2(r.planilha.lucro)}` : null, depois: r ? `${RES_NOME[r.casa.res] ?? r.casa.res} ${v2(r.casa.lucro)}` : null, difTexto: r ? comSinal2(r.dif) : null, resPl: r?.planilha?.res ?? null, resCasa: r?.casa?.res ?? null, podeCorrigir: !!i.gravar, semGravar: i.semGravar ?? null, bruto: i };
}
const ICONE_GRUPO = { FALTA_MARCAR: ["ambar", "!"], SO_NA_PLANILHA: ["ambar", "?"], NAO_CASOU: ["cinza", "?"], "?": ["cinza", "•"] };
export function resultadosLidos(registro) {
  if (!registro || typeof registro !== "object" || !Array.isArray(registro.casas)) return null;
  const res = {};
  for (const c of registro.casas) {
    for (const x of Array.isArray(c?.ids) ? c.ids : []) {
      const k = String(x).lastIndexOf("|");
      if (k <= 0) continue;
      const r = String(x).slice(k + 1);
      if (r && r !== "A" && r !== "E") res[String(x).slice(0, k)] = r;
    }
  }
  return { em: typeof registro.lidaEm === "string" ? registro.lidaEm : null, res };
}
export function juntarLidos(anterior, novo, max = 3e3) {
  if (!novo?.res) return anterior ?? null;
  const res = Object.entries({ ...anterior?.res && typeof anterior.res === "object" ? anterior.res : {}, ...novo.res });
  return { em: novo.em ?? anterior?.em ?? null, res: Object.fromEntries(res.slice(Math.max(0, res.length - max))) };
}
const ehIgnorada = (reg, i) => {
  const k = chaveIgnorar(i);
  const e = Object.prototype.hasOwnProperty.call(reg, k) ? reg[k] : null;
  return !!e && (e.sinal == null || e.sinal === sinalIgnorar(i));
};
const IGNORA_NO_QUADRO = /* @__PURE__ */ new Set(["DIFERENTE", "NAO_CASOU", "LANCADA_A_MAO", "SEM_JOGO_FORA"]);
const tipoDoRes = (t) => /green/i.test(t ?? "") ? "verde" : /red/i.test(t ?? "") ? "vermelho" : /pend|aberta/i.test(t ?? "") ? "ambar" : "cinza";
const maiuscula = (t) => String(t ?? "").replace(/^./, (c) => c.toUpperCase());
const nomesDasCasas = (l) => [...new Set(l.map((x) => String(x.casa ?? "").trim()).filter(Boolean))];
const umaCasa = (nomes) => nomes.length === 1 ? `a ${nomes[0]}` : "a casa";
function fraseIguais(nCasa, nPl) {
  const d = nCasa - nPl;
  const fim = d > 0 ? [`. ${d === 1 ? "Falta" : "Faltam"} `, { b: String(d) }, " na planilha, mas não dá para saber quais."] : d < 0 ? [`. ${-d === 1 ? "Sobra" : "Sobram"} `, { b: String(-d) }, " na planilha, mas não dá para saber quais."] : [". Os resultados não batem, mas não dá para saber quais."];
  return ["Na casa tem ", { b: String(nCasa) }, ", na planilha tem ", { b: String(nPl) }, ...fim];
}
export function grupoSemNome(l) {
  const i = l.bruto ?? {};
  const ig = i.iguais;
  const m = /^(\d+) na casa × (\d+) na planilha/.exec(i.dif ?? "");
  const nCasa = ig?.nCasa ?? (m ? Number(m[1]) : 0);
  const nPl = ig?.nPlanilha ?? (m ? Number(m[2]) : 0);
  const ids = Array.isArray(ig?.idsCasa) ? ig.idsCasa.map(String) : (/\(([\d,\s]+)\)\s*$/.exec(i.jogo ?? "")?.[1] ?? "").split(/,\s*/).filter(Boolean);
  const u = l.valor ? l.valor.split(" ")[0] : "";
  const planilha = Array.isArray(ig?.planilha) ? ig.planilha.map((x) => {
    const [dia, hora] = diaHora(x.data).split(" ");
    return { dia, hora: hora ?? "", jogo: x.jogo ?? "", mercado: [x.mercado, typeof x.odd === "number" ? `@${num2s(x.odd)}` : ""].filter(Boolean).join(" "), res: x.res ?? "", resTipo: tipoDoRes(x.res) };
  }) : String(i.candidata?.texto ?? "").split(" | ").filter((t) => t && !/^\+\d+$/.test(t)).map((t) => ({ dia: "", hora: "", jogo: t, mercado: "", res: "", resTipo: "cinza" }));
  return { ...l, semNome: true, nCasa, nPl, ids, planilha, planilhaFora: Math.max(0, nPl - planilha.length), cabeca: [diaHora(i.data).split(" ")[0], typeof i.valor === "number" ? `${u} ${num2s(i.valor)} cada`.trim() : ""].filter(Boolean).join(" · "), titulo: `${plural(nCasa, "aposta", "apostas iguais")} sem nome do jogo`, frase: fraseIguais(nCasa, nPl) };
}
const handicap = (h) => h.split(",").map((x) => x.replace(".", ",")).join(" / ");
function selecoesDoTexto(jogo) {
  const out = [];
  for (const t of String(jogo ?? "").split(/,\s+/).map((x) => x.trim()).filter(Boolean)) {
    if (out.length && /^(menos|mais|exatamente) de /i.test(t)) {
      out[out.length - 1].mercados.push(t);
      continue;
    }
    const h = /^(.*\S)\s+([+-]\d+(?:\.\d+)?(?:,[+-]?\d+(?:\.\d+)?)*)$/.exec(t);
    out.push(h ? { nome: h[1], mercados: [`Handicap ${handicap(h[2])}`] } : { nome: t, mercados: [] });
  }
  return out;
}
const NOME_MULT = { 2: "Dupla", 3: "Tripla" };
export function itemSemJogo(i) {
  const u = i.moedaPl === "BRL" ? "R$" : "US$";
  const base = { chave: chaveIgnorar(i), sinal: sinalIgnorar(i), tipo: i.tipo, casa: String(i.casa ?? "").trim(), quando: i.data ? diaHora(i.data) : "", jogo: i.jogo ?? "", bruto: i };
  let titulo = i.jogo ?? "";
  let mercado = i.mercado ?? "";
  let selecoes = [];
  if (i.tipo === "LANCADA_A_MAO") {
    const jogos = String(i.jogo ?? "").split(/\s+•\s+/).filter(Boolean);
    if (jogos.length > 1) {
      const mercs = String(i.mercado ?? "").split(/\s+\+\s+/).filter(Boolean);
      const casa = mercs.length === jogos.length;
      selecoes = jogos.map((j, k) => ({ nome: j, mercados: casa ? [mercs[k]] : [] }));
      titulo = `${NOME_MULT[jogos.length] ?? "Múltipla"} · ${jogos.length} jogos`;
      mercado = casa ? "" : i.mercado ?? "";
    }
  } else {
    const sel = selecoesDoTexto(i.jogo);
    if (sel.length > 1) {
      selecoes = sel;
      titulo = `Múltipla · ${sel.length} seleções`;
      mercado = "";
    } else if (sel.length === 1) {
      titulo = sel[0].nome;
      mercado = sel[0].mercados.join(" · ");
    }
  }
  const copiar = i.tipo === "SEM_JOGO_FORA" ? [base.casa, base.quando, i.jogo, [typeof i.valor === "number" ? `${u} ${num2s(i.valor)}` : "", typeof i.odd === "number" ? `@ ${num2s(i.odd)}` : ""].filter(Boolean).join(" "), String(i.dif ?? "").replace(/\((-?)(\d+)\.(\d+)\)/, (_, s, a, b) => `(${s ? "−" : ""}${a},${b})`)].filter(Boolean).join(" · ") : null;
  return { ...base, titulo, mercado, selecoes, copiar };
}
function secoesSobra(vis) {
  const ehSemNome = (l) => l.tipo === "NAO_CASOU" && /sem o nome do jogo/.test(l.bruto?.jogo ?? "");
  const secoes = [];
  const dif = vis.filter((l) => l.tipo === "DIFERENTE");
  if (dif.length) secoes.push({ id: "dif", titulo: "Resultado diferente", itens: dif });
  const sn = vis.filter(ehSemNome);
  if (sn.length) secoes.push({ id: "semnome", titulo: "Sem nome do jogo", texto: `${maiuscula(umaCasa(nomesDasCasas(sn)))} não mostra o jogo nessas apostas. Comparei só por valor e data.`, grupos: sn.map(grupoSemNome) });
  const resto = vis.filter((l) => l.tipo !== "DIFERENTE" && !ehSemNome(l));
  for (const [tipo, rotulo] of [...ROTULO_ITEM, ["?", "Outros itens"]]) {
    const l = resto.filter((x) => tipo === "?" ? !ROTULO_ITEM.some(([t]) => t === x.tipo) : x.tipo === tipo);
    if (l.length) secoes.push({ id: `t-${tipo}`, titulo: rotulo, itens: l });
  }
  return secoes;
}
export function quadroPlanilha(r, { atualizadoEm = null, ignoradas = null, feitos = null, lidos = null } = {}) {
  const pl = r?.planilha;
  if (!pl) return null;
  const corr = feitos?.corrigidas ?? {};
  const plan = feitos?.planilhadas ?? {};
  const doGrupo = (t) => (pl.grupos.find((g) => g.tipo === t)?.itens ?? []).map(linhaQuadro);
  const soTodas = doGrupo("SO_NA_CASA");
  const falta = soTodas.filter((i) => !plan[chavePlanilhada(i)]);
  const planilhadas = soTodas.length - falta.length;
  const dif = doGrupo("DIFERENTE").map((i) => ({ ...i, corrigida: Object.prototype.hasOwnProperty.call(corr, i.chaveCorr) }));
  const corrigidas = dif.filter((i) => i.corrigida).length;
  const difPend = dif.length - corrigidas;
  const lidosEm = Date.parse(lidos?.em ?? "");
  const lidosValem = !!lidos?.res && Number.isFinite(lidosEm) && !(Number.isFinite(Number(atualizadoEm)) && Number(atualizadoEm) > lidosEm);
  const semres = doGrupo("SEM_RESULTADO_NA_CASA").map((l) => {
    const deu = lidosValem && l.bruto?.apostaId ? lidos.res[l.bruto.apostaId] : null;
    return deu ? { ...l, casaDeu: deu, resultado: `casa: ${String(deu).toLowerCase()} · app: aberta`, resTipo: /GREEN/i.test(deu) ? "verde" : /RED/i.test(deu) ? "vermelho" : "cinza" } : l;
  });
  const semresDeu = semres.filter((l) => l.casaDeu);
  const atualizarSemres = [...semresDeu.reduce((m, l) => {
    const k = l.bruto?.casaId;
    if (k) m.set(k, { casaId: k, casa: l.casa, n: (m.get(k)?.n ?? 0) + 1 });
    return m;
  }, /* @__PURE__ */ new Map()).values()];
  const subSemres = semresDeu.length ? `${semresDeu.length} já ${semresDeu.length === 1 ? "tem" : "têm"} resultado na casa (lido ${diaHoraCheio(lidosEm)}): rode Atualizar para gravar na extensão${semres.length > semresDeu.length ? ` · ${semres.length - semresDeu.length} a casa ainda não mostra` : ""}` : "A casa ainda não mostra resultado; confira à mão";
  const outrosGrupos = pl.grupos.filter((g) => !["SO_NA_CASA", "DIFERENTE", "SEM_RESULTADO_NA_CASA"].includes(g.tipo));
  const nOutros = outrosGrupos.reduce((s, g) => s + g.itens.length, 0);
  const nOutrosApp = outrosGrupos.filter((g) => g.tipo !== "SO_NA_PLANILHA").reduce((s, g) => s + g.itens.length, 0);
  const outrasQ = (pl.outrasN ?? []).reduce((s, o) => s + o.quantidade, 0);
  const sobraItens = (pl.sobras ?? []).reduce((s, sb) => s + sb.itens.filter((i) => (i.bruto ?? i).tipo !== "SO_NA_PLANILHA").length, 0);
  const cashouts = pl.cashoutsL ?? [];
  const ign = pl.ignoradosItens ?? [];
  const total = pl.conferidas ?? 0;
  const base = Math.max(0, total - soTodas.length - dif.length - ign.length - semres.length - nOutrosApp - outrasQ - sobraItens - cashouts.length - (pl.semJogoN ?? 0));
  const batem = base + planilhadas + corrigidas;
  const barra = [["verde", batem, plural(batem, "bate", "batem")], ["vermelho", difPend, plural(difPend, "diferente", "diferentes")], ["azul", semres.length, `${semres.length} sem resultado`], ["cinza", ign.length, plural(ign.length, "ignorada", "ignoradas")]].filter(([, n]) => n > 0).map(([cor, n, texto]) => ({ cor, n, texto }));
  const nomesCasas = (r.casas?.lista ?? []).filter((c) => c.ok).map((c) => String(c.nome ?? "").trim()).filter(Boolean);
  const naoLi = (r.casas?.lista ?? []).filter((c) => !c.ok).map((c) => String(c.nome ?? "").trim()).filter(Boolean);
  const listaCasas = nomesCasas.length > 5 ? `${nomesCasas.slice(0, 4).join(", ")} e mais ${nomesCasas.length - 4}` : nomesCasas.join(", ");
  const [ano, mesN] = String(pl.mes ?? "").split("-").map(Number);
  const mes = mesN >= 1 && mesN <= 12 ? `${MESES_CURTOS[mesN - 1]}/${String(ano).slice(-2)}` : "";
  const nomesPl = pl.nomes ?? [];
  const comQual = nomesPl.length > 1 ? `com as planilhas ${nomesPl.slice(0, -1).join(", ")} e ${nomesPl[nomesPl.length - 1]}` : "com a planilha";
  const frase = `Li ${plural(total, "aposta", "apostas")}${nomesCasas.length ? ` em ${plural(nomesCasas.length, "casa", "casas")} (${listaCasas})` : ""} e comparei ${comQual}${mes ? ` de ${mes}` : ""}.${naoLi.length ? ` Não li ${naoLi.join(", ")}: ${naoLi.length === 1 ? "as apostas dela ficam" : "as apostas delas ficam"} para a próxima leitura.` : ""}`;
  const verde = (n, cor) => n ? cor : "verde";
  const reg = ignoradas && typeof ignoradas === "object" ? ignoradas : {};
  const escondidas = [];
  const visivel = (l) => IGNORA_NO_QUADRO.has(l.tipo) && ehIgnorada(reg, l.bruto ?? l) ? (escondidas.push(l), false) : true;
  const sobraCartoes = (pl.sobras ?? []).map((sb, k) => {
    const vis = sb.itens.map(linhaQuadro).map((l) => l.tipo === "DIFERENTE" ? { ...l, corrigida: Object.prototype.hasOwnProperty.call(corr, l.chaveCorr) } : l).filter(visivel);
    return { id: `sobra-${k}`, cor: "roxo", icone: sb.moeda === "BRL" ? "R$" : "₿", titulo: sb.nome, sub: `Saldo bate · sobram ${sb.moeda === "BRL" ? "R$" : "US$"} ${num2s(sb.valor)}`, n: vis.length, itens: vis, secoes: secoesSobra(vis), nota: "🔒 Nada é gravado sem o seu clique. Dá para desfazer depois." };
  });
  const sjVis = (pl.semJogoInfos ?? []).map(itemSemJogo).filter(visivel);
  const sjLanc = sjVis.filter((x) => x.tipo === "LANCADA_A_MAO");
  const sjFora = sjVis.filter((x) => x.tipo === "SEM_JOGO_FORA");
  const cartoes = [{ id: "conferidas", cor: "verde", icone: "✓", titulo: "Apostas conferidas", sub: "Na planilha, com resultado igual ao da casa", n: batem, itens: [], texto: `${plural(batem, "aposta bate", "apostas batem")} com a planilha (resultado igual ao da casa).` }, { id: "diferente", cor: verde(difPend, "vermelho"), icone: difPend ? "≠" : "✓", titulo: "Resultado diferente", sub: difPend ? "Valor da casa não bate com a planilha" : corrigidas ? `Corrigidas ${corrigidas} de ${dif.length} na planilha` : "Resultados iguais aos da casa", n: difPend, itens: dif }, { id: "semres", cor: verde(semres.length, "azul"), icone: semres.length ? "⏳" : "✓", titulo: "App não leu o resultado", sub: semres.length ? subSemres : "Nenhum resultado faltando", n: semres.length, itens: semres, atualizar: atualizarSemres }, ...outrosGrupos.map((g) => ({ id: `g-${g.tipo}`, cor: (ICONE_GRUPO[g.tipo] ?? ICONE_GRUPO["?"])[0], icone: (ICONE_GRUPO[g.tipo] ?? ICONE_GRUPO["?"])[1], titulo: g.rotulo, sub: g.frase, n: g.itens.length, itens: g.itens.map(linhaQuadro) })), ...sobraCartoes, ...sjVis.length ? [{ id: "semjogo", cor: "teal", icone: "✋", titulo: "A casa não mostra o jogo", sub: `${nomesDasCasas(sjVis).join(", ")} · confira e planilhe à mão se quiser`, n: sjVis.length, itens: sjVis, secoes: [...sjLanc.length ? [{ id: "lancadas", titulo: "Lançadas à mão", texto: `Estão na planilha, mas ${umaCasa(nomesDasCasas(sjLanc))} não mostra esse jogo. Se estiver certo, é só marcar ok.`, itens: sjLanc }] : [], ...sjFora.length ? [{ id: "fora", titulo: "Em “Fora da lista”", texto: "A casa não mostra o jogo, então ficaram em “Fora da lista” do Planilhar. Planilhe à mão se quiser.", itens: sjFora }] : []], nota: "Marcar ok tira a aposta das próximas leituras. Ela vai para a lista de ignoradas, onde dá para desfazer." }] : [], ...outrasQ ? [{ id: "outras", cor: "cinza", icone: "👤", titulo: "Outras contas", sub: `${(pl.outrasN ?? []).map((o) => `${plural(o.quantidade, "aposta", "apostas")} · ${o.moeda === "BRL" ? "R$" : "US$"} ${num2s(o.valor)}`).join(" · ")} · não entram na conta`, n: outrasQ, itens: [], texto: "Apostas marcadas como de outra conta: ficam fora do lucro desta planilha." }] : [], ...cashouts.length ? [{ id: "cashout", cor: "laranja", icone: "↗", titulo: "Cash out fora da lista", sub: cashouts.length === 1 ? `${cashouts[0].jogo} está em “Fora da lista”` : `${cashouts.length} cash outs estão em “Fora da lista”`, n: cashouts.length, itens: [], linhas: cashouts.map((c) => `${c.casa} · ${c.jogo}`) }] : []];
  const escondem = /* @__PURE__ */ new Set([...ign.map((i) => chaveIgnorar(i.bruto ?? i)), ...escondidas.map((l) => l.chave)]);
  const todasIgn = Object.entries(ignoradas && typeof ignoradas === "object" ? ignoradas : {});
  const lista = todasIgn.filter(([chave]) => escondem.has(chave)).sort(([, a], [, b]) => (b?.em ?? 0) - (a?.em ?? 0)).map(([chave, x]) => ({ chave, texto: [String(x?.casa ?? "").trim(), x?.jogo].filter(Boolean).join(" · ") || chave }));
  const paraPlanilhar = falta.length ? `${plural(falta.length, "aposta", "apostas")} para planilhar` : "";
  return { atualizado: diaHoraCheio(Number(atualizadoEm)), frase, barra, cartoes, paraPlanilhar, ignoradas: lista, ignoradasAntigas: todasIgn.length - lista.length, notas: [...pl.restritas ?? [], ...pl.semJogoInfos ? [] : (pl.foraDaLista ?? []).filter((t) => !/cash outs? fora da planilha/.test(t)), ...pl.antes ? [pl.antes] : []] };
}
export function podarIgnoradas(reg, agora = Date.now(), dias = 90) {
  const limite = agora - dias * 864e5;
  return Object.fromEntries(Object.entries(reg && typeof reg === "object" ? reg : {}).filter(([, x]) => x?.tipo === "SO_NA_CASA" || !(Number.isFinite(x?.em) && x.em < limite)));
}
export function mudarIgnoradas(guardado, { marcar = [], desfazer = [] } = {}, agora = Date.now()) {
  const novo = podarIgnoradas(guardado, agora);
  marcar.forEach((l, n) => novo[l.chave] = { casa: l.casa, jogo: l.jogo, tipo: l.tipo, sinal: l.sinal, em: agora + n });
  for (const k of desfazer) delete novo[k];
  return novo;
}
export const textoCorrigirTodas = (n) => n > 50 ? `✎ Corrigir 50 de ${n} na planilha (o resto no próximo clique)` : `✎ Corrigir ${n > 1 ? `todas (${n})` : "esta"} na planilha`;
export function mensagemCorrigir({ recusa = null, mandadas = 0, ok = 0, releu = false, erroReler = null } = {}) {
  const semReler = `mas não consegui reler a planilha para conferir (${erroReler ?? "resposta fora do formato"})`;
  if (recusa) return `O ProStake não confirmou${mandadas ? " uma das linhas" : ""}: ${recusa}. ${mandadas ? releu ? `${ok} feita(s) e conferida(s).` : `${ok} feita(s), ${semReler}. Confira no ProStake.` : "Nada foi mudado."}`;
  if (mandadas && !releu) return `Gravei ${mandadas === 1 ? "1 linha" : `${mandadas} linhas`}, ${semReler}. Confira no ProStake.`;
  return null;
}
const travaDoLucro = (v) => typeof v === "number" && Number.isFinite(v) ? { travaLucro: v } : {};
export const itensCorrigirPlanilha = (itens) => (itens ?? []).map((i) => i?.bruto ?? i).filter((i) => i?.gravar?.tipo === "corrigir" && i.gravar.patch).slice(0, 50).map((i) => ({ tipo: "corrigir-conferir", chave: chaveCorrigir(i), id: i.gravar.id, bankrollId: i.gravar.bankrollId, trava: i.gravar.trava, ...travaDoLucro(i.desfazer?.profit_loss), patch: i.gravar.patch }));
export const itensDesfazerPlanilha = (itens) => (itens ?? []).map((i) => i?.bruto ?? i).filter((i) => i?.gravar?.tipo === "corrigir" && i.desfazer).slice(0, 50).map((i) => ({ tipo: "corrigir-conferir", chave: chaveCorrigir(i), id: i.gravar.id, bankrollId: i.gravar.bankrollId, trava: i.gravar.patch.result, ...travaDoLucro(i.gravar.patch.profit_loss), patch: i.desfazer }));
export function linhaCasaSimples(casa, porCasa) {
  const fora = casa?.incluirNoAtualizar === false;
  const pl = porCasa?.[casa?.nome]?.planilha ?? (casa?.moeda === "USD" ? "US$" : "R$");
  const temEm = typeof casa?.emApostas === "number";
  const n = Number(casa?.abertas) || 0;
  const nf = Number(casa?.abertasFreebet) || 0;
  let textoEmJogo = null;
  if (!temEm) textoEmJogo = n ? `${n} ${n === 1 ? "aberta" : "abertas"}` : "nada em jogo";
  else if (!casa.emApostas) textoEmJogo = nf ? `${nf} ${nf === 1 ? "freebet aberta" : "freebets abertas"}` : "nada em jogo";
  let alerta = false;
  let dica = null;
  if (textoEmJogo === "nada em jogo" && !(Number(casa?.saldoAtual) > 0)) {
    const nunca = !casa?.ultimaLeituraEm || casa?.nova === true;
    textoEmJogo = nunca ? "⚠ Ainda não lida" : "⚠ Saldo 0 · conferir";
    dica = nunca ? "Ainda não lida: rode o Atualizar" : TEXTO_ZERADA;
    alerta = true;
  }
  return { sub: fora ? `${pl} · fora do Atualizar` : pl, valor: Number(casa?.saldoAtual) || 0, emJogo: temEm ? casa.emApostas : null, textoEmJogo, fora, alerta, dica };
}
const TEXTO_ZERADA = "Saldo 0 e nenhuma aposta: se não for isso, a leitura veio zerada (confira o login e abra Minhas apostas)";
function gruposPendentes(r, feitos) {
  const corr = feitos?.corrigidas ?? {};
  const plan = feitos?.planilhadas ?? {};
  return (r?.planilha?.grupos ?? []).map((g) => ({ ...g, itens: g.itens.filter((i) => g.tipo === "SO_NA_CASA" ? !plan[chavePlanilhada(i)] : g.tipo === "DIFERENTE" ? !Object.prototype.hasOwnProperty.call(corr, chaveCorrigir(i)) : true) })).filter((g) => g.itens.length);
}
export function linhasManchete(r, { feitos = null } = {}) {
  const n = (r?.casas?.lista ?? []).length;
  const ruins = (r?.casas?.lista ?? []).filter((c) => !c.ok).map((c) => c.nome);
  const out = [{ chave: "casas", nome: "Casas", tipo: ruins.length ? "er" : "ok", texto: ruins.length ? `não lida: ${ruins.join(", ")}` : `${n} ${n === 1 ? "lida" : "lidas"} ✓` }];
  const grupos = gruposPendentes(r, feitos).filter((g) => g.tipo !== "SEM_RESULTADO_NA_CASA");
  if (r?.planilha) out.push({ chave: "planilha", nome: "Planilha × app", tipo: grupos.length ? "av" : "ok", texto: grupos.length ? grupos.map((g) => `${g.rotulo}: ${g.itens.length}`).join(" · ") : "batem ✓" });
  const l = r?.lucro;
  if (l) out.push({ chave: "dinheiro", nome: "Dinheiro do mês", tipo: l.motivo ? "av" : l.bate ? "ok" : "er", texto: l.motivo ? String(l.motivo) : l.bate ? "explicado ✓" : `diferença ${l.diferencaTexto}` });
  return out;
}
export function mancheteResumo(r, { feitos = null } = {}) {
  const cartoes = [];
  const falhas = (r?.casas?.lista ?? []).filter((c) => !c.ok);
  for (const c of falhas) {
    const lida = c.texto && c.texto !== "não lida";
    if (lida && c.casaId && c.soSaldo) cartoes.push({ tipo: "er", titulo: `${c.nome}: saldo não gravado`, detalhe: `${c.motivo ? `${String(c.motivo).replace(/.?$/, ".")} ` : ""}As apostas desta casa foram lidas.`, botao: { texto: "Ler de novo", acao: "casa", casaId: c.casaId } });
    else if (lida && c.casaId) cartoes.push({ tipo: "er", titulo: `${c.nome}: uma página não foi lida`, detalhe: `${c.motivo ? `${String(c.motivo).replace(/.?$/, ".")} ` : ""}As apostas com resultado desta casa ficaram de fora desta vez.`, botao: { texto: "Ler de novo", acao: "casa", casaId: c.casaId } });
    else cartoes.push({ tipo: "er", titulo: `${c.nome}: saldo não lido`, detalhe: "Entre na conta e clique em Atualizar de novo.", botao: c.url ? { texto: `Abrir a ${c.nome}`, url: c.url } : null });
  }
  for (const t of r?.erros ?? []) cartoes.push({ tipo: "er", titulo: t, detalhe: "", botao: null });
  for (const g of gruposPendentes(r, feitos)) {
    if (g.tipo === "SEM_RESULTADO_NA_CASA") continue;
    cartoes.push({ tipo: "av", titulo: `${g.rotulo}: ${g.itens.length}`, detalhe: g.frase, botao: g.tipo === "SO_NA_CASA" ? { texto: "Planilhar", acao: "planilhar" } : { texto: "Ver", acao: "detalhes", grupo: g.tipo } });
  }
  const l = r?.lucro;
  if (l && !l.motivo && !l.bate) cartoes.push({ tipo: "er", titulo: "Lucro diferente na planilha", detalhe: [`diferença ${l.diferencaTexto}`, l.explicacao].filter(Boolean).join(" · "), botao: { texto: "Abrir na extensão", caminho: "/lucro" } });
  const tipo = cartoes.some((c) => c.tipo === "er") ? "er" : cartoes.length ? "av" : "ok";
  const soCasas = falhas.length > 0 && cartoes.length === falhas.length;
  const parcial = (c) => !!c.casaId && !!c.texto && c.texto !== "não lida";
  const titulo = !cartoes.length ? "Tudo certo" : soCasas && falhas.length === 1 ? falhas[0].soSaldo ? `O saldo da ${falhas[0].nome} não foi gravado` : `A ${falhas[0].nome} não foi lida${parcial(falhas[0]) ? " inteira" : ""}` : `${cartoes.length} ${cartoes.length === 1 ? "coisa" : "coisas"} para ver`;
  let linha;
  if (!cartoes.length) linha = r?.planilha ? "Saldos atualizados. Casas e planilha batem." : "Saldos atualizados.";
  else if (r?.lucro?.incompleta) linha = "Leitura incompleta: rode o Atualizar de novo. O lucro não foi conferido com casa não lida.";
  else if (soCasas) linha = falhas.length === 1 ? falhas[0].soSaldo ? `As outras casas foram atualizadas. Na ${falhas[0].nome}, as páginas foram lidas, mas o saldo não foi gravado.` : parcial(falhas[0]) ? `As outras casas foram atualizadas. Na ${falhas[0].nome}, o saldo foi lido, mas uma página falhou.` : `As outras casas foram atualizadas. A ${falhas[0].nome} ficou com o saldo da leitura anterior.` : "As outras casas foram atualizadas; estas ficaram com o saldo da leitura anterior.";
  else if (tipo === "av") linha = "Saldos atualizados. A planilha precisa de você.";
  else linha = falhas.length ? "Algumas casas não foram lidas." : "Saldos atualizados, mas algo não bateu.";
  return { tipo, titulo, linha, cartoes };
}
export function pedidoPlanilhador(grupos, paginas, { desde = null } = {}) {
  const casas = (grupos ?? []).filter((g) => g?.casaId && Array.isArray(g.paraPlanilhar) && g.paraPlanilhar.length).map((g) => ({ casaId: g.casaId, entradas: g.paraPlanilhar }));
  const ps = (paginas ?? []).find((p) => p?.fonte === "prostake");
  const respostas = ps && !ps.problema && Array.isArray(ps.rede) && ps.rede.length ? ps.rede : null;
  const lidaEm = respostas && typeof ps.lidaEm === "string" && Number.isFinite(Date.parse(ps.lidaEm)) ? new Date(ps.lidaEm).toISOString() : null;
  return { casas, ...respostas ? { respostas, ...lidaEm ? { prostakeLidoEm: lidaEm } : {} } : {}, ...desde ? { desde } : {} };
}
export const PLANILHAR_DESDE_PADRAO = "2026-12-01";
export function desdePlanilhar(dia) {
  const d = /^\d{4}-\d{2}-\d{2}$/.test(String(dia ?? "")) ? String(dia) : PLANILHAR_DESDE_PADRAO;
  const t = Date.parse(`${d}T03:00:00.000Z`);
  return new Date(Number.isFinite(t) ? t : Date.parse(`${PLANILHAR_DESDE_PADRAO}T03:00:00.000Z`)).toISOString();
}
export const LEITORES_PLANILHAR = /* @__PURE__ */ new Set(["stake", "duel", "augebet", "jogai", "1win", "oddsturbo", "velvetspin", "golazo"]);
export const LEITOR_DO_SITE = [{ leitor: "stake", nome: "Stake", site: /(^|\.)stake\./i, exemplo: "stake.com" }, { leitor: "duel", nome: "Duel", site: /(^|\.)duel\.[a-z]+$/i, exemplo: "duel.com" }, { leitor: "1win", nome: "1win", site: /^(www\.)?1w[a-z0-9-]*\./i, exemplo: "1win.com" }, { leitor: "roobet", nome: "Roobet", site: /(^|\.)roobet\.[a-z]+$/i, exemplo: "roobet.com" }, { leitor: "augebet", nome: "Augebet", site: /(^|\.)auge\.bet$/i, exemplo: "auge.bet" }, { leitor: "jogai", nome: "Jogai", site: /(^|\.)jogai\.bet$/i, exemplo: "jogai.bet" }, { leitor: "p2p", nome: "P2P", site: /(^|\.)p2p\.me$/i, exemplo: "p2p.me" }, { leitor: "oddsturbo", nome: "OddsTurbo", site: /(^|\.)oddsturbo\.com$/i, exemplo: "oddsturbo.com" }, { leitor: "velvetspin", nome: "Velvetspin", site: /(^|\.)velvetspin\.[a-z]+$/i, exemplo: "velvetspin.io" }, { leitor: "golazo", nome: "Golazo44", site: /(^|\.)golazo44\.com$/i, exemplo: "golazo44.com" }];
export function leitorDoSite(url) {
  const h = hostDe(url);
  return h ? LEITOR_DO_SITE.find((x) => x.site.test(h))?.leitor ?? null : null;
}
export const RE_NOME_SITE = /^(?=.{4,100}$)([a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z]{2,24}$/i;
export function sitesDaPagina(urls, hostProprio = "") {
  const proprio = String(hostProprio ?? "").toLowerCase().replace(/^www\./, "");
  const out = /* @__PURE__ */ new Set();
  for (const u of Array.isArray(urls) ? urls : []) {
    let h = "";
    try {
      const x = new URL(String(u ?? ""));
      if (x.protocol !== "https:") continue;
      h = x.hostname.toLowerCase();
    } catch {
      continue;
    }
    if (!RE_NOME_SITE.test(h) || h === proprio || h === `www.${proprio}`) continue;
    out.add(h);
  }
  return [...out].sort().slice(0, 40);
}
export function prontidaoCasa({ casa, paginas = [], status = null }) {
  const daCasa = paginas.filter((p) => !p.casaId || p.casaId === casa.id);
  const sites = [...new Set(daCasa.map((p) => hostDe(p.url)).filter(Boolean))];
  const leitores = [...new Set(daCasa.map((p) => leitorDoSite(p.url)).filter(Boolean))];
  const leitor = leitores[0] ?? null;
  const nomeLeitor = LEITOR_DO_SITE.find((x) => x.leitor === leitor)?.nome;
  const itens = [];
  itens.push(!daCasa.length ? { chave: "leitor", ok: false, texto: "Nenhuma página desta casa: abra o site da casa (logado) e clique em Adicionar esta página." } : leitor ? { chave: "leitor", ok: true, texto: `Leitor do site: ${nomeLeitor} (${sites.join(", ")}).` } : { chave: "leitor", ok: false, texto: `Ainda não leio ${sites.join(", ")}: falta o leitor deste site. A amostra anônima é baixada sozinha quando a leitura falha (ou pelo botão "Baixar amostra anônima" no resumo); mande essa amostra para quem te passou a Banca (é com ela que o leitor deste site é feito).` });
  const faltam = paginasSugeridas(daCasa).map((x) => x.titulo);
  const caminho = (u) => {
    try {
      const x = new URL(u);
      return `${x.pathname}${x.search}`;
    } catch {
      return "";
    }
  };
  const temApostas = daCasa.some((p) => tipoDaPagina({ url: caminho(p.url) }) === "apostas") && (!(leitor && LEITORES_PLANILHAR.has(leitor)) || paginasParaPlanilhar(daCasa.map((p) => ({ ...p, casaId: casa.id })), [{ ...casa, arquivada: false, leitor }]).length > 0);
  const precisaApostas = !leitor || LEITORES_PLANILHAR.has(leitor);
  itens.push(faltam.length ? { chave: "paginas", ok: false, texto: `Falta lembrar a página: ${faltam.join(", ")} (abra-a logado e clique em "lembrar").` } : precisaApostas && !temApostas ? { chave: "paginas", ok: false, texto: `Falta lembrar a página Minhas apostas que o Planilhar lê${paginaDeApostas(daCasa[0]?.url) ? ` (${paginaDeApostas(daCasa[0]?.url)})` : ""}: abra-a logado e clique em Adicionar esta página.` } : { chave: "paginas", ok: true, texto: `Páginas lembradas: ${daCasa.length}.` });
  const jaLida = !!casa.ultimaLeituraEm && casa.nova !== true;
  const zerada = jaLida && Number(casa.saldoAtual ?? 0) === 0 && !Number(casa.abertas ?? 0) && !Number(casa.emApostas ?? 0);
  const lidaOk = jaLida && status?.ok !== false && !zerada;
  itens.push(lidaOk ? { chave: "lida", ok: true, texto: "Já leu e gravou na extensão (saldo, abertas e resolvidas), sem erro na última vez." } : zerada ? { chave: "lida", ok: false, texto: `${TEXTO_ZERADA}. Depois clique em "Ler só esta casa".` } : status && status.ok === false ? { chave: "lida", ok: false, texto: `A última leitura deu erro: ${status.aviso || "veja o aviso"}.` } : { chave: "lida", ok: false, texto: 'Ainda não leu: clique em "Ler só esta casa" e confira a prévia na extensão (saldo, abertas e resolvidas) antes de Confirmar.' });
  itens.push(leitor && LEITORES_PLANILHAR.has(leitor) ? { chave: "planilhar", ok: true, texto: "Aparece no Planilhar e no Corrigir resultados." } : leitor ? { chave: "planilhar", ok: true, texto: "Esta casa não vai para o Planilhar (sem apostas esportivas)." } : { chave: "planilhar", ok: false, texto: "Planilhar e Corrigir resultados: só depois do leitor." });
  itens.push({ chave: "prostake", ok: true, texto: `No ProStake a casa tem que se chamar "${baseNome(casa.nome ?? "")}" (o nome daqui, sem o que está entre parênteses).` });
  return { pronta: itens.every((i) => i.ok), itens };
}
export function paginasParaPlanilhar(paginas, casas) {
  const leitor = new Map((casas ?? []).filter((c) => !c.arquivada).map((c) => [c.id, c.leitor]));
  return (paginas ?? []).filter((p) => {
    if (!p?.casaId || !leitor.has(p.casaId) || !(LEITORES_PLANILHAR.has(leitor.get(p.casaId)) || LEITORES_PLANILHAR.has(leitorDoSite(p.url)))) return false;
    let u;
    try {
      u = new URL(p.url);
    } catch {
      return false;
    }
    if (/(^|\.)duel\./i.test(u.hostname)) return ehMyBetsDuel(p.url);
    if (/(^|\.)stake\./i.test(u.hostname)) return /\/my-bets(\/|$)/i.test(u.pathname);
    if (/(^|\.)golazo44\.com$/i.test(u.hostname)) return /\/my-bets\/active-wagers\/?$/i.test(u.pathname);
    return true;
  });
}
export function enderecoCurto(url) {
  try {
    const u = new URL(url);
    return `${u.hostname.replace(/^www\./, "")}${decodeURIComponent(u.pathname).replace(/\/+$/, "")}${decodeURIComponent(u.search)}`;
  } catch {
    return String(url ?? "");
  }
}
export function paginaDeApostas(url) {
  try {
    const u = new URL(url);
    if (/(^|\.)stake\./i.test(u.hostname)) return `${u.origin}/my-bets/sports`;
    if (/(^|\.)duel\./i.test(u.hostname)) return `${u.origin}/sports?bt-path=/bets`;
    if (/(^|\.)golazo44\.com$/i.test(u.hostname)) return `${u.origin}/my-bets/active-wagers`;
  } catch {
  }
  return null;
}
export function faltaParaPlanilhar(paginas, casas) {
  const ativas = (casas ?? []).filter((c) => !c.arquivada);
  if (!ativas.length) return "Nenhuma casa adicionada ainda: abra Minhas apostas da casa, logado, e toque em Adicionar casa.";
  const linhas = linhasFaltaPlanilhar(paginas, ativas, casas);
  return linhas.length ? `O Planilhar não achou página de apostas para ler. ${linhas.join(" · ")}.` : "Nenhuma das suas casas vai para o Planilhar (vão: Stake, Duel, 1win, Augebet, Jogai, OddsTurbo, Velvetspin e Golazo44).";
}
export function faltaParcialPlanilhar(paginas, casas, ler) {
  const entram = new Set((ler ?? []).map((p) => p?.casaId).filter(Boolean));
  if (!entram.size) return null;
  const fora = (casas ?? []).filter((c) => !c.arquivada && !entram.has(c.id));
  const linhas = linhasFaltaPlanilhar(paginas, fora, casas, { semDesligadas: true });
  return linhas.length ? `Ficaram fora do Planilhar: ${linhas.join(" · ")}.` : null;
}
function linhasFaltaPlanilhar(paginas, ativas, casas, { semDesligadas = false } = {}) {
  const ids = new Set((casas ?? []).map((c) => c.id));
  const linhas = [];
  for (const c of ativas) {
    const daCasa = (paginas ?? []).filter((p) => p?.casaId === c.id);
    if (!daCasa.length) {
      if (c.incluirNoAtualizar && (!semDesligadas || LEITORES_PLANILHAR.has(c.leitor))) linhas.push(`${c.nome}: nenhuma página lembrada (abra Minhas apostas da casa, logado, e toque em Adicionar esta página)`);
      continue;
    }
    const leitor = LEITORES_PLANILHAR.has(c.leitor) ? c.leitor : daCasa.map((p) => leitorDoSite(p.url)).find(Boolean);
    if (!leitor && !c.leitor && c.incluirNoAtualizar) {
      linhas.push(`${c.nome}: ainda não leio as apostas de ${[...new Set(daCasa.map((p) => hostDe(p.url)).filter(Boolean))].join(", ")} (falta o leitor deste site; lance à mão)`);
      continue;
    }
    if (!LEITORES_PLANILHAR.has(leitor)) continue;
    if (!c.incluirNoAtualizar) {
      if (!semDesligadas) linhas.push(`${c.nome}: está desligada (ligue a chave da casa na janela da extensão)`);
      continue;
    }
    const certa = paginaDeApostas(daCasa[0].url);
    linhas.push(`${c.nome}: falta a página Minhas apostas${certa ? ` (${certa})` : ""}; lembradas: ${daCasa.map((p) => enderecoCurto(p.url)).join(", ")}`);
  }
  const semCasa = (paginas ?? []).filter((p) => !p?.casaId || !ids.has(p.casaId));
  if (semCasa.length) linhas.push(`Páginas sem casa (${[...new Set(semCasa.map((p) => hostDe(p.url) || p.url))].join(", ")}): vincule a página à casa em Páginas sem casa`);
  return linhas;
}
const PARAM_RUIDO = /^(utm_.*|ref|lang|locale|fbclid|gclid)$/i;
const chaveGuia = (url) => {
  try {
    const u = new URL(url);
    const caminho = decodeURIComponent(u.pathname).toLowerCase().replace(IDIOMA_RE, "").replace(/\/+$/, "");
    const q = [...u.searchParams].filter(([k]) => !PARAM_RUIDO.test(k)).map(([k, v]) => `${k.toLowerCase()}=${String(v).toLowerCase()}`).sort().join("&");
    const rota = u.hash.startsWith("#/") ? u.hash.toLowerCase().replace(/\/+$/, "") : "";
    return `${u.hostname.toLowerCase().replace(/^www\./, "")}${caminho}${q ? `?${q}` : ""}${rota}`;
  } catch {
    return String(url ?? "");
  }
};
export const mesmaGuia = (a, b) => chaveGuia(a) === chaveGuia(b);
const PASSO_DINHEIRO = /dep[oó]sit|retirad|withdraw|saque|transa[cç]|b[oô]nus/i;
export const passosSoApostas = (passos) => (passos ?? []).filter((p) => !p.soAmostra && !PASSO_DINHEIRO.test(p.aba ?? p.abrir ?? ""));
export const REAPROVEITAR_MS = 10 * 6e4;
export function serveAoPlanilhador(resumo, agora = Date.now()) {
  if (!resumo || !(agora - (resumo.criadoEm ?? 0) < REAPROVEITAR_MS)) return false;
  const ps = (resumo.paginas ?? []).find((p) => p?.fonte === "prostake");
  return !!ps && !ps.problema && Array.isArray(ps.rede) && ps.rede.length > 0;
}
export const ESPORTES_ESCOLHA = ["Basquete", "Hoquei No Gelo", "Handebol", "Futebol", "Volei", "Tenis", "Futebol Americano", "Beisebol", "Esports"];
export function itensParaGravar(r, botao, marcadas, esportes) {
  const quer = new Set(Object.entries(marcadas ?? {}).filter(([, v]) => v).map(([k]) => k));
  const itens = [];
  const conferir = botao === "corrigir" ? { corrigir: [], dados: [] } : { novas: [] };
  const achadas = /* @__PURE__ */ new Set();
  if (botao === "corrigir") for (const c of r?.corrigir ?? []) {
    const chave = `c:${c.linhaId}`;
    if (!quer.has(chave) || !c.gravar?.patch) continue;
    achadas.add(chave);
    itens.push({ chave, tipo: "corrigir", id: c.gravar.id, patch: c.gravar.patch });
    conferir.corrigir.push({ linhaId: c.linhaId, result: c.result, profitLoss: c.profitLoss, betAmount: c.betAmount, ...Number.isFinite(c.gravar?.patch?.odds) ? { odd: c.gravar.patch.odds } : {} });
  }
  if (botao === "corrigir") for (const d of r?.dados ?? []) {
    const chave = `d:${d.linhaId}`;
    if (!quer.has(chave) || !d.gravar?.patch || !d.gravar?.trava) continue;
    achadas.add(chave);
    itens.push({ chave, tipo: "dados", id: d.gravar.id, trava: d.gravar.trava, patch: d.gravar.patch });
    conferir.dados.push({ linhaId: d.linhaId, patch: d.gravar.patch });
  }
  else for (const n of r?.novas ?? []) {
    const chave = `n:${n.casa}|${n.id}`;
    if (!quer.has(chave) || !n.gravar) continue;
    achadas.add(chave);
    const esc = n.confirmarEsporte && ESPORTES_ESCOLHA.includes(esportes?.[chave]) ? esportes[chave] : null;
    const corpo = esc ? { ...n.gravar, bet: { ...n.gravar.bet, sport: esc } } : n.gravar;
    itens.push({ chave, tipo: "novo", corpo });
    conferir.novas.push({ id: n.id, casa: n.casa, linha: esc ? { ...n.linha, sport: esc } : n.linha });
  }
  return { itens, conferir, sumiram: [...quer].filter((k) => !achadas.has(k)) };
}
export function conferirSo(conferir, chaves) {
  const ok = new Set(chaves);
  if (conferir.corrigir) {
    const dados = (conferir.dados ?? []).filter((d) => ok.has(`d:${d.linhaId}`));
    return { corrigir: conferir.corrigir.filter((c) => ok.has(`c:${c.linhaId}`)), ...dados.length ? { dados } : {} };
  }
  return { novas: (conferir.novas ?? []).filter((n) => ok.has(`n:${n.casa}|${n.id}`)) };
}
const RESULTADO_PT = { pending: "Pendente", green: "Green", red: "Red", void: "Anulada", half_green: "Meia ganha", half_red: "Meia perdida", cashout: "Cashout" };
const dinheiro = (v, moeda) => `${moeda === "BRL" ? "R$" : "US$"} ${Number(v ?? 0).toFixed(2).replace(".", ",")}`;
const comSinal = (v, moeda) => `${v > 0 ? "+" : v < 0 ? "−" : ""}${dinheiro(Math.abs(v), moeda)}`;
const quando = (iso) => new Date(iso).toLocaleString("pt-BR", { timeZone: "America/Sao_Paulo", day: "2-digit", month: "2-digit", hour: "2-digit", minute: "2-digit" });
const num = (v) => String(v).replace(".", ",");
export function motivosPlanilhar({ porCasa = [], grupos = [], casas = [], desde = null } = {}) {
  const dia = desde && Number.isFinite(Date.parse(desde)) ? quando(desde).slice(0, 5) : "";
  const s = (n, um, varios) => `${n} ${n === 1 ? um : varios}`;
  const out = [];
  const doApp = new Map((Array.isArray(porCasa) ? porCasa : []).map((c) => [c.casa, c]));
  const nomeDe = new Map((casas ?? []).map((c) => [c.id, c.nome]));
  const periodo = /* @__PURE__ */ new Map();
  for (const g of grupos ?? []) {
    const ts = (g?.paraPlanilhar ?? []).map((e) => Date.parse(e?.planilhar?.inicio ?? "")).filter(Number.isFinite);
    const nome = nomeDe.get(g?.casaId);
    if (nome && ts.length) periodo.set(nome, ` (jogos de ${quando(new Date(Math.min(...ts)).toISOString()).slice(0, 5)} a ${quando(new Date(Math.max(...ts)).toISOString()).slice(0, 5)})`);
  }
  for (const c of doApp.values()) {
    if (c.novas > 0) continue;
    const jaEm = (c.jaEm ?? []).map((j) => `${j.planilha}${(c.jaEm ?? []).length > 1 ? ` ${j.n}` : ""}`).join(", ");
    const moeda = c.moeda === "BRL" ? "R$" : "US$";
    const partes = [c.jaNaPlanilha && `${c.jaNaPlanilha} já na planilha${jaEm ? ` (${jaEm})` : ""}`, c.antes && `${c.antes} de jogo antes de ${dia || "a data do Planilhar"}`, c.semPlanilha && `${c.semPlanilha} sem planilha em ${moeda} marcada para planilhar (Configurações → Planilhas)`, c.outraMoeda && `${c.outraMoeda} em outra moeda (a casa está em ${moeda})`, c.semLeitor && `${c.semLeitor} fora: a casa ainda não tem leitor completo`, c.fora && `${c.fora} fora da lista (veja "Fora da lista")`, c.perguntas && `${c.perguntas} esperando a sua resposta (É a mesma / É outra)`, c.respondidas && `${c.respondidas} que você respondeu "É a mesma"`, c.repetidas && `${c.repetidas} repetida(s) em outra conta desta casa (contei uma vez)`].filter(Boolean);
    const lidas = s(c.recebidas, "aposta lida", "apostas lidas") + (periodo.get(c.casa) ?? "");
    const texto = !c.recebidas ? "nenhuma aposta lida" : c.jaNaPlanilha === c.recebidas ? `${lidas}, todas já na planilha${jaEm ? ` (${jaEm})` : ""}` : `${lidas}: ${partes.join(" · ") || "nenhuma nova"}`;
    out.push({ casa: c.casa, texto: `${c.casa}: ${texto}.` });
  }
  const vistas = /* @__PURE__ */ new Set();
  for (const g of grupos ?? []) {
    const np = Array.isArray(g?.paraPlanilhar) ? g.paraPlanilhar.length : 0;
    const na = Array.isArray(g?.apostas) ? g.apostas.length : 0;
    if (!g?.casaId) {
      if (np || na) out.push({ casa: g?.host ?? "?", texto: `Página de ${g?.host ?? "uma casa"} lida (${s(np || na, "aposta", "apostas")}), mas não está ligada a nenhuma casa: na janela da extensão, nessa página, escolha a casa dela.` });
      continue;
    }
    vistas.add(g.casaId);
    const nome = nomeDe.get(g.casaId);
    if (!nome || doApp.has(nome)) continue;
    if (!(LEITORES_PLANILHAR.has(g.leitor) || (g.paginas ?? []).some((p) => LEITORES_PLANILHAR.has(leitorDoSite(p.url))))) continue;
    const falhou = (g.paginas ?? []).find((p) => p.detalhe)?.detalhe;
    const texto = np ? `${s(np, "aposta lida", "apostas lidas")}, mas a extensão não reconheceu a casa (arquivada ou apagada?).` : na ? `${s(na, "aposta lida", "apostas lidas")}, nenhuma com os dados do jogo: abra Minhas apostas, logado, e rode de novo.` : falhou ? `Minhas apostas não foi lida (${String(falhou).slice(0, 160)}).` : "nenhuma aposta lida: abra Minhas apostas, logado, salve a página (Adicionar esta página) e rode de novo.";
    out.push({ casa: nome, texto: `${nome}: ${texto}` });
  }
  for (const c of casas ?? []) {
    if (c.arquivada || vistas.has(c.id) || doApp.has(c.nome) || !LEITORES_PLANILHAR.has(c.leitor)) continue;
    out.push({ casa: c.nome, texto: `${c.nome}: não foi lida nesta leitura (sem a página Minhas apostas lembrada ou fora do Atualizar).` });
  }
  return out;
}
export const casaPedeAmostra = (g) => motivoAmostra(g) != null;
export function motivoAmostra(g, { soApostas = false } = {}) {
  if (!g?.host) return null;
  if (!soApostas && (g.leitor === "universal" || !g.saldo || (g.paginas ?? []).some((p) => !p.ok))) return "falha";
  return (g.avisos ?? []).some((a) => /cart[aã]o fora do padr[aã]o/i.test(String(a))) ? "foraDoPadrao" : null;
}
export function listaPlanilhador(r, botao) {
  const lidoEm = r?.prostakeLidoEm ? `planilha lida às ${quando(r.prostakeLidoEm).slice(-5)} de ${quando(r.prostakeLidoEm).slice(0, 5)}` : "";
  const avisos = Array.isArray(r?.avisos) ? r.avisos : [];
  const alerta = r?.prostakeAntigo ? `A leitura do ProStake é antiga (${lidoEm.replace("planilha lida ", "")}): o que você lançou depois não aparece. Clique em Atualizar com o ProStake ligado antes de confiar nesta lista.` : "";
  const planilhas = Array.isArray(r?.planilhas) ? r.planilhas : [];
  const destino = (id) => {
    const pl = id ? planilhas.find((x) => x.id === id) : null;
    return pl ? { id: pl.id, nome: pl.nome } : null;
  };
  if (botao === "corrigir") {
    const itens2 = (r?.corrigir ?? []).map((c) => ({ chave: `c:${c.linhaId}`, casa: c.casa, planilha: destino(c.planilhaId), dados: { evento: c.evento, mercado: c.mercado, valor: c.valor, moeda: c.moeda, odd: c.odd, result: c.result, profitLoss: c.profitLoss, data: c.data }, titulo: `${c.casa} · ${quando(c.data)} · ${c.evento}`, linhas: [`${c.mercado} · ${dinheiro(c.valor, c.moeda)}${c.odd ? ` @ ${num(c.odd)}` : ""}`, `Pendente → ${RESULTADO_PT[c.result] ?? c.result} (${comSinal(c.profitLoss, c.moeda)})${c.result === "cashout" ? ` · valor vira ${dinheiro(c.betAmount, c.moeda)} (regra do ProStake)` : ""}${c.notes ? ` · ${c.notes}` : ""}`] }));
    const nRes = itens2.length;
    for (const d of r?.dados ?? []) {
      const p = d.patch ?? {};
      const a = d.antes ?? {};
      const evento = p.event_name ?? a.evento;
      itens2.push({ chave: `d:${d.linhaId}`, tipoItem: "dados", casa: d.casa, planilha: destino(d.planilhaId), dados: { evento, mercado: p.market ?? a.mercado, valor: a.valor, moeda: d.moeda, odd: a.odd, result: "dados", profitLoss: 0, data: p.bet_date ?? a.data }, titulo: `${d.casa} · Corrigir dados: ${a.evento} → ${evento}`, linhas: [...p.event_name ? [`jogo: ${a.evento} → ${p.event_name}`] : [], ...p.market ? [`mercado: ${a.mercado} → ${p.market}`] : [], ...p.bet_date ? [`data do jogo: ${quando(a.data)} → ${quando(p.bet_date)}`] : [], ...p.sport ? [`esporte: ${p.sport}`] : [], `valor, odd e resultado não mudam (${dinheiro(a.valor, d.moeda)}${a.odd ? ` @ ${num(a.odd)}` : ""})`] });
    }
    const nDados = itens2.length - nRes;
    const perguntas2 = (r?.duvidas ?? []).map((d) => `${d.casa}: ${d.texto}, não mexo nesta linha; confira à mão.`);
    for (const f of r?.fora ?? []) if (f?.encerrada === true && f.motivo === "MERCADO_NAO_RECONHECIDO") perguntas2.push(`${f.casa}: aposta que não reconheci e pode já ter finalizado${f.jogo ? ` (${f.jogo})` : ""} — ${String(f.texto ?? "").replace(/: planilhar à mão$/, "")}; não achei a linha pendente na planilha: confira o resultado à mão.`);
    const abertas = Number(r?.pendentesAbertas ?? 0);
    return { titulo: itens2.length ? [nRes ? `Corrigir ${nRes} resultado(s)` : "", nDados ? `${nRes ? "e os" : "Corrigir os"} dados de ${nDados} linha(s)` : ""].filter(Boolean).join(" ") + " na planilha" : `Nenhum resultado novo para marcar · ${abertas} ${abertas === 1 ? "pendente ainda aberta" : "pendentes ainda abertas"} nas casas`, vazio: !itens2.length, itens: itens2, perguntas: perguntas2, fora: [], lidoEm, avisos, alerta, planilhas };
  }
  const itens = (r?.novas ?? []).map((n) => {
    const l = n.linha;
    const moeda = l.currency === "BRL" ? "BRL" : "USD";
    return { chave: `n:${n.casa}|${n.id}`, casa: n.casa, planilha: destino(l.bankrollId), titulo: `${l.bookmaker} · ${quando(l.betDate)} · ${l.eventName}`, ...n.confirmarEsporte ? { esporte: { atual: l.sport, opcoes: ESPORTES_ESCOLHA.includes(l.sport) ? ESPORTES_ESCOLHA : [l.sport, ...ESPORTES_ESCOLHA] }, marcadaNoInicio: false } : {}, linhas: [`${l.market} · ${dinheiro(l.betAmount, moeda)} @ ${num(l.odds)} · ${num(l.unitsBet)}u · ${n.confirmarEsporte ? "a casa não mostra o esporte: confira no seletor e marque" : l.sport}`, l.result === "pending" ? "entra como Pendente" : `já resolvida na casa: entra como ${RESULTADO_PT[l.result] ?? l.result} (${comSinal(l.profitLoss, moeda)})${l.notes ? ` · ${l.notes}` : ""}`] };
  });
  const perguntas = (r?.perguntas ?? []).map((q) => `${q.casa}: ${q.texto}`);
  const perguntasResp = (r?.perguntas ?? []).map((q) => ({ id: q.id, texto: `${q.casa}: ${q.texto}`, responder: q.responder === true }));
  const fora = (r?.fora ?? []).map((f) => ({ titulo: `${f.casa}${f.jogo ? ` · ${f.jogo}` : ""} · ${f.valor}`, texto: f.motivo === "MULTIPLA" ? "múltipla: planilhar à mão" : f.texto, ...cartaoFora(f) }));
  const antes = r?.antesDoInicio ? `${r.antesDoInicio} aposta(s) de antes de ${quando(r.desde).slice(0, 5)} ficam de fora (seguem no "O que fazer").` : "";
  const foraDaPagina = (r?.foraDaPagina ?? []).map((f) => ({ id: f.id, titulo: [f.casa, f.data ? quando(f.data).slice(0, 5) : "", f.jogo].filter(Boolean).join(" · "), texto: f.texto ?? "", copiar: f.copiar ?? f.texto ?? "", ...cartaoSumiu(f) }));
  const nFp = foraDaPagina.length;
  const titulo = itens.length ? `Planilhar ${itens.length} aposta(s)` : fora.length ? `Nada para gravar · ${fora.length} ${fora.length === 1 ? "aposta" : "apostas"} fora da lista: lance à mão` : nFp ? `Nada para gravar · ${nFp} ${nFp === 1 ? "aposta não está" : "apostas não estão"} mais na página da casa: lance à mão` : "Nada faltando planilhar ✓";
  return { titulo, vazio: !itens.length, itens, perguntas, perguntasResp, fora, foraDaPagina, lidoEm, avisos: antes ? [...avisos, antes] : avisos, alerta, planilhas };
}
export function caixinhasPlanilhas(lista, desmarcadas) {
  const fora = new Set(desmarcadas ?? []);
  return (lista?.planilhas ?? []).map((p) => ({ id: p.id, nome: p.nome, moeda: p.moeda, n: (lista.itens ?? []).filter((i) => i.planilha?.id === p.id).length, marcada: !fora.has(p.id) }));
}
export function marcadasComPlanilhas(lista, marcadas, desmarcadas) {
  const fora = new Set(desmarcadas ?? []);
  const ef = { ...marcadas ?? {} };
  for (const i of lista?.itens ?? []) if (i.planilha && fora.has(i.planilha.id)) ef[i.chave] = false;
  return ef;
}
export function casasNaoLidasPlan(paginas) {
  const nomes = [];
  for (const p of Array.isArray(paginas) ? paginas : []) {
    if (!p || p.fonte === "prostake" || p.soAmostra || !p.problema || String(p.texto ?? "").length) continue;
    let host = "";
    try {
      host = new URL(p.url).hostname.toLowerCase().replace(/^www\./, "");
    } catch {
    }
    const base = host.split(".")[0];
    const nome = base ? base[0].toUpperCase() + base.slice(1) : String(p.titulo || "casa");
    if (!nomes.includes(nome)) nomes.push(nome);
  }
  return nomes;
}
const listaE = (l) => l.length > 1 ? `${l.slice(0, -1).join(", ")} e ${l.at(-1)}` : l[0] ?? "";
export function avisoCasasNaoLidasPlan(nomes) {
  if (!nomes?.length) return null;
  const um = nomes.length === 1;
  return { titulo: `${listaE(nomes)} NÃO ${um ? "foi lida" : "foram lidas"}`, detalhe: `Uma página de apostas não foi lida: as apostas ${um ? `da ${nomes[0]}` : `de ${listaE(nomes)}`} podem estar faltando nesta lista. Abra ${um ? `a ${nomes[0]}` : "essas casas"} no navegador, confira se está logado e se a página de apostas abre, e clique em Planilhar de novo.` };
}
export function botaoComCasasNaoLidas(botao, nomes) {
  if (!nomes?.length || !/^Gravar/.test(String(botao))) return botao;
  return `${botao} (sem ${nomes.length === 1 ? `a ${nomes[0]}` : listaE(nomes)})`;
}
export function totaisPorCasaPlan(itens, marcas) {
  const m = /* @__PURE__ */ new Map();
  for (const i of itens ?? []) {
    const casa = String(i.casa ?? "").trim() || "Sem casa";
    const t = m.get(casa) ?? { casa, total: 0, marcadas: 0 };
    t.total++;
    if (marcas?.[i.chave] !== false) t.marcadas++;
    m.set(casa, t);
  }
  return [...m.values()].sort((a, b) => b.total - a.total || a.casa.localeCompare(b.casa, "pt-BR"));
}
export const textoPerguntasPlan = (n) => n === 1 ? "1 pergunta sem resposta (não entra no Gravar)" : `${n} perguntas sem resposta (não entram no Gravar)`;
export const PLAN_PASSO = 30;
export function janelaPlan(total, limite) {
  const mostrar = Math.max(0, Math.min(total, Number.isFinite(limite) ? limite : PLAN_PASSO));
  const faltam = total - mostrar;
  return { mostrar, faltam, proximo: Math.min(PLAN_PASSO, faltam) };
}
export function gravadasPorPlanilha(lista, chaves) {
  const ok = new Set(chaves ?? []);
  return (lista?.planilhas ?? []).map((p) => {
    const itens = (lista.itens ?? []).filter((i) => ok.has(i.chave) && i.planilha?.id === p.id);
    return { nome: p.nome, n: itens.length, casas: [...new Set(itens.map((i) => i.casa))] };
  }).filter((g) => g.n > 0);
}
const ROTULO_TAG = { green: "GREEN", red: "RED", void: "ANULADA", half_green: "MEIA GANHA", half_red: "MEIA PERDIDA", cashout: "CASHOUT" };
const CLS_TAG = { green: "green", half_green: "green", red: "red", half_red: "red" };
const sinal2 = (v) => `${v > 4e-3 ? "+" : v < -4e-3 ? "−" : ""}${num2(v)}`;
const clsSinal = (v) => v > 4e-3 ? "pos" : v < -4e-3 ? "neg" : "";
const simbolo = (m) => m === "BRL" ? "R$" : "US$";
const diaBrt = (t) => new Date(t).toLocaleDateString("en-CA", { timeZone: "America/Sao_Paulo" });
export function iconeCasa(nome) {
  const n = String(nome ?? "").trim();
  const sigla = /^\d/.test(n) ? n.replace(/[^0-9a-z]/gi, "").slice(0, 2) : (n.match(/[a-z]/i)?.[0] ?? "?").toUpperCase();
  const cor = /stake/i.test(n) ? "stake" : /duel/i.test(n) ? "duel" : /1win/i.test(n) ? "win" : /auge/i.test(n) ? "auge" : `c${(n.charCodeAt(0) || 0) % 4}`;
  return { sigla, cor };
}
const dinheiroColado = (v, moeda) => `${v > 4e-3 ? "+" : v < -4e-3 ? "−" : ""}${simbolo(moeda)}${num2(v)}`;
const LIMITE_TEXTO = { jogo: 300, mercado: 300, selecao: 300, time: 150 };
const RE_FORA_TEXTO = /^(\d+) aposta\(s\) com dados fora do padrão ficaram de fora \((?:[^()]*(?:jogo|mercado|selecao|times)[^()]*: String must contain at most \d+ character\(s\)[;]?\s*)+\)\.$/;
export function avisosCorrigir(avisos) {
  let grandes = 0;
  const outros = [];
  for (const a of Array.isArray(avisos) ? avisos : []) {
    const m = RE_FORA_TEXTO.exec(String(a));
    if (m) grandes += Number(m[1]) || 0;
    else outros.push(a);
  }
  const texto = !grandes ? "" : grandes === 1 ? "1 aposta ficou de fora: o texto do jogo veio grande demais. Grave essa à mão." : `${grandes} apostas ficaram de fora: o texto do jogo veio grande demais. Grave essas à mão.`;
  return { grandes, texto, outros };
}
export function apostasTextoGrande(casasPedido, casas) {
  const nome = (id) => (casas ?? []).find((c) => c?.id === id)?.nome ?? "Casa";
  const grande = (t, n) => typeof t === "string" && t.length > n;
  const out = [];
  for (const c of Array.isArray(casasPedido) ? casasPedido : []) for (const e of Array.isArray(c?.entradas) ? c.entradas : []) {
    const p = e?.planilhar;
    if (!p) continue;
    const times = Array.isArray(p.times) ? p.times : [];
    if (!(grande(p.jogo, LIMITE_TEXTO.jogo) || grande(p.mercado, LIMITE_TEXTO.mercado) || grande(p.selecao, LIMITE_TEXTO.selecao) || times.some((t) => grande(t, LIMITE_TEXTO.time)))) continue;
    const j = String(p.jogo ?? "").replace(/\s+/g, " ").trim();
    out.push({ casa: nome(c.casaId), jogo: j.length > 60 ? `${j.slice(0, 60)}…` : j });
  }
  return out;
}
export function vistaCorrigir(lista, marcadas, agora = Date.now()) {
  const itens = lista?.itens ?? [];
  const on = (i) => marcadas?.[i.chave] !== false;
  const hoje = diaBrt(agora);
  const ontem = diaBrt(agora - DIA_MS);
  const rotDia = (d) => {
    const [a, m, dd] = d.split("-");
    const dm = `${dd}/${m}`;
    return d === hoje ? `Hoje, ${dm}` : d === ontem ? `Ontem, ${dm}` : `${dm}/${a}`.slice(0, 5);
  };
  const dias = itens.map((i) => Number.isFinite(Date.parse(i.dados?.data ?? "")) ? diaBrt(Date.parse(i.dados.data)) : null);
  const cab = dias.filter(Boolean).sort().at(-1) ?? hoje;
  const outros = dias.filter((d) => d && d !== cab).length;
  const pls = [...lista?.planilhas ?? []];
  const semPl = itens.some((i) => !i.planilha || !pls.some((p) => p.id === i.planilha.id));
  const grupos = [...pls.map((p) => ({ id: p.id, nome: p.nome, moeda: p.moeda })), ...semPl ? [{ id: null, nome: "Outra planilha", moeda: null }] : []];
  const planilhas = grupos.map((g2) => {
    const dele = itens.map((i, k) => ({ i, k })).filter(({ i }) => g2.id ? i.planilha?.id === g2.id : !i.planilha || !pls.some((p) => p.id === i.planilha.id));
    const moeda = g2.moeda ?? dele[0]?.i.dados?.moeda ?? "USD";
    const casas = [];
    for (const { i, k } of dele) {
      let c = casas.find((x) => x.nome === i.casa);
      if (!c) {
        const m = /^(.*?)\s*\(([^()]+)\)\s*$/.exec(String(i.casa ?? ""));
        const nomeBase = m ? m[1] : String(i.casa ?? "");
        casas.push(c = { nome: i.casa, nomeBase, conta: m ? m[2].trim() : "", ...iconeCasa(nomeBase), itens: [], total: 0 });
      }
      const d = i.dados ?? {};
      const r2 = d.result;
      const pl = Number(d.profitLoss) || 0;
      const valor = `${num2(Number(d.valor) || 0)}${d.odd ? ` @ ${num2(Number(d.odd))}` : ""}`;
      const sub = [dias[k] && dias[k] !== cab ? rotDia(dias[k]) : "", d.mercado, valor].filter(Boolean).join(" · ");
      const mercado = [dias[k] && dias[k] !== cab ? rotDia(dias[k]) : "", d.mercado].filter(Boolean).join(" · ");
      const selo = r2 === "dados" ? { cls: "void", texto: "DADOS" } : { cls: CLS_TAG[r2] ?? "void", texto: ROTULO_TAG[r2] ?? String(r2 ?? "").toUpperCase() };
      if (on(i)) c.total += pl;
      c.itens.push({ chave: i.chave, jogo: d.evento ?? i.titulo, sub, mercado, selo, valorTexto: r2 === "dados" ? "" : dinheiroColado(r2 === "void" ? 0 : pl, moeda), valorCls: r2 === "dados" || r2 === "void" ? "" : clsSinal(pl), tag: r2 === "dados" ? { cls: "void", texto: "DADOS" } : { cls: CLS_TAG[r2] ?? "void", texto: `${ROTULO_TAG[r2] ?? String(r2 ?? "").toUpperCase()} ${r2 === "void" ? "0,00" : sinal2(pl)}` }, fora: !on(i) });
    }
    for (const c of casas) {
      const st = Math.round(c.total * 100) / 100;
      Object.assign(c, { qtd: `${c.itens.length} ${c.itens.length === 1 ? "aposta" : "apostas"}`, subtotalTexto: dinheiroColado(st, moeda), cls: clsSinal(st) });
      delete c.total;
    }
    const total = dele.filter(({ i }) => on(i)).reduce((s, { i }) => s + (Number(i.dados?.profitLoss) || 0), 0);
    const t = Math.round(total * 100) / 100;
    return { nome: g2.nome, moeda, total: t, titulo: `${String(g2.nome).toUpperCase()} · ${dele.length} ${dele.length === 1 ? "APOSTA" : "APOSTAS"}`, totalTexto: dinheiroColado(t, moeda), cls: clsSinal(t), saldo: { nome: g2.nome, texto: `${t > 4e-3 ? "+" : t < -4e-3 ? "−" : ""}${simbolo(moeda)} ${num2(t)}`, cls: clsSinal(t) }, casas };
  }).filter((p) => p.casas.length);
  const marcTudo = itens.filter(on);
  const marc = marcTudo.filter((i) => i.dados?.result !== "dados");
  const nDados = marcTudo.length - marc.length;
  const g = marc.filter((i) => ["green", "half_green"].includes(i.dados?.result)).length;
  const r = marc.filter((i) => ["red", "half_red"].includes(i.dados?.result)).length;
  const anul = marc.filter((i) => i.dados?.result === "void").length;
  const n = marc.length;
  const resultados = (x) => `${x} ${x === 1 ? "resultado" : "resultados"}`;
  return { n, contagem: { n, green: g, red: r, anuladas: anul, dados: nDados }, manchete: `${resultados(n)} · ${g} Green · ${r} Red${anul ? ` · ${anul} ${anul === 1 ? "anulada" : "anuladas"}` : ""}${nDados ? ` · dados de ${nDados} ${nDados === 1 ? "linha" : "linhas"}` : ""}`, saldos: planilhas.map((p) => p.saldo), dia: `${rotDia(cab)}${outros ? ` · e ${outros} de ${outros === 1 ? "outro dia" : "outros dias"}` : ""}`, planilhas: planilhas.map(({ saldo, ...p }) => p), botao: n || nDados ? `Gravar ${[n ? resultados(n) : "", nDados ? `dados de ${nDados} ${nDados === 1 ? "linha" : "linhas"}` : ""].filter(Boolean).join(" + ")}` : "Nada marcado" };
}
function passoCausa(c) {
  const t = String(c.texto ?? "");
  const v = Number(c.valor) || 0;
  if (/d[óo]lar/i.test(t)) return { texto: v >= 0 ? "O dólar subiu desde o começo do mês" : "O dólar caiu desde o começo do mês", sub: v >= 0 ? "os seus dólares valem mais em reais" : "os seus dólares valem menos em reais" };
  if (/taxas da p2p/i.test(t)) return { texto: "Taxas da P2P", sub: "o que a P2P cobrou nas ordens" };
  if (/n[ãa]o classificado/i.test(t)) return { texto: "Depósito ou saque que a extensão não sabe de onde veio", sub: "classifique na Caixa de entrada" };
  if (/n[ãa]o lidas/i.test(t)) return { texto: "Apostas abertas que a extensão não leu", sub: "estão na planilha, mas não na extensão" };
  if (/j[áa] fechadas na casa/i.test(t)) return { texto: "Apostas já fechadas na casa e ainda pendentes na planilha", sub: "clique em Corrigir" };
  if (/j[áa] t[êe]m resultado/i.test(t)) return { texto: "Apostas que já têm resultado na planilha e a extensão ainda conta como em jogo", sub: "saem na próxima leitura boa da casa" };
  return { texto: t, sub: "" };
}
const MESES_VIRADA = ["janeiro", "fevereiro", "março", "abril", "maio", "junho", "julho", "agosto", "setembro", "outubro", "novembro", "dezembro"];
export function viradaEmLinhas(v) {
  if (!v || typeof v.sobra !== "number") return null;
  const n2 = (x) => `${x < 0 ? "−" : ""}R$ ${num2(x)}`;
  const l = (x) => ({ texto: String(x.texto), valor: n2(Number(x.valor) || 0) });
  return { sobra: v.sobra, titulo: v.titulo ?? `${v.sobra < 0 ? "Falta" : "Sobra"} de ${MESES_VIRADA[Number(String(v.mesAnterior).slice(5, 7)) - 1] ?? "mês anterior"}: R$ ${num2(v.sobra)}`, linhas: [...(v.linhas ?? []).map(l), { texto: v.sobra < 0 ? "= Falta" : "= Sobra", valor: n2(v.sobra), total: true }], origem: typeof v.esperado === "number" ? [...(v.origem ?? []).map(l), { texto: "= Devia ter", valor: n2(v.esperado), total: true }, { texto: "Diferença", valor: n2(Number(v.diferenca) || 0) }] : [], avisos: (Array.isArray(v.avisos) ? v.avisos : []).map(String), botao: v.completa === false ? null : v.bloqueada ? "Aceitar mesmo assim" : "Está certo", rodape: v.completa === false ? "Leitura incompleta: rode o Atualizar tudo. Nada virou base." : v.bloqueada ? "Ache a diferença e rode o Atualizar tudo. Ela só entra na sobra se você aceitar." : "Confira e toque em Está certo. Com aviso, espera você; sem aviso, vira base sozinha depois de um dia." };
}
const MARGEM_BATE_JS = 50;
export function lucroEmFrases(d) {
  if (!d) return null;
  if (d.motivo) return { motivo: d.motivo };
  if (typeof d.lucroPlanilha !== "number" || typeof d.lucroReal !== "number") return null;
  const bate = d.status === "BATEU" || d.status === "DIFERENCA" && Number(d.semExplicacao) > 0;
  const dif = Number(d.diferenca) || 0;
  const pl = d.lucroPlanilha;
  const lr = d.lucroReal;
  const frase = [`A planilha diz que você ${pl < 0 ? "perdeu" : "ganhou"} R$ ${num2(pl)}.`, `O seu dinheiro (casas + banco${d.sobraMes?.resta ? `, sem a ${d.sobraMes.resta < 0 ? "falta" : "sobra"} de R$ ${num2(d.sobraMes.resta)} do mês anterior` : ", sem o que entrou de fora"}) ${lr < 0 ? "caiu" : "cresceu"} R$ ${num2(lr)}.`, bate && (Number(d.sobraInfo) > 0 || Number(d.semExplicacao) > MARGEM_BATE_JS) ? `Sobram R$ ${num2(dif)} (dinheiro a mais, só informação), e é isto:` : bate ? "Bate." : Math.abs(dif) < 5e-3 ? "" : `${dif > 0 ? "Sobram" : "Faltam"} R$ ${num2(dif)}, e é isto:`].filter(Boolean).join(" ");
  const ehBloqueio = (c) => /^(Perda por bloqueio|Recuperado do bloqueio)/.test(String(c?.texto ?? ""));
  const bloq = (d.causas ?? []).filter(ehBloqueio).reduce((s, c) => s + (Number(c.valor) || 0), 0);
  const passos = (d.causas ?? []).filter((c) => !ehBloqueio(c)).map((c) => ({ ...passoCausa(c), valor: reais(Number(c.valor) || 0), cls: clsSinal(Number(c.valor) || 0) }));
  const semOrig = Number(d.semExplicacao) || 0;
  const sem = Math.round((semOrig + bloq) * 100) / 100;
  if (Math.abs(sem) >= 0.05) passos.push(bate && sem > MARGEM_BATE_JS ? { texto: "Sobra (dinheiro a mais)", sub: "só informação", valor: reais(sem), cls: "" } : bate ? { texto: "Arredondamento e cotação", sub: "até R$ 50 conta como bate", valor: reais(sem), cls: "" } : { texto: "Sem explicação ainda", sub: "a extensão não achou de onde vem; vale olhar", valor: reais(sem), cls: "neg" });
  const n2 = (v) => `${v < 0 ? "−" : ""}${num2(v)}`;
  const pp = d.pontoPartida?.valor;
  const detalhes = [typeof d.esperado === "number" && typeof pp === "number" ? `esperado = ponto de partida ${n2(pp)}${d.externos ? ` ${d.externos < 0 ? "−" : "+"} de fora ${num2(d.externos)}` : ""}${d.retirada ? ` − retirada ${n2(d.retirada)}` : ""}${d.sobraMes?.resta ? ` ${d.sobraMes.resta < 0 ? "−" : "+"} ${d.sobraMes.resta < 0 ? "falta" : "sobra"} do mês anterior ${num2(d.sobraMes.resta)}` : ""} + lucro da planilha ${n2(pl)} = ${n2(d.esperado)}` : "", typeof d.real === "number" ? `real = ${n2(d.real)}${Array.isArray(d.partes) && d.partes.length ? ` (${d.partes.map((p) => `${p.nome} ${n2(p.valor)}`).join(" · ")})` : ""}` : "", `diferença = ${n2(dif)}${(d.causas ?? []).length || Math.abs(semOrig) >= 0.05 ? ` = ${[...(d.causas ?? []).map((c) => `${c.texto} ${n2(c.valor)}`), Math.abs(semOrig) >= 0.05 ? `sem explicação ${n2(semOrig)}` : ""].filter(Boolean).join(" + ")}` : ""}`, ...Array.isArray(d.ajustes) ? d.ajustes.map((a) => `ajuste ${diaMes(a.data)} · ${a.planilha} · ${reais(a.valor)} (já no lucro da planilha)`) : []].filter(Boolean);
  const paraSaber = (Array.isArray(d.paraSaber) ? d.paraSaber : []).map(String).slice(0, 6);
  return { frase, passos, total: reais(dif), bate, detalhes, ...paraSaber.length ? { paraSaber } : {} };
}
const DIA_MS = 864e5;
export function corteProstake(desdeIso, pendentes) {
  let min = Date.parse(desdeIso);
  if (!Number.isFinite(min)) min = Date.parse(`${PLANILHAR_DESDE_PADRAO}T03:00:00.000Z`);
  for (const p of pendentes ?? []) {
    const t = Date.parse(p?.bet_date ?? "");
    if (Number.isFinite(t) && t < min) min = t;
  }
  return new Date(min - 7 * DIA_MS).toISOString();
}
export function juntarApostasProstake(...listas) {
  const porId = /* @__PURE__ */ new Map();
  for (const l of listas) for (const a of l ?? []) if (a && a.id != null) porId.set(String(a.id), a);
  return [...porId.values()];
}
export function juntarConferenciaProstake(ps, lidas, esperado) {
  if (!lidas || lidas.erro || !Array.isArray(lidas.novas) || !Array.isArray(lidas.corrigidas)) return { problema: `não consegui buscar as linhas gravadas no ProStake (${lidas?.erro ?? "resposta fora do formato"})` };
  const antes = (ps?.rede ?? []).find((r) => r.operacao === "prostake:apostas")?.corpo ?? [];
  const idsAntes = new Set(antes.map((a) => String(a?.id)));
  const novas = lidas.novas.filter((a) => a && !idsAntes.has(String(a.id)));
  if (novas.length !== (esperado?.novas ?? 0)) return { problema: `achei ${novas.length} linha(s) nova(s) na planilha e esperava ${esperado?.novas ?? 0} (alguém lançou junto ou uma não entrou)` };
  const quer = new Set((esperado?.corrigidas ?? []).map(String));
  const vieram = new Set(lidas.corrigidas.filter((a) => a && quer.has(String(a.id))).map((a) => String(a.id)));
  if (vieram.size !== quer.size) return { problema: `${quer.size - vieram.size} linha(s) corrigida(s) não voltaram da planilha` };
  const corpo = juntarApostasProstake(antes, novas, lidas.corrigidas.filter((a) => a && quer.has(String(a.id))));
  return { ps: { ...ps, rede: (ps.rede ?? []).map((r) => r.operacao === "prostake:apostas" ? { ...r, corpo } : r), lidaEm: (/* @__PURE__ */ new Date()).toISOString() } };
}
export const FOLGA_CORTE_MS = 7 * 24 * 36e5;
export function corteDoPlanilhar(desdeIso) {
  const t = Date.parse(String(desdeIso ?? ""));
  return Number.isFinite(t) ? t - FOLGA_CORTE_MS : null;
}
export const passouDoCorte = (maisAntigaSeg, corteMs) => corteMs != null && Number.isFinite(Number(maisAntigaSeg)) && Number(maisAntigaSeg) > 0 && Number(maisAntigaSeg) * 1e3 < corteMs;
export const LOTE_GRAVAR_MAX = 200;
const emPedacos = (lista, n) => Array.from({ length: Math.ceil(lista.length / n) }, (_, i) => lista.slice(i * n, i * n + n));
export const lotesGravar = (itens, umaVolta) => !itens.length ? [] : umaVolta || itens.length === 1 ? emPedacos(itens, LOTE_GRAVAR_MAX) : [itens.slice(0, 1), ...emPedacos(itens.slice(1), LOTE_GRAVAR_MAX)];
export const fatiasIds = (ids) => emPedacos(ids, 90);
export const PS_REAPROVEITAR_MS = 6e4;
export function prostakeReaproveitavel(fonte, resposta, agora = Date.now(), gravouEm = 0, psPrevia = null) {
  if (!resposta || resposta.prostakeAntigo) return null;
  const ps = (fonte?.paginas ?? []).find((x) => x?.fonte === "prostake");
  if (!ps || ps.problema || ps.gravouDepois || !Array.isArray(ps.rede) || !ps.rede.length) return null;
  if (typeof ps.lidaEm !== "string" || ps.lidaEm !== psPrevia) return null;
  const lida = Date.parse(String(ps.lidaEm ?? ""));
  const idade = agora - lida;
  return Number.isFinite(idade) && idade >= 0 && idade < PS_REAPROVEITAR_MS && lida > (Number(gravouEm) || 0) ? ps : null;
}
export function textoTempos(tempos) {
  if (!Array.isArray(tempos) || !tempos.length) return "";
  const s = (ms) => `${(Math.round(ms / 100) / 10).toFixed(1).replace(".", ",")} s`;
  const total = tempos.reduce((n, t) => n + (Number(t?.ms) || 0), 0);
  return [...tempos.map((t) => `${t.etapa} ${s(Number(t.ms) || 0)}`), `total ${s(total)}`].join(" · ");
}
export const REGISTRO_MAX_IDS = 600;
const corta = (s, n) => String(s ?? "").slice(0, n);
export function registroLeitura(fonte, { botao, rapido, versao } = {}) {
  const contarRede = (rede) => {
    const c = {};
    for (const r of Array.isArray(rede) ? rede : []) {
      const op = corta(r?.operacao ?? "?", 60);
      c[op] = (c[op] ?? 0) + 1;
      if (r?.falhou) c[`${op}:falhou`] = (c[`${op}:falhou`] ?? 0) + 1;
    }
    return c;
  };
  const host = (u) => {
    try {
      return new URL(u).hostname;
    } catch {
      return "?";
    }
  };
  const casas = (fonte?.grupos ?? []).map((g) => {
    const lista = Array.isArray(g.paraPlanilhar) && g.paraPlanilhar.length ? g.paraPlanilhar.map((e) => `${corta(e.id, 120)}|${e.aberta ? "A" : corta(e.resultado ?? "E", 10)}`) : (g.apostas ?? []).map((a) => `${corta(a.idExterno, 120)}|${a.situacao === "ABERTA" ? "A" : corta(a.resultado ?? "E", 10)}`);
    const falhas = (Array.isArray(g.paginas) ? g.paginas : []).filter((p) => p && p.ok === false).map((p) => corta(p.detalhe ?? "não lida", 300)).slice(0, 10);
    return { casaId: g.casaId ? corta(g.casaId, 40) : null, host: corta(g.host, 80), leitor: corta(g.leitor, 30), apostas: lista.length, ids: lista.slice(0, REGISTRO_MAX_IDS), avisos: (g.avisos ?? []).slice(0, 10).map((a) => corta(a, 300)), ...falhas.length ? { falhas } : {} };
  });
  const paginas = (fonte?.paginas ?? []).filter((p) => p && p.fonte !== "prostake").map((p) => ({ host: corta(host(p.url), 80), aba: p.aba ? corta(p.aba, 40) : null, lidaEm: corta(p.lidaEm, 30), texto: typeof p.texto === "string" ? p.texto.length : 0, rede: contarRede(p.rede), ...p.espera ? { espera: { respostas: Number(p.espera.respostas) || 0, ms: Number(p.espera.ms) || 0, desfecho: corta(p.espera.desfecho, 20) } } : {}, ...p.problema ? { problema: corta(p.problema, 300) } : {}, ...p.saldoEspera ? { saldoEspera: { estado: corta(p.saldoEspera.estado, 20), ms: Number(p.saldoEspera.ms) || 0, recarregou: p.saldoEspera.recarregou === true } } : {}, ...p.aviso ? { aviso: corta(p.aviso, 300) } : {}, ...p.soAmostra ? { soAmostra: true } : {}, ...p.definido ? { definido: { paginas: Number(p.definido.paginas) || 0, motivo: corta(p.definido.motivo, 20), alvo: corta(p.definido.alvo, 30), direta: corta(p.definido.direta, 300) } } : {}, ...p.resolvidas ? { resolvidas: { abertas: Number(p.resolvidas.abertas) || 0, cartoes: Number(p.resolvidas.cartoes) || 0, diag: corta(p.resolvidas.diag, 300) } } : {} }));
  const ps = (fonte?.paginas ?? []).find((p) => p?.fonte === "prostake");
  return { botao: botao === "corrigir" || botao === "atualizar" ? botao : "planilhar", rapido: rapido === true, versao: corta(versao, 20), lote: corta(fonte?.chave, 120), lidaEm: new Date(Number(fonte?.criadoEm) || Date.now()).toISOString(), casas: casas.slice(0, 20), paginas: paginas.slice(0, 40), tempos: corta(fonte?.tempos, 1500), prostake: ps ? { ok: !ps.problema, ...ps.problema ? { problema: corta(ps.problema, 300) } : {}, canal: corta(ps.diag?.canal ?? (ps.diag?.rapido ? "rapido" : "inteira"), 20) } : null };
}
export const VIRADA_PADRAO = { id: "1.6.20", muda: { casasSemAba: true } };
export function aplicarVirada(opcoes, virada = VIRADA_PADRAO) {
  const o = opcoes && typeof opcoes === "object" ? opcoes : {};
  if (o.virada === virada.id) return null;
  return { ...o, ...virada.muda, virada: virada.id };
}
export function vereditoProvaCasa(r) {
  if (r?.erro) return `ERRO ${String(r.erro).slice(0, 40)}`;
  const e = r?.estado;
  if (!e) return "SEM ESCUTA";
  const rec = Object.entries(e.recusas ?? {}).filter(([, n]) => n > 0);
  const ok = Object.values(e.ops ?? {}).reduce((n, o) => n + (o?.ok ?? 0), 0);
  if (!ok && rec.length) return `RECUSA ${rec.map(([c, n]) => `${c}x${n}`).join(" ")}`;
  if (!ok && /(^|\.)stake\./i.test(String(r?.host ?? ""))) return "sem login no quadro — lê pela janela minimizada";
  if (!ok) return "SEM PEDIDOS";
  return rec.length ? `OK c/ recusa ${rec.map(([c, n]) => `${c}x${n}`).join(" ")}` : "OK";
}
export function etapasProvaCasas(resultados) {
  const etapas = [];
  const nome = (t) => String(t).replace(/\s+/g, " ").trim().slice(0, 80);
  const ms = (n) => Math.max(1, Math.round(Number(n) || 0));
  for (const r of resultados ?? []) {
    const h = String(r?.host ?? "?").replace(/^www\./, "");
    const e = r?.estado;
    etapas.push({ nome: nome(`quadro ${h}: ${vereditoProvaCasa(r)}`), ms: ms(r?.ms) });
    if (!e) continue;
    const ops = Object.entries(e.ops ?? {}).map(([op, o]) => `${op.replace(/^(betby|1win|augebet):/, "$1:")}${o.ok}${o.falhou ? `/f${o.falhou}` : ""}`).join(" ");
    etapas.push({ nome: nome(`quadro ${h} pedidos ${ops || "nenhum"}`), ms: ms(r.primeiraMs) });
    etapas.push({ nome: nome(`quadro ${h} tela txt${e.texto ?? 0} raf ${e.raf ? "sim" : "nao"} ${e.vis ?? "?"}`), ms: 1 });
    const g = e.gql;
    if (g) {
      const st = Object.entries(g.st ?? {}).map(([k, n]) => `${k}:${n}`).join(" ");
      etapas.push({ nome: nome(`quadro ${h} gql env${g.env ?? 0} resp${g.resp ?? 0}${st ? ` ${st}` : ""} ws${g.ws ?? 0} ck ${e.cookieSessao ? "sim" : "nao"} ${e.caminho ?? ""}`), ms: 1 });
      const ops2 = Object.entries(g.ops ?? {}).map(([k, n]) => `${k}${n}`).join(" ");
      if (ops2) etapas.push({ nome: nome(`quadro ${h} ops ${ops2}`), ms: 1 });
      const a = e.acesso;
      if (a) {
        etapas.push({ nome: nome(`quadro ${h} acesso ck${a.ckN ?? 0} ls${a.ls ?? "?"} sa ${a.sa ?? "?"}`), ms: 1 });
        if (a.ck) etapas.push({ nome: nome(`quadro ${h} ckn ${a.ck}`), ms: 1 });
      }
    }
    if (r.definido) {
      const d = r.definido;
      etapas.push({ nome: nome(`quadro ${h} Definido clique ${d.clicou ? "sim" : "nao"} lista ${d.lista ? "sim" : "nao"} direta ${d.direta?.ok ? `p2:${d.direta.qtd}` : `erro ${d.direta?.erro ?? e.semPedidoDef ?? "-"}`}`), ms: ms(d.ms) });
    }
    if (r.betby) {
      const b = r.betby;
      etapas.push({ nome: nome(`quadro ${h} betby ${b.status ?? "?"} total ${b.total ?? "?"} direta ${b.direta ? b.direta.ok ? `p2:${b.direta.qtd}` : `erro ${b.direta.erro}` : "nao precisou"}`), ms: ms(b.ms) });
    }
  }
  return etapas.slice(0, 60);
}
export function textoProvaCasas(resultados, totalMs) {
  const linhas = (resultados ?? []).map((r) => `${String(r?.host ?? "?").replace(/^www\./, "")}: ${vereditoProvaCasa(r)} (${((Number(r?.ms) || 0) / 1e3).toFixed(1)} s)`);
  return `Casas sem aba em ${((Number(totalMs) || 0) / 1e3).toFixed(1)} s. ${linhas.join(" · ") || "nenhuma página de apostas lembrada"}. Registro enviado à extensão.`;
}
export function linhasProstake(relatorio) {
  return (relatorio?.planilhas ?? []).map((p) => {
    const txt = p.linha ?? (p.bateu ? "bate" : `${p.itens?.length ?? 0} diferença(s)`);
    const fora = p.periodo?.foraDoFiltro?.length ? ` · ${p.periodo.foraDoFiltro.length} casa(s) fora do filtro` : "";
    const dif = typeof p.lucroMes?.diferenca === "number" ? p.lucroMes.diferenca : null;
    const erro = !p.bateu && (dif == null || Math.abs(dif) >= 0.01);
    return { casa: `ProStake ${p.planilha?.nome ?? ""}`.trim(), texto: `${txt}${p.itens?.length ? ` · ${p.itens.length} aposta(s) para conferir na extensão (Lucro)` : ""}${fora}`, erro, aviso: !erro && !p.bateu };
  });
}
export const PAINEL_SINAL_MS = 45e3;
export const PLAN_PARADO_MS = 6e4;
export const PLAN_TETO_MS = 15 * 6e4;
export function prazoOffscreen(msg) {
  if (msg?.tipo === "quadro-pedir") return Math.min(msg.pedido?.tipo === "gravar" ? 19e4 : 6e4, Math.max(500, Number(msg.ms) || 2e4)) + 1e4;
  if (msg?.tipo === "quadro-abrir") return 45e3;
  return 15e3;
}
export function planilharParado({ pedido, resumo, erro, rodando, agora } = {}) {
  const chegou = resumo?.planilhador === pedido?.id;
  if (!pedido?.id || chegou && resumo.prostake !== "lendo") return null;
  if (erro?.id === pedido.id) return `A leitura parou: ${String(erro.erro ?? "erro sem descrição").slice(0, 300)}`;
  if (agora - (Number(pedido.em) || 0) > PLAN_TETO_MS) return "A leitura passou de 15 min sem terminar: feche este painel e clique de novo (se repetir, me avise).";
  if (rodando === false && agora - (Number(pedido.em) || 0) > PLAN_PARADO_MS) return chegou ? "A leitura do ProStake não chegou ao painel (as casas foram lidas). Clique de novo para ler." : "A leitura parou sem terminar (a extensão foi reiniciada pelo navegador ou deu erro). Clique de novo para ler.";
  return null;
}
export function painelPlanilhadorOcupado({ vista, pedido, pronto, lendo, carregando, erro } = {}) {
  if (!vista || !pedido || erro) return { ocupado: false, fase: null };
  if (!pronto) return { ocupado: true, fase: lendo ? "lendo" : "prostake" };
  if (carregando) return { ocupado: true, fase: "prostake" };
  return { ocupado: false, fase: null };
}
export function sinalPainelPlanilhador(ocupado, pedido, fase, agora) {
  if (!ocupado || !pedido) return null;
  return { id: pedido.id, botao: pedido.botao, fase, ate: agora + PAINEL_SINAL_MS };
}
export function extensaoTrabalhando(progresso, sinal, agora) {
  if (progresso?.rodando) return true;
  return !!sinal && Number.isFinite(Number(sinal.ate)) && Number(sinal.ate) > agora;
}
export function fraseCalma({ botao, fase, parando } = {}) {
  if (parando) return "Parando";
  if (fase === "gravando") return "Gravando";
  if (fase === "prostake") return "Conferindo";
  if (botao === "planilhar") return "Planilhando";
  if (botao === "corrigir" || botao === "conferir") return "Conferindo";
  return "Atualizando saldos";
}
export function detalhesCalma(progresso, nomes = {}) {
  if (!progresso) return "";
  const est = { fila: "na fila", lendo: "lendo", pronta: "pronta", erro: "com problema" };
  const linhas = [`${progresso.feitas ?? 0} de ${progresso.total ?? "?"} páginas`];
  for (const [k, c] of Object.entries(progresso.porCasa ?? {})) linhas.push(`${nomes[k] ?? k}: ${est[c.estado] ?? c.estado}${c.estado === "lendo" && c.rotulo ? ` ${c.rotulo}` : ""} (${c.feitas ?? 0}/${c.total ?? 0})`);
  return linhas.join("\n");
}
export function fracaoCalma(progresso, { fase, terminou } = {}, anterior = 0) {
  if (terminou) return 1;
  const total = Number(progresso?.total);
  let f = total > 0 ? Math.min(1, Math.max(0, Number(progresso?.feitas ?? 0) / total)) : 0;
  if (fase === "prostake") f = Math.max(f, 0.9);
  if (fase === "gravando") f = Math.max(f, 0.95);
  return Math.max(Number(anterior) || 0, Math.min(0.97, Math.round(f * 1e3) / 1e3));
}
export const faseAnimacao = (ciclo, agora = Date.now()) => `animation-delay: -${(agora % ciclo / 1e3).toFixed(2)}s`;
export const CSS_CALMA = `
.calma { display: grid; place-items: center; text-align: center; padding: 36px 16px 20px; gap: 14px; }
.calma .frase { font: 600 26px/1.15 Georgia, serif; letter-spacing: -.01em; }
.calma .frase .t { display: inline-block; animation: calma-entrar .7s cubic-bezier(.2,.7,.2,1) both; }
.calma .frase .pt { display: inline-block; animation: calma-respirar 1.6s ease-in-out infinite; opacity: .35; }
.calma .frase .t.fixa { animation: none; }
.calma .fio { width: 160px; height: 4px; border-radius: 4px; overflow: hidden; background: hsl(220 20% 20%); }
.calma .fio i { display: block; height: 100%; width: 0; border-radius: 4px; background: var(--primary, hsl(152 72% 46%)); transition: width .8s cubic-bezier(.2,.7,.2,1); }
.calma .lk { background: none; border: 0; color: var(--mfg); font-size: 12px; text-decoration: underline; text-underline-offset: 3px; cursor: pointer; }
.calma pre { margin: 0; width: 100%; text-align: left; white-space: pre-wrap; font: 11px/1.5 ui-monospace, Consolas, monospace; color: var(--mfg); background: hsl(220 26% 9%); border: 1px solid hsl(220 20% 20%); border-radius: 8px; padding: 8px; }
@keyframes calma-entrar { from { opacity: 0; transform: translateY(8px); filter: blur(6px); } to { opacity: 1; transform: none; filter: none; } }
@keyframes calma-respirar { 0%, 100% { opacity: .25; } 50% { opacity: 1; } }
@media (prefers-reduced-motion: reduce) { .calma *, .calma *::before, .calma *::after { animation: none !important; transition: none !important; } .calma .frase .pt { opacity: 1; } }
`;
export async function criarJanelaMinimizada(windows) {
  const w = await windows.create({ url: "about:blank", state: "minimized" });
  if (!await manterMinimizada(windows, w.id)) {
    await windows.remove(w.id).catch(() => {
    });
    throw new Error("o navegador não deixou a janela minimizada");
  }
  return w;
}
export async function manterMinimizada(windows, id) {
  const estado = async () => (await windows.get(id).catch(() => null))?.state;
  if (await estado() === "minimized") return true;
  await windows.update(id, { state: "minimized" }).catch(() => {
  });
  for (let i = 0; i < 5; i++) {
    if (await estado() === "minimized") return true;
    await new Promise((ok) => setTimeout(ok, 100));
  }
  return false;
}
export async function versaoNoDisco(chromeApi = chrome, buscar = fetch) {
  try {
    const m = await (await buscar(chromeApi.runtime.getURL("manifest.json"), { cache: "no-store" })).json();
    return typeof m.version === "string" && m.version !== chromeApi.runtime.getManifest().version ? m.version : null;
  } catch {
    return null;
  }
}
export function acaoVersaoNova({ nova, ocupada, painelAberto, jaTentou }) {
  if (!nova) return "nada";
  if (ocupada) return "esperar";
  return painelAberto || jaTentou ? "botao" : "recarregar";
}
export async function trocarVersao({ ocupada = false, forcar = false, clique = false } = {}) {
  const nova = await versaoNoDisco();
  if (!nova) return { acao: "nada", nova };
  const { progresso } = await chrome.storage.session.get("progresso").catch(() => ({}));
  const { recarregouPara, entrega } = await chrome.storage.local.get(["recarregouPara", "entrega"]).catch(() => ({}));
  if (!clique && !forcar && entrega?.estado === "esperando") ocupada = true;
  const paineis = await chrome.runtime.getContexts?.({ contextTypes: ["SIDE_PANEL"] }).catch(() => []) ?? [];
  let acao = acaoVersaoNova({ nova, ocupada: ocupada || progresso?.rodando === true, painelAberto: paineis.length > 0, jaTentou: recarregouPara === nova });
  if (forcar && acao === "botao") acao = "recarregar";
  if (acao === "recarregar") {
    await chrome.storage.local.set({ recarregouPara: nova, avisarRecarga: nova });
    chrome.runtime.reload();
  }
  return { acao, nova };
}
export const textoVersaoNova = (nova) => `A extensão ${nova} já está no PC, mas o navegador ainda usa a versão antiga.`;
export const ehPlanilhaVip = (_nome) => false;
export function planilhasDoRecorte(cfg) {
  const ok = (v) => Array.isArray(v) && v.every((n) => typeof n === "string");
  if (!ok(cfg?.escolhidas)) return null;
  const nome = (s) => s.trim().toLowerCase();
  const out = /* @__PURE__ */ new Map();
  for (const n of [...cfg.escolhidas, ...ok(cfg?.planilhar) ? cfg.planilhar : []]) if (!out.has(nome(n))) out.set(nome(n), n);
  return [...out.values()];
}
export function linhasPlanilhas(tela) {
  return (tela?.planilhas ?? []).map((p) => {
    const vip = p.vip || ehPlanilhaVip(p.nome);
    const avisos = [];
    if (vip) avisos.push(p.conferir ? "Grupo VIP: entra no lucro do mês. Planilhar fica travado (o bot do Telegram grava nela)." : "Grupo VIP: Planilhar fica travado (o bot do Telegram grava nela).");
    else if (p.planilhar && !p.conferir) avisos.push("Recebe apostas mas NÃO entra no lucro do mês: o dinheiro das casas dela vai aparecer como diferença.");
    if (!vip && !p.conferir && !p.planilhar) avisos.push("Desmarcada: não é lida nem recebe apostas.");
    if (p.sumida) avisos.unshift("Não veio na última leitura do ProStake (apagada ou renomeada lá?).");
    return { nome: p.nome, moeda: p.moeda === "BRL" ? "R$" : p.moeda === "USD" ? "US$" : "", conferir: !!p.conferir, planilhar: !!p.planilhar && !vip, travarPlanilhar: vip, avisos };
  });
}
export function mudarCaixinha(tela, nome, campo, marcada) {
  const lista = (c) => (tela?.planilhas ?? []).filter((p) => p.nome === nome && c === campo ? marcada : p[c]).map((p) => p.nome);
  return { conferir: lista("conferir"), planilhar: lista("planilhar").filter((n) => !ehPlanilhaVip(n)) };
}
export const confirmarConferirVip = (nome) => `Marcar "${nome}" em Conferir: o lucro dela vai entrar no lucro do mês (e na conferência do dinheiro). Continuar?`;
export function destinosDasCasas(tela) {
  const destinos = (tela?.planilhas ?? []).filter((p) => p.planilhar && !ehPlanilhaVip(p.nome));
  return (tela?.casas ?? []).map((c) => {
    const opcoes = destinos.filter((p) => p.moeda === c.moeda).map((p) => ({ valor: p.nome, texto: p.nome }));
    const valor = c.destino ?? "";
    const aviso = !c.destino ? opcoes.length ? "Sem planilha: as apostas desta conta viram pergunta no Planilhar até você escolher." : `Nenhuma planilha em ${c.moeda === "BRL" ? "R$" : "US$"} marcada em Planilhar: as apostas viram pergunta.` : null;
    return { id: c.id, nome: c.nome, perfil: c.perfil || "", valor, opcoes: c.destino || !opcoes.length ? opcoes : [{ valor: "", texto: "— escolha —" }, ...opcoes], aviso };
  });
}
export const hojeBr = (agora = Date.now()) => new Date(agora - 3 * 36e5).toISOString().slice(0, 10);
const DIA_OK = /^\d{4}-\d{2}-\d{2}$/;
export function modoConferir(f, casasLidasEm, agora = Date.now()) {
  const hoje = hojeBr(agora);
  let de = DIA_OK.test(f?.de ?? "") ? f.de : hoje;
  let ate = DIA_OK.test(f?.ate ?? "") ? f.ate : de;
  if (de > ate) [de, ate] = [ate, de];
  const t = Date.parse(String(casasLidasEm ?? ""));
  return { de, ate, ...Array.isArray(f?.planilhas) ? { planilhas: f.planilhas.slice(0, 20).map(String) } : {}, ...Number.isFinite(t) ? { casasLidasEm: new Date(t).toISOString() } : {} };
}
export const GRUPOS_CONFERIR = [["RESULTADO_ERRADO", "Resultado errado"], ["DUPLICADA", "Duplicada"], ["FALTA_NA_PLANILHA", "Falta na planilha"], ["NAO_EXISTE_NA_CASA", "Não existe na casa"], ["NAO_VERIFICAVEL", "Não verificável"]];
const RES_CONF = { pending: "pendente", green: "green", red: "red", void: "anulada", half_green: "½ green", half_red: "½ red", cashout: "cashout" };
const chaveConferir = (i, n) => i.gravar ? `k:${i.gravar.tipo}:${i.gravar.id}` : `v:${i.grupo}:${i.linhaId ?? i.entradaId ?? n}`;
export function listaConferir(r) {
  const c = r?.conferirLista;
  if (!c || !Array.isArray(c.itens)) return null;
  const grupos = GRUPOS_CONFERIR.map(([g, nome]) => {
    const itens = c.itens.filter((i) => i.grupo === g).map((i, n) => ({ chave: chaveConferir(i, n), grupo: g, titulo: `${i.casa} · ${i.data} · ${i.jogo}`, linhas: [`${i.mercado} · ${dinheiro(i.valor, i.moeda)}`, i.motivo, ...i.gravar?.tipo === "corrigir" ? [`${i.gravar.trava === "pending" ? "Pendente" : RES_CONF[i.gravar.trava] ?? i.gravar.trava} → ${RES_CONF[i.gravar.patch.result] ?? i.gravar.patch.result} (${comSinal(i.gravar.patch.profit_loss, i.moeda)})${Number.isFinite(i.gravar.patch.odds) ? ` · odd ${num(i.gravar.patch.odds)}` : ""}`] : [], ...i.gravar?.tipo === "excluir" ? ["Apagar esta linha da planilha"] : [], ...i.semGravar ? [`Corrigir à mão: ${i.semGravar}`] : []], gravar: i.gravar ?? null, planilhar: i.corrigir === "PLANILHAR" }));
    return { grupo: g, nome, itens };
  });
  const problemas = grupos.filter((g) => g.grupo !== "NAO_VERIFICAVEL").reduce((n, g) => n + g.itens.length, 0);
  const periodo = c.de === c.ate ? c.de.split("-").reverse().slice(0, 2).join("/") : `${c.de.split("-").reverse().slice(0, 2).join("/")} a ${c.ate.split("-").reverse().slice(0, 2).join("/")}`;
  return { de: c.de, ate: c.ate, planilhas: Array.isArray(c.planilhas) ? c.planilhas : [], grupos, conferidas: c.conferidas ?? 0, titulo: problemas ? `${problemas} ${problemas === 1 ? "coisa para ver" : "coisas para ver"} · ${periodo}` : `✓ Tudo certo · ${periodo} · ${c.conferidas ?? 0} ${c.conferidas === 1 ? "linha conferida" : "linhas conferidas"}`, alerta: r?.prostakeAntigo ? "A leitura do ProStake é antiga: clique em Conferir de novo antes de confiar nesta lista." : "" };
}
export function itensConferir(lista, marcadas) {
  const quer = new Set(Object.entries(marcadas ?? {}).filter(([, v]) => v).map(([k]) => k));
  const itens = [];
  for (const g of lista?.grupos ?? []) for (const i of g.itens) {
    if (!quer.has(i.chave) || !i.gravar) continue;
    const base = { chave: i.chave, id: i.gravar.id, bankrollId: i.gravar.bankrollId, trava: i.gravar.trava };
    itens.push(i.gravar.tipo === "excluir" ? { ...base, tipo: "excluir-conferir" } : { ...base, tipo: "corrigir-conferir", patch: i.gravar.patch });
  }
  return itens;
}
export const previaConferir = (lista, itens) => itens.map((it) => {
  const i = (lista?.grupos ?? []).flatMap((g) => g.itens).find((x) => x.chave === it.chave);
  return `${it.tipo === "excluir-conferir" ? "Apagar" : "Corrigir"}: ${i?.titulo ?? it.id}${it.tipo === "corrigir-conferir" ? ` — ${i?.linhas?.[2] ?? ""}` : ""}`;
});
export function conferirConferidas(mandados, lidas) {
  if (!lidas || lidas.erro || !Array.isArray(lidas.corrigidas)) return mandados.map((m) => ({ chave: m.chave, ok: false, texto: `não consegui reler a planilha (${lidas?.erro ?? "resposta fora do formato"}): confira no ProStake` }));
  const porId = new Map(lidas.corrigidas.filter(Boolean).map((a) => [String(a.id), a]));
  return mandados.map((m) => {
    const a = porId.get(String(m.id));
    if (m.tipo === "excluir-conferir") return { chave: m.chave, ok: !a, texto: a ? "a linha ainda está na planilha" : "apagada ✓" };
    if (!a) return { chave: m.chave, ok: false, texto: "a linha corrigida não voltou da planilha" };
    const ok = a.result === m.patch.result && Math.abs(Number(a.profit_loss) - m.patch.profit_loss) <= 0.01 && a.bankroll_id === m.bankrollId && (m.patch.odds === void 0 || Math.abs(Number(a.odds) - m.patch.odds) <= 5e-3);
    return { chave: m.chave, ok, texto: ok ? `${RES_CONF[m.patch.result] ?? m.patch.result} ✓` : `na planilha ficou ${RES_CONF[a.result] ?? a.result} (${a.profit_loss})` };
  });
}
export const CONFIG_CHAVES = ["paginas", "sites", "opcoes", "planilhasDesmarcadas", "ignorados", "ignoradasPlanilha", "grupoVip", "grupoComparar", "grupoTelegram", "planForaOk"];
const temValor = (v) => v != null && !(Array.isArray(v) && !v.length) && !(typeof v === "object" && !Array.isArray(v) && !Object.keys(v).length);
export function copiaDaConfig(local, origens = [], versao) {
  const chaves = {};
  for (const k of CONFIG_CHAVES) if (temValor(local?.[k])) chaves[k] = local[k];
  const permissoes = [...new Set((Array.isArray(origens) ? origens : []).filter((o) => /^https:\/\/[^/\s]+\/\*$/.test(o)))].sort();
  return { ...versao ? { versao } : {}, chaves, permissoes };
}
export const copiaConfigLigada = (appUrl, local) => !/^https?:\/\/[^/]+\.invalid(:\d+)?(\/|$)/.test(String(appUrl ?? APP_PADRAO)) && (local?.copiaConfigTeste === true || !/^https?:\/\/([^/]+\.)?(localhost|127\.0\.0\.1)(:\d+)?(\/|$)/.test(String(appUrl ?? APP_PADRAO)));
export function juntarRestauro(local, copia) {
  const c = copia?.chaves ?? {};
  const l = local ?? {};
  const novo = {};
  if (Array.isArray(c.paginas) && c.paginas.length) {
    const aqui = Array.isArray(l.paginas) ? l.paginas : [];
    const urls = new Set(aqui.map((p) => p?.url));
    novo.paginas = [...aqui, ...c.paginas.filter((p) => p?.url && !urls.has(p.url))];
  }
  if (temValor(c.sites)) novo.sites = { ...c.sites, ...l.sites ?? {} };
  if (temValor(c.opcoes)) novo.opcoes = { ...l.opcoes ?? {}, ...c.opcoes };
  for (const k of CONFIG_CHAVES) if (!(k in novo) && temValor(c[k]) && !temValor(l[k])) novo[k] = c[k];
  return novo;
}
export const permissoesFaltando = (copia, dadas) => {
  const tem = new Set(Array.isArray(dadas) ? dadas : []);
  return (Array.isArray(copia?.permissoes) ? copia.permissoes : []).filter((o) => /^https:\/\/[^/\s]+\/\*$/.test(o) && !tem.has(o));
};
const dataHoraCurta = (iso) => {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "";
  const p = (n) => String(n).padStart(2, "0");
  return `${p(d.getDate())}/${p(d.getMonth() + 1)} ${p(d.getHours())}:${p(d.getMinutes())}`;
};
export function textoRestaurado(r) {
  const n = Number(r?.paginas) || 0;
  const base = `Restaurei ${n ? `${n} página${n === 1 ? "" : "s"} e ` : ""}as configurações de ${dataHoraCurta(r?.em)}.`;
  const f = Number(r?.faltam) || 0;
  return f ? `${base} Falta dar a permissão de ${f} site${f === 1 ? "" : "s"} (o navegador pede um clique).` : base;
}
export const textoUltimaCopia = (c, onde = c?.onde ?? "em Downloads") => c?.em ? `Última cópia ${onde}: ${dataHoraCurta(c.em)}${c.erro ? ` · a última tentativa falhou (${c.erro})` : ""}` : c?.erro ? `Ainda sem cópia ${onde} (${c.erro})` : `Ainda sem cópia ${onde}`;
export const FORA_NADA_A_FAZER = { CASHOUT_DEVOLVIDO: "cashout = aposta desfeita", FREEBET_NAO_GREEN: "freebet que não ganhou", FREEBET_ABERTA: "freebet ainda aberta" };
const valorColado = (v, moeda) => typeof v === "number" && Number.isFinite(v) ? `${moeda === "BRL" ? "R$" : "US$"}${v.toLocaleString("pt-BR", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}` : "";
const diaMesNg = (iso) => iso && Number.isFinite(Date.parse(iso)) ? quando(iso).slice(0, 5) : "";
const oddBr = (o) => typeof o === "number" && Number.isFinite(o) ? o.toFixed(2).replace(".", ",") : "";
export function cartaoFora(f) {
  const p = f?.partes ?? null;
  const nada = FORA_NADA_A_FAZER[f?.motivo];
  const multipla = f?.motivo === "MULTIPLA" || f?.multipla === true;
  const pernas = Array.isArray(p?.pernas) ? p.pernas : [];
  const valor = valorColado(f?.quantia, f?.moeda) || String(f?.valor ?? "").replace(/\s+/, "");
  const meta = [f?.casa, nada ? "" : diaMesNg(f?.data), valor, nada ?? ""].filter(Boolean).join(" · ");
  const titulo = multipla ? `Múltipla${pernas.length ? ` · ${pernas.length} jogos` : ""}` : p?.jogo || f?.jogo || "Aposta";
  const azul = multipla ? "" : [p?.mercado, p?.selecao].filter(Boolean).join(p?.mercado && p?.selecao && !/[:·]$/.test(p.mercado) ? ": " : " ") + (oddBr(f?.odd) ? ` @ ${oddBr(f.odd)}` : "");
  const copiar = [diaMesNg(f?.data), f?.casa, multipla ? `Múltipla: ${pernas.join(" + ")}` : p?.jogo || f?.jogo || "", multipla ? "" : [p?.mercado, p?.selecao].filter(Boolean).join(": "), typeof f?.quantia === "number" ? f.quantia.toFixed(2).replace(".", ",") : "", oddBr(f?.odd)].join("	");
  return { id: f?.id ?? null, grupo: nada ? "nada" : "mao", meta, tituloCartao: titulo, azul, pernas: multipla ? pernas : [], motivoTexto: nada || multipla ? "" : String(f?.texto ?? ""), copiarFora: copiar };
}
export function cartaoSumiu(f) {
  const d = f?.detalhe ?? {};
  const res = String(d.resultado ?? "").toLowerCase();
  const meta = [f?.casa, diaMesNg(f?.data), valorColado(d.valor, d.moeda)].filter(Boolean).join(" · ");
  const azul = [d.mercado && d.selecao && d.mercado !== d.selecao ? `${d.mercado}: ${d.selecao}` : d.selecao || d.mercado || ""].join("") + (oddBr(d.odd) ? ` @ ${oddBr(d.odd)}` : "");
  return { meta, resultado: res && res !== "aberta" ? res : res === "aberta" ? "aberta" : "", tituloCartao: f?.jogo || "Aposta", azul: azul || String(f?.texto ?? "") };
}
export function casasLidasPlan({ porCasa = [], casas = [], grupos = [] } = {}) {
  const out = [];
  const vistas = /* @__PURE__ */ new Set();
  for (const c of Array.isArray(porCasa) ? porCasa : []) {
    const fora = (c.fora ?? 0) + (c.semPlanilha ?? 0) + (c.semLeitor ?? 0) + (c.outraMoeda ?? 0) + (c.perguntas ?? 0) + (c.novas ?? 0);
    const total = c.recebidas ?? 0;
    vistas.add(c.casa);
    out.push({ casa: c.casa, total, ok: Math.max(0, total - fora), fora, lida: true });
  }
  const nomeDe = new Map((casas ?? []).map((c) => [c.id, c]));
  const comGrupo = new Set((grupos ?? []).map((g) => nomeDe.get(g?.casaId)?.nome).filter(Boolean));
  for (const c of casas ?? []) {
    if (c.arquivada || vistas.has(c.nome) || !LEITORES_PLANILHAR.has(c.leitor)) continue;
    vistas.add(c.nome);
    out.push({ casa: c.nome, total: 0, ok: 0, fora: 0, lida: false, lidaSemAposta: comGrupo.has(c.nome) });
  }
  return out;
}
export const textoCasaLida = (l) => !l.lida ? "não lida" : `${l.ok} de ${l.total}`;
