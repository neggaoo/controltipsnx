(() => {
  if (window.__ccEscuta) return;
  if (window.top && window !== window.top) {
    let nosso = false;
    try {
      nosso = window.frameElement?.id === "cc-quadro";
    } catch {
    }
    if (!nosso && ![...location.ancestorOrigins ?? []].some((o) => o.startsWith("chrome-extension://"))) return;
  }
  const OPS = /* @__PURE__ */ new Set(["UserBalances", "ActiveBets_User", "FetchActiveSportBets", "ActiveBetCount_User", "SportSportList", "DepositList", "WithdrawalList"]);
  const MAX = 300;
  const guardadas = [];
  let sessaoPs = null;
  let donoPs = [];
  let donoCfg = [];
  const ID_OK = /^[A-Za-z0-9-]{1,64}$/;
  const TRAVAS_GRUPO = /* @__PURE__ */ new Set(["pending", "green", "red", "void", "half_green", "half_red"]);
  const CAMPOS_DADOS = /* @__PURE__ */ new Set(["event_name", "market", "bet_date", "sport"]);
  const textoOk = (v, n) => typeof v === "string" && v.trim().length > 0 && v.length <= n;
  const patchDadosOk = (p) => !!p && typeof p === "object" && !Array.isArray(p) && Object.keys(p).length > 0 && Object.keys(p).every((k) => CAMPOS_DADOS.has(k)) && ["event_name", "market", "bet_date"].some((k) => k in p) && (!("event_name" in p) || textoOk(p.event_name, 300)) && (!("market" in p) || textoOk(p.market, 300)) && (!("sport" in p) || textoOk(p.sport, 80)) && (!("bet_date" in p) || textoOk(p.bet_date, 40) && Number.isFinite(Date.parse(p.bet_date)));
  const travaDadosOk = (t) => !!t && typeof t === "object" && textoOk(t.event_name, 300) && textoOk(t.market, 300);
  const TRAVAS_CONFERIR = /* @__PURE__ */ new Set(["pending", "green", "red", "void", "half_green", "half_red", "cashout"]);
  const CAMPOS_CONFERIR = /* @__PURE__ */ new Set(["result", "profit_loss", "commission_deducted", "bet_amount", "units_bet", "odds"]);
  const patchConferirOk = (p) => !!p && typeof p === "object" && Object.keys(p).every((k) => CAMPOS_CONFERIR.has(k)) && TRAVAS_CONFERIR.has(p.result) && p.result !== "pending" && Number.isFinite(p.profit_loss) && p.commission_deducted === 0 && ["bet_amount", "units_bet", "odds"].every((k) => p[k] === void 0 || Number.isFinite(p[k]) && p[k] > 0);
  const patchGrupoOk = (p) => !!p && typeof p === "object" && Object.keys(p).sort().join(",") === "commission_deducted,profit_loss,result" && TRAVAS_GRUPO.has(p.result) && p.result !== "pending" && Number.isFinite(p.profit_loss) && p.commission_deducted === 0;
  async function gravarProstake(itens, paralelo = 1) {
    if (!PROSTAKE.test(location.hostname)) return { erro: "fora do ProStake" };
    if (!sessaoPs) return { erro: "sem a sessão do ProStake (a página não pediu as apostas, login?)" };
    if (!Array.isArray(itens) || itens.length > 200) return { erro: "lista inválida" };
    const cab = { apikey: sessaoPs.apikey, Authorization: sessaoPs.auth, "Content-Type": "application/json" };
    const out = new Array(itens.length);
    let parou = false;
    let prox = 0;
    const trabalhador = async () => {
      while (!parou && prox < itens.length) {
        const i = prox++;
        out[i] = await gravarUma(itens[i], cab);
        if (!out[i].ok) parou = true;
      }
    };
    const n = Math.max(1, Math.min(4, Math.floor(Number(paralelo)) || 1));
    await Promise.all(Array.from({ length: n }, trabalhador));
    return { itens: out.filter(Boolean) };
  }
  async function gravarUma(it, cab) {
    const r = { chave: String(it?.chave ?? "").slice(0, 200), ok: false };
    try {
      let resp;
      if (it?.tipo === "novo" && it.corpo && typeof it.corpo === "object" && typeof it.corpo.bankrollId === "string" && it.corpo.bet && typeof it.corpo.bet === "object") {
        resp = await fetchOriginal.call(window, `${sessaoPs.base}/functions/v1/add-bet`, { method: "POST", headers: cab, body: JSON.stringify({ bankrollId: it.corpo.bankrollId, bet: it.corpo.bet }), signal: AbortSignal.timeout(2e4) });
        const j = await resp.json().catch(() => null);
        r.status = resp.status;
        if (!resp.ok || j?.error) r.erro = String(j?.error?.message ?? j?.error ?? j?.message ?? `HTTP ${resp.status}`).slice(0, 200);
        else r.ok = true;
      } else if (it?.tipo === "corrigir" && ID_OK.test(String(it.id ?? "")) && it.patch && typeof it.patch === "object") {
        resp = await fetchOriginal.call(window, `${sessaoPs.base}/rest/v1/bets?id=eq.${encodeURIComponent(it.id)}&result=eq.pending`, { method: "PATCH", headers: { ...cab, Prefer: "return=representation" }, body: JSON.stringify(it.patch), signal: AbortSignal.timeout(2e4) });
        const j = await resp.json().catch(() => null);
        r.status = resp.status;
        if (!resp.ok) r.erro = String(j?.message ?? `HTTP ${resp.status}`).slice(0, 200);
        else if (!Array.isArray(j) || j.length !== 1) r.erro = Array.isArray(j) && !j.length ? "a linha não está mais pendente (alguém já mudou): não mexi" : `o ProStake mudou ${Array.isArray(j) ? j.length : "?"} linha(s) em vez de 1`;
        else r.ok = true;
      } else if (it?.tipo === "dados" && ID_OK.test(String(it.id ?? "")) && patchDadosOk(it.patch) && travaDadosOk(it.trava)) {
        const q = new URLSearchParams([["id", `eq.${it.id}`], ["event_name", `eq.${it.trava.event_name}`], ["market", `eq.${it.trava.market}`]]);
        const corpo = Object.fromEntries(Object.entries(it.patch).filter(([k]) => CAMPOS_DADOS.has(k)));
        resp = await fetchOriginal.call(window, `${sessaoPs.base}/rest/v1/bets?${q}`, { method: "PATCH", headers: { ...cab, Prefer: "return=representation" }, body: JSON.stringify(corpo), signal: AbortSignal.timeout(2e4) });
        const j = await resp.json().catch(() => null);
        r.status = resp.status;
        if (!resp.ok) r.erro = String(j?.message ?? `HTTP ${resp.status}`).slice(0, 200);
        else if (!Array.isArray(j) || j.length !== 1) r.erro = Array.isArray(j) && !j.length ? "a linha mudou na planilha (jogo ou mercado diferente do lido): não mexi" : `o ProStake mudou ${Array.isArray(j) ? j.length : "?"} linha(s) em vez de 1`;
        else r.ok = true;
      } else if ((it?.tipo === "corrigir-conferir" || it?.tipo === "excluir-conferir") && ID_OK.test(String(it.id ?? "")) && ID_OK.test(String(it.bankrollId ?? "")) && TRAVAS_CONFERIR.has(it.trava) && (it.tipo === "excluir-conferir" || patchConferirOk(it.patch))) {
        const travaLucro = it.tipo === "corrigir-conferir" && typeof it.travaLucro === "number" && Number.isFinite(it.travaLucro) ? [["profit_loss", `gte.${(it.travaLucro - 5e-3).toFixed(3)}`], ["profit_loss", `lte.${(it.travaLucro + 5e-3).toFixed(3)}`]] : [];
        const q = new URLSearchParams([["id", `eq.${it.id}`], ["bankroll_id", `eq.${it.bankrollId}`], ["result", `eq.${it.trava}`], ...travaLucro, ...it.tipo === "excluir-conferir" ? donoPs : []]);
        const corpo = it.tipo === "excluir-conferir" ? void 0 : JSON.stringify(Object.fromEntries(Object.entries(it.patch).filter(([k]) => CAMPOS_CONFERIR.has(k))));
        resp = await fetchOriginal.call(window, `${sessaoPs.base}/rest/v1/bets?${q}`, { method: it.tipo === "excluir-conferir" ? "DELETE" : "PATCH", headers: { ...cab, Prefer: "return=representation" }, ...corpo ? { body: corpo } : {}, signal: AbortSignal.timeout(2e4) });
        const j = await resp.json().catch(() => null);
        r.status = resp.status;
        if (!resp.ok) r.erro = String(j?.message ?? `HTTP ${resp.status}`).slice(0, 200);
        else if (!Array.isArray(j) || j.length !== 1) r.erro = Array.isArray(j) && !j.length ? "a linha mudou na planilha (ou já foi apagada) desde a leitura: não mexi" : `o ProStake ${it.tipo === "excluir-conferir" ? "apagou" : "mudou"} ${Array.isArray(j) ? j.length : "?"} linha(s) em vez de 1`;
        else r.ok = true;
      } else r.erro = "item inválido";
    } catch (e) {
      r.erro = String(e?.message ?? e).slice(0, 200);
    }
    return r;
  }
  const CAMPOS_PS = "id,bet_date,bookmaker,event_name,market,odds,bet_amount,result,profit_loss,created_at,bankroll_id,currency,units_bet,commission";
  const CAMPOS_CFG = "id,name,currency,unit_type,unit_value,initial_bankroll,is_deleted";
  const COLUNA_OK = /* @__PURE__ */ new Set(["result", "bet_date", "created_at", "id"]);
  const FILTRO_OK = /^(eq|gte|in)\.[A-Za-z0-9:.\-+,()_]{1,4000}$/;
  async function getPs(tabela, params) {
    const cab = { apikey: sessaoPs.apikey, Authorization: sessaoPs.auth, Prefer: "count=exact" };
    const linhas = [];
    for (let pag = 0; pag < 40; pag++) {
      const q = new URLSearchParams([...params, ["order", "id.asc"], ["offset", String(linhas.length)], ["limit", "1000"]]);
      const resp = await fetchOriginal.call(window, `${sessaoPs.base}/rest/v1/${tabela}?${q}`, { headers: cab, signal: AbortSignal.timeout(2e4) });
      if (!resp.ok) return { erro: `HTTP ${resp.status}` };
      const j = await resp.json().catch(() => null);
      if (!Array.isArray(j)) return { erro: "resposta fora do formato" };
      linhas.push(...j);
      const total = Number(/\/(\d+)\s*$/.exec(resp.headers.get("content-range") ?? "")?.[1]);
      if (!j.length || (Number.isFinite(total) ? linhas.length >= total : false)) return { linhas };
    }
    return { erro: "linhas demais" };
  }
  async function lerBetsProstake(filtros) {
    if (!PROSTAKE.test(location.hostname)) return { erro: "fora do ProStake" };
    if (!sessaoPs) return { erro: "sem a sessão do ProStake (login?)" };
    if (!Array.isArray(filtros) || !filtros.length || filtros.length > 3 || !filtros.every((f) => Array.isArray(f) && f.length === 2 && COLUNA_OK.has(f[0]) && FILTRO_OK.test(String(f[1])))) return { erro: "consulta inválida" };
    try {
      const r = await getPs("bets", [["select", CAMPOS_PS], ...donoPs, ...filtros.map((f) => [f[0], String(f[1])])]);
      return r.erro ? r : { apostas: RECORTE["prostake:apostas"](r.linhas) };
    } catch (e) {
      return { erro: String(e?.message ?? e).slice(0, 200) };
    }
  }
  async function lerBetsGrupo(bankrollId, desde) {
    if (!PROSTAKE.test(location.hostname)) return { erro: "fora do ProStake" };
    if (!sessaoPs) return { erro: "sem a sessão do ProStake (login?)" };
    if (!ID_OK.test(String(bankrollId ?? ""))) return { erro: "planilha inválida" };
    if (desde != null && !(typeof desde === "string" && /^\d{4}-\d{2}-\d{2}T[\d:.]+Z$/.test(desde))) return { erro: "data inválida" };
    try {
      const r = await getPs("bets", [["select", `${CAMPOS_PS},notes`], ...donoPs, ["bankroll_id", `eq.${bankrollId}`], ...desde ? [["bet_date", `gte.${desde}`]] : []]);
      if (r.erro) return r;
      return { apostas: r.linhas.filter((b) => b && typeof b === "object").map((b) => ({ ...RECORTE["prostake:apostas"]([b])[0], notes: typeof b?.notes === "string" ? b.notes.slice(0, 2e3) : null })) };
    } catch (e) {
      return { erro: String(e?.message ?? e).slice(0, 200) };
    }
  }
  async function lerPlanilhasProstake() {
    if (!PROSTAKE.test(location.hostname)) return { erro: "fora do ProStake" };
    if (!sessaoPs) return { erro: "sem a sessão do ProStake (login?)" };
    try {
      const r = await getPs("bankroll_config", [["select", CAMPOS_CFG], ...donoCfg]);
      return r.erro ? r : { planilhas: RECORTE["prostake:planilhas"](r.linhas) };
    } catch (e) {
      return { erro: String(e?.message ?? e).slice(0, 200) };
    }
  }
  const quadro = (() => {
    try {
      if (window.top === window) return null;
      const m = /[#&]cc-quadro=([A-Za-z0-9-]{16,64})/.exec(String(location.hash || ""));
      const anc = String(location.ancestorOrigins?.[0] ?? "");
      return m && /^chrome-extension:\/\/[a-p]{32}$/.test(anc) ? { nonce: m[1], origem: anc } : null;
    } catch {
      return null;
    }
  })();
  if (quadro && typeof window.addEventListener === "function") window.addEventListener("message", async (e) => {
    const d = e?.data;
    if (e.origin !== quadro.origem || e.source !== window.parent || d?.cc !== "quadro-pedido" || d.nonce !== quadro.nonce) return;
    const p = d.pedido ?? {};
    let r;
    try {
      if (p.tipo === "sessao") r = { ok: !!sessaoPs };
      else if (p.tipo === "planilhas") r = await lerPlanilhasProstake();
      else if (p.tipo === "apostas") r = await lerBetsProstake(p.filtros);
      else if (p.tipo === "gravar") r = await gravarProstake(p.itens, p.paralelo);
      else if (p.tipo === "estado-casa") r = await estadoCasa();
      else if (p.tipo === "clicar-aba") r = clicarAba(p.rotulo);
      else if (p.tipo === "proxima-definido") r = await proximaDefinido(p.k);
      else if (p.tipo === "proxima-betby") r = await proximaBetby(p.k, p.status);
      else if (p.tipo === "lista-betby") r = await listaBetby(p.status);
      else if (p.tipo === "duel-tx-100") r = await duelTx100();
      else if (p.tipo === "tirar") r = guardadas.splice(0);
      else if (p.tipo === "texto") r = { texto: String(document.body?.innerText ?? "").slice(0, 4e5), titulo: String(document.title ?? "").slice(0, 200) };
      else r = { erro: "pedido desconhecido" };
    } catch (x) {
      r = { erro: String(x?.message ?? x).slice(0, 200) };
    }
    window.parent.postMessage({ cc: "quadro-resposta", id: d.id, resultado: r }, quadro.origem);
  });
  const recusas = /* @__PURE__ */ new Map();
  const gql = { env: 0, resp: 0, st: {}, ops: /* @__PURE__ */ new Map(), ws: 0 };
  const contarGql = (op) => {
    gql.env++;
    const k = String(op || "?").slice(0, 40);
    if (gql.ops.has(k) || gql.ops.size < 12) gql.ops.set(k, (gql.ops.get(k) ?? 0) + 1);
  };
  const respGql = (status) => {
    gql.resp++;
    const k = String(status || "erro").slice(0, 8);
    gql.st[k] = (gql.st[k] ?? 0) + 1;
  };
  async function acessoQuadro() {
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
  async function estadoCasa() {
    const ops = {};
    for (const g of guardadas) {
      const o = ops[g.operacao] ??= { ok: 0, falhou: 0 };
      g.falhou ? o.falhou++ : o.ok++;
    }
    for (const [op, n] of contagem) (ops[op] ??= { ok: 0, falhou: 0 }).total = n;
    const raf = await new Promise((ok) => {
      const t = setTimeout(() => ok(false), 800);
      try {
        requestAnimationFrame(() => (clearTimeout(t), ok(true)));
      } catch {
        ok(false);
      }
    });
    return { host: location.hostname, caminho: location.pathname.slice(0, 60), vis: document.visibilityState, texto: (document.body?.innerText ?? "").length, raf, ops, recusas: Object.fromEntries(recusas), gql: { env: gql.env, resp: gql.resp, st: { ...gql.st }, ops: Object.fromEntries(gql.ops), ws: gql.ws }, cookieSessao: /(^|;\s*)session=/.test(document.cookie ?? ""), acesso: await acessoQuadro(), temPedidoDef: !!pedidoDef, semPedidoDef, betby: pedidoBetby ? { status: pedidoBetby.status, limite: pedidoBetby.limite, total: pedidoBetby.total } : null };
  }
  const ABAS_QUADRO = /* @__PURE__ */ new Set(["Definido", "Settled", "All", "Todas", "Todos"]);
  function clicarAba(rotulo) {
    if (!ABAS_QUADRO.has(rotulo)) return { erro: "rotulo-proibido" };
    const el = [...document.querySelectorAll("button, [role=tab], a")].find((e) => (e.innerText ?? e.textContent ?? "").trim() === rotulo);
    if (!el) return { ok: false, achou: false };
    el.click();
    return { ok: true, achou: true };
  }
  let pedidoDef = null;
  let semPedidoDef = "";
  let pedidoBetby = null;
  let pedidoDuelTx = null;
  const semAntirobo = (h) => {
    const n = new Headers(h ?? void 0);
    for (const k of [...n.keys()]) if (/^x-kpsdk-/i.test(k)) n.delete(k);
    return n;
  };
  function anotarDef(url, c, cab, cred) {
    try {
      const v = JSON.parse(c)?.variables;
      if (!v || v.offset !== 0) return;
      if (!Number.isInteger(v.limit) || !Array.isArray(v.status) || !v.status.includes("settled")) return void (semPedidoDef = `lista ${Array.isArray(v.status) ? v.status.slice(0, 8).join("|").slice(0, 80) : typeof v.status}`);
      pedidoDef = { url, body: c, headers: cab, credentials: cred };
      semPedidoDef = "";
    } catch {
      semPedidoDef = "corpo";
    }
  }
  function anotarBetby(url, cab, cred) {
    try {
      const u = new URL(url);
      const limite = Number(u.searchParams.get("limit"));
      if (u.searchParams.get("skip") !== "0") return null;
      if (!Number.isInteger(limite) || limite < 1 || limite > 50) return void (pedidoBetby = null), null;
      pedidoBetby = { url: u.href, headers: cab, credentials: cred, limite, status: u.searchParams.get("status") ?? "", total: null };
      return pedidoBetby;
    } catch {
      return null;
    }
  }
  const totalBetby = (t) => {
    try {
      const n = Number(JSON.parse(t)?.count);
      return Number.isFinite(n) ? n : null;
    } catch {
      return null;
    }
  };
  async function repetir(url, init) {
    let resp;
    try {
      resp = await window.fetch(url, { ...init, signal: AbortSignal.timeout(2e4) });
    } catch (x) {
      return { erro: `rede: ${String(x?.message ?? x).slice(0, 80)}` };
    }
    if (!resp?.ok) return { erro: `HTTP ${resp?.status}`, status: resp?.status };
    const t = await resp.text().catch(() => null);
    try {
      return { j: JSON.parse(t) };
    } catch {
      return { erro: "formato" };
    }
  }
  async function esperarCopia(op, n0) {
    for (const fim = Date.now() + 3e3; (contagem.get(op) ?? 0) === n0 && Date.now() < fim; ) await new Promise((r) => setTimeout(r, 50));
    return (contagem.get(op) ?? 0) > n0 && !ultima.get(op)?.falhou;
  }
  async function proximaDefinido(k) {
    if (!/(^|\.)stake\./i.test(location.hostname) && location.hostname !== "stake.localhost") return { erro: "fora da Stake" };
    if (!pedidoDef) return { erro: semPedidoDef ? `sem-pedido (${semPedidoDef})` : "sem-pedido" };
    if (!Number.isInteger(k) || k < 1 || k > 60) return { erro: "pagina-invalida" };
    let j;
    try {
      j = JSON.parse(pedidoDef.body);
    } catch {
      return { erro: "sem-pedido" };
    }
    const lim = j?.variables?.limit;
    if (nomeOp(pedidoDef.body) !== "SportSportList" || !Number.isInteger(lim) || lim < 1 || lim > 50) return { erro: "formato" };
    j.variables = { ...j.variables, offset: k * lim };
    const n0 = contagem.get("SportSportList") ?? 0;
    const r = await repetir(pedidoDef.url, { method: "POST", headers: pedidoDef.headers, body: JSON.stringify(j), ...pedidoDef.credentials ? { credentials: pedidoDef.credentials } : {} });
    if (r.erro) return r;
    if (Array.isArray(r.j?.errors) && r.j.errors.length) return { erro: `graphql: ${String(r.j.errors[0]?.message ?? "erro").slice(0, 80)}` };
    const lista2 = r.j?.data?.user?.sportBetList;
    if (!Array.isArray(lista2)) return { erro: "formato" };
    if (!await esperarCopia("SportSportList", n0)) return { erro: "copia-falhou" };
    return { ok: true, qtd: lista2.length };
  }
  async function listaBetby(status) {
    if (!pedidoBetby) return { erro: "sem-pedido" };
    if (status !== "open" && status !== "") return { erro: "status-proibido" };
    const u = new URL(pedidoBetby.url);
    u.searchParams.set("status", status);
    u.searchParams.set("skip", "0");
    const lim = pedidoBetby.limite;
    const n0 = contagem.get("betby:apostas") ?? 0;
    const r = await repetir(u.href, { method: "GET", headers: pedidoBetby.headers, ...pedidoBetby.credentials ? { credentials: pedidoBetby.credentials } : {} });
    if (r.erro) return r;
    if (!Array.isArray(r.j?.results)) return { erro: "formato" };
    if (!await esperarCopia("betby:apostas", n0)) return { erro: "copia-falhou" };
    if (pedidoBetby?.status !== status) return { erro: "pedido-nao-trocou" };
    const total = Number(r.j.count);
    return { ok: true, qtd: r.j.results.length, limite: lim, total: Number.isFinite(total) ? total : null, itens: RECORTE["betby:apostas"](r.j)?.results ?? null, fim: r.j.results.length < lim || Number.isFinite(total) && lim >= total };
  }
  function anotarDuelTx(url, cab, cred) {
    try {
      const u = new URL(url);
      const pp = Number(u.searchParams.get("per_page"));
      if (!u.searchParams.get("type") || !Number.isInteger(pp) || pp < 1) return;
      pedidoDuelTx = { url: u.href, headers: cab, credentials: cred, porPagina: pp };
    } catch {
    }
  }
  async function duelTx100() {
    if (!pedidoDuelTx) return { erro: "sem-pedido" };
    if (pedidoDuelTx.porPagina >= 100 && new URL(pedidoDuelTx.url).searchParams.get("page") === "1") return { ok: true, qtd: null, porPagina: pedidoDuelTx.porPagina };
    const u = new URL(pedidoDuelTx.url);
    u.searchParams.set("page", "1");
    u.searchParams.set("per_page", "100");
    const n0 = contagem.get("duel:transacoes") ?? 0;
    const r = await repetir(u.href, { method: "GET", headers: pedidoDuelTx.headers, ...pedidoDuelTx.credentials ? { credentials: pedidoDuelTx.credentials } : {} });
    if (r.erro) return r;
    if (!Array.isArray(r.j?.data)) return { erro: "formato" };
    if (!await esperarCopia("duel:transacoes", n0)) return { erro: "copia-falhou" };
    return { ok: true, qtd: r.j.data.length, porPagina: 100 };
  }
  async function proximaBetby(k, status) {
    if (!pedidoBetby) return { erro: "sem-pedido" };
    if (!Number.isInteger(k) || k < 1 || k > 60) return { erro: "pagina-invalida" };
    if (typeof status === "string" && pedidoBetby.status !== status) return { erro: "outra-lista" };
    const u = new URL(pedidoBetby.url);
    const lim = pedidoBetby.limite;
    u.searchParams.set("skip", String(k * lim));
    const n0 = contagem.get("betby:apostas") ?? 0;
    const r = await repetir(u.href, { method: "GET", headers: pedidoBetby.headers, ...pedidoBetby.credentials ? { credentials: pedidoBetby.credentials } : {} });
    if (r.erro) return r;
    if (!Array.isArray(r.j?.results)) return { erro: "formato" };
    if (!await esperarCopia("betby:apostas", n0)) return { erro: "copia-falhou" };
    const total = Number(r.j.count);
    return { ok: true, qtd: r.j.results.length, itens: RECORTE["betby:apostas"](r.j)?.results ?? null, fim: r.j.results.length < lim || Number.isFinite(total) && (k + 1) * lim >= total };
  }
  Object.defineProperty(window, "__ccEscuta", { value: Object.freeze({ tirar: () => guardadas.splice(0), proximaDefinido, proximaBetby, listaBetby, infoBetby: () => pedidoBetby ? { status: pedidoBetby.status, limite: pedidoBetby.limite, total: pedidoBetby.total } : null, temPedidoDefinido: () => !!pedidoDef, contar: (op) => guardadas.filter((g) => g.operacao === op).length, total: () => guardadas.filter((g) => !g.falhou && !/saldo|balance|count/i.test(g.operacao ?? "")).length, temSessaoProstake: () => !!sessaoPs, maisAntiga: (op) => {
    let m = null;
    for (const g of guardadas) if (g.operacao === op) {
      for (const b of g.corpo?.results ?? []) if (Number(b?.timestamp) > 0 && (m == null || Number(b.timestamp) < m)) m = Number(b.timestamp);
    }
    return m;
  }, formatos: () => JSON.parse(JSON.stringify([...formatos.values()])), gravarProstake, lerBetsProstake, lerBetsGrupo, lerPlanilhasProstake, estado: (op) => {
    const d = guardadas.filter((g) => g.operacao === op);
    return { ok: d.filter((g) => !g.falhou).length, falhou: d.filter((g) => g.falhou).length, itens: d.reduce((n, g) => n + (Array.isArray(g.corpo) ? g.corpo.length : 0), 0) };
  } }), enumerable: false });
  const ehGraphql = (url) => /\/_api\/(v\d+\/)?graphql\b/.test(String(url || ""));
  const nomeOp = (corpo) => {
    try {
      const j = typeof corpo === "string" ? JSON.parse(corpo) : null;
      if (!j || Array.isArray(j)) return null;
      return j.operationName || /^\s*(?:query|mutation)\s+(\w+)/.exec(j.query || "")?.[1] || null;
    } catch {
      return null;
    }
  };
  const DUEL = /(^|\.)duel\.[a-z]+$/i;
  const UMWIN = /(^|\.)(1win\.[a-z.]+|1w[a-z0-9]{2,8}\.[a-z]+)$/i;
  const PROSTAKE = /(^|\.)prostakemanager\.com$|^prostake\.localhost$/i;
  function rotuloRest(url, metodo) {
    try {
      const u = new URL(String(url), location.href);
      const h = u.hostname;
      const p = u.pathname;
      if (/(^|\.)sptpub\.com$/i.test(h) && /\/api\/v\d+\/my_bets\/list$/.test(p)) return "betby:apostas";
      if (DUEL.test(h) && /^\/api\/v\d+\/user\/transactions$/.test(p)) return "duel:transacoes";
      if (/(^|\.)lumosgaming\.app$|(^|\.)auge\.bet$|(^|\.)jogai\.bet$/i.test(h) && /^\/api\/wallet\/transactions$/.test(p)) return "augebet:transacoes";
      if (/(^|\.)top-parser\.com$/i.test(h) && /\/bets\/history\/get-many$/.test(p)) return "1win:apostas";
      if (PROSTAKE.test(location.hostname) && /\.supabase\.co$/i.test(h) && String(metodo || "GET").toUpperCase() === "GET") {
        if (p === "/rest/v1/bets") return "prostake:apostas";
        if (p === "/rest/v1/bankroll_config") return "prostake:planilhas";
      }
      if (/^api\.goldsky\.com$/i.test(h) && /\/subgraphs\/p2pme-subgraph\//.test(p) && String(metodo || "GET").toUpperCase() === "POST") return "p2p:ordens";
      if (UMWIN.test(h) && /^\/api\/v\d+\/banking\/Get(AllTransactions|Deposit|Withdrawal)History$/.test(p)) return "1win:transacoes";
      if (UMWIN.test(h) && String(metodo || "GET").toUpperCase() === "GET" && /^\/api\/USER-SERVICE-API\/[^/]+$/.test(p) && !/oauth|config/i.test(p)) return "1win:saldo";
    } catch {
    }
    return null;
  }
  const formatos = /* @__PURE__ */ new Map();
  const CHAVE_SEGURA = /^(limit|offset|page|page_?size|per_?page|size|count|first|last|skip|take|sort|order|order_?by|status|state|type|types|filter|period|lang|language|currency|from|to|date_?from|date_?to|start|end|since|until|settled|active|bet_?status|archive)$/i;
  const valorSeguro = (v) => typeof v === "number" || typeof v === "boolean" || v === null || typeof v === "string" && v.length <= 32 && /^[\w.:+\- ,]*$/.test(v) && !/[A-Za-z0-9_-]{24,}/.test(v);
  const valorDe = (k, v) => CHAVE_SEGURA.test(k) && valorSeguro(v) ? v : Array.isArray(v) ? `[${v.length}]` : v && typeof v === "object" ? "{…}" : "…";
  const caminhoSeguro = (p) => p.split("/").map((s) => /^\d{3,}$|[0-9a-f]{8,}|^[A-Za-z0-9_-]{24,}$/i.test(s) ? "…" : s).join("/");
  const chavesDe = (o, prof = 0) => Object.fromEntries(Object.entries(o).slice(0, 40).map(([k, v]) => [k, v && typeof v === "object" && !Array.isArray(v) && prof < 1 ? chavesDe(v, prof + 1) : valorDe(k, v)]));
  function formatoCorpo(c) {
    if (typeof c !== "string" || !c) return void 0;
    try {
      const j = JSON.parse(c);
      if (!j || typeof j !== "object" || Array.isArray(j)) return Array.isArray(j) ? `[${j.length}]` : "…";
      if (typeof j.query === "string" || j.operationName) return { operationName: nomeOp(c), variaveis: j.variables && typeof j.variables === "object" ? chavesDe(j.variables) : {} };
      return chavesDe(j);
    } catch {
      return "(não é JSON)";
    }
  }
  function anotarFormato(op, url, metodo, cabecalhos, corpo) {
    try {
      if (!op || String(op).startsWith("prostake:")) return;
      const u = new URL(String(url), location.href);
      const m = String(metodo || "GET").toUpperCase();
      const f = { op, metodo: m, host: u.hostname, caminho: caminhoSeguro(u.pathname), params: [...u.searchParams].slice(0, 40).map(([k, v]) => [k, valorDe(k, v)]), cabecalhos: [...new Set((cabecalhos ?? []).map((h) => String(h).toLowerCase()))].sort().slice(0, 40) };
      const fc = formatoCorpo(corpo);
      if (fc !== void 0) f.corpo = fc;
      const chave = `${op}|${m}|${f.caminho}`;
      f.vezes = (formatos.get(chave)?.vezes ?? 0) + 1;
      formatos.delete(chave);
      formatos.set(chave, f);
      if (formatos.size > 40) formatos.delete(formatos.keys().next().value);
    } catch {
    }
  }
  const nomesCabecalhos = (init, input) => {
    try {
      const h = new Headers(init && init.headers || (input instanceof Request ? input.headers : void 0));
      return [...h.keys()];
    } catch {
      return [];
    }
  };
  const lista = (v, f) => Array.isArray(v) ? v.map((x) => x && typeof x === "object" ? f(x) : x) : v;
  const esporteStake = (f) => {
    const s = f?.tournament?.category?.sport;
    return s && typeof s === "object" ? { tournament: { category: { sport: { name: s.name, slug: s.slug } } } } : {};
  };
  const fx = (f) => ({ name: f?.name, ...esporteStake(f), data: { startTime: f?.data?.startTime, ...Array.isArray(f?.data?.competitors) ? { competitors: f.data.competitors.map((c) => ({ name: c?.name })) } : {} } });
  const bet = (b) => ({ __typename: b.__typename, id: b.id, status: b.status, amount: b.amount, currency: b.currency, payout: b.payout, potentialMultiplier: b.potentialMultiplier, createdAt: b.createdAt, updatedAt: b.updatedAt, customBet: b.customBet, customPrices: (Array.isArray(b.customPrices) ? b.customPrices : []).map((p) => ({ customOdds: p?.customOdds, originalOdds: p?.originalOdds, type: p?.type })), promotionBet: b.promotionBet ? { status: b.promotionBet.status, payout: b.promotionBet.payout, currency: b.promotionBet.currency } : null, outcomes: Array.isArray(b.outcomes) ? b.outcomes.map((o) => ({ odds: o?.odds, status: o?.status, market: { name: o?.market?.name }, outcome: { name: o?.outcome?.name }, fixture: fx(o?.fixture) })) : b.outcomes });
  const marcaLogin = (v) => {
    if (typeof v !== "string" && typeof v !== "number" || String(v).trim() === "") return void 0;
    let h = 2166136261;
    for (const c of `login:${String(v).trim()}`) h = Math.imul(h ^ c.codePointAt(0), 16777619) >>> 0;
    return h.toString(16).padStart(8, "0");
  };
  const comLogin = (v) => marcaLogin(v) ? { login: marcaLogin(v) } : {};
  const tx = (t) => ({ id: t?.id, createdAt: t?.createdAt, amount: t?.amount, currency: t?.currency, status: t?.status });
  function enxugar(op, j) {
    const u = j?.data?.user;
    if (!u || typeof u !== "object") return null;
    let user;
    if (op === "UserBalances") user = { balances: lista(u.balances, (x) => ({ available: x.available && { amount: x.available.amount, currency: x.available.currency }, vault: x.vault && { amount: x.vault.amount, currency: x.vault.currency } })) };
    else if (op === "ActiveBets_User" || op === "FetchActiveSportBets") user = { activeSportBets: lista(u.activeSportBets, bet) };
    else if (op === "ActiveBetCount_User") user = { activeSportBetCount: u.activeSportBetCount };
    else if (op === "SportSportList") user = { sportBetList: lista(u.sportBetList, (x) => ({ bet: x.bet && typeof x.bet === "object" ? bet(x.bet) : x.bet })) };
    else if (op === "DepositList") user = { depositList: lista(u.depositList, tx) };
    else if (op === "WithdrawalList") user = { withdrawalList: lista(u.withdrawalList, tx) };
    else return null;
    return { data: { user: { ...user, ...comLogin(u.id) } } };
  }
  const competidores = (d) => ({ competitors: lista(d?.competitors, (c) => ({ name: c?.name })), scheduled: d?.scheduled, ...d?.sport && typeof d.sport === "object" ? { sport: { id: d.sport.id, name: d.sport.name } } : {} });
  const RECORTE = { "betby:apostas": (j) => ({ count: j?.count, results: lista(j?.results, (b) => ({ id: b.id, type: b.type, currency: b.currency, sum: b.sum, k: b.k, total_k: b.total_k, result_sum: b.result_sum, status: b.status, timestamp: b.timestamp, selections: lista(b.selections, (s) => ({ market_name: s.market_name, outcome_name: s.outcome_name, k: s.k, status: s.status, desc: s.desc && typeof s.desc === "object" ? competidores(s.desc) : s.desc })) })) }), "duel:transacoes": (j) => ({ data: lista(j?.data, (t) => ({ id: t.id, key: t.key, type: t.type, delta_coins: t.delta_coins, timestamp_raw: t.timestamp_raw, ...comLogin(t.user_id), data: t.data && typeof t.data === "object" ? { id: t.data.id, status_name: t.data.status_name } : t.data, ...Array.isArray(t.related_transactions) ? { related_transactions: lista(t.related_transactions, (r) => ({ id: r.id, key: r.key, type: r.type, delta_coins: r.delta_coins, timestamp_raw: r.timestamp_raw })) } : {} })) }), "prostake:planilhas": (j) => Array.isArray(j) ? j.map((c) => ({ id: c?.id, name: c?.name, currency: c?.currency, unit_type: c?.unit_type, unit_value: c?.unit_value, initial_bankroll: c?.initial_bankroll, is_deleted: c?.is_deleted })) : null, "prostake:apostas": (j) => Array.isArray(j) ? j.filter((b) => b).map((b) => ({ id: b.id, bet_date: b.bet_date, bookmaker: b.bookmaker, event_name: b.event_name, market: b.market, odds: b.odds, bet_amount: b.bet_amount, result: b.result, profit_loss: b.profit_loss, created_at: b.created_at, bankroll_id: b.bankroll_id, currency: b.currency, units_bet: b.units_bet, commission: b.commission })) : null, "augebet:transacoes": (j) => ({ transactions: { data: lista(j?.transactions?.data, (t) => ({ id: t.id, amount: t.amount, status: t.status, type: t.type, created_at: t.created_at })) } }), "1win:apostas": (j) => ({ result: { items: lista(j?.result?.items, (it) => ({ bet: it.bet && typeof it.bet === "object" ? { id: it.bet.id, status: it.bet.status, amount: it.bet.amount, profitAmount: it.bet.profitAmount, cf: it.bet.cf, createdAt: it.bet.createdAt, closeAt: it.bet.closeAt, currencyCode: it.bet.currencyCode, freebetAmount: it.bet.freebetAmount } : it.bet, selections: lista(it.selections, (s) => ({ match: { homeTeam: { name: s.match?.homeTeam?.name }, awayTeam: { name: s.match?.awayTeam?.name }, startAt: s.match?.startAt }, odd: { groupName: s.odd?.groupName, name: s.odd?.name, cf: s.odd?.cf }, ...s.sport && typeof s.sport === "object" ? { sport: { name: s.sport.name, slug: s.sport.slug } } : {} })) })) } }), "p2p:ordens": (j) => Array.isArray(j?.data?.orders_collection) ? { data: { orders_collection: lista(j.data.orders_collection, (o) => ({ orderId: o.orderId, type: o.type, status: o.status, placedAt: o.placedAt, usdcAmount: o.usdcAmount, fiatAmount: o.fiatAmount, currency: o.currency })) } } : null, "1win:transacoes": (j) => ({ items: lista(j?.items, (t) => ({ id: t.id, type: t.type, amount: t.amount, currency: t.currency, time: t.time, status: t.status })) }), "1win:saldo": (j) => Array.isArray(j) && j.length && j.every((x) => x && typeof x.currency === "string" && typeof x.balance === "number") ? j.map((x) => ({ currency: x.currency, balance: x.balance })) : null };
  const contagem = /* @__PURE__ */ new Map();
  const ultima = /* @__PURE__ */ new Map();
  function empurrar(item) {
    guardadas.push(item);
    contagem.set(item.operacao, (contagem.get(item.operacao) ?? 0) + 1);
    ultima.set(item.operacao, item);
  }
  function guardar(op, texto) {
    const rest = Object.prototype.hasOwnProperty.call(RECORTE, op);
    if (!rest && !OPS.has(op)) return;
    const limite = op.startsWith("prostake:") ? 6e7 : 3e6;
    if (typeof texto !== "string" || texto.length > limite) return void (op !== "1win:saldo" && empurrar({ operacao: op, falhou: true }));
    let item;
    try {
      const j = JSON.parse(texto);
      const corpo = rest ? RECORTE[op](j) : enxugar(op, j);
      if (!corpo) return;
      item = { operacao: op, corpo };
    } catch {
      if (op === "1win:saldo") return;
      item = { operacao: op, falhou: true };
    }
    if (op === "1win:saldo") {
      for (let i = guardadas.length - 1; i >= 0; i--) if (guardadas[i].operacao === op) guardadas.splice(i, 1);
    }
    empurrar(item);
    if (guardadas.length > MAX) guardadas.splice(0, guardadas.length - MAX);
  }
  const fetchOriginal = window.fetch;
  window.fetch = function(input, init) {
    let corpo = null;
    let rest = null;
    let anotar = null;
    let pedidoNovo = null;
    try {
      const url = typeof input === "string" || input instanceof URL ? String(input) : input?.url;
      const metodo = init && init.method || (input instanceof Request ? input.method : "GET");
      rest = rotuloRest(url, metodo);
      if (rest || ehGraphql(url)) anotar = (op, c) => anotarFormato(op, url, metodo, nomesCabecalhos(init, input), c);
      if (rest) anotar(rest, init && typeof init.body === "string" ? init.body : void 0);
      if ((rest === "prostake:apostas" || rest === "prostake:planilhas") && typeof Headers === "function") {
        const h = new Headers(init && init.headers || (input instanceof Request ? input.headers : void 0));
        const ak = h.get("apikey");
        const au = h.get("authorization");
        if (ak && au && /^Bearer\s+\S+$/.test(au)) {
          const u = new URL(String(url), location.href);
          sessaoPs = { base: u.origin, apikey: ak, auth: au };
          const dono = [...u.searchParams].filter(([k, v]) => k === "user_id" && /^eq\.[A-Za-z0-9-]{1,64}$/.test(v));
          if (rest === "prostake:apostas") donoPs = dono;
          else donoCfg = dono;
        }
      }
      if (!rest && ehGraphql(url)) corpo = (init && typeof init.body === "string" ? Promise.resolve(init.body) : input instanceof Request ? input.clone().text() : Promise.resolve(null)).catch(() => null);
      if (rest === "betby:apostas" || rest === "duel:transacoes" || !rest && corpo) {
        const cab = semAntirobo(init && init.headers || (input instanceof Request ? input.headers : void 0));
        const cred = init && init.credentials || (input instanceof Request ? input.credentials : void 0);
        const abs = new URL(String(url), location.href).href;
        if (rest === "duel:transacoes") anotarDuelTx(abs, cab, cred);
        else if (rest) pedidoNovo = anotarBetby(abs, cab, cred);
        else corpo.then((c) => nomeOp(c) === "SportSportList" && anotarDef(abs, c, cab, cred)).catch(() => {
        });
      }
      if (corpo && init && typeof init.body === "string" && !OPS.has(nomeOp(init.body))) corpo = null;
    } catch {
    }
    const p = fetchOriginal.apply(this, arguments);
    try {
      const url = typeof input === "string" || input instanceof URL ? String(input) : input?.url;
      if (ehGraphql(url)) {
        contarGql(init && typeof init.body === "string" ? nomeOp(init.body) : input instanceof Request ? "req" : "?");
        p.then((r) => respGql(r?.status), () => respGql("erro"));
      }
    } catch {
    }
    if (!corpo && !rest) return p;
    return p.then((resp) => {
      try {
        if (resp && !resp.ok && resp.status >= 400 && recusas.size < 20) recusas.set(String(resp.status), (recusas.get(String(resp.status)) ?? 0) + 1);
        if (resp?.ok) {
          const copia = resp.clone();
          if (rest) copia.text().then((t) => {
            guardar(rest, t);
            if (pedidoNovo) pedidoNovo.total = totalBetby(t);
          }).catch(() => {
          });
          else corpo.then((c) => {
            const op = nomeOp(c);
            if (op && OPS.has(op)) {
              anotar?.(op, c);
              return copia.text().then((t) => guardar(op, t));
            }
            return copia.body?.cancel();
          }).catch(() => {
          });
        }
      } catch {
      }
      return resp;
    });
  };
  if (quadro && typeof window.WebSocket === "function") try {
    window.WebSocket = new Proxy(window.WebSocket, { construct: (alvo, args, novo) => (gql.ws += 1, Reflect.construct(alvo, args, novo)) });
  } catch {
  }
  const abrir = XMLHttpRequest.prototype.open;
  const enviar = XMLHttpRequest.prototype.send;
  const porCabecalho = XMLHttpRequest.prototype.setRequestHeader;
  XMLHttpRequest.prototype.open = function(metodo, url) {
    try {
      this.__ccGraphql = ehGraphql(url);
      this.__ccRest = rotuloRest(url, metodo);
      this.__ccPedido = this.__ccGraphql || this.__ccRest ? { url, metodo, cab: [], val: [] } : null;
    } catch {
    }
    return abrir.apply(this, arguments);
  };
  if (typeof porCabecalho === "function") XMLHttpRequest.prototype.setRequestHeader = function(nome, valor) {
    try {
      if (this.__ccPedido && this.__ccPedido.cab.length < 40) this.__ccPedido.cab.push(String(nome));
      if (this.__ccPedido && (this.__ccGraphql || this.__ccRest === "betby:apostas" || this.__ccRest === "duel:transacoes") && this.__ccPedido.val.length < 40) this.__ccPedido.val.push([String(nome), String(valor)]);
    } catch {
    }
    return porCabecalho.apply(this, arguments);
  };
  XMLHttpRequest.prototype.send = function(corpo) {
    try {
      const op = this.__ccRest || (this.__ccGraphql ? nomeOp(corpo) : null);
      if (this.__ccGraphql) {
        contarGql(op || "xhr");
        this.addEventListener("loadend", () => respGql(this.status), { once: true });
      }
      if (op && (OPS.has(op) || this.__ccRest) && this.__ccPedido) anotarFormato(op, this.__ccPedido.url, this.__ccPedido.metodo, this.__ccPedido.cab, typeof corpo === "string" ? corpo : void 0);
      let pedidoNovo = null;
      try {
        if (this.__ccPedido && (op === "SportSportList" || op === "betby:apostas" || op === "duel:transacoes")) {
          const abs = new URL(String(this.__ccPedido.url), location.href).href;
          const cab = semAntirobo(this.__ccPedido.val);
          const cred = this.withCredentials ? "include" : void 0;
          if (op === "duel:transacoes") anotarDuelTx(abs, cab, cred);
          else if (op === "betby:apostas") pedidoNovo = anotarBetby(abs, cab, cred);
          else if (typeof corpo === "string") anotarDef(abs, corpo, cab, cred);
        }
      } catch {
      }
      if (op && (OPS.has(op) || this.__ccRest)) this.addEventListener("load", () => {
        try {
          if (this.status < 200 || this.status >= 300) return;
          if (this.responseType === "" || this.responseType === "text") guardar(op, this.responseText);
          else if (this.responseType === "json" && this.response && typeof this.response === "object") guardar(op, JSON.stringify(this.response));
          if (pedidoNovo) pedidoNovo.total = totalBetby(this.responseType === "json" ? JSON.stringify(this.response) : this.responseText);
        } catch {
        }
      });
    } catch {
    }
    return enviar.apply(this, arguments);
  };
})();
