const H = 36e5;
const diaDe = (iso) => new Date(Date.parse(iso) - 3 * H).toISOString().slice(0, 10);
const horaDe = (iso) => {
  const d = new Date(Date.parse(iso) - 3 * H);
  return d.getUTCHours() || d.getUTCMinutes() ? `${String(d.getUTCHours()).padStart(2, "0")}:${String(d.getUTCMinutes()).padStart(2, "0")}` : null;
};
const inicioDia = (dia) => `${dia}T03:00:00.000Z`;
const plausivel = (dia) => dia >= "2020-01-01" && dia < "2100-01-01";
const br = (iso) => diaDe(iso).split("-").reverse().join("/") + (horaDe(iso) ? ` ${horaDe(iso)}` : "");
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
export async function montarFiltros(caixa, { appUrl, aoRefazer } = {}) {
  const st = { filtros: null, erro: null, gravando: false, msg: null };
  const pend = {};
  const abertas = /* @__PURE__ */ new Set();
  let timer = null;
  const ESPERA = 1500;
  const chamar = async (metodo, corpo) => {
    const r = await fetch(`${appUrl}/api/prostake`, { method: metodo, credentials: "include", headers: { "content-type": "application/json" }, signal: AbortSignal.timeout(3e4), ...corpo ? { body: JSON.stringify(corpo) } : {} });
    const j = await r.json().catch(() => ({}));
    if (!r.ok) throw new Error(r.status === 401 ? "Tente de novo." : typeof j.error === "string" ? j.error : `A extensão respondeu com erro (${r.status}).`);
    return j;
  };
  const salvar = async (planilha, mud) => {
    st.gravando = true;
    st.msg = null;
    desenhar();
    try {
      const j = await chamar("PUT", { planilha, ...mud });
      st.filtros = j.filtros ?? st.filtros;
      st.msg = j.refeita ? "Conferência refeita com a última leitura do ProStake." : "Filtro salvo (sem leitura do ProStake guardada: vale no próximo Atualizar tudo).";
      if (j.refeita && aoRefazer) aoRefazer(j.relatorio);
    } catch (e) {
      st.msg = e.message;
    } finally {
      st.gravando = false;
      desenhar();
    }
  };
  const incluida = (f, c) => pend[f.planilha] && c.id in pend[f.planilha] ? pend[f.planilha][c.id] : c.incluida;
  const marcar = (f, ids, valor) => {
    pend[f.planilha] = { ...pend[f.planilha] ?? {} };
    for (const id of ids) pend[f.planilha][id] = valor;
    clearTimeout(timer);
    timer = setTimeout(aplicar, ESPERA);
    desenhar();
  };
  async function aplicar() {
    clearTimeout(timer);
    if (st.gravando) return void (timer = setTimeout(aplicar, ESPERA));
    const [planilha] = Object.keys(pend);
    if (!planilha) return;
    const f = st.filtros?.find((x) => x.planilha === planilha);
    const mud = Object.fromEntries(Object.entries(pend[planilha]).filter(([id, v]) => f?.casas?.find((c) => c.id === id)?.incluida !== v).map(([id, v]) => [id, { incluida: v }]));
    delete pend[planilha];
    if (Object.keys(mud).length) await salvar(planilha, { casas: mud });
    else desenhar();
    if (Object.keys(pend).length) aplicar();
  }
  function desenhar() {
    caixa.replaceChildren();
    if (st.erro) return caixa.append(el("div", { class: "filtro-msg erro", text: `Filtros: ${st.erro}` }));
    if (!st.filtros) return caixa.append(el("div", { class: "filtro-msg", text: "Carregando os filtros…" }));
    if (!st.filtros.length) return caixa.append(el("div", { class: "filtro-msg", text: "Filtros: aparecem depois da 1ª leitura do ProStake." }));
    for (const f of st.filtros) {
      const atalhos = [["Início do mês", f.atalhos?.inicioMes, () => "Conferindo desde o dia 1º do mês."], ["Último acerto de saldo", f.atalhos?.ultimoAjuste, (iso) => `Conferindo desde o último acerto de saldo (${br(iso)}).`], ["Última conferência certa", f.atalhos?.ultimoPonto, (iso) => `Conferindo desde a última conferência certa (${br(iso)}).`], ["Só hoje", f.atalhos?.hoje, () => "Conferindo só as apostas de hoje."]].filter(([, iso]) => typeof iso === "string");
      const escolhido = atalhos.find(([, iso]) => Date.parse(iso) === Date.parse(f.desde));
      const frase = escolhido ? escolhido[2](escolhido[1]) : `Conferindo desde ${br(f.desde)} (data escolhida).`;
      caixa.append(el("div", { class: "filtro", "data-filtro": f.chave }, el("div", { class: "filtro-l1" }, el("div", { class: "filtro-nome" }, el("b", { text: f.planilha }), f.moeda ? el("span", { class: "filtro-moeda", text: f.moeda === "BRL" ? "R$" : f.moeda === "USD" ? "US$" : f.moeda }) : null, el("small", { text: "Conferir desde" })), el("label", {}, el("input", { type: "date", class: "filtro-data", value: diaDe(f.desde), disabled: st.gravando, "aria-label": `${f.planilha}: conferir a partir de`, onchange: (e) => plausivel(e.target.value) && salvar(f.planilha, { desde: inicioDia(e.target.value) }) })), horaDe(f.desde) ? el("span", { class: "filtro-sub", text: `às ${horaDe(f.desde)}` }) : null), el("div", { class: "filtro-grade" }, atalhos.map(([nome, iso]) => el("button", { class: `atalho${escolhido?.[1] === iso ? " on" : ""}`, type: "button", text: nome, title: br(iso), "aria-pressed": String(escolhido?.[1] === iso), disabled: st.gravando, onclick: () => salvar(f.planilha, { desde: iso }) }))), el("div", { class: "filtro-frase", text: frase }), blocoCasas(f), !(f.casas ?? []).length ? el("div", { class: "filtro-sub", text: "Nenhuma casa da extensão ligada a esta planilha." }) : null));
    }
    if (st.msg) caixa.append(el("div", { class: "filtro-msg", text: st.msg }));
  }
  function blocoCasas(f) {
    const casas = f.casas ?? [];
    if (!casas.length) return null;
    const marcadas = casas.filter((c) => incluida(f, c)).length;
    const k = `casas:${f.chave}`;
    const det = el("details", { class: "filtro-lista", open: abertas.has(k) }, el("summary", {}, el("span", { text: "Suas casas" }), el("span", { class: "filtro-n", text: `${marcadas} de ${casas.length}${pend[f.planilha] ? " (ainda não aplicado)" : ""} ›` })), el("div", { class: "filtro-atalhos" }, el("button", { class: "btn peq", type: "button", text: "Só as suas casas", title: "Marca todas as suas casas (as de fora nunca entram)", onclick: () => marcar(f, casas.map((c) => c.id), true) }), el("button", { class: "btn peq", type: "button", text: "Marcar todas", onclick: () => marcar(f, casas.map((c) => c.id), true) }), el("button", { class: "btn peq", type: "button", text: "Desmarcar todas", onclick: () => marcar(f, casas.map((c) => c.id), false) }), pend[f.planilha] ? el("button", { class: "btn peq aplicar", type: "button", text: "Aplicar", onclick: aplicar }) : null), casas.map((c) => el("div", { class: "filtro-casa", "data-filtro-casa": c.id }, el("label", {}, el("input", { type: "checkbox", checked: incluida(f, c), onchange: (e) => marcar(f, [c.id], e.target.checked) }), ` ${c.nome}`), el("label", { class: "filtro-sub" }, "a partir de ", el("input", { type: "date", class: "filtro-data", value: c.desde ? diaDe(c.desde) : "", disabled: st.gravando || !incluida(f, c), "aria-label": `${c.nome}: a partir de`, onchange: (e) => (!e.target.value || plausivel(e.target.value)) && salvar(f.planilha, { casas: { [c.id]: { desde: e.target.value ? inicioDia(e.target.value) : null } } }) })), !c.desde && incluida(f, c) ? el("span", { class: "filtro-sub", text: "(a da planilha)" }) : null)), f.outras?.length ? el("details", { class: "filtro-outras" }, el("summary", { text: `Outras ${f.outras.length} casas (na planilha, fora da extensão, não entram)` }), f.outras.map((n) => el("div", { class: "filtro-casa filtro-sub", text: n }))) : null);
    det.addEventListener("toggle", () => det.open ? abertas.add(k) : abertas.delete(k));
    return det;
  }
  desenhar();
  try {
    const j = await chamar("GET");
    if (!Array.isArray(j.filtros)) st.erro = "a extensão ainda não tem os filtros (publique a extensão novo).";
    else st.filtros = j.filtros;
  } catch (e) {
    st.erro = e.message;
  }
  desenhar();
}
export const CSS_FILTROS = `
.filtro { font-size: 12px; border: 1px solid var(--border); background: var(--card); border-radius: 16px; padding: 12px 14px; }
.filtro + .filtro { margin-top: 8px; }
.filtro-l1 { display: flex; align-items: center; justify-content: space-between; gap: 8px; }
.filtro-nome b { font-size: 14px; font-weight: 600; } .filtro-nome small { display: block; color: var(--faint); font-size: 11.5px; }
.filtro-moeda { margin-left: 6px; padding: 1px 6px; border-radius: 6px; font-size: 10.5px; font-weight: 600; color: var(--mfg); background: var(--muted); }
.filtro-grade { display: grid; grid-template-columns: 1fr 1fr; gap: 6px; margin: 10px 0 6px; }
.filtro-grade .atalho { border: 1px solid var(--border); background: transparent; color: var(--mfg); border-radius: 9px; padding: 5px 6px; font-size: 11.5px; font-weight: 600; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; cursor: pointer; }
.filtro-grade .atalho:hover { border-color: var(--border-forte); color: var(--fg); }
.filtro-grade .atalho.on { color: var(--primary); background: color-mix(in srgb, var(--primary) 13%, transparent); border-color: color-mix(in srgb, var(--primary) 50%, transparent); }
.filtro-frase { color: var(--mfg); font-size: 11.5px; }
.filtro-atalhos { display: flex; flex-wrap: wrap; gap: 4px; margin: 5px 0; }
.filtro-atalhos .btn { width: auto; padding: 3px 8px; font-size: 11px; font-weight: 600; border-radius: 7px; background: var(--muted); color: var(--fg); border: 0; }
.filtro-casa { display: flex; flex-wrap: nowrap; align-items: center; gap: 8px; margin: 2px 0 2px 2px; white-space: nowrap; overflow-x: auto; }
.filtro-lista { border-top: 1px solid var(--border); margin-top: 10px; padding-top: 8px; }
.filtro-lista > summary { cursor: pointer; display: flex; justify-content: space-between; list-style: none; color: var(--mfg); font-size: 12px; }
.filtro-lista > summary::-webkit-details-marker { display: none; }
.filtro-n { color: var(--ok); font-weight: 600; }
.filtro-outras > summary { cursor: pointer; color: var(--mfg); margin: 4px 0; }
.filtro-atalhos .btn.aplicar { background: var(--primary); color: var(--pfg); }
.filtro-casa input[type=checkbox] { accent-color: var(--ok); }
.filtro-data { background: transparent; color: inherit; border: 1px solid var(--border); border-radius: 9px; padding: 4px 7px; font: inherit; color-scheme: dark; }
.filtro-sub { color: var(--mfg); } .filtro-msg { font-size: 12px; color: var(--mfg); padding: 4px 0; } .filtro-msg.erro { color: var(--danger); }
`;
