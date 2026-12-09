import { confirmarConferirVip, destinosDasCasas, ehPlanilhaVip, linhasPlanilhas, mudarCaixinha } from "./regras.js";
function el(tag, props = {}, ...filhos) {
  const e = document.createElement(tag);
  for (const [k, v] of Object.entries(props)) {
    if (v == null || v === false) continue;
    if (k === "text") e.textContent = v;
    else if (k.startsWith("on")) e.addEventListener(k.slice(2), v);
    else if (k === "checked") e.checked = !!v;
    else if (k === "value") e.value = v;
    else e.setAttribute(k, v === true ? "" : v);
  }
  for (const f of filhos.flat()) if (f != null && f !== false) e.append(typeof f === "string" ? document.createTextNode(f) : f);
  return e;
}
export const CSS_PLANILHAS = `
.pl-sec { margin: 0 14px 14px; }
.pl-tit { margin: 0 4px 7px; font-size: 11px; font-weight: 600; letter-spacing: .07em; text-transform: uppercase; color: var(--mfg); }
.pl-card { border: 1px solid var(--border); background: var(--card); border-radius: 16px; overflow: hidden; }
.pl-linha { display: flex; align-items: center; gap: 10px; padding: 11px 14px; flex-wrap: wrap; }
.pl-linha + .pl-linha { border-top: 1px solid var(--border); }
.pl-nome { flex: 1; min-width: 0; } .pl-nome b { font-weight: 600; font-size: 13.5px; }
.pl-linha.off .pl-nome b { color: var(--mfg); font-weight: 500; }
.pl-moeda { margin-left: 6px; padding: 1px 6px; border-radius: 6px; font-size: 10.5px; font-weight: 600; color: var(--mfg); background: var(--muted); }
.pl-aviso { flex-basis: 100%; font-size: 11.5px; color: var(--faint); margin-top: -4px; }
.pl-aviso.ambar { color: var(--warn); } .pl-aviso b { color: var(--warn); font-weight: 600; } .pl-aviso.trava { color: var(--faint); }
.pl-sw { display: grid; justify-items: center; gap: 3px; font-size: 9.5px; font-weight: 600; letter-spacing: .06em; text-transform: uppercase; color: var(--faint); }
.pl-sw input { appearance: none; -webkit-appearance: none; margin: 0; width: 34px; height: 20px; border-radius: 20px; background: var(--muted); position: relative; cursor: pointer; }
.pl-sw input::after { content: ""; position: absolute; top: 3px; left: 3px; width: 14px; height: 14px; border-radius: 50%; background: var(--mfg); transition: left .15s ease; }
.pl-sw input:checked { background: color-mix(in srgb, var(--ok) 75%, var(--card)); } .pl-sw input:checked::after { left: 17px; background: #fff; }
.pl-sw input:disabled { opacity: .35; cursor: default; }
.pl-linha.off .pl-sw { display: none; } .pl-linha.off.abrindo .pl-sw { display: grid; }
.pl-ligar { border: 1px solid var(--border-forte); background: transparent; color: var(--fg); border-radius: 10px; padding: 5px 12px; font-size: 12px; font-weight: 600; }
.pl-chips { display: flex; flex-wrap: wrap; gap: 6px; margin: 0 0 8px; }
.pl-chip { padding: 2px 9px; border-radius: 999px; font-size: 11.5px; font-weight: 600; }
.pl-busca { display: flex; align-items: center; gap: 7px; margin-bottom: 8px; border: 1px solid var(--border); background: var(--card); border-radius: 11px; padding: 0 10px; color: var(--faint); }
.pl-busca svg { width: 14px; height: 14px; flex: none; }
.pl-busca input { flex: 1; min-width: 0; background: none; border: 0; color: var(--fg); padding: 8px 0; font: inherit; outline: none; }
.pl-seg { display: flex; gap: 3px; padding: 3px; border-radius: 10px; background: var(--bg); border: 1px solid var(--border); flex: none; }
.pl-seg button { border: 0; background: none; color: var(--mfg); border-radius: 7px; padding: 3px 10px; font-size: 12px; font-weight: 600; cursor: pointer; }
.pl-seg button:disabled { cursor: default; }
.pl-casa-sel { max-width: 150px; }
.c-azul, .pl-seg button.c-azul { color: var(--primary); background: color-mix(in srgb, var(--primary) 15%, transparent); }
.c-lilas, .pl-seg button.c-lilas { color: var(--casa-lilas); background: color-mix(in srgb, var(--casa-lilas) 15%, transparent); }
.c-ambar, .pl-seg button.c-ambar { color: var(--warn); background: var(--warn-bg); } .c-verde, .pl-seg button.c-verde { color: var(--ok); background: var(--okbg); }
.pl-msg { font-size: 12px; margin: 0 18px 12px; color: var(--mfg); }
.pl-nota { color: var(--info); font-size: 11.5px; margin: 0 18px 12px; }
`;
function svgBusca() {
  const ns = "http://www.w3.org/2000/svg";
  const svg = document.createElementNS(ns, "svg");
  const use = document.createElementNS(ns, "use");
  use.setAttribute("href", "#busca");
  svg.append(use);
  return svg;
}
export async function montarPlanilhas(caixa, { appUrl }) {
  const st = { tela: null, erro: null, gravando: false, msg: null };
  const chamar = async (metodo, corpo) => {
    const r = await fetch(`${appUrl}/api/prostake/planilhas`, { method: metodo, credentials: "include", headers: { "content-type": "application/json" }, signal: AbortSignal.timeout(3e4), ...corpo ? { body: JSON.stringify(corpo) } : {} });
    const j = await r.json().catch(() => ({}));
    if (!r.ok) throw new Error(r.status === 401 ? "Feche e abra o navegador e tente de novo." : typeof j.error === "string" ? j.error : `A extensão respondeu com erro (${r.status}).`);
    return j;
  };
  const gravar = async (metodo, corpo, ok) => {
    st.gravando = true;
    st.msg = null;
    desenhar();
    try {
      st.tela = await chamar(metodo, corpo);
      st.msg = ok;
    } catch (e) {
      st.msg = e.message;
    }
    st.gravando = false;
    desenhar();
  };
  const abrindo = /* @__PURE__ */ new Set();
  const caixinha = (p, campo) => el("label", { class: "pl-sw" }, campo === "conferir" ? "Conferir" : "Planilhar", el("input", { type: "checkbox", checked: p[campo], disabled: st.gravando || campo === "planilhar" && p.travarPlanilhar, "aria-label": `${campo === "conferir" ? "Conferir" : "Planilhar"}: ${p.nome}`, "data-planilha": p.nome, "data-campo": campo, onchange: (e) => {
    const marcada = e.target.checked;
    if (campo === "conferir" && marcada && ehPlanilhaVip(p.nome) && !confirm(confirmarConferirVip(p.nome))) return e.target.checked = false;
    gravar("PUT", mudarCaixinha(st.tela, p.nome, campo, marcada), "Salvo. Vale no próximo Atualizar tudo / Planilhar.");
  } }));
  const moeda = (m) => m ? el("span", { class: "pl-moeda", text: m }) : null;
  const secao = (titulo, ...f) => el("section", { class: "pl-sec" }, el("h3", { class: "pl-tit", text: titulo }), ...f);
  function desenhar() {
    caixa.replaceChildren();
    if (st.erro) return caixa.append(el("div", { class: "pl-nota", text: st.erro }));
    if (!st.tela) return caixa.append(el("div", { class: "pl-nota", text: "Carregando as planilhas…" }));
    if (!st.tela.lidaAinda) caixa.append(el("div", { class: "pl-nota", text: "Rode o Atualizar tudo com o ProStake ligado: a lista das suas planilhas vem dessa leitura." }));
    const linhas = linhasPlanilhas(st.tela);
    const desligada = (p) => !p.conferir && !p.planilhar && !p.travarPlanilhar;
    const avisos = (p) => p.travarPlanilhar ? [el("div", { class: "pl-aviso trava", title: p.avisos.join(" ") }, "🔒 ", el("b", { text: "Planilhar bloqueado" }), ` · só pelo Planilhar grupo${p.conferir ? " · entra no lucro do mês" : ""}`)] : p.avisos.filter((a) => !/^Desmarcada/.test(a)).map((a) => el("div", { class: "pl-aviso ambar", text: a }));
    const linha = (p) => el("div", { class: `pl-linha${desligada(p) ? " off" : ""}${abrindo.has(p.nome) ? " abrindo" : ""}` }, el("div", { class: "pl-nome" }, el("b", { text: p.nome }), moeda(p.moeda)), desligada(p) && !abrindo.has(p.nome) ? el("button", { class: "pl-ligar", type: "button", "data-ligar": p.nome, "aria-label": `Ligar ${p.nome}`, text: "Ligar", onclick: () => (abrindo.add(p.nome), desenhar()) }) : null, caixinha(p, "conferir"), caixinha(p, "planilhar"), ...avisos(p));
    const ligadas = linhas.filter((p) => !desligada(p) || abrindo.has(p.nome));
    const off = linhas.filter((p) => desligada(p) && !abrindo.has(p.nome));
    caixa.append(secao("Suas planilhas", el("div", { class: "pl-card", id: "pl-tabela" }, ligadas.length ? ligadas.map(linha) : el("div", { class: "pl-linha" }, el("span", { class: "pl-aviso", text: "Nenhuma ligada." })), off.map(linha))));
    if (off.length) {
      const tab = caixa.querySelector("#pl-tabela");
      const card = el("div", { class: "pl-card" });
      for (const n of [...tab.querySelectorAll(".pl-linha.off")]) card.append(n);
      caixa.append(secao(`Desligadas · ${off.length}`, card));
    }
    const casas = destinosDasCasas(st.tela);
    if (casas.length) {
      let filtrar = function(t) {
        const q = t.trim().toLowerCase();
        for (const n of lista.children) n.hidden = !!q && !n.dataset.nome.includes(q);
      };
      const destinos = linhas.filter((p) => p.planilhar && !p.travarPlanilhar).map((p) => p.nome);
      const CORES = ["c-azul", "c-lilas", "c-ambar", "c-verde"];
      const corDe = (nome) => CORES[Math.max(0, destinos.indexOf(nome)) % CORES.length];
      const busca = el("input", { type: "search", placeholder: "Buscar casa...", "aria-label": "Buscar casa", oninput: (e) => filtrar(e.target.value) });
      const lista = el("div", { class: "pl-card" }, casas.map((c) => {
        const ops = c.opcoes.filter((o) => o.valor);
        const nome = `${c.nome}${c.perfil ? ` · perfil ${c.perfil}` : ""}`;
        const escolher = (v) => v && v !== c.valor && gravar("PATCH", { casaId: c.id, planilha: v }, `${c.nome} → ${v}.`);
        const controle = ops.length && ops.length <= 3 ? el("div", { class: "pl-seg", role: "radiogroup", "aria-label": `Planilha de ${c.nome}`, "data-casa": c.id }, ops.map((o) => el("button", { type: "button", role: "radio", class: o.valor === c.valor ? corDe(o.valor) : "", "aria-checked": String(o.valor === c.valor), "data-op": o.valor, text: o.texto, disabled: st.gravando, onclick: () => escolher(o.valor) }))) : el("select", { class: "inp pl-casa-sel", "aria-label": `Planilha de ${c.nome}`, "data-casa": c.id, disabled: st.gravando || !c.opcoes.length, onchange: (e) => escolher(e.target.value) }, ...(c.opcoes.length ? c.opcoes : [{ valor: "", texto: "nenhuma marcada" }]).map((o) => el("option", { value: o.valor, ...o.valor === c.valor ? { selected: true } : {}, text: o.texto })));
        return el("div", { class: "pl-linha pl-casa", "data-nome": nome.toLowerCase() }, el("div", { class: "pl-nome" }, el("b", { text: nome })), controle, c.aviso ? el("div", { class: "pl-aviso ambar", text: c.aviso }) : null);
      }));
      caixa.append(secao("Para onde vai cada casa", el("div", { class: "pl-chips" }, destinos.map((d) => el("span", { class: `pl-chip ${corDe(d)}`, text: `${d} · ${casas.filter((c) => c.valor === d).length}` }))), el("label", { class: "pl-busca" }, svgBusca(), busca), lista));
    }
    if (st.msg) caixa.append(el("div", { class: "pl-msg", id: "pl-msg", text: st.msg }));
  }
  desenhar();
  try {
    st.tela = await chamar("GET");
  } catch (e) {
    st.erro = e.message;
  }
  desenhar();
}
