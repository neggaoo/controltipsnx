import { diario as D } from "./leitores.js";
import { mudarDiario } from "./diario-loja.js";
export const CSS_CONTAS = `
.ct { padding: 0 14px 14px; }
.ct-cab { display: flex; align-items: baseline; gap: 6px; padding: 14px 14px 4px; }
.ct-cab h2 { flex: 1; min-width: 0; margin: 0; font-size: 20px; font-weight: 700; letter-spacing: -.01em; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.ct-cab .vz { background: none; border: 0; color: var(--mfg); font-size: 22px; line-height: 1; padding: 0 6px 0 0; }
.ct-cab .dir { color: var(--mfg); font-size: 12px; white-space: nowrap; }
.ct-sub { color: var(--mfg); font-size: 13px; margin: 0 0 14px; }
.ct-tit { display: flex; justify-content: space-between; align-items: center; gap: 8px; margin: 14px 0 7px; color: var(--mfg); font-size: 11.5px; font-weight: 600; letter-spacing: .07em; text-transform: uppercase; }
.ct-card { border: 1px solid var(--border); background: var(--card); border-radius: 14px; overflow: hidden; }
.ct-lin { display: flex; align-items: center; gap: 8px; width: 100%; padding: 11px 13px; background: none; border: 0; text-align: left; color: inherit; }
.ct-card > * + * { border-top: 1px solid var(--border); }
button.ct-lin:hover { background: color-mix(in srgb, var(--fg) 3%, transparent); }
.ct-lin .tx { flex: 1; min-width: 0; }
.ct-lin .tx b { display: block; font-size: 14px; font-weight: 600; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.ct-lin .tx small, .ct-ap .l { color: var(--mfg); font-size: 12px; }
.ct-lin .tx small { display: block; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.ct-lin .log { color: var(--ok); font-size: 12px; font-weight: 400; margin-left: 5px; }
.ct-pt { width: 7px; height: 7px; border-radius: 50%; flex: none; align-self: flex-start; margin-top: 7px; } .ct-pt.on { background: var(--ok); }
.ct-dir { flex: none; white-space: nowrap; font-size: 13px; color: var(--mfg); } .ct-dir b { font-size: 14px; }
.ct-seta { color: var(--mfg); flex: none; }
.ct-card .ct-ok, .ct .ct-ok { color: var(--ok); } .ct-card .ct-falta { color: var(--casa-laranja); } .ct .ct-agu { color: var(--warn); } .ct-card .ct-erro { color: var(--danger); }
.ct-apagado { opacity: .5; margin-top: 12px; }
.ct-num { display: flex; justify-content: space-between; gap: 10px; padding: 10px 13px; color: var(--mfg); } .ct-num > span:last-child { color: var(--fg); white-space: nowrap; }
.ct-num b { font-weight: 700; }
.ct-ap { padding: 10px 13px; }
.ct-ap .l { display: flex; justify-content: space-between; align-items: baseline; gap: 10px; } .ct-ap .l > span:first-child { min-width: 0; }
.ct-ap .l i { font-style: normal; white-space: nowrap; }
.ct-ap .acoes { flex: none; display: inline-flex; gap: 10px; white-space: nowrap; align-items: baseline; }
.ct-ap .jogo { color: var(--jogo); font-size: 14px; font-weight: 600; margin-top: 2px; overflow-wrap: anywhere; }
.ct-ap .merc { color: var(--mercado); font-size: 12.5px; margin-top: 1px; overflow-wrap: anywhere; }
.ct-ap .obs { color: var(--mfg); font-size: 11.5px; margin-top: 3px; }
.ct-az { background: none; border: 0; padding: 0; color: var(--primary); font-size: 12.5px; font-weight: 600; text-transform: none; letter-spacing: 0; white-space: nowrap; }
.ct-card > .ct-mais { border-top: 1px solid var(--border); }
.ct-mais { display: block; width: 100%; padding: 10px; text-align: center; }
.ct-rod { color: var(--mfg); font-size: 12px; margin: 9px 2px 0; }
.ct-enc { width: 100%; margin-top: 14px; padding: 10px; border-radius: 12px; border: 1px solid var(--border-forte); background: none; color: var(--fg); font-weight: 600; }
.ct-links { display: flex; gap: 16px; margin-top: 10px; }
.ct-desf { display: flex; justify-content: space-between; gap: 10px; margin-top: 10px; padding: 9px 13px; border: 1px solid var(--border); border-radius: 12px; font-size: 12.5px; }
.ct-per { margin: 0 14px 12px; padding: 12px 13px; border: 1px solid color-mix(in srgb, var(--primary) 35%, transparent); border-radius: 14px; }
.ct-per > b { font-size: 14px; } .ct-per > small { display: block; color: var(--mfg); font-size: 12px; margin: 2px 0 8px; }
.ct-nome { display: flex; gap: 8px; align-items: center; } .ct-nome .inp { flex: 1; min-width: 0; }
.ct-abre { margin: 0 14px 12px; }
`;
export function montarContas({ el, st, render, casaPorId }) {
  const agora = () => (/* @__PURE__ */ new Date()).toISOString();
  const d = () => st.diario ?? D.diarioVazio();
  const s = st.contas ??= { conta: null, dia: null, volta: "contas", voltaDia: "conta", mais: /* @__PURE__ */ new Set(), desfazer: null, copiado: null, nome: null, erroNome: null };
  const plural = (n, um, varios) => `${n} ${n === 1 ? um : varios}`;
  const faltaTxt = (n) => `${n} falta${n === 1 ? "" : "m"} planilhar`;
  const ir = (tela, mais = {}) => {
    Object.assign(s, { desfazer: null, copiado: null, nome: null, erroNome: null }, mais);
    st.tela = tela;
    st.msg = null;
    render();
    window.scrollTo(0, 0);
  };
  const mudar = async (fn) => {
    try {
      st.diario = await mudarDiario((x) => (fn(x), x));
    } catch (e) {
      st.msg = { texto: `Não consegui salvar: ${String(e?.message ?? e).slice(0, 120)}`, ok: false };
    }
    render();
  };
  const cab = (titulo2, dir, volta) => el("div", { class: "ct-cab" }, volta ? el("button", { class: "vz", "aria-label": "Voltar", text: "‹", onclick: volta }) : null, el("h2", { text: titulo2, title: titulo2 }), dir ? el("span", { class: "dir", text: dir }) : null);
  const tit = (texto, acao = null) => el("div", { class: "ct-tit" }, el("span", { text: texto }), acao);
  const caixa = (...f) => el("div", { class: "ct-card" }, ...f);
  const seta = () => el("span", { class: "ct-seta", text: "›" });
  const visto = () => el("span", { class: "ct-ok", text: " ✓" });
  const titulo = (c) => `${c.nomeCasa} · ${D.nomeConta(c)}`;
  const num = (nome, valor, ok, cls = "") => el("div", { class: "ct-num" }, el("span", { text: nome }), el("span", {}, el("span", { class: cls, text: valor }), ok ? visto() : null));
  const verMais = (chave, lista, n, desenhar, rotulo = (r) => `Ver mais ${r}`) => {
    const tudo = s.mais.has(chave) || lista.length <= n;
    return [...(tudo ? lista : lista.slice(0, n)).map(desenhar), tudo ? null : el("button", { class: "ct-az ct-mais", text: rotulo(lista.length - n), onclick: () => (s.mais.add(chave), render()) })];
  };
  const copiar = async (ids) => {
    const lista = ids.map((id) => d().apostas[id]).filter(Boolean);
    try {
      await navigator.clipboard.writeText(lista.map((a) => D.textoCopiar(d(), a)).join("\n"));
    } catch {
      st.msg = { texto: "Não consegui copiar. Clique de novo com a janela aberta.", ok: false };
      return render();
    }
    s.copiado = ids.length === 1 ? ids[0] : "todas";
    await mudar((x) => ids.forEach((id) => D.marcarAposta(x, id, "copiei", true, agora())));
  };
  const marcar = (a, oque) => {
    s.desfazer = { id: a.id, oque };
    return mudar((x) => D.marcarAposta(x, a.id, oque, true, agora()));
  };
  const botaoCorrigi = (a) => el("button", { class: "ct-az", "data-corrigi": a.id, text: "Corrigi", onclick: () => marcar(a, "corrigi") });
  const botoesFalta = (a) => [a.copiadaEm ? el("button", { class: "ct-az", "data-planilhei": a.id, text: "Já planilhei", onclick: () => marcar(a, "planilhei") }) : null, el("button", { class: "ct-az", "data-copiar": a.id, text: s.copiado === a.id ? "Copiado ✓" : "Copiar", onclick: () => copiar([a.id]) })];
  const linhaAposta = (a, partes, direita, resultado = null) => {
    const c = D.cartaoAposta(a);
    const cor = c.tom === "ok" ? "ct-ok" : c.tom === "erro" ? "ct-erro" : "";
    return el("div", { class: "ct-ap", "data-aposta": a.id }, el("div", { class: "l" }, el("span", {}, ...partes(c).flatMap((t) => [el("i", { text: t }), " · "]), el("i", { class: resultado ? "" : cor, text: resultado ?? c.resultado })), el("span", { class: "acoes" }, ...[direita].flat())), el("div", { class: "jogo", text: c.titulo }), ...c.linhas.map((t) => el("div", { class: "merc", text: t })), a.aMao && D.estadoAposta(a) === "falta" ? el("div", { class: "obs", text: "O botão Planilhar não lança esta: copie e lance à mão." }) : null, a.parecida && D.estadoAposta(a) === "falta" ? el("div", { class: "obs", text: "Há uma linha parecida na planilha: confira antes de lançar." }) : null);
  };
  const desfazer = () => {
    const x = s.desfazer;
    s.desfazer = null;
    return mudar((y) => D.marcarAposta(y, x.id, x.oque, false, agora()));
  };
  const barraDesfazer = () => s.desfazer ? el("div", { class: "ct-desf", id: "desfazer", role: "status" }, el("span", { text: s.desfazer.oque === "corrigi" ? "Corrigida: saiu da lista." : "Marcada como planilhada." }), el("button", { class: "ct-az", text: "Desfazer", onclick: desfazer })) : null;
  const recado = () => st.msg ? el("div", { class: "msg", style: "margin:0 0 10px", role: "status", text: st.msg.texto }) : null;
  function telaContas() {
    const t = D.telaContas(d(), agora(), (c) => c.casa === "velvetspin" ? casaPorId(c.casaId)?.emApostas ?? null : null);
    const linha = (l) => {
      const [cls, txt] = l.falta ? ["ct-falta", faltaTxt(l.falta)] : l.aguardando ? ["ct-agu", `${l.aguardando} aguardando`] : l.semComparar ? ["", `${l.semComparar} sem comparar`] : ["", l.total ? `${l.feitas} de ${l.total}` : ""];
      return el("button", { class: "ct-lin", "data-conta": l.conta.id, onclick: () => ir("conta", { conta: l.conta.id }) }, el("span", { class: `ct-pt${l.logada ? " on" : ""}` }), el("div", { class: "tx" }, el("b", {}, D.nomeConta(l.conta), l.logada ? el("span", { class: "log", text: "logada" }) : null), el("small", { text: l.sub, title: l.sub })), el("span", { class: `ct-dir ${cls}` }, txt, !cls && !l.semComparar && l.total ? visto() : null), seta());
    };
    const resolver = (id, nome, sub, n, cls) => el("button", { class: "ct-lin", id, onclick: () => ir("pendencias", { volta: "contas" }) }, el("div", { class: "tx" }, el("b", { text: nome }), el("small", { text: sub })), el("span", { class: `ct-dir ${n ? cls : ""}` }, el("b", { text: String(n) })), seta());
    return [cab("Contas", `Hoje · ${D.diaCurto(D.diaDe(agora()))}`, () => ir("principal")), el("div", { class: "ct", id: "tela-contas" }, recado(), el("p", { class: "ct-sub", text: "Cada aposta fica salva com a conta em que foi feita, mesmo depois de deslogar." }), t.casas.length ? t.casas.flatMap((c) => [tit(c.nome), caixa(...c.contas.map(linha))]) : el("p", { class: "ct-sub", text: "Nenhuma conta salva ainda. Clique em Atualizar ou Planilhar: as contas aparecem aqui." }), tit("Para resolver"), caixa(resolver("ir-falta", "Falta planilhar", "Dá pra planilhar deslogado", t.pendencias.falta.length, "ct-falta"), resolver("ir-conferir", "Resultado para conferir", "Só dá pra ver logado na conta", t.pendencias.nConferir, "ct-agu")), el("div", { class: "ct-card ct-apagado" }, el("button", { class: "ct-lin", id: "ir-encerradas", onclick: () => ir("encerradas") }, el("div", { class: "tx" }, el("b", { text: "Contas encerradas" })), el("span", { class: "ct-dir", text: String(t.encerradas.length) }), seta())))];
  }
  function campoNome(c, aoSalvar) {
    const salvar = async () => {
      let r = null;
      const nome = s.nome ?? "";
      await mudar((x) => r = D.nomearConta(x, c.id, nome));
      s.erroNome = r && !r.ok ? r.erro : null;
      if (r?.ok) {
        s.nome = null;
        aoSalvar?.(r.conta);
      }
      render();
    };
    return [el("div", { class: "ct-nome" }, el("input", { class: "inp", id: "nome-conta", maxlength: "40", placeholder: "Ex.: conta2", "aria-label": "Nome da conta", value: s.nome ?? "", oninput: (e) => s.nome = e.target.value, onkeydown: (e) => e.key === "Enter" ? salvar() : null }), el("button", { class: "btn-c azul", id: "salvar-nome", text: "Salvar", onclick: salvar })), s.erroNome ? el("div", { class: "ct-rod", role: "status", text: s.erroNome }) : null];
  }
  function telaConta() {
    const c = d().contas[s.conta];
    if (!c) return telaContas();
    const dias = D.diasDaConta(d(), c.id);
    const logada = D.estaLogada(d(), c);
    const total = { n: 0, p: 0, f: 0 };
    for (const r of dias) total.n += r.n, total.p += r.planilhadas, total.f += r.fechado ? 1 : 0;
    const linha = (r) => {
      const [cls, txt] = r.falta ? ["ct-falta", faltaTxt(r.falta)] : r.aguardando ? ["ct-agu", `${r.aguardando} aguardando`] : r.semComparar ? ["", `${r.semComparar} sem comparar`] : ["ct-ok", "✓ Fechado"];
      return el("button", { class: "ct-lin", "data-dia": r.dia, onclick: () => ir("dia", { dia: r.dia, voltaDia: "conta" }) }, el("div", { class: "tx" }, el("b", { text: `${D.diaCurto(r.dia)} · ${D.diaSemana(r.dia)}` }), el("small", { text: `${plural(r.n, "aposta", "apostas")} · ${plural(r.planilhadas, "planilhada", "planilhadas")}` })), el("span", { class: `ct-dir ${cls}`, text: txt }), seta());
    };
    return [cab(titulo(c), `desde ${D.diaCurto(D.diaDe(c.desde))}`, () => ir(c.encerradaEm ? "encerradas" : "contas")), el("div", { class: "ct", id: "tela-conta" }, recado(), el("p", { class: "ct-sub", text: `Um fechamento por dia. ${c.encerradaEm ? "Conta encerrada: o histórico fica guardado." : logada ? "Está logada agora." : "Não está logada agora: a lista vem do que foi salvo."}` }), tit("Fechamento por dia"), caixa(dias.length ? verMais(`dias:${c.id}`, dias, 4, linha, (n) => `Ver mais ${plural(n, "dia", "dias")}`) : el("div", { class: "ct-num" }, el("span", { text: "Nenhuma aposta salva ainda." }))), tit("Total da conta"), caixa(num("Apostas", String(total.n)), num("Planilhadas", `${total.p} de ${total.n}`), num("Dias fechados", `${total.f} de ${dias.length}`)), el("div", { class: "ct-links" }, el("button", { class: "ct-az", id: "trocar-nome", text: c.nome ? "Trocar o nome" : "Dar um nome", onclick: () => (s.nome = s.nome == null ? c.nome ?? "" : null, s.erroNome = null, render()) }), logada && !c.hash ? el("button", { class: "ct-az", id: "outra-conta", text: "Entrei em outra conta", onclick: () => mudar((x) => D.entrouEmOutraConta(x, c.casa, agora())).then(() => ir("principal")) }) : null), s.nome != null ? el("div", { style: "margin-top:10px" }, ...campoNome(c, (id) => s.conta = id)) : null, el("button", { class: "ct-enc", id: c.encerradaEm ? "reabrir-conta" : "encerrar-conta", text: c.encerradaEm ? "Reabrir conta" : "Encerrar conta", onclick: () => mudar((x) => D.encerrarConta(x, c.id, !c.encerradaEm, agora())) }), el("p", { class: "ct-rod", text: c.encerradaEm ? "Ao reabrir, ela volta para a tela Contas." : "Conta limitada? Encerre: o histórico fica guardado e ela sai do dia a dia. Pendências continuam aparecendo até você resolver." }))];
  }
  function telaDia() {
    const c = d().contas[s.conta];
    if (!c || !s.dia) return telaContas();
    const r = D.resumoDia(d(), c.id, s.dia);
    const abertos = [r.falta ? `${plural(r.falta, "aposta falta", "apostas faltam")} planilhar.` : "", r.aguardando ? `${plural(r.aguardando, "aposta aguardando", "apostas aguardando")} o resultado ou a correção.` : "", r.semComparar ? `${plural(r.semComparar, "aposta ainda não foi comparada", "apostas ainda não foram comparadas")} com o ProStake: clique em Planilhar ou Corrigir.` : ""];
    const frase = r.fechado ? [el("span", { class: "ct-ok", text: "✓" }), " Dia fechado. Tudo planilhado e bateu com o ProStake."] : [abertos.filter(Boolean).join(" ")];
    const sinal = r.lucro > 0 ? "+" : r.lucro < 0 ? "−" : "";
    const quando = r.salvoEm ? D.diaDe(r.salvoEm) === r.dia ? `às ${D.horaDe(r.salvoEm)}` : `em ${D.diaCurto(D.diaDe(r.salvoEm))} às ${D.horaDe(r.salvoEm)}` : "";
    const direita = (a) => {
      const e = D.estadoAposta(a);
      if (e === "falta") return [el("span", { class: "ct-falta", text: "Falta planilhar" }), ...botoesFalta(a)];
      if (e === "aguardando") return [el("span", { class: "ct-agu", text: a.aberta ? "Aguardando" : "Diferente da planilha" }), a.aberta ? null : botaoCorrigi(a)];
      return el("span", { class: e === "ok" ? "ct-ok" : "", text: e === "ok" ? a.naoVai ? "✓ Não vai à planilha" : "✓ Planilhada" : "Sem comparar" });
    };
    return [cab(`${D.diaCurto(r.dia)} · ${titulo(c)}`, null, () => ir(s.voltaDia)), el("div", { class: "ct", id: "tela-dia" }, recado(), el("p", { class: "ct-sub", id: "frase-dia" }, ...frase), tit("Fechamento"), caixa(el("div", { class: "ct-num" }, el("span", { text: "Apostas feitas" }), el("span", {}, el("b", { text: String(r.n) }))), num("Planilhadas", `${r.planilhadas} de ${r.n}`, r.planilhadas === r.n, r.falta ? "ct-falta" : ""), num("Resultados", r.resolvidas === r.n ? plural(r.n, "resolvido", "resolvidos") : `${r.resolvidas} de ${r.n} resolvidos`, r.resolvidas === r.n, r.resolvidas < r.n ? "ct-agu" : ""), num("Bate com o ProStake", `${r.batem} de ${r.n}`, r.batem === r.n, r.aguardando ? "ct-agu" : ""), el("div", { class: "ct-num" }, el("span", { text: "Lucro do dia" }), el("span", {}, el("b", { class: r.lucro > 0 ? "ct-ok" : r.lucro < 0 ? "ct-erro" : "", id: "lucro-dia", text: `${sinal}${D.dinheiro(r.lucro, r.moeda)}` })))), tit(`Apostas do dia (${r.n})`), caixa(verMais(`dia:${c.id}:${r.dia}`, r.apostas, 3, (a) => linhaAposta(a, (x) => [x.hora, x.valor], direita(a)))), barraDesfazer(), el("p", { class: "ct-rod", text: `Salvo ${quando}. Fica guardado mesmo se você deslogar ou encerrar a conta.` }))];
  }
  function telaPendencias() {
    const p = D.pendencias(d());
    const grupo = (g) => {
      const logada = D.estaLogada(d(), g.conta);
      const nota = logada ? "O resultado está diferente da planilha. Corrija no ProStake." : `Logue na ${D.nomeConta(g.conta)} da ${g.conta.nomeCasa}, confira o resultado e corrija no ProStake.`;
      return el("div", { class: "ct-card", "data-grupo": g.conta.id, style: "margin-bottom:10px" }, el("div", { class: "ct-ap" }, el("div", { class: "ct-agu", style: "font-size:14px;font-weight:600", text: `${titulo(g.conta)} · ${plural(g.apostas.length, "aposta", "apostas")} aguardando` }), el("div", { class: "obs", style: "font-size:12.5px", text: nota })), ...verMais(`conf:${g.conta.id}`, g.apostas, 2, (a) => linhaAposta(a, (x) => [x.dia, x.valor], botaoCorrigi(a), a.aberta ? "em aberto na última leitura" : `${D.cartaoAposta(a).resultado} na casa, diferente na planilha`)));
    };
    const deslogada = p.conferir.find((g) => !D.estaLogada(d(), g.conta))?.conta;
    const contaDa = (a) => d().contas[a.conta];
    return [cab("Pendências", "todas as contas", () => ir(s.volta)), el("div", { class: "ct", id: "tela-pendencias" }, recado(), el("p", { class: "ct-sub", text: "Os dados já estão salvos. O que falta você resolve à mão." }), tit(`Falta planilhar (${p.falta.length})`, p.falta.length ? el("button", { class: "ct-az", id: "copiar-todas", text: s.copiado === "todas" ? "Copiadas ✓" : "Copiar todas", onclick: () => copiar(p.falta.map((a) => a.id)) }) : null), caixa(p.falta.length ? verMais("falta", p.falta, 5, (a) => linhaAposta(a, (x) => [contaDa(a).nomeCasa, D.nomeConta(contaDa(a)), x.dia, x.valor], botoesFalta(a))) : num("Nada para planilhar.", "", true)), tit(`Resultado para conferir (${p.nConferir})`), p.conferir.length ? p.conferir.map(grupo) : caixa(num("Nada para conferir.", "", true)), barraDesfazer(), p.conferir.length ? el("p", { class: "ct-rod", text: `Quando você logar na ${deslogada ? `${D.nomeConta(deslogada)} da ${deslogada.nomeCasa}` : "conta"}, a extensão lê de novo e tira daqui as que já bateram. “Corrigi” tira na hora.` }) : null)];
  }
  function telaEncerradas() {
    const { encerradas } = D.telaContas(d(), agora());
    const linha = (c) => el("div", { class: "ct-lin", "data-encerrada": c.id }, el("button", { class: "tx", style: "background:none;border:0;padding:0;text-align:left", onclick: () => ir("conta", { conta: c.id }) }, el("b", { text: titulo(c) }), el("small", { text: `Encerrada em ${D.diaCurto(D.diaDe(c.encerradaEm))}` })), el("button", { class: "ct-az", "data-reabrir": c.id, text: "Reabrir", onclick: () => mudar((x) => D.encerrarConta(x, c.id, false, agora())) }));
    return [cab("Contas encerradas", String(encerradas.length), () => ir("contas")), el("div", { class: "ct", id: "tela-encerradas" }, recado(), el("p", { class: "ct-sub", text: "O histórico e os fechamentos continuam guardados." }), encerradas.length ? caixa(...encerradas.map(linha)) : el("p", { class: "ct-sub", text: "Nenhuma conta encerrada." }))];
  }
  function pergunta() {
    const c = Object.values(d().contas).find((x) => x.perguntar && D.estaLogada(d(), x));
    if (!c) return null;
    s.nome ??= "";
    return el("div", { class: "ct-per", id: "qual-conta" }, el("b", { text: "Qual conta é essa?" }), el("small", { text: `A ${c.nomeCasa} está logada numa conta que ainda não tem nome. Dê um nome para separar as apostas dela.` }), ...campoNome(c), el("div", { class: "ct-links" }, el("button", { class: "ct-az", id: "sem-nome", text: "Agora não", onclick: () => (s.nome = null, mudar((x) => D.naoPerguntar(x, c.id))) })));
  }
  function itens() {
    const p = D.pendencias(d());
    const abrir = () => ir("pendencias", { volta: "principal" });
    return Object.values(d().contas).filter((c) => !D.estaLogada(d(), c)).flatMap((c) => {
      const f = p.falta.filter((a) => a.conta === c.id).length;
      const n = p.conferir.find((g) => g.conta.id === c.id)?.apostas.length ?? 0;
      const nome = `${c.nomeCasa} ${D.nomeConta(c)}`;
      return [f ? { nome, valor: faltaTxt(f), abrir } : null, n ? { nome, valor: `${n} aguardando`, abrir } : null].filter(Boolean);
    });
  }
  function nomeNaLinha(casaId) {
    const c = Object.values(d().contas).find((x) => x.casaId === casaId && x.nome && D.estaLogada(d(), x));
    return c ? titulo(c) : null;
  }
  const seguro = (fn, vazio) => (...a) => {
    try {
      return fn(...a);
    } catch (e) {
      console.warn("contas:", e);
      return vazio;
    }
  };
  const atalho = () => {
    const n = Object.values(d().contas).filter((c) => !c.encerradaEm).length;
    return el("div", { class: "ct-card ct-abre" }, el("button", { class: "ct-lin", id: "ir-contas", onclick: () => ir("contas") }, el("div", { class: "tx" }, el("b", { text: "Contas" }), el("small", { text: "Fechamento de cada dia, por conta" })), el("span", { class: "ct-dir", text: n ? plural(n, "conta", "contas") : "" }), seta()));
  };
  return { telas: { contas: telaContas, conta: telaConta, dia: telaDia, pendencias: telaPendencias, encerradas: telaEncerradas }, pergunta: seguro(pergunta, null), itens: seguro(itens, []), nomeNaLinha: seguro(nomeNaLinha, null), atalho: seguro(atalho, null) };
}
