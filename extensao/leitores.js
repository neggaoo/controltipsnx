var FalhaLeitura = class extends Error {
  constructor(tipo, detalhe) {
    super(detalhe);
    this.tipo = tipo;
  }
};
function linhasDe(texto) {
  return texto.replace(/\r/g, "").split("\n").map((l) => l.replace(/\u00a0/g, " ").trim());
}
function isoLocal(ano, mes, dia, hora, minuto, fusoMinutos) {
  if (mes < 1 || mes > 12 || dia < 1 || dia > 31 || hora > 23 || minuto > 59) throw new FalhaLeitura("nao_reconhecido", "Data inválida.");
  const local = Date.UTC(ano, mes - 1, dia, hora, minuto);
  const conf = new Date(local);
  if (conf.getUTCDate() !== dia || conf.getUTCMonth() !== mes - 1) throw new FalhaLeitura("nao_reconhecido", "Data inválida.");
  return new Date(local - fusoMinutos * 6e4).toISOString();
}
var centavos = (v) => Math.round(v * 100) / 100;
function numeroEn(s) {
  if (!/^\d{1,3}(,\d{3})*(\.\d+)?$|^\d+(\.\d+)?$/.test(s)) throw new FalhaLeitura("nao_reconhecido", "Valor fora do padrão.");
  return Number(s.replace(/,/g, ""));
}
function comOrdem(base2) {
  const vistos = /* @__PURE__ */ new Map();
  return base2.map((b) => {
    const n = (vistos.get(b) ?? 0) + 1;
    vistos.set(b, n);
    return `${b}:${n}`;
  });
}
var MESES = { Jan: 1, Feb: 2, Mar: 3, Apr: 4, May: 5, Jun: 6, Jul: 7, Aug: 8, Sep: 9, Oct: 10, Nov: 11, Dec: 12 };
var RE_FEITA = /^(?:(?:SINGLE|COMBO|MULTI|SYSTEM|EXPRESS)\s+)?(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) (\d{1,2}), (\d{4}),? (\d{1,2}):(\d{2})(?:\s+([A-Z][A-Z ]+))?$/;
var RE_STAKE_LINHA = /^Stake\s+\$?\s*([\d,]+\.\d{2})\s*\$?$/;
var RE_VALOR = /^\$?\s*([\d,]+\.\d{2})\s*\$?$/;
var RE_SITUACAO = /^(OPEN|WON|LOST|CASHED OUT|CASHOUT|VOID|REFUND|CANCELLED|CANCELED)$/;
var RE_TIPO = /^(SINGLE|COMBO|MULTI|SYSTEM|EXPRESS)$/;
function ehCabecalho(linhas, i) {
  const m = RE_FEITA.exec(linhas[i]);
  if (!m) return null;
  const vizinha = (passo) => {
    for (let k = i + passo; k >= 0 && k < linhas.length; k += passo) if (linhas[k] !== "") return linhas[k];
    return "";
  };
  return /^(SINGLE|COMBO|MULTI|SYSTEM|EXPRESS)\s/.test(linhas[i]) || m[6] || RE_TIPO.test(vizinha(-1)) || RE_SITUACAO.test(vizinha(1)) ? m : null;
}
var RE_VAZIA = /^(No bets|You have no (open )?bets|There are no bets|No open bets)/i;
function ehMyBetsDuel(dica = {}) {
  if (!/(^|\.)duel\.[a-z]+$/i.test(dica.host ?? "")) return false;
  return /[?&]bt-path=(\/|%2F)bets/i.test(dica.url ?? "") || ["open", "settled"].includes((dica.aba ?? "").trim().toLowerCase());
}
var duelAbertas = { id: "duel-abertas", nome: "Duel (My Bets)", detectar(_linhas, dica = {}) {
  return ehMyBetsDuel(dica);
}, ler(linhas, op, dica = {}) {
  const filtro = (dica.aba ?? "").trim().toLowerCase();
  if (filtro !== "open" && filtro !== "settled") throw new FalhaLeitura("nao_reconhecido", 'My Bets da Duel lida sem o filtro "Open" ou "Settled" clicado: não sei o que a lista mostra.');
  const settled = filtro === "settled";
  const nomeLista = settled ? "Settled" : "Open";
  const abertas = [];
  const encerradas = [];
  let i = 0;
  while (i < linhas.length) {
    const m = ehCabecalho(linhas, i);
    if (!m) {
      i++;
      continue;
    }
    let fim = i + 1;
    while (fim < linhas.length && !ehCabecalho(linhas, fim)) fim++;
    const corpo = linhas.slice(i + 1, fim).filter((l) => l !== "");
    const situacao = m[6]?.trim() || corpo.slice(0, 3).find((l) => RE_SITUACAO.test(l)) || null;
    if (!settled && situacao && situacao !== "OPEN") throw new FalhaLeitura("nao_reconhecido", `Cartão "${situacao}" na lista Open da Duel: a lista não é só de abertas.`);
    if (settled && (!situacao || situacao === "OPEN")) throw new FalhaLeitura("nao_reconhecido", `Cartão ${situacao ? '"OPEN"' : "sem situação"} na lista Settled da Duel: a lista não é só de encerradas.`);
    let valor = null;
    for (let k = 0; k < corpo.length && valor == null; k++) {
      const s = RE_STAKE_LINHA.exec(corpo[k]);
      if (s) valor = centavos(numeroEn(s[1]));
      else if (corpo[k] === "Stake" && RE_VALOR.test(corpo[k + 1] ?? "")) valor = centavos(numeroEn(RE_VALOR.exec(corpo[k + 1])[1]));
    }
    if (valor == null || !(valor > 0)) throw new FalhaLeitura("nao_reconhecido", `Cartão da lista ${nomeLista} da Duel sem o Stake.`);
    const [, mes, dia, ano, h, mi] = m;
    const data = isoLocal(+ano, MESES[mes], +dia, +h, +mi, op.fusoMinutos);
    if (settled) encerradas.push({ valor, data, perdida: situacao === "LOST" });
    else abertas.push({ valor, data });
    i = fim;
  }
  if (!abertas.length && !encerradas.length && !linhas.some((l) => RE_VAZIA.test(l))) {
    throw new FalhaLeitura("nao_reconhecido", `Não achei a lista de apostas ${settled ? "encerradas" : "abertas"} da Duel (o quadro do sportsbook não veio no texto).`);
  }
  if (settled) return { leitor: "duel", nomeCasa: "Duel", saldo: null, transacoes: [], apostas: [], encerradasParaCruzar: encerradas, descartadas: 0, avisos: [`My Bets da Duel: ${encerradas.length} aposta(s) encerrada(s) lida(s) (Settled) — usadas para decidir o Payout "-".`] };
  return { leitor: "duel", nomeCasa: "Duel", saldo: null, transacoes: [], apostas: [], abertasParaCruzar: abertas, descartadas: 0, avisos: [`My Bets da Duel: ${abertas.length} aposta(s) aberta(s) lida(s), usadas para separar aberta × perdida no Payout "-".`] };
} };
var STATUS_OK = /^(Complete|Completed|Confirmed|Success|Successful)$/i;
var STATUS_PENDENTE = /^(Pending|Processing|Awaiting.*|Confirming)$/i;
var STATUS_DESCARTA = /^(Failed|Cancelled|Canceled|Rejected|Expired|Declined)$/i;
var VALOR = /^\$([\d,]+\.\d{2})$/;
var RE_DATA = /^(\d{2})\/(\d{2})\/(\d{2})$/;
var RE_HORA = /^(\d{1,2}):(\d{2}) (AM|PM)$/;
var RE_BET_ID = /^\d{4,12}$/;
function dataHora(d, h, fusoMinutos) {
  const dm = RE_DATA.exec(d ?? "");
  const hm = RE_HORA.exec(h ?? "");
  if (!dm || !hm) return null;
  if (+hm[1] < 1 || +hm[1] > 12) throw new FalhaLeitura("nao_reconhecido", "Hora inválida na Duel.");
  const hora = +hm[1] % 12 + (hm[3] === "PM" ? 12 : 0);
  const [, dd, mm, aa] = dm;
  return { iso: isoLocal(2e3 + +aa, +mm, +dd, hora, +hm[2], fusoMinutos), chave: `20${aa}-${mm}-${dd}T${String(hora).padStart(2, "0")}:${hm[2]}` };
}
function lerApostasDuel(linhas, op, avisos) {
  let i = -1;
  for (let k = 0; k < linhas.length; k++) {
    if (linhas[k] !== "Transactions") continue;
    const prox = linhas.slice(k + 1, k + 9);
    if (prox.includes("Bet ID") && prox.includes("Wager") && prox.includes("Payout") && prox.includes("Time")) {
      i = k + 1 + prox.indexOf("Time") + 1;
      break;
    }
  }
  if (i < 0) return [];
  const porId = /* @__PURE__ */ new Map();
  const repetidos = /* @__PURE__ */ new Set();
  while (i < linhas.length) {
    if (linhas[i] === "") {
      i++;
      continue;
    }
    const esporte = linhas[i];
    if (!RE_BET_ID.test(linhas[i + 1] ?? "")) {
      if (VALOR.test(linhas[i + 2] ?? "")) throw new FalhaLeitura("nao_reconhecido", "Linha de aposta da Duel fora do padrão (Bet ID).");
      break;
    }
    const betId = linhas[i + 1];
    const w = VALOR.exec(linhas[i + 2] ?? "");
    const pTxt = linhas[i + 3] ?? "";
    const p = VALOR.exec(pTxt);
    const dh = dataHora(linhas[i + 4], linhas[i + 5], op.fusoMinutos);
    if (!w || !p && pTxt !== "-" || !dh) throw new FalhaLeitura("nao_reconhecido", "Linha de aposta da Duel fora do padrão.");
    i += 6;
    const valor = centavos(numeroEn(w[1]));
    if (!(valor > 0)) throw new FalhaLeitura("nao_reconhecido", "Aposta da Duel com valor zero.");
    const retorno = p ? centavos(numeroEn(p[1])) : 0;
    const resultado = !p || retorno === 0 ? "RED" : retorno > valor ? "GREEN" : retorno === valor ? "VOID" : "CASHOUT";
    const aposta = { idExterno: `duel:bet:${betId}`, descricao: `${esporte} — Bet ID ${betId}`.slice(0, 300), odd: p && retorno > 0 ? Math.round(retorno / valor * 1e3) / 1e3 : null, valor, moeda: "USD", data: dh.iso, situacao: "ENCERRADA", resultado, retorno, dataDaAposta: true, ...p ? {} : { talvezAberta: true } };
    const antes = porId.get(betId);
    if (!antes) {
      porId.set(betId, aposta);
      continue;
    }
    repetidos.add(betId);
    if (antes.valor !== aposta.valor || antes.retorno !== aposta.retorno && !antes.talvezAberta && !aposta.talvezAberta) {
      throw new FalhaLeitura("nao_reconhecido", `O Bet ID ${betId} aparece duas vezes com valores diferentes na Duel.`);
    }
    porId.set(betId, { ...aposta.talvezAberta ? antes : aposta, data: antes.data < aposta.data ? antes.data : aposta.data });
  }
  if (repetidos.size) avisos.push(`A Duel mostrou ${repetidos.size} aposta(s) repetida(s) (mesmo Bet ID: ${[...repetidos].join(", ")}); contei cada uma uma vez só.`);
  return [...porId.values()];
}
function linhaDoSaldo(linhas) {
  const iAncora = linhas.indexOf("Wallet");
  let j = iAncora - 1;
  if (iAncora >= 0) {
    while (j >= 0 && linhas[j] === "") j--;
    return j;
  }
  const i = linhas.indexOf("High Scores");
  if (i < 0) return -1;
  j = i + 1;
  while (j < linhas.length && linhas[j] === "") j++;
  return VALOR.test(linhas[j] ?? "") ? j : -1;
}
function saldoTopoMyBets(texto) {
  const m = /^\s*Originals\s*Casino\s*Sports\s*Arena\s*High Scores\s*\$(\d{1,3}(?:,\d{3})*\.\d{2}|\d+\.\d{2})(?![\d,.])/.exec(texto.slice(0, 600));
  const v = m ? centavos(numeroEn(m[1])) : 0;
  return v > 0 ? v : null;
}
var duel = { id: "duel", nome: "Duel", detectar(linhas, dica = {}) {
  if (ehMyBetsDuel(dica)) return false;
  return linhaDoSaldo(linhas) >= 0 && (linhas.some((l) => /^Duel\.com is /.test(l)) || /(^|\.)duel\.[a-z]+$/i.test(dica.host ?? ""));
}, ler(linhas, op) {
  const j = linhaDoSaldo(linhas);
  const m = VALOR.exec(j >= 0 ? linhas[j] : "");
  if (!m) throw new FalhaLeitura("nao_reconhecido", 'Não achei o saldo da Duel (valor em $ antes de "Wallet" ou depois de "High Scores").');
  const saldo = { valor: centavos(numeroEn(m[1])), moeda: "USD" };
  const transacoes = [];
  let descartadas = 0;
  let iSec = -1;
  for (let k = 0; k < linhas.length; k++) {
    if (linhas[k] !== "Transactions") continue;
    const prox = linhas.slice(k + 1, k + 8);
    if (prox.includes("Status") && prox.includes("Amount") && prox.includes("Time")) {
      iSec = k;
      break;
    }
  }
  if (iSec >= 0) {
    const cab = linhas.slice(iSec + 1, iSec + 8);
    const tipo = cab.includes("Deposits") ? "DEPOSITO" : cab.includes("Withdrawals") ? "SAQUE" : null;
    if (!tipo) throw new FalhaLeitura("nao_reconhecido", "Não sei se a lista da Duel é de depósitos ou de saques.");
    let i = iSec + 1 + cab.indexOf("Time") + 1;
    const brutas = [];
    while (i < linhas.length) {
      if (linhas[i] === "") {
        i++;
        continue;
      }
      const status = linhas[i];
      const conhecido = STATUS_OK.test(status) || STATUS_PENDENTE.test(status) || STATUS_DESCARTA.test(status);
      if (!conhecido) {
        if (VALOR.test((linhas[i + 1] ?? "").replace(/^-/, ""))) throw new FalhaLeitura("nao_reconhecido", "Status desconhecido numa linha da Duel.");
        break;
      }
      const vTxt = linhas[i + 1] ?? "";
      const v = VALOR.exec(tipo === "SAQUE" && vTxt.startsWith("-") ? vTxt.slice(1) : vTxt);
      const d = /^(\d{2})\/(\d{2})\/(\d{2})$/.exec(linhas[i + 2] ?? "");
      const h = /^(\d{1,2}):(\d{2}) (AM|PM)$/.exec(linhas[i + 3] ?? "");
      if (!v || !d || !h) throw new FalhaLeitura("nao_reconhecido", "Linha da tabela da Duel fora do padrão.");
      i += 4;
      if (STATUS_DESCARTA.test(status) || numeroEn(v[1]) === 0) {
        descartadas++;
        continue;
      }
      if (+h[1] < 1 || +h[1] > 12) throw new FalhaLeitura("nao_reconhecido", "Hora inválida na Duel.");
      const hora = +h[1] % 12 + (h[3] === "PM" ? 12 : 0);
      const [, dd, mm, aa] = d;
      const iso = isoLocal(2e3 + +aa, +mm, +dd, hora, +h[2], op.fusoMinutos);
      const chave = `duel:${tipo}:20${aa}-${mm}-${dd}T${String(hora).padStart(2, "0")}:${h[2]}:${v[1]}`;
      brutas.push({ chave, valor: centavos(numeroEn(v[1])), iso, status: STATUS_OK.test(status) ? "CONCLUIDO" : "PENDENTE" });
    }
    const ids = comOrdem(brutas.map((b) => b.chave));
    brutas.forEach((b, k) => transacoes.push({ idExterno: ids[k], tipo, valor: b.valor, moeda: "USD", data: b.iso, statusCasa: b.status }));
  }
  const avisos = [];
  const apostas = lerApostasDuel(linhas, op, avisos);
  return { leitor: "duel", nomeCasa: "Duel", saldo, transacoes, apostas, descartadas, avisos };
} };
var MESES2 = { jan: 1, fev: 2, mar: 3, abr: 4, mai: 5, jun: 6, jul: 7, ago: 8, set: 9, out: 10, nov: 11, dez: 12 };
var SEMANA = { dom: 0, seg: 1, ter: 2, qua: 3, qui: 4, sex: 5, "sáb": 6, sab: 6 };
var STATUS = [[/^(Vitória|Ganhou|Ganha)$/i, "GREEN"], [/^(Derrota|Perdeu|Perdida)$/i, "RED"], [/^(Reembolso|Reembolsad[ao]|Anulad[ao]|Cancelad[ao])$/i, "VOID"], [/^(Sacad[ao]|Cash ?out|Saque antecipado)$/i, "CASHOUT"]];
var RE_DATA2 = /^(dom|seg|ter|qua|qui|sex|sáb|sab)\.?,? (\d{1,2}) de (jan|fev|mar|abr|mai|jun|jul|ago|set|out|nov|dez)\.?$/i;
var RE_DATA_HORA = /^(dom|seg|ter|qua|qui|sex|sáb|sab)\.?,? (\d{1,2}) de (jan|fev|mar|abr|mai|jun|jul|ago|set|out|nov|dez)\.? (\d{1,2}):(\d{2})$/i;
var RE_HORA2 = /^(\d{1,2}):(\d{2})$/;
var RE_ODD = /^(\d{1,4},\d{2,3})(?:\s+(\d{1,4},\d{2,3}))?$/;
var RE_ODD_SO = /^\d{1,4},\d{2,3}$/;
var RE_SACAR = /^(?:Sacar(?:\s+\d+\.\d{1,8})?|O saque não está disponível)$/;
var RE_MINUTOS = /^(?:(\d{1,3})\s*min(?:\s*\d{1,2}\s*s)?|(\d{1,3})m\s*\d{1,2}s|(\d{1,2}):\d{2})$/i;
var RE_AO_VIVO = /^Ao vivo$/i;
var RE_PERIODO = /^(?:\d{1,2}[ºª°] (?:set|tempo|período|periodo|quarto|parte|inning|entrada|mapa|game)|Intervalo|Prorrogação|Pênaltis)$/i;
var RE_VALOR2 = /^\d+\.\d{1,8}$/;
var RE_MINUTO_JOGO = /^\d{1,3}'(?:\s*\+\s*\d{1,2}'?)?$/;
var RE_MULTIPLA = /^Múltipla\b.*\b\d+ seleç(?:ões|ão)$/i;
var RE_PROXIMA = /^Próxima Seleção:\s*(.+)$/i;
var RE_FIM = /^(Anterior|Próximo|\d+ resultados?\b.*)$/;
var RE_VAZIO = /nenhuma|não há|sem apostas|vazi[ao]/i;
function fnv(s, semente = 2166136261) {
  let h = semente;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619) >>> 0;
  }
  return h.toString(16).padStart(8, "0");
}
function anoDoEvento(dia, mes, diaSemana, agora) {
  const a = agora.getUTCFullYear();
  const opcoes = [a - 1, a, a + 1].filter((ano) => new Date(Date.UTC(ano, mes - 1, dia)).getUTCDay() === diaSemana);
  if (!opcoes.length) throw new FalhaLeitura("nao_reconhecido", "Data de aposta da Stake inválida (dia da semana não bate).");
  opcoes.sort((x, y) => Math.abs(Date.UTC(x, mes - 1, dia) - agora.getTime()) - Math.abs(Date.UTC(y, mes - 1, dia) - agora.getTime()));
  return opcoes[0];
}
var trecho = (s) => s === void 0 ? " — fim do texto" : `: "${s.length > 60 ? s.slice(0, 60) + "…" : s}"`;
var valorStake = (s, campo) => {
  if (!s || !RE_VALOR2.test(s)) throw new FalhaLeitura("nao_reconhecido", `Aposta da Stake fora do padrão (${campo})${trecho(s)}.`);
  return Number(s);
};
var oddsDe = (s) => {
  const m = s ? RE_ODD.exec(s) : null;
  if (!m) throw new FalhaLeitura("nao_reconhecido", `Aposta da Stake fora do padrão (odd)${trecho(s)}.`);
  return [m[1], m[2]].filter((x) => !!x).map((x) => Number(x.replace(",", ".")));
};
var oddDe = (s) => oddsDe(s)[0];
function dataHoraDe(s, op) {
  const m = RE_DATA_HORA.exec(s);
  if (!m) return null;
  const dia = +m[2];
  const mes = MESES2[m[3].toLowerCase()];
  return isoLocal(anoDoEvento(dia, mes, SEMANA[m[1].toLowerCase()], op.agora), mes, dia, +m[4], +m[5], op.fusoMinutos);
}
function lerMultipla(L, i, op) {
  const fora6 = (o) => new FalhaLeitura("nao_reconhecido", `Múltipla da Stake fora do padrão (${o}).`);
  const titulo = L[i];
  let k = i + 1;
  const resultado = STATUS.find(([re]) => re.test(L[k] ?? ""))?.[1];
  let odd2;
  if (resultado) k++;
  else {
    if (!RE_ODD_SO.test(L[k] ?? "")) throw fora6(`odd total${trecho(L[k])}`);
    odd2 = Number(L[k].replace(",", "."));
    k++;
  }
  const fim = resultado ? "Probabilidades" : "Aposta";
  const eventos = [];
  let data = null;
  for (let n = 0; k < L.length && L[k] !== fim; k++, n++) {
    if (n > 8) throw fora6(`sem "${fim}"`);
    const prox = RE_PROXIMA.exec(L[k]);
    const dh = dataHoraDe(prox ? prox[1] : L[k], op);
    if (dh) data = dh;
    else if (prox) throw fora6(`data da próxima seleção${trecho(L[k])}`);
    else if (L[k] === "Mostrar combinações" || RE_AO_VIVO.test(L[k]) || RE_MINUTOS.test(L[k]) || RE_MINUTO_JOGO.test(L[k]) || RE_PERIODO.test(L[k])) continue;
    else eventos.push(L[k]);
    if (eventos.length > 1) throw fora6(`linha a mais${trecho(L[k])}`);
  }
  if (resultado) {
    if (L[k] !== "Probabilidades") throw fora6("sem odd");
    const os = oddsDe(L[k + 1]);
    if (os.length !== 1) throw fora6(`duas odds${trecho(L[k + 1])}`);
    odd2 = os[0];
    k += 2;
  }
  if (L[k] !== "Aposta" || L[k + 2] !== "Pagamento") throw fora6(`Aposta/Pagamento${trecho(L[k] !== "Aposta" ? L[k] : L[k + 2])}`);
  const valorTxt = L[k + 1];
  const valor = valorStake(valorTxt, "valor apostado");
  const pagamento = valorStake(L[k + 3], "pagamento");
  k += 4;
  if (!(valor > 0)) throw fora6("valor zero");
  if ((!resultado || resultado === "GREEN") && Math.abs(valor * odd2 - pagamento) > valor * 5e-3 + 0.01) throw fora6(`pagamento ${pagamento} não bate com ${valor} × ${odd2}`);
  if (resultado === "RED" && pagamento > 0) throw fora6("perdida com pagamento");
  if (resultado === "GREEN" && !(pagamento > 0)) throw fora6("ganha sem pagamento");
  if (!resultado && RE_SACAR.test(L[k] ?? "")) k += L[k] === "Sacar" && RE_VALOR2.test(L[k + 1] ?? "") ? 2 : 1;
  return { k, bruta: { chave: `stake:aposta:multipla:${fnv([titulo, odd2, valorTxt].join("|"))}`, descricao: eventos.length ? `${titulo} — ${eventos[0]}` : titulo, odd: odd2, valor: centavos(valor), moeda: "USD", data: data ?? op.agora.toISOString(), situacao: resultado ? "ENCERRADA" : "ABERTA", ...resultado ? { resultado, retorno: centavos(pagamento) } : {} } };
}
function lerAba(L, inicio, op) {
  const brutas = [];
  let i = inicio;
  const comecaCartao = STATUS.some(([re]) => re.test(L[i + 2] ?? "")) || RE_ODD.test(L[i + 2] ?? "");
  if (L[i] && !RE_FIM.test(L[i]) && RE_VAZIO.test(L[i]) && !comecaCartao) return brutas;
  while (i < L.length && !RE_FIM.test(L[i])) {
    if (RE_MULTIPLA.test(L[i])) {
      const m = lerMultipla(L, i, op);
      brutas.push(m.bruta);
      i = m.k;
      continue;
    }
    const selecao = L[i];
    const mercado = L[i + 1] ?? "";
    let k = i + 2;
    let resultado;
    let odd2;
    let odds = [];
    const st = STATUS.find(([re]) => re.test(L[k] ?? ""));
    if (st) resultado = st[1];
    else if (RE_ODD.test(L[k] ?? "")) {
      odds = oddsDe(L[k]);
      if (odds.length === 1 && RE_ODD_SO.test(L[k + 1] ?? "")) odds.push(oddDe(L[++k]));
      odd2 = odds[0];
    } else throw new FalhaLeitura("nao_reconhecido", `Aposta da Stake fora do padrão (status ou odd)${trecho(L[k])}. Use a aba "Esportes".`);
    k++;
    const contador = RE_MINUTOS.exec(L[k] ?? "");
    if (contador) k++;
    const minutos = contador ? +(contador[1] ?? contador[2] ?? contador[3]) : 0;
    const soContador = !!contador && !RE_DATA_HORA.test(L[k] ?? "") && !RE_DATA2.test(L[k] ?? "") && !RE_AO_VIVO.test(L[k] ?? "");
    const aoVivo = soContador || RE_AO_VIVO.test(L[k] ?? "");
    if (aoVivo && !soContador) {
      k++;
      for (let n = 0; n < 2 && (RE_MINUTO_JOGO.test(L[k] ?? "") || RE_PERIODO.test(L[k] ?? "")); n++) k++;
    }
    const junto = RE_DATA_HORA.exec(L[k] ?? "");
    const dm = junto ?? RE_DATA2.exec(L[k] ?? "");
    const hm = junto ? [junto[0], junto[4], junto[5]] : RE_HORA2.exec(L[k + 1] ?? "");
    if (aoVivo) {
    } else if (!dm || !hm) throw new FalhaLeitura("nao_reconhecido", `Aposta da Stake fora do padrão (data/hora do evento)${trecho(dm ? L[k + 1] : L[k])}.`);
    else k += junto ? 1 : 2;
    const times = [];
    while (k < L.length && L[k] !== "Aposta" && L[k] !== "Probabilidades") {
      if (!/^\d+$/.test(L[k])) times.push(L[k]);
      k++;
      if (times.length > 2) throw new FalhaLeitura("nao_reconhecido", "Aposta da Stake fora do padrão (mais de dois participantes, múltipla?).");
    }
    if (!times.length) throw new FalhaLeitura("nao_reconhecido", "Aposta da Stake fora do padrão (evento).");
    if (resultado) {
      if (L[k] !== "Probabilidades") throw new FalhaLeitura("nao_reconhecido", `Aposta encerrada da Stake sem odd${trecho(L[k])}.`);
      odds = oddsDe(L[k + 1]);
      odd2 = odds[0];
      k += 2;
    }
    if (L[k] !== "Aposta" || L[k + 2] !== "Pagamento") throw new FalhaLeitura("nao_reconhecido", `Aposta da Stake fora do padrão (Aposta/Pagamento)${trecho(L[k] !== "Aposta" ? L[k] : L[k + 2])}.`);
    const valorTxt = L[k + 1];
    const valor = valorStake(valorTxt, "valor apostado");
    const pagamento = valorStake(L[k + 3], "pagamento");
    k += 4;
    if (odds.length > 1) {
      const tol = valor * 5e-3 + 0.01;
      const certa = resultado === "RED" || resultado === "CASHOUT" ? [] : odds.filter((o) => Math.abs(valor * o - pagamento) <= tol);
      if (certa.length !== 1) throw new FalhaLeitura("nao_reconhecido", `Aposta da Stake com duas odds e nenhuma bate com o pagamento: "${odds.join(" / ")}".`);
      odd2 = certa[0];
    }
    if (!resultado && RE_SACAR.test(L[k] ?? "")) k += L[k] === "Sacar" && RE_VALOR2.test(L[k + 1] ?? "") ? 2 : 1;
    let data;
    if (soContador) data = new Date(Math.floor(op.agora.getTime() / 6e4) * 6e4 + minutos * 6e4).toISOString();
    else if (aoVivo || !dm || !hm) data = op.agora.toISOString();
    else {
      const dia = +dm[2];
      const mes = MESES2[dm[3].toLowerCase()];
      const ano = anoDoEvento(dia, mes, SEMANA[dm[1].toLowerCase()], op.agora);
      data = isoLocal(ano, mes, dia, +hm[1], +hm[2], op.fusoMinutos);
    }
    if (!(valor > 0)) throw new FalhaLeitura("nao_reconhecido", "Aposta da Stake com valor zero.");
    if (resultado === "RED" && pagamento > 0) throw new FalhaLeitura("nao_reconhecido", "Aposta perdida da Stake com pagamento (meia derrota?): ainda não suportado.");
    if (resultado === "GREEN" && !(pagamento > 0)) throw new FalhaLeitura("nao_reconhecido", "Aposta ganha da Stake sem pagamento.");
    brutas.push({ chave: `stake:aposta:${aoVivo ? "aovivo" : data}:${fnv([...times, mercado, selecao, odd2, valorTxt].join("|"))}`, descricao: `${times.join(" x ")} — ${mercado}: ${selecao}`, odd: odd2, valor: centavos(valor), moeda: "USD", data, situacao: resultado ? "ENCERRADA" : "ABERTA", ...resultado ? { resultado, retorno: centavos(pagamento) } : {} });
    i = k;
  }
  return brutas;
}
function lerApostasStake(linhas, op) {
  const L = linhas.filter((l) => l !== "");
  const apostas = [];
  for (let j = 0; j + 2 < L.length; j++) {
    if (L[j] !== "Arquivo" || L[j + 1] !== "Ativo" || L[j + 2] !== "Definido") continue;
    const brutas = lerAba(L, j + 3, op);
    const ids = comOrdem(brutas.map((b) => b.chave));
    brutas.forEach(({ chave: _c, ...b }, n) => apostas.push({ idExterno: ids[n], ...b }));
  }
  return apostas;
}
var STATUS_OK2 = /^(Bem-Sucedido|Concluído|Completo|Confirmado)$/i;
var STATUS_PENDENTE2 = /^(Pendente|Processando|Em andamento|Aguardando.*|Em análise)$/i;
var STATUS_DESCARTA2 = /^(Falhou|Falha|Cancelado|Cancelada|Recusado|Recusada|Expirado|Expirada|Rejeitado|Rejeitada)$/i;
var janelaCarteira = (linhas) => linhas.includes("Carteira") && linhas.includes("Visão Geral") && linhas.includes("Troca de criptomoedas") && linhas.includes("Saldo");
function linhaDoSaldo2(linhas) {
  const iAncora = linhas.indexOf("Carteira");
  let j = iAncora - 1;
  if (iAncora >= 0) {
    while (j >= 0 && linhas[j] === "") j--;
    return j;
  }
  const i = linhas.findIndex((l) => /^(Idioma: )?Português$/.test(l));
  if (i >= 0) {
    j = i + 1;
    while (j < linhas.length && linhas[j] === "") j++;
    if (/^\d+\.\d{8}$|^\$[\d,]+\.\d{2}$/.test(linhas[j] ?? "")) return j;
  }
  const k = linhas.indexOf("Ir para o conteúdo");
  if (k < 0) return -1;
  let n = k + 1;
  while (n < linhas.length && n <= k + 30 && (linhas[n] === "" || /^\d{1,4}$/.test(linhas[n]))) n++;
  return /^\d+\.\d{8}$/.test(linhas[n] ?? "") ? n : -1;
}
var temStablecoin = (linhas) => linhas.some((l) => /^1 (USDC|USDT) = \$1\.00$/.test(l));
var RE_CAB_TX = /^Data\tValor\tStatus\tProvedor de Pagamento$/;
var RE_TITULO_TX = /^Transações de (Depósito|Retirada|Saque)s? - Stake\.com$/;
var temTabelaTx = (linhas) => linhas.some((l) => RE_CAB_TX.test(l)) && linhas.some((l) => RE_TITULO_TX.test(l));
var stake = { id: "stake", nome: "Stake", detectar(linhas) {
  const marca = linhas.some((l) => /©\s*\d{4} Stake\.com/.test(l) || l === "Buscar na Stake.com" || / - Stake\.com$/.test(l));
  return marca && (linhas.includes("Carteira") || linhaDoSaldo2(linhas) >= 0 || temTabelaTx(linhas)) || janelaCarteira(linhas);
}, ler(linhas, op) {
  const avisos = [];
  if (janelaCarteira(linhas)) {
    const temMais = linhas.some((l) => /^Data\tValor\tStatus\tProvedor de Pagamento$/.test(l)) || linhas.some((l, n) => l === "Ativo" && linhas.slice(n + 1, n + 4).includes("Definido"));
    if (temMais) throw new FalhaLeitura("ambiguo", "A janela da carteira estava aberta por cima da página. Feche a janela e copie de novo (ou copie só a janela, para o saldo).");
    const k = linhas.indexOf("Saldo");
    const v = linhas.slice(k + 1).find((l) => l !== "") ?? "";
    const m = /^\$([\d,]+\.\d{2})$/.exec(v);
    if (!m) throw new FalhaLeitura("nao_reconhecido", 'Não achei o saldo na janela da carteira da Stake ("Saldo" seguido de "$").');
    return { leitor: "stake", nomeCasa: "Stake", saldo: { valor: centavos(numeroEn(m[1])), moeda: "USD" }, transacoes: [], apostas: [], descartadas: 0, avisos: ["Saldo da janela da carteira (em dólar)."] };
  }
  const j = linhaDoSaldo2(linhas);
  const bruto = j >= 0 ? linhas[j] : "";
  let saldo;
  const fiat = /^\$([\d,]+\.\d{2})$/.exec(bruto);
  if (fiat) saldo = { valor: centavos(numeroEn(fiat[1])), moeda: "USD" };
  else if (/^\d+\.\d{8}$/.test(bruto)) {
    if (!temStablecoin(linhas)) throw new FalhaLeitura("moeda_nao_suportada", "A carteira da Stake não está em USDC/USDT. Troque a moeda exibida para USDC ou USDT e copie de novo.");
    saldo = { valor: centavos(Number(bruto)), moeda: "USD" };
    avisos.push("Saldo da moeda selecionada (USDC/USDT = US$ 1,00). Outras criptos da carteira não entram.");
  } else if (j < 0 && temTabelaTx(linhas)) saldo = null;
  else throw new FalhaLeitura("nao_reconhecido", 'Não achei o saldo da Stake (número antes de "Carteira" ou depois do idioma).');
  const iCab = linhas.findIndex((l) => RE_CAB_TX.test(l));
  const transacoes = [];
  let descartadas = 0;
  if (iCab >= 0) {
    const titulo = linhas.find((l) => RE_TITULO_TX.test(l));
    if (!titulo) throw new FalhaLeitura("nao_reconhecido", "Não sei se a lista é de depósitos ou de retiradas (título da página não encontrado).");
    const tipo = titulo.includes("Depósito") ? "DEPOSITO" : "SAQUE";
    if (!temStablecoin(linhas)) throw new FalhaLeitura("moeda_nao_suportada", "Os valores da Stake não estão em USDC/USDT.");
    const brutas = [];
    let i = iCab + 1;
    while (i < linhas.length) {
      if (linhas[i] === "") {
        i++;
        continue;
      }
      const dm = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(linhas[i]);
      if (!dm) {
        if (!/^(Anterior|Próximo|Download|\d+ resultados?\b.*)$/.test(linhas[i])) {
          throw new FalhaLeitura("nao_reconhecido", "Linha inesperada na tabela da Stake (data fora do padrão dd/mm/aaaa).");
        }
        break;
      }
      const valorTxt = linhas[i + 1] ?? "";
      if (!/^\d+\.\d{1,8}$/.test(valorTxt)) throw new FalhaLeitura("nao_reconhecido", 'Linha da tabela da Stake fora do padrão (valor). Use a aba "Cripto".');
      const status = (linhas[i + 2] ?? "").split("	")[0].trim();
      i += 3;
      if (STATUS_DESCARTA2.test(status)) {
        descartadas++;
        continue;
      }
      const st = STATUS_OK2.test(status) ? "CONCLUIDO" : STATUS_PENDENTE2.test(status) ? "PENDENTE" : null;
      if (!st) throw new FalhaLeitura("nao_reconhecido", "Status desconhecido numa linha da Stake.");
      const [, dd, mm, aaaa] = dm;
      brutas.push({ dia: `${aaaa}-${mm}-${dd}`, valor: centavos(Number(valorTxt)), valorTxt, status: st, iso: isoLocal(+aaaa, +mm, +dd, 0, 0, op.fusoMinutos) });
    }
    const ids = comOrdem(brutas.map((b) => `stake:${tipo}:${b.dia}:${b.valorTxt}`));
    brutas.forEach((b, k) => {
      if (!(b.valor > 0)) {
        descartadas++;
        return;
      }
      transacoes.push({ idExterno: ids[k], tipo, valor: b.valor, moeda: "USD", data: b.iso, semHora: true, statusCasa: b.status });
    });
    if (transacoes.length) avisos.push("A Stake só mostra a data (sem hora) e 10 linhas por página.");
  }
  const apostas = lerApostasStake(linhas, op);
  if (apostas.length) {
    if (!temStablecoin(linhas)) throw new FalhaLeitura("moeda_nao_suportada", "As apostas da Stake não estão em USDC/USDT.");
    avisos.push("A Stake mostra só a data/hora do evento (não quando a aposta foi feita) e 20 apostas encerradas por página.");
  }
  return { leitor: "stake", nomeCasa: "Stake", saldo, transacoes, apostas, descartadas, avisos };
} };
var CASAS_LUMOS = [{ leitor: "augebet", nome: "Augebet", dominio: "auge.bet" }, { leitor: "jogai", nome: "Jogai", dominio: "jogai.bet" }];
var reDominio = (d) => new RegExp(`(^|\\.)${d.replace(/[.]/g, "\\.")}$`, "i");
var casaLumos = (host) => CASAS_LUMOS.find((c) => reDominio(c.dominio).test(host)) ?? null;
var ehSiteLumos = (host) => casaLumos(host) !== null;
var SITES_COM_LEITOR = [{ leitor: "stake", site: /(^|\.)stake\./i }, { leitor: "duel", site: /(^|\.)duel\.[a-z]+$/i }, { leitor: "1win", site: /^(www\.)?1w[a-z0-9-]*\./i }, { leitor: "roobet", site: /(^|\.)roobet\.[a-z]+$/i }, ...CASAS_LUMOS.map((c) => ({ leitor: c.leitor, site: reDominio(c.dominio) })), { leitor: "p2p", site: /(^|\.)p2p\.me$/i }, { leitor: "oddsturbo", site: /(^|\.)oddsturbo\.com$/i }, { leitor: "velvetspin", site: /(^|\.)velvetspin\.[a-z]+$/i }];
var temLeitorDoSite = (host) => SITES_COM_LEITOR.some((x) => x.site.test(host.replace(/^www\./i, "")) || x.site.test(host));
var NUM_BR = /^(\d{1,3}(?:\.\d{3})*|\d+),(\d{2})$/;
function leitorLumos(casa, rodape) {
  return { id: casa.leitor, nome: casa.nome, detectar(linhas, dica = {}) {
    return casaLumos(dica.host ?? "")?.leitor === casa.leitor || !!rodape && linhas.some((l) => rodape.test(l));
  }, ler(linhas) {
    const fim = linhas.indexOf("Depositar");
    let saldo = null;
    for (let i = 0; i < (fim < 0 ? 0 : fim); i++) {
      if (linhas[i] !== "BRL") continue;
      let j = i + 1;
      while (j < fim && linhas[j] === "") j++;
      const m = NUM_BR.exec(linhas[j] ?? "");
      if (m) saldo = { valor: centavos(Number(`${m[1].replace(/\./g, "")}.${m[2]}`)), moeda: "BRL" };
      break;
    }
    if (!saldo) throw new FalhaLeitura("nao_reconhecido", `Não achei o saldo da ${casa.nome} ("BRL" e o valor antes de "Depositar").`);
    return { leitor: casa.leitor, nomeCasa: casa.nome, saldo, transacoes: [], apostas: [], descartadas: 0, avisos: [] };
  } };
}
var lumos = (leitor) => CASAS_LUMOS.find((c) => c.leitor === leitor);
var augebet = leitorLumos(lumos("augebet"), /^© \d{4} Auge Bet\./);
var jogai = leitorLumos(lumos("jogai"));
var VALOR2 = /^\$([\d,]+\.\d{2})$/;
var RE_DATA3 = /^(\d{2})\/(\d{2})\/(\d{2}) (\d{1,2}):(\d{2}) ?(am|pm)$/i;
var RE_PAGINA = /^Page \d+ of \d+$/i;
var RE_MOEDA = /^[A-Z]{2,6}$/;
var LUCRO = /^(-)?\s*\$([\d,]+\.\d{2})$/;
var sem = (l) => l.replace(/\s+/g, "");
function lerDetalhe(texto) {
  const t = texto.replace(/\s+/g, " ");
  const a = /Bet Amount:? \$([\d,]+\.\d{2})(?!\d)/i.exec(t);
  const p = /Payout:? \$([\d,]+\.\d{2})(?!\d)/i.exec(t);
  const id = /Bet Id:? ([0-9a-z]{8,64})(?![0-9a-z])/i.exec(t);
  if (!a || !p || !id) return null;
  return { aposta: centavos(numeroEn(a[1])), retorno: centavos(numeroEn(p[1])), id: id[1] };
}
function dataRoobet(l, fuso) {
  const d = RE_DATA3.exec(l);
  if (!d) throw new FalhaLeitura("nao_reconhecido", "Data fora do padrão na Roobet.");
  const [, mm, dd, aa, h, mi, ap] = d;
  if (+h < 1 || +h > 12) throw new FalhaLeitura("nao_reconhecido", "Hora inválida na Roobet.");
  return isoLocal(2e3 + +aa, +mm, +dd, +h % 12 + (/pm/i.test(ap) ? 12 : 0), +mi, fuso);
}
function tipoDaLista(dica) {
  const aba = (dica.aba ?? "").trim().toLowerCase();
  if (aba === "deposits") return "DEPOSITO";
  if (aba === "withdrawals") return "SAQUE";
  if (aba === "bets") return "APOSTAS";
  if (aba) return null;
  const u = (dica.url ?? "").toLowerCase();
  const dep = /deposit/.test(u);
  const saq = /withdraw/.test(u);
  return dep === saq ? null : dep ? "DEPOSITO" : "SAQUE";
}
var roobet = { id: "roobet", nome: "Roobet", detectar(linhas, dica = {}) {
  return /(^|\.)roobet\.[a-z]+$/i.test(dica.host ?? "") || linhas.some((l) => /^Roobet\.com is a brand name of /.test(l));
}, ler(linhas, op, dica = {}) {
  const avisos = [];
  let saldo = null;
  const iTotal = linhas.indexOf("Total Bets Placed");
  if (iTotal >= 0 && /^[\d,]+$/.test(linhas[iTotal + 1] ?? "")) {
    let j = iTotal + 2;
    while (j < linhas.length && linhas[j] === "") j++;
    const m = VALOR2.exec(linhas[j] ?? "");
    if (m) saldo = { valor: centavos(numeroEn(m[1])), moeda: "USD" };
  }
  if (!saldo && iTotal < 0) {
    const iRodape = linhas.findIndex((l) => /^Roobet\.com is a brand name of /.test(l));
    if (iRodape >= 0) {
      let j = iRodape + 1;
      while (j < linhas.length && linhas[j] === "") j++;
      const m = VALOR2.exec(linhas[j] ?? "");
      if (m) saldo = { valor: centavos(numeroEn(m[1])), moeda: "USD" };
    }
  }
  const transacoes = [];
  const apostas = [];
  let descartadas = 0;
  const tipo = tipoDaLista(dica);
  let iBets = -1;
  for (let k = 0; k < linhas.length; k++) {
    if (linhas[k] === "DATE" && linhas[k + 1] === "GAME" && linhas[k + 2] === "CURRENCY" && linhas[k + 3] === "PROFIT") {
      iBets = k;
      break;
    }
  }
  if (iBets >= 0) {
    if (tipo === "DEPOSITO" || tipo === "SAQUE") throw new FalhaLeitura("nao_reconhecido", "Lista de apostas da Roobet na aba de depósitos/saques.");
  }
  if (iBets >= 0 && tipo !== "APOSTAS") avisos.push("Lista de apostas da Roobet lida fora da aba Bets: não foi lida.");
  else if (iBets >= 0) {
    let i = iBets + 4;
    if (linhas[i] === "DETAILS") i++;
    let n = 0;
    let soma = 0;
    const brutas = [];
    const restantes = [...dica.detalhes ?? []].filter((d) => d && Array.isArray(d.linha) && typeof d.texto === "string");
    let naoBate = 0;
    const pag = linhas.slice(i).find((l) => RE_PAGINA.test(l));
    while (i < linhas.length) {
      if (linhas[i] === "") {
        i++;
        continue;
      }
      if (RE_PAGINA.test(linhas[i])) break;
      if (!RE_DATA3.test(linhas[i])) {
        if (n === 0 && !linhas.slice(i, i + 5).some((l) => LUCRO.test(l) || RE_DATA3.test(l))) break;
        throw new FalhaLeitura("nao_reconhecido", "Linha da lista de apostas da Roobet fora do padrão.");
      }
      const jogo = linhas[i + 1] ?? "";
      const moeda = linhas[i + 2] ?? "";
      const v = LUCRO.exec(linhas[i + 3] ?? "");
      if (!jogo || RE_DATA3.test(jogo) || !RE_MOEDA.test(moeda) || !v) throw new FalhaLeitura("nao_reconhecido", "Linha da lista de apostas da Roobet fora do padrão.");
      const lucro = (v[1] ? -1 : 1) * centavos(numeroEn(v[2]));
      soma += lucro;
      const k = restantes.findIndex((d) => sem(d.linha[0] ?? "") === sem(linhas[i]) && d.linha.some((c) => LUCRO.test(c.trim()) && sem(c) === sem(linhas[i + 3])));
      let det = null;
      if (k >= 0) {
        det = lerDetalhe(restantes.splice(k, 1)[0].texto);
        if (!det || det.aposta <= 0 || Math.abs(centavos(det.retorno - det.aposta) - lucro) > 0.011) {
          det = null;
          naoBate++;
        }
      }
      brutas.push({ data: dataRoobet(linhas[i], op.fusoMinutos), jogo, lucro, det });
      n++;
      i += 4;
    }
    const validas = brutas.filter((b) => b.lucro !== 0 || b.det);
    const comLucro = validas.filter((b) => b.lucro !== 0);
    const antigos = new Map(comOrdem(comLucro.map((b) => `roobet:bet:${b.data.slice(0, 16)}:${fnv(b.jogo)}:${b.lucro.toFixed(2)}`)).map((id, k) => [comLucro[k], id]));
    let completas = 0;
    for (const b of validas) {
      const base2 = { descricao: `Roobet — ${b.jogo}`, odd: null, moeda: "USD", data: b.data, situacao: "ENCERRADA", dataDaAposta: true };
      const antigo = antigos.get(b);
      if (b.det) {
        completas++;
        const resultado = b.det.retorno === 0 ? "RED" : b.det.retorno > b.det.aposta ? "GREEN" : b.det.retorno === b.det.aposta ? "VOID" : "CASHOUT";
        apostas.push({ ...base2, idExterno: `roobet:betid:${b.det.id}`, valor: b.det.aposta, resultado, retorno: b.det.retorno, ...antigo ? { idAntigo: antigo } : {} });
      } else if (antigo) {
        apostas.push(b.lucro > 0 ? { ...base2, idExterno: antigo, valor: 0, resultado: "GREEN", retorno: b.lucro, semValorApostado: true } : { ...base2, idExterno: antigo, valor: -b.lucro, resultado: "RED", retorno: 0 });
      }
    }
    if (naoBate) avisos.push(`Roobet: ${naoBate} janela(s) de detalhes (i) não bate(m) com a linha (Payout − Bet Amount ≠ PROFIT), essas entraram pelo PROFIT.`);
    descartadas += brutas.length - validas.length;
    if (n) {
      const s = centavos(soma);
      const faltam = validas.length - completas;
      avisos.push(`Apostas da Roobet${pag ? ` (${pag})` : ""}: ${n} lida(s), resultado ${s < 0 ? "-" : "+"}US$ ${Math.abs(s).toFixed(2)} (pelo PROFIT); ${completas} com o valor apostado pelo (i)` + (faltam ? `; ${faltam} sem o (i) (já completas na extensão, ou o (i) não abriu): pelo PROFIT — ganhas sem o valor apostado, perdidas com o valor perdido.` : "."));
    }
  }
  let iCab = -1;
  for (let k = 0; k < linhas.length; k++) {
    if (linhas[k] === "DATE" && linhas[k + 1] === "CURRENCY" && linhas[k + 2] === "AMOUNT") {
      iCab = k;
      break;
    }
  }
  if (iCab >= 0) {
    let i = iCab + 3;
    if (linhas[i] === "DETAILS") i++;
    const brutas = [];
    while (i < linhas.length) {
      if (linhas[i] === "") {
        i++;
        continue;
      }
      if (RE_PAGINA.test(linhas[i])) break;
      const d = RE_DATA3.exec(linhas[i]);
      if (!d) {
        if (brutas.length === 0 && !linhas.slice(i, i + 4).some((l) => VALOR2.test(l) || RE_DATA3.test(l))) break;
        throw new FalhaLeitura("nao_reconhecido", "Linha da lista da Roobet fora do padrão.");
      }
      const moeda = linhas[i + 1] ?? "";
      const v = VALOR2.exec(linhas[i + 2] ?? "");
      if (!RE_MOEDA.test(moeda) || !v) throw new FalhaLeitura("nao_reconhecido", "Linha da lista da Roobet fora do padrão.");
      brutas.push({ data: dataRoobet(linhas[i], op.fusoMinutos), valor: centavos(numeroEn(v[1])) });
      i += 3;
      while (i < linhas.length && !RE_DATA3.test(linhas[i]) && !RE_PAGINA.test(linhas[i])) {
        if (linhas[i] !== "") throw new FalhaLeitura("nao_reconhecido", "Linha da lista da Roobet fora do padrão (texto em DETAILS).");
        i++;
      }
    }
    if (tipo === "APOSTAS" && brutas.length) throw new FalhaLeitura("nao_reconhecido", "Lista de depósitos/saques da Roobet na aba Bets.");
    if (brutas.length && !tipo) {
      avisos.push("A Roobet não diz na tela se a lista é de depósitos ou de saques: abra a aba pelo endereço de depósitos ou de saques para lê-la.");
    } else if (tipo === "DEPOSITO" || tipo === "SAQUE") {
      const validas = brutas.filter((b) => b.valor > 0);
      const ids = comOrdem(validas.map((b) => `roobet:${tipo}:${b.data.slice(0, 16)}:${b.valor.toFixed(2)}`));
      validas.forEach((b, k) => transacoes.push({ idExterno: ids[k], tipo, valor: b.valor, moeda: "USD", data: b.data, statusCasa: "CONCLUIDO" }));
      const recentes = tipo === "SAQUE" ? validas.filter((b) => op.agora.getTime() - Date.parse(b.data) <= 3 * 864e5) : [];
      if (recentes.length) {
        const quais = recentes.map((b) => `${new Date(Date.parse(b.data) + op.fusoMinutos * 6e4).toISOString().slice(8, 10)}/${new Date(Date.parse(b.data) + op.fusoMinutos * 6e4).toISOString().slice(5, 7)} US$ ${b.valor.toFixed(2)}`);
        avisos.push(`A lista de saques da Roobet não mostra a situação: confira se foi pago antes de confirmar (${quais.join(", ")}).`);
      }
    }
  }
  if (!saldo && iCab < 0 && iBets < 0) throw new FalhaLeitura("nao_reconhecido", "A página parece da Roobet, mas não achei o saldo nem a lista no formato conhecido.");
  if (!saldo) avisos.push("Não achei o saldo da Roobet nesta página.");
  return { leitor: "roobet", nomeCasa: "Roobet", saldo, transacoes, apostas, descartadas, avisos };
} };
var MESES3 = ["jan", "fev", "mar", "abr", "mai", "jun", "jul", "ago", "set", "out", "nov", "dez"];
var MESES_LONGOS = ["janeiro", "fevereiro", "março", "abril", "maio", "junho", "julho", "agosto", "setembro", "outubro", "novembro", "dezembro"];
var NUM = String.raw`\d{1,3}(?:[. ]\d{3})*,\d{2}|\d+,\d{2}`;
var RE_APOSTA = new RegExp(String.raw`^Aposta\s*\/\s*(Possível vitória|Ganhos)(?![A-Za-zÀ-ú])`, "i");
var RE_VALORES = new RegExp(String.raw`(Possível vitória|Ganhos)\s*USDC\s*(${NUM})\s*(?:»\s*)?USDC\s*(${NUM})`, "i");
var RE_ID = /^ID\s*(\d{5,12})$/;
var RE_DATA_APOSTA = /^(\d{1,2}) de ([a-zç]+) de (\d{4}) às (\d{1,2}):(\d{2})$/i;
var RE_SALDO = new RegExp(String.raw`^USDC\s*(${NUM})$`);
var RE_TRANSACAO = new RegExp(String.raw`([+\-−])?\s*USDC\s*(${NUM})\s+([A-Za-zÀ-ú][A-Za-zÀ-ú -]*?)\s+(\d{1,2}) de ([a-zç]{3,5})\.? de (\d{4}),?(?:\s+às)?\s+(\d{1,2}):(\d{2})`, "gi");
var ABERTA = /^(Aberto|Aberta|Ativo|Ativa|Pendente|Em andamento)$/i;
var ENCERRADA = /^(Perdido|Perdida|Perdeu|Ganho|Ganha|Ganhou|Vencido|Vencida|Venceu|Vitória|Reembolso|Reembolsado|Reembolsada|Devolvido|Devolvida|Anulado|Anulada|Cancelado|Cancelada|Vendido|Vendida|Cashout|Liquidado|Liquidada|Calculado|Calculada)$/i;
var T_OK = /^(Bem-sucedido|Bem-sucedida|Sucesso|Concluído|Concluída|Pago|Paga|Aprovado|Aprovada)$/i;
var T_PENDENTE = /^(Pendente|Em processamento|Processando|Aguardando|Em análise)$/i;
var T_DESCARTA = /^(Cancelado|Cancelada|Recusado|Recusada|Rejeitado|Rejeitada|Falhou|Falha|Malsucedido|Malsucedida|Expirado|Expirada)$/i;
function numeroPt(s) {
  if (!new RegExp(`^(${NUM})$`).test(s)) throw new FalhaLeitura("nao_reconhecido", "Valor da 1win fora do padrão.");
  return Number(s.replace(/[. ]/g, "").replace(",", "."));
}
function mesDe(txt2) {
  const t = txt2.toLowerCase().replace(/\.$/, "");
  const longo = MESES_LONGOS.indexOf(t);
  if (longo >= 0) return longo + 1;
  const curto = MESES3.indexOf(t.slice(0, 3));
  if (curto >= 0 && (t.length === 3 || MESES_LONGOS[curto].startsWith(t))) return curto + 1;
  throw new FalhaLeitura("nao_reconhecido", `Mês desconhecido na 1win ("${txt2}").`);
}
function situacaoDaLinha(l) {
  const w = l.split("•")[0].trim();
  if (ABERTA.test(w)) return "ABERTA";
  if (ENCERRADA.test(w)) return "ENCERRADA";
  return null;
}
function lerApostas(linhas, op, avisos) {
  const iAp = [];
  const ids = [];
  const datas = [];
  const iniCartoes = linhas.findIndex((l) => situacaoDaLinha(l) !== null || RE_DATA_APOSTA.test(l));
  linhas.forEach((l, i) => {
    if (RE_APOSTA.test(l)) iAp.push(i);
    const id = i > iniCartoes && iniCartoes >= 0 ? RE_ID.exec(l) : null;
    if (id) ids.push(id[1]);
    const d = RE_DATA_APOSTA.exec(l);
    if (d) datas.push(isoLocal(+d[3], mesDe(d[2]), +d[1], +d[4], +d[5], op.fusoMinutos));
  });
  if (!iAp.length) {
    if (ids.length) throw new FalhaLeitura("nao_reconhecido", `A 1win mostra ${ids.length} ID(s) de aposta, mas não reconheci os cartões.`);
    return [];
  }
  const semId = ids.length === 0;
  if (!semId && ids.length !== iAp.length || datas.length !== iAp.length) throw new FalhaLeitura("nao_reconhecido", `Cartões de aposta da 1win incompletos (${iAp.length} "Aposta /", ${ids.length} IDs, ${datas.length} datas).`);
  const porId = /* @__PURE__ */ new Map();
  const textos = [];
  iAp.forEach((ini, k) => {
    let s = ini - 1;
    while (s > (k ? iAp[k - 1] : -1) && s >= ini - 8 && situacaoDaLinha(linhas[s]) === null) s--;
    const meio = linhas.slice(Math.max(s + 1, ini - 6), ini).filter((l) => l !== "" && !RE_ID.test(l) && !RE_DATA_APOSTA.test(l));
    const valorTxt = RE_VALORES.exec(linhas.slice(ini, ini + 5).join(" "))?.[2] ?? "";
    textos.push({ evento: meio.join(" · "), chave: `1win:bet:c:${fnv([datas[k], ...meio, valorTxt].join("|"))}` });
  });
  const chaves = semId ? comOrdem(textos.map((t) => t.chave)) : [];
  iAp.forEach((ini, k) => {
    const trecho2 = linhas.slice(ini, ini + 5).join(" ");
    const v = RE_VALORES.exec(trecho2);
    if (!v) throw new FalhaLeitura("nao_reconhecido", `Valores de uma aposta da 1win fora do padrão (cartão ${k + 1}).`);
    const valor = centavos(numeroPt(v[2]));
    const segundo = centavos(numeroPt(v[3]));
    if (!(valor > 0)) throw new FalhaLeitura("nao_reconhecido", `Aposta da 1win com valor zero (cartão ${k + 1}).`);
    const aberta = /^Possível/i.test(v[1]);
    let sit = null;
    for (let j = ini - 1; j > (k ? iAp[k - 1] : -1) && j >= ini - 8; j--) if (sit = situacaoDaLinha(linhas[j])) break;
    if (sit && sit === "ABERTA" !== aberta) throw new FalhaLeitura("nao_reconhecido", `Situação e valores não combinam numa aposta da 1win (cartão ${k + 1}).`);
    if (!sit) avisos.push(`Aposta ${k + 1} da 1win sem a palavra de situação: usei "${aberta ? "Possível vitória" : "Ganhos"}".`);
    const id = semId ? chaves[k] : ids[k];
    const base2 = { idExterno: semId ? id : `1win:bet:${id}`, descricao: semId ? textos[k].evento.slice(0, 300) || `1win — aposta de ${datas[k].slice(0, 10)}` : `1win — ID ${id}`, valor, moeda: "USD", data: datas[k], dataDaAposta: true };
    const aposta = aberta ? { ...base2, odd: Math.round(segundo / valor * 1e3) / 1e3, situacao: "ABERTA" } : { ...base2, odd: segundo > valor ? Math.round(segundo / valor * 1e3) / 1e3 : null, situacao: "ENCERRADA", resultado: segundo === 0 ? "RED" : segundo > valor ? "GREEN" : segundo === valor ? "VOID" : "CASHOUT", retorno: segundo };
    const antes = porId.get(id);
    if (antes && (antes.valor !== aposta.valor || antes.situacao !== aposta.situacao || antes.odd !== aposta.odd || antes.retorno !== aposta.retorno)) throw new FalhaLeitura("nao_reconhecido", `O ID ${id} aparece duas vezes com valores diferentes na 1win.`);
    porId.set(id, aposta);
  });
  return [...porId.values()];
}
function lerTransacoes(texto, op) {
  const brutas = [];
  let descartadas = 0;
  for (const m of texto.matchAll(RE_TRANSACAO)) {
    const [, sinal, num3, statusBruto, dd, mes, aaaa, hh, mi] = m;
    const status = statusBruto.trim();
    if (!sinal) {
      if (T_OK.test(status) || T_PENDENTE.test(status) || T_DESCARTA.test(status)) throw new FalhaLeitura("nao_reconhecido", "Transação da 1win sem sinal (+/−): não sei se é depósito ou saque.");
      continue;
    }
    if (T_DESCARTA.test(status)) {
      descartadas++;
      continue;
    }
    if (!T_OK.test(status) && !T_PENDENTE.test(status)) throw new FalhaLeitura("nao_reconhecido", `Situação de transação desconhecida na 1win ("${status}").`);
    const valor = centavos(numeroPt(num3));
    if (!(valor > 0)) {
      descartadas++;
      continue;
    }
    const tipo = sinal === "+" ? "DEPOSITO" : "SAQUE";
    const mm = mesDe(mes);
    const iso = isoLocal(+aaaa, mm, +dd, +hh, +mi, op.fusoMinutos);
    const chave = `1win:${tipo}:${aaaa}-${String(mm).padStart(2, "0")}-${dd.padStart(2, "0")}T${hh.padStart(2, "0")}:${mi}:${valor.toFixed(2)}`;
    brutas.push({ chave, tipo, valor, iso, status: T_OK.test(status) ? "CONCLUIDO" : "PENDENTE" });
  }
  const ids = comOrdem(brutas.map((b) => b.chave));
  return { transacoes: brutas.map((b, k) => ({ idExterno: ids[k], tipo: b.tipo, valor: b.valor, moeda: "USD", data: b.iso, statusCasa: b.status })), descartadas };
}
function juntarRotulos(linhas) {
  const out = [];
  for (let i = 0; i < linhas.length; i++) {
    if (/^Aposta\s*\/$/.test(linhas[i]) && /^(Possível vitória|Ganhos)/i.test(linhas[i + 1] ?? "")) out.push(`${linhas[i]} ${linhas[++i]}`);
    else if (linhas[i] === "Aposta" && linhas[i + 1] === "/" && /^(Possível vitória|Ganhos)$/i.test(linhas[i + 2] ?? "")) out.push(`Aposta / ${linhas[i + 2]}`), i += 2;
    else out.push(linhas[i]);
  }
  return out;
}
var umWin = { id: "1win", nome: "1win", detectar(brutas, dica = {}) {
  const linhas = juntarRotulos(brutas);
  if (linhas.some((l) => RE_APOSTA.test(l))) return true;
  if (!linhas.some((l) => /^Histórico de apostas$/i.test(l))) return false;
  const transacoes = linhas.some((l) => /^Histórico de transações$/i.test(l));
  const usdc = linhas.some((l) => /\bUSDC\b/.test(l));
  if (!transacoes && !usdc) return false;
  const marca = linhas.some((l) => /\b1win\b/i.test(l)) || /\b1win\b/i.test(dica.titulo ?? "") || /(^|\.)1win\./i.test(dica.host ?? "");
  return marca || transacoes && usdc;
}, ler(brutas, op) {
  const linhas = juntarRotulos(brutas);
  const cartoes = linhas.flatMap((l, i) => RE_APOSTA.test(l) ? linhas.slice(i, i + 5).join(" ") : []);
  if (cartoes.some((l) => /R\$|BRL/.test(l)) || cartoes.length && !cartoes.some((l) => /USDC/.test(l))) throw new FalhaLeitura("moeda_nao_suportada", "A 1win mostra outra moeda (o leitor só lê USDC).");
  const avisos = [];
  let saldo = null;
  const fimTopo = linhas.findIndex((l) => RE_APOSTA.test(l));
  for (let i = 0; i < (fimTopo < 0 ? linhas.length : fimTopo) && !saldo; i++) {
    const m = RE_SALDO.exec(linhas[i]) ?? (linhas[i] === "USDC" ? new RegExp(`^(${NUM})$`).exec(linhas[i + 1] ?? "") : null);
    if (m) saldo = { valor: centavos(numeroPt(m[1])), moeda: "USD" };
  }
  if (!saldo) avisos.push('Não achei o saldo da 1win ("USDC 0,00" no topo): saldo não lido.');
  const apostas = lerApostas(linhas, op, avisos);
  const { transacoes, descartadas } = lerTransacoes(linhas.join("\n"), op);
  if (!saldo && !apostas.length && !transacoes.length && !descartadas) throw new FalhaLeitura("nao_reconhecido", "A página parece da 1win, mas não achei saldo, apostas nem transações no formato conhecido.");
  return { leitor: "1win", nomeCasa: "1win", saldo, transacoes, apostas, descartadas, avisos };
} };
var NUM_BR2 = /^(\d{1,3}(?:\.\d{3})*|\d+),(\d{2})$/;
var MESES4 = { jan: 1, fev: 2, mar: 3, abr: 4, mai: 5, jun: 6, jul: 7, ago: 8, set: 9, out: 10, nov: 11, dez: 12 };
var ehSiteP2P = (host) => /(^|\.)p2p\.me$/i.test(host);
function reais(l) {
  const m = /^R\$\s?(.+)$/.exec(l);
  const n = m ? NUM_BR2.exec(m[1].trim()) : null;
  return n ? centavos(Number(`${n[1].replace(/\./g, "")}.${n[2]}`)) : null;
}
var p2p = { id: "p2p", nome: "P2P", detectar(linhas, dica = {}) {
  return ehSiteP2P(dica.host ?? "") || linhas.some((l) => /\| P2P\.me$|^P2P\.me - /.test(l));
}, ler(linhas, op) {
  const avisos = [];
  let descartadas = 0;
  let saldo = null;
  const iS = linhas.indexOf("Saldo disponível");
  if (iS >= 0) {
    let j = iS + 1;
    while (j < linhas.length && linhas[j] === "") j++;
    const m = /^\$\s?([\d.,]+)$/.exec(linhas[j] ?? "");
    if (!m) throw new FalhaLeitura("nao_reconhecido", 'P2P: "Saldo disponível" sem o valor em $ na linha seguinte.');
    saldo = { valor: centavos(numeroEn(m[1])), moeda: "USD" };
  }
  const transacoes = [];
  const inicios = linhas.flatMap((l, i) => l === "Comprar USDC" || l === "Vender USDC" ? [i] : []);
  const fimLista = linhas.indexOf("Perguntas Frequentes");
  for (let k = 0; k < inicios.length; k++) {
    const ini = inicios[k];
    const fim = Math.min(inicios[k + 1] ?? linhas.length, fimLista > ini ? fimLista : linhas.length);
    const bloco = linhas.slice(ini + 1, fim).filter((l) => l !== "");
    const compra = linhas[ini] === "Comprar USDC";
    const id = bloco.map((l) => /^ID:\s?(\d+)$/.exec(l)?.[1]).find(Boolean);
    if (!id) continue;
    const pronto = (l) => /^Comprovante pronto$/i.test(l);
    const situacao = bloco.find((l) => !pronto(l)) ?? "";
    const dia = bloco.map((l) => /^(\d{1,2}) ([a-zç]{3})\.? (\d{4})$/i.exec(l)).find(Boolean);
    const usdc = bloco.map((l) => /^([+-])\s?([\d.,]+) USDC$/.exec(l)).find(Boolean);
    const brl3 = bloco.map(reais).find((v) => v != null);
    const diaPassou = !!dia && (op.agora ?? /* @__PURE__ */ new Date()).getTime() >= Date.parse(isoLocal(Number(dia[3]), MESES4[dia[2].toLowerCase()] ?? 12, Number(dia[1]), 0, 0, op.fusoMinutos)) + 24 * 36e5;
    const soComprovante = diaPassou && !compra && pronto(bloco[0] ?? "") && /^\d{1,2} [a-zç]{3}\.? \d{4}$/i.test(bloco[1] ?? "");
    if (!soComprovante && !/^Conclu[íi]da/i.test(situacao)) {
      descartadas++;
      avisos.push(`P2P: ordem ${id} "${situacao.slice(0, 30)}" (não concluída) ficou de fora.`);
      continue;
    }
    const mes = dia ? MESES4[dia[2].toLowerCase()] : void 0;
    if (!dia || !mes || !usdc || brl3 == null) throw new FalhaLeitura("nao_reconhecido", `P2P: ordem ${id} fora do padrão (dia, USDC ou R$).`);
    if (usdc[1] === "+" !== compra) throw new FalhaLeitura("nao_reconhecido", `P2P: ordem ${id} com o sinal do USDC trocado.`);
    const valor = centavos(numeroEn(usdc[2]));
    if (!(valor > 0) || !(brl3 > 0)) {
      descartadas++;
      continue;
    }
    transacoes.push({ idExterno: `p2p:${compra ? "COMPRA" : "VENDA"}:${id}`, tipo: compra ? "DEPOSITO" : "SAQUE", valor, moeda: "USD", data: isoLocal(Number(dia[3]), mes, Number(dia[1]), 0, 0, op.fusoMinutos), semHora: true, statusCasa: "CONCLUIDO", valorBrl: brl3 });
  }
  if (!saldo && !transacoes.length && !descartadas && !linhas.includes("Transações")) throw new FalhaLeitura("nao_reconhecido", 'P2P: sem "Saldo disponível" e sem a lista de transações nesta página.');
  return { leitor: "p2p", nomeCasa: "P2P", saldo, transacoes, apostas: [], descartadas, avisos };
} };
var sem2 = (s) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
function parteDoJogo(n) {
  const m = /\b([1-4])\s*(?:º|o|°|ª|a)?\s*(?:no\s+)?(tempo|periodo|quarto|set|half|period|quarter)\b/.exec(n) ?? /\b(primeiro|segundo)\s+(tempo|periodo|quarto)\b/.exec(n);
  if (!m) return "";
  const num3 = m[1] === "primeiro" ? "1" : m[1] === "segundo" ? "2" : m[1];
  const qual = /quart/.test(m[2]) ? "quarto" : m[2] === "set" ? "set" : "tempo";
  return ` ${num3}º ${qual}`;
}
function ladoDoJogo(n) {
  if (/\btime da casa\b|\bmandante\b|\bhome team\b/.test(n)) return " Time da Casa";
  if (/\btime (visitante|de fora)\b|\bvisitante\b|\baway team\b/.test(n)) return " Time Visitante";
  return "";
}
var ASSUNTOS = [[/escanteio|corner/, "escanteios"], [/cartao|cartoes|\bcards?\b|booking/, "cartões"], [/ponto|\bpoints?\b/, "pontos"], [/\bgo(l|ls|al|als)\b/, "gols"], [/chute|finaliza|\bshots?\b/, "chutes"], [/\bfaltas?\b|\bfouls?\b/, "faltas"], [/impedimento|offsides?/, "impedimentos"]];
function tipoCurto(tipoPagina) {
  const bruto = (tipoPagina ?? "").replace(/\s+/g, " ").trim();
  if (!bruto) return null;
  const n = sem2(bruto);
  const assunto = ASSUNTOS.find(([re]) => re.test(n))?.[1] ?? null;
  const parte = parteDoJogo(n) + ladoDoJogo(n);
  const asi = /\basiatic[oa]s?\b/.test(n) ? " Asiático" : "";
  if (/handicap|\bhcp\b|spread/.test(n)) return `Handicap${asi}${assunto ? ` de ${assunto}` : ""}${parte}`;
  if (assunto) return `${assunto[0].toUpperCase()}${assunto.slice(1)}${asi}${parte}`;
  const limpo = bruto.replace(/mais\s*\/\s*menos(\s+asi[aá]tico)?(\s+em)?/gi, "").replace(/\s*-\s*/g, " ").replace(/\s+/g, " ").trim();
  if (!limpo) return parte ? `Total${parte}` : null;
  return `${limpo[0].toUpperCase()}${limpo.slice(1)}`;
}
function esporteDoTexto(...textos) {
  const n = sem2(textos.filter(Boolean).join(" | "));
  if (!n.trim()) return null;
  if (/\b(nba|wnba|ncaab|euroleague|euroliga|nbb|basquete|basketball)\b|handicap de pontos|total de pontos|\bquarto\b/.test(n)) return "Basquete";
  if (/\b(nfl|ncaaf|futebol americano|american football|touchdown)\b/.test(n)) return "Futebol Americano";
  if (/\b(nhl|khl|hoquei|hockey)\b/.test(n)) return "Hóquei no Gelo";
  if (/\b(mlb|beisebol|baseball|innings?)\b/.test(n)) return "Beisebol";
  if (/tenis de mesa|table tennis/.test(n)) return "Tênis de Mesa";
  if (/\b(atp|wta|itf|tenis|tennis)\b/.test(n)) return "Tênis";
  if (/\b(volei|volleyball)\b/.test(n)) return "Vôlei";
  if (/\b(ufc|mma)\b/.test(n)) return "MMA";
  if (/escanteio|cartao|cartoes|\bgols?\b|futebol|soccer/.test(n)) return "Futebol";
  return null;
}
var RE_SALDO2 = /^R\$\s?(\d{1,3}(?:\.\d{3})*|\d+),(\d{2})$/;
var RE_APOSTA2 = /^Aposta R\$\s?(\d{1,3}(?:\.\d{3})*|\d+),(\d{2})$/;
var RE_RETORNO = /^Retorno R\$\s?(\d{1,3}(?:\.\d{3})*|\d+),(\d{2})$/;
var RE_TIPO2 = /^(Simples|Múltipla|Multipla|Sistema)(\s*·\s*\d+)?$/i;
var TIPOS_CARTAO = String.raw`Simples|Múltipla|Multipla|Sistema|Dupla|Tripla|Qu[aá]drupla|Criar Aposta(?:\s*\+)?(?:\s*\(\d+\))?`;
var RE_RESOLVIDA = new RegExp(String.raw`^R\$\s?(\d{1,3}(?:\.\d{3})*|\d+),(\d{2})\s+(${TIPOS_CARTAO})(\s*·\s*\d+|\s+de\s+\d+)?$`, "i");
var RE_ETIQUETA = /^pago antecipado$/i;
var ehEtiquetaCA = (linha, j, i) => j === i + 1 && linha === "CA";
var RE_CABECA_QUALQUER = new RegExp(String.raw`^R\$\s?(\d{1,3}(?:\.\d{3})*|\d+),(\d{2})\s+(${TIPOS_CARTAO})\b`, "i");
var selecaoResolvida = (linhas) => linhas.join(" / ").replace(/\s+,/g, ",");
var descricaoCurta = (s) => s.length <= 300 ? s : `${s.slice(0, 299).trimEnd()}…`;
var SITUACAO = { ganha: "GREEN", ganhou: "GREEN", perdida: "RED", perdeu: "RED", devolvida: "VOID", anulada: "VOID", reembolsada: "VOID", cancelada: "VOID" };
var RE_NAO_FINAL = /^(em aberto|aberta|pendente)$/i;
var brl = (m) => centavos(Number(`${m[1].replace(/\./g, "")}.${m[2]}`));
var NUM2 = String.raw`(\d{1,3}(?:\.\d{3})*|\d+),(\d{2})`;
var RE_CODIGO = /^([A-Z0-9]{6,12})\s*·\s*(\d{2})\/(\d{2})\/(\d{2}),?\s+(\d{1,2}):(\d{2})$/;
var RE_SO_CODIGO = /^[A-Z0-9]{6,12}$/;
var RE_FEITA2 = /^(\d{2})\/(\d{2})\/(\d{2}),?\s+(\d{1,2}):(\d{2})$/;
var RE_CABECA_JUNTA = new RegExp(String.raw`^R\$\s?${NUM2}\s+(Simples|Múltipla|Multipla|Sistema)\b`, "i");
var RE_SO_VALOR = new RegExp(String.raw`^R\$\s?${NUM2}$`);
var RE_SO_TIPO = /^(Simples|Múltipla|Multipla|Sistema)\b/i;
var RE_DATA_JOGO = /^(\d{2})\/(\d{2})(?:\/\d{2,4})?,?\s+(\d{1,2}):(\d{2})$/;
var RE_PLACAR_SO = /^\d{1,3}(?:\s*[-x:]\s*\d{1,3})?$/i;
var RE_ODD_SO2 = /^\d+(?:[.,]\d+)?$/;
var RE_VALOR_APOSTA = new RegExp(String.raw`Aposta\s*R\$\s?${NUM2}`, "i");
var RE_VALOR_RETORNO = new RegExp(String.raw`Retornos?(?:\s+(?:Potencia(?:is|l)|Total))?\s*R\$\s?${NUM2}`, "i");
var RE_VALOR_OBTIDO = new RegExp(String.raw`Retorno\s+Obtido\s*R\$\s?${NUM2}`, "i");
var RE_TIME_PLACAR = /^(.+?)\s+(\d{1,3})$/;
var numero = (t) => Number(t.replace(",", "."));
var mesmaOdd = (t, odd2) => odd2 != null && Math.abs(numero(t) - odd2) < 1e-9;
var oddMostrada = (retorno, valor) => valor > 0 && retorno > 0 ? Number((retorno / valor).toFixed(2)) : null;
var MARCA_DETALHES = "===== detalhes das resolvidas (abertos pela extensão) =====";
var RE_TX = /^\d{1,2}:\d{2}\s*·\s*(Aposta|Prêmio do bilhete|Devolução do bilhete|Correção do bilhete)\s+([A-Z0-9]{6,12})\b/;
var RE_TX_VALOR = new RegExp(String.raw`^([+-])\s?R\$\s?${NUM2}$`);
function bilhetesTransacoes(cheias) {
  if (!cheias.some((l) => /^TRANSAÇÕES$/i.test(l))) return [];
  const por = /* @__PURE__ */ new Map();
  for (let i = 0; i + 1 < cheias.length; i++) {
    const m = RE_TX.exec(cheias[i]);
    const v = m ? RE_TX_VALOR.exec(cheias[i + 1]) : null;
    if (!m || !v) continue;
    const b = por.get(m[2]) ?? por.set(m[2], { aposta: 0, retorno: 0, temAposta: false }).get(m[2]);
    const valor = brl(Object.assign([v[0], v[2], v[3]], { index: 0, input: v[0] })) * (v[1] === "-" ? -1 : 1);
    if (m[1] === "Aposta") b.aposta = centavos(b.aposta - valor), b.temAposta = true;
    else b.retorno = centavos(b.retorno + valor);
  }
  return [...por].filter(([, b]) => b.temAposta).map(([codigo, b]) => ({ codigo, aposta: b.aposta, retorno: b.retorno }));
}
function cartoesCompletos(cheias, fusoMinutos) {
  const cartoes = [];
  const linhas = [];
  const cabecas = /* @__PURE__ */ new Set();
  let incompletos = 0;
  let fimAnterior = -1;
  for (let k = 0; k < cheias.length; k++) {
    let mc = RE_CODIGO.exec(cheias[k]);
    let separado = false;
    if (!mc && RE_SO_CODIGO.test(cheias[k])) {
      const mf = RE_FEITA2.exec(cheias[k + 1] ?? "");
      if (mf) {
        mc = Object.assign([cheias[k], cheias[k], mf[1], mf[2], mf[3], mf[4], mf[5]], { index: 0, input: cheias[k] });
        separado = true;
      }
    }
    if (!mc) continue;
    let ini = -1;
    for (let i = k - 1; i > fimAnterior && i >= k - 25; i--) {
      if (RE_CABECA_JUNTA.test(cheias[i]) || RE_SO_VALOR.test(cheias[i]) && RE_SO_TIPO.test(cheias[i + 1] ?? "")) {
        ini = i;
        break;
      }
    }
    fimAnterior = separado ? k + 1 : k;
    if (ini < 0) {
      incompletos++;
      continue;
    }
    const junta = RE_CABECA_JUNTA.test(cheias[ini]);
    const cabeca = junta ? cheias[ini] : `${cheias[ini]} ${cheias[ini + 1]}`;
    if (!/\bSimples\b/i.test(cabeca)) continue;
    let corpo = cheias.slice(ini + (junta ? 1 : 2), k);
    let sitCab = (/·\s*([^·]+?)\s*$/.exec(cabeca)?.[1] ?? "").toLowerCase();
    const sitLinha = (corpo[0] ?? "").toLowerCase();
    if (!sitCab && (sitLinha in SITUACAO || RE_NAO_FINAL.test(sitLinha))) {
      sitCab = sitLinha;
      corpo = corpo.slice(1);
    }
    if (!sitCab) {
      const iSit = corpo.findIndex((l) => l.toLowerCase() in SITUACAO);
      if (iSit >= 0) {
        sitCab = corpo[iSit].toLowerCase();
        corpo = corpo.filter((_, n) => n !== iSit);
      }
    }
    const resultado = SITUACAO[sitCab];
    if (sitCab && !resultado && !RE_NAO_FINAL.test(sitCab)) {
      incompletos++;
      continue;
    }
    const iAposta = corpo.findIndex((l) => /^Aposta\b/i.test(l));
    const fim = corpo.slice(Math.max(iAposta, 0)).join("\n");
    const ma = RE_VALOR_APOSTA.exec(fim);
    const mr = RE_VALOR_RETORNO.exec(fim);
    const mo = /Odd\s*(\d+(?:[.,]\d+)?)/i.exec(fim);
    const odd2 = mo ? numero(mo[1]) : null;
    let antes = iAposta >= 0 ? corpo.slice(0, iAposta) : corpo;
    const nomeTime = (l) => !!l && !l.includes("·") && !RE_PLACAR_SO.test(l) && !RE_DATA_JOGO.test(l) && new RegExp("\\p{L}", "u").test(l);
    for (let n = 1; n + 2 < antes.length; n++) {
      if (nomeTime(antes[n]) && /^\d{1,3}$/.test(antes[n + 1]) && nomeTime(antes[n + 2]) && /^\d{1,3}$/.test(antes[n + 3] ?? "")) {
        antes = [...antes.slice(0, n), `${antes[n]} x ${antes[n + 2]}`, ...antes.slice(n + 4)];
        break;
      }
      if (nomeTime(antes[n]) && /^\d{1,3}\s*[-x:]\s*\d{1,3}$/i.test(antes[n + 1]) && nomeTime(antes[n + 2])) {
        antes = [...antes.slice(0, n), `${antes[n]} x ${antes[n + 2]}`, ...antes.slice(n + 3)];
        break;
      }
      if (nomeTime(antes[n]) && nomeTime(antes[n + 1]) && /^\d{1,3}$/.test(antes[n + 2]) && /^\d{1,3}$/.test(antes[n + 3] ?? "") && RE_DATA_JOGO.test(antes[n + 4] ?? "")) {
        antes = [...antes.slice(0, n), `${antes[n]} x ${antes[n + 1]}`, ...antes.slice(n + 4)];
        break;
      }
    }
    antes = antes.map((l) => {
      const p = new RegExp("^(.*\\p{L}.*?)\\s+\\d{1,3}\\s*[-x:]\\s*\\d{1,3}\\s+(.*\\p{L}.*)$", "u").exec(l);
      return p && !l.includes("·") ? `${p[1]} x ${p[2]}` : l;
    });
    const meio = antes.filter((l) => !(RE_ODD_SO2.test(l) && mesmaOdd(l, odd2)));
    const iData = meio.findIndex((l) => RE_DATA_JOGO.test(l));
    let iJogo = meio.findIndex((l) => /\sx\s/i.test(l));
    const timePlacar = (n) => n > 0 && n < meio.length && n !== iData && !meio[n].includes("·") && RE_TIME_PLACAR.test(meio[n]);
    const emDuas = iJogo < 0 ? meio.findIndex((_, n) => timePlacar(n) && timePlacar(n + 1)) : -1;
    const jogoLinha = emDuas > 0 ? `${RE_TIME_PLACAR.exec(meio[emDuas])[1]} x ${RE_TIME_PLACAR.exec(meio[emDuas + 1])[1]}` : meio[iJogo] ?? "";
    if (emDuas > 0) iJogo = emDuas;
    const iTipo = meio.findIndex((l, n) => n > 0 && n !== iData && n !== iJogo && !(emDuas > 0 && n === emDuas + 1) && l.includes("·"));
    const mob = RE_VALOR_OBTIDO.exec(fim);
    const retornoPossivel = mr && brl(mr) > 0 ? brl(mr) : resultado === "GREEN" && mob && brl(mob) > 0 ? brl(mob) : ma && odd2 ? centavos(brl(ma) * odd2) : null;
    if (iAposta < 0 || !ma || retornoPossivel == null || iData <= 0 || iJogo <= 0 || iTipo <= 0) {
      incompletos++;
      continue;
    }
    let selecao = meio[0];
    const dupla = /^(.+?)\s{2,}(\d+(?:[.,]\d+)?)$/.exec(selecao);
    const colada = /^(.*\d.*?)\s+(\d+(?:[.,]\d+)?)$/.exec(selecao);
    if (dupla && (odd2 == null || mesmaOdd(dupla[2], odd2))) selecao = dupla[1];
    else if (colada && mesmaOdd(colada[2], odd2)) selecao = colada[1];
    else if (mo && /^\d+\.\d{2,3}$/.test(mo[1]) && selecao.endsWith(mo[1]) && /\S/.test(selecao.slice(0, -mo[1].length))) selecao = selecao.slice(0, -mo[1].length);
    selecao = selecao.trim();
    const [tipo, ...resto] = meio[iTipo].split("·").map((x) => x.trim());
    const times = jogoLinha.split(/\s+x\s+/i).map((x) => x.trim());
    if (!selecao || !tipo || times.length !== 2 || !times[0] || !times[1]) {
      incompletos++;
      continue;
    }
    const md = RE_DATA_JOGO.exec(meio[iData]);
    const anoFeita = 2e3 + +mc[4];
    const anoJogo = +md[2] < +mc[3] - 6 ? anoFeita + 1 : anoFeita;
    let inicio;
    let feitaEm;
    try {
      inicio = isoLocal(anoJogo, +md[2], +md[1], +md[3], +md[4], fusoMinutos);
      feitaEm = isoLocal(anoFeita, +mc[3], +mc[2], +mc[5], +mc[6], fusoMinutos);
    } catch {
      incompletos++;
      continue;
    }
    cabecas.add(ini);
    if (cartoes.some((c) => c.codigo === mc[1])) continue;
    const obtido = !resultado ? void 0 : mob ? brl(mob) : resultado === "GREEN" ? retornoPossivel : resultado === "RED" ? 0 : brl(ma);
    linhas.push(ini);
    cartoes.push({ codigo: mc[1], selecao, tipo, liga: resto.join(" · ") || null, times: [times[0], times[1]], inicio, feitaEm, valor: brl(ma), odd: odd2, retorno: retornoPossivel, ...resultado && obtido != null ? { resultado, obtido } : {} });
  }
  return { cartoes, incompletos, cabecas, linhas };
}
var INFORMADOS_ATE = Date.parse("2026-12-10T03:00:00Z");
var INFORMADOS = [{ codigo: "AYTJP4LN", selecao: "Mais de 4.5", tipo: "Mais/Menos Asiático - Escanteios no 1º Período", liga: "Primera A", times: ["Independiente Medellin", "Atletico Nacional Medellin"], jogo: [6, 12, 20, 30], feita: [6, 12, 19, 53], valor: 175, odd: 2 }, { codigo: "KAK985VY", selecao: "Los Angeles Clippers +8.0", tipo: "Handicap de Pontos", liga: "NBA", times: ["Minnesota Timberwolves", "Los Angeles Clippers"], jogo: [6, 12, 21, 0], feita: [6, 12, 19, 56], valor: 275, odd: 1.87 }, { codigo: "EJEPGDJJ", selecao: "Mais de 2.5", tipo: "Gols Mais/Menos", liga: "Primera A", times: ["Independiente Medellin", "Atletico Nacional Medellin"], jogo: [6, 12, 20, 30], feita: [6, 12, 19, 57], valor: 75, odd: 1.95 }, { codigo: "MKZTBZKU", selecao: "Menos de 4.5", tipo: "Mais/Menos em Escanteios - 1º Tempo", liga: "Major League Soccer", times: ["Vancouver Whitecaps", "SJ Earthquakes"], jogo: [6, 12, 20, 30], feita: [6, 12, 19, 58], valor: 75, odd: 2.25 }, { codigo: "Z3CJGDKK", selecao: "Atromitos FC Athens -0.5", tipo: "Handicap de Escanteios", liga: "Super League", times: ["Panaitolikos FC", "Atromitos FC Athens"], jogo: [7, 12, 14, 0], feita: [6, 12, 19, 59], valor: 125, odd: 2 }];
function cartoesInformados(resolvidas, lidos, agora) {
  if (agora.getTime() >= INFORMADOS_ATE) return [];
  const out = [];
  for (const r of resolvidas) {
    const inf = INFORMADOS.find((c) => c.selecao === r.selecao && c.valor === r.valor);
    if (!inf || lidos.some((c) => c.codigo === inf.codigo)) continue;
    if (resolvidas.filter((x) => x.selecao === r.selecao && x.valor === r.valor).length !== 1) continue;
    const retorno = centavos(inf.valor * inf.odd);
    const obtido = r.resultado === "GREEN" ? retorno : r.resultado === "VOID" ? inf.valor : 0;
    out.push({ codigo: inf.codigo, selecao: inf.selecao, tipo: inf.tipo, liga: inf.liga, times: inf.times, inicio: isoLocal(2026, inf.jogo[1], inf.jogo[0], inf.jogo[2], inf.jogo[3], -180), feitaEm: isoLocal(2026, inf.feita[1], inf.feita[0], inf.feita[2], inf.feita[3], -180), valor: inf.valor, odd: inf.odd, retorno, resultado: r.resultado, obtido });
  }
  return out;
}
var MAX_ABA_INTEIRA = 9;
function abertasDaAba(aba, cheias, lidos, linhasLidos, completas, brutas, chave) {
  if (aba !== "Em Aberto") return void 0;
  const ini = cheias.findIndex((l, i) => l === "MINHAS APOSTAS" && cheias[i + 1] === "Em Aberto" && cheias[i + 2] === "Resolvidas");
  if (ini < 0) return void 0;
  const fimRel = cheias.slice(ini + 3).indexOf("MINHAS APOSTAS");
  const fim = fimRel < 0 ? cheias.length : ini + 3 + fimRel;
  let cabecas = 0;
  for (let i = ini + 3; i < fim; i++) if (RE_CABECA_JUNTA.test(cheias[i]) || RE_CABECA_QUALQUER.test(cheias[i]) || RE_SO_VALOR.test(cheias[i]) && RE_SO_TIPO.test(cheias[i + 1] ?? "")) cabecas++;
  const doBloco = lidos.map((c, k) => ({ c, k })).filter(({ k }) => linhasLidos[k] > ini && linhasLidos[k] < fim);
  if (cabecas < 1 || cabecas > MAX_ABA_INTEIRA || doBloco.length !== cabecas || doBloco.some(({ c }) => c.resultado)) return void 0;
  const naAba = new Set(doBloco.map(({ c }) => chave(c.selecao, c.valor, c.retorno)));
  if (brutas.some((b) => !b.multipla && !naAba.has(chave(b.selecao, b.valor, b.retorno)))) return void 0;
  return doBloco.map(({ k }) => {
    const a = completas[k];
    return { idExterno: a.idExterno, descricao: a.descricao, valor: a.valor, odd: a.odd ?? null, data: a.data };
  });
}
var oddsturbo = { id: "oddsturbo", nome: "OddsTurbo", detectar(linhas, dica = {}) {
  return /(^|\.)oddsturbo\.com$/i.test(dica.host ?? "") || linhas.some((l) => /^© \d{4} OddsTurbo\./.test(l));
}, ler(linhas, op, dica = {}) {
  const cheias = linhas.filter((l) => l !== "");
  const iDep = cheias.indexOf("Depositar");
  const m = iDep > 0 ? RE_SALDO2.exec(cheias[iDep - 1]) : null;
  if (!m) throw new FalhaLeitura("nao_reconhecido", 'Não achei o saldo da OddsTurbo ("R$" logo antes de "Depositar").');
  const saldo = { valor: brl(m), moeda: "BRL" };
  const brutas = [];
  const avisos = [];
  for (let i = 1; i < cheias.length; i++) {
    if (cheias[i] !== "EM ABERTO" || !RE_TIPO2.test(cheias[i - 1])) continue;
    const selecao = [];
    let j = i + 1;
    while (j < cheias.length && !RE_APOSTA2.test(cheias[j]) && cheias[j] !== "EM ABERTO" && selecao.length < 12) selecao.push(cheias[j++]);
    const ma = RE_APOSTA2.exec(cheias[j] ?? "");
    const mr = RE_RETORNO.exec(cheias[j + 1] ?? "");
    if (!ma || !mr || selecao.length === 0) {
      if (avisos.length === 0) avisos.push("Uma aposta em aberto da OddsTurbo não foi lida (cartão fora do padrão).");
      continue;
    }
    brutas.push({ selecao: selecao.join(" / "), valor: brl(ma), retorno: brl(mr), multipla: !/^simples$/i.test(cheias[i - 1]) });
    i = j + 1;
  }
  const ids = comOrdem(brutas.map((b) => `oddsturbo:aberta:${fnv(b.selecao)}:${b.valor.toFixed(2)}:${b.retorno.toFixed(2)}`));
  const data = op.agora.toISOString();
  const { cartoes: lidos, incompletos, cabecas, linhas: linhasLidos } = cartoesCompletos(cheias, op.fusoMinutos);
  const iMarca = cheias.indexOf(MARCA_DETALHES);
  const fimLista = iMarca >= 0 ? iMarca : cheias.length;
  const resolvidas = [];
  let foraDoPadrao = 0;
  for (let i = 0; i < fimLista; i++) {
    const mh = cabecas.has(i) ? null : RE_RESOLVIDA.exec(cheias[i]);
    if (!mh) continue;
    const selecao = [];
    let j = i + 1;
    while (j < fimLista && selecao.length < 12 && !RE_RESOLVIDA.test(cheias[j]) && !(cheias[j].toLowerCase() in SITUACAO) && !RE_NAO_FINAL.test(cheias[j]) && cheias[j] !== "MINHAS APOSTAS") {
      if (!RE_ETIQUETA.test(cheias[j]) && !ehEtiquetaCA(cheias[j], j, i)) selecao.push(cheias[j]);
      j++;
    }
    const sit = (cheias[j] ?? "").toLowerCase();
    i = j;
    if (RE_NAO_FINAL.test(sit)) continue;
    const resultado = SITUACAO[sit];
    if (!resultado || selecao.length === 0) {
      foraDoPadrao++;
      continue;
    }
    resolvidas.push({ selecao: selecaoResolvida(selecao), valor: brl(mh), resultado, multipla: !/^simples$/i.test(mh[3]) });
  }
  if (foraDoPadrao) avisos.push(`${foraDoPadrao} aposta(s) resolvida(s) da OddsTurbo não foram lidas (situação fora do padrão).`);
  const cartoes = [...lidos, ...cartoesInformados(resolvidas, lidos, op.agora)];
  if (incompletos) avisos.push(`${incompletos} aposta(s) em aberto da OddsTurbo sem jogo, data ou tipo de mercado completos (cartão fora do padrão): não vão para o Planilhar.`);
  const chave = (sel, v, r) => `${fnv(sel)}:${v.toFixed(2)}:${r.toFixed(2)}`;
  const idsAntigos = comOrdem(cartoes.map((c) => `oddsturbo:aberta:${chave(c.selecao, c.valor, c.retorno)}`));
  const chavesCompletas = new Set(cartoes.map((c) => chave(c.selecao, c.valor, c.retorno)));
  const completas = cartoes.map((c, k) => {
    const tipo = tipoCurto(c.tipo) ?? c.tipo;
    const odd2 = c.odd ?? oddMostrada(c.retorno, c.valor);
    const jogo = c.times.join(" x ");
    return { idExterno: `oddsturbo:${c.codigo}:${chave(c.selecao, c.valor, c.retorno)}`, idAntigo: idsAntigos[k], descricao: descricaoCurta(`${jogo} — ${tipo}: ${c.selecao}`), odd: odd2, valor: c.valor, moeda: "BRL", data: c.feitaEm, dataDaAposta: true, ...c.resultado ? { situacao: "ENCERRADA", resultado: c.resultado, retorno: c.obtido ?? 0 } : { situacao: "ABERTA" }, planilhar: { jogo, times: c.times, mercado: tipo, selecao: c.selecao, odd: odd2, inicio: c.inicio, esporte: esporteDoTexto(c.tipo, c.liga, jogo) ?? "Futebol", multipla: false } };
  });
  const idsRes = comOrdem(resolvidas.map((r) => `oddsturbo:resolvida:${fnv(r.selecao)}:${r.valor.toFixed(2)}`));
  const completasRes = /* @__PURE__ */ new Map();
  for (const c of cartoes) if (c.resultado) completasRes.set(`${fnv(c.selecao)}:${c.valor.toFixed(2)}:${c.resultado}`, (completasRes.get(`${fnv(c.selecao)}:${c.valor.toFixed(2)}:${c.resultado}`) ?? 0) + 1);
  const encerradas = resolvidas.flatMap((r, k) => {
    const ch = `${fnv(r.selecao)}:${r.valor.toFixed(2)}:${r.resultado}`;
    const n = completasRes.get(ch) ?? 0;
    if (n > 0) {
      completasRes.set(ch, n - 1);
      return [];
    }
    return [{ idExterno: idsRes[k], descricao: descricaoCurta(r.selecao), odd: null, valor: r.valor, moeda: "BRL", data, dataDaAposta: true, situacao: "ENCERRADA", resultado: r.resultado, ...r.resultado === "RED" ? { retorno: 0 } : r.resultado === "VOID" ? { retorno: r.valor } : {}, planilhar: { jogo: r.selecao, times: null, mercado: r.selecao, selecao: r.selecao, odd: null, inicio: data, esporte: "Futebol", multipla: r.multipla, inicioEstimado: true } }];
  });
  const apostas = brutas.flatMap((b, k) => !b.multipla && chavesCompletas.has(chave(b.selecao, b.valor, b.retorno)) ? [] : [{ idExterno: ids[k], descricao: descricaoCurta(b.selecao), odd: oddMostrada(b.retorno, b.valor), valor: b.valor, moeda: "BRL", data, dataDaAposta: true, situacao: "ABERTA", planilhar: { jogo: b.selecao, times: null, mercado: b.selecao, selecao: b.selecao, odd: oddMostrada(b.retorno, b.valor), inicio: data, esporte: "Futebol", multipla: b.multipla, inicioEstimado: true } }]);
  const bilhetes = bilhetesTransacoes(cheias);
  const abertasCompletas = abertasDaAba(dica.aba, cheias, lidos, linhasLidos, completas, brutas, chave);
  return { leitor: "oddsturbo", nomeCasa: "OddsTurbo", saldo, transacoes: [], apostas: [...completas, ...apostas, ...encerradas], descartadas: 0, avisos, ...bilhetes.length ? { bilhetes } : {}, ...abertasCompletas ? { abertasCompletas } : {} };
} };
var NUM3 = String.raw`(\d{1,3}(?:\.\d{3})*|\d+),(\d{2})`;
var RE_REAIS = new RegExp(String.raw`^R\$\s?${NUM3}$`);
var RE_TIPO3 = /^(Simples|Múltipla|Multipla|Dupla|Tripla|Qu[aá]drupla|Sistema|Combinada|Criar Aposta)\b/i;
var RE_FEITA3 = /^(\d{2})\/(\d{2})\s*·\s*(\d{1,2}):(\d{2})$/;
var RE_ID2 = /^ID\s+(\S.{0,60})$/;
var RE_ODD2 = /^(\d{1,4}),(\d{2,3})$/;
var RE_INICIO = /^·\s*(\d{2})\/(\d{2})\s*·\s*(\d{1,2}):(\d{2})$/;
var RE_PLACAR = /^\d{1,3}\s*[:x-]\s*\d{1,3}(\s*\([^()]{1,30}\)|\s+(prorr|pr|p[eê]n|p[eê]naltis|ot|et|aet|ft|p[oó]s-prorroga[cç][aã]o)\.?)*$/i;
var RE_JOGO = /\s+vs\.?\s+/i;
var RE_RETORNO2 = /^(Retorno(\s+(potencial|obtido|pago|total))?|Ganhos?|Prêmio|Pagamento|Valor pago)$/i;
var RE_ODD_TOTAL = /^Odds? total$/i;
var RE_TRANSACOES = /^(Transações|Histórico de transações|Extrato|Depósitos e saques)$/i;
var SITUACAO2 = { aberta: "ABERTA", "em aberto": "ABERTA", pendente: "ABERTA", "em andamento": "ABERTA", ganha: "GREEN", ganhou: "GREEN", vencida: "GREEN", ganho: "GREEN", venceu: "GREEN", vencedora: "GREEN", perdida: "RED", perdeu: "RED", perdido: "RED", cashout: "CASHOUT", "cash out": "CASHOUT", devolvida: "VOID", anulada: "VOID", reembolsada: "VOID", cancelada: "VOID", estornada: "VOID", devolvido: "VOID", anulado: "VOID", reembolsado: "VOID", cancelado: "VOID", estornado: "VOID", reembolso: "VOID", "devolução": "VOID" };
var situacaoDe = (s) => SITUACAO2[s.toLowerCase().replace(/^[^a-zà-ú]+|[^a-zà-ú]+$/g, "").replace(/\s+/g, " ")];
var reais2 = (m) => centavos(Number(`${m[1].replace(/\./g, "")}.${m[2]}`));
var odd = (m) => Number(`${m[1]}.${m[2]}`);
var descricaoCurta2 = (s) => s.length <= 300 ? s : `${s.slice(0, 299).trimEnd()}…`;
function anoDe(mes, agora, fusoMinutos) {
  const local = new Date(agora.getTime() + fusoMinutos * 6e4);
  const ano = local.getUTCFullYear();
  const mesAgora = local.getUTCMonth() + 1;
  return mes > mesAgora + 1 ? ano - 1 : mes < mesAgora - 10 ? ano + 1 : ano;
}
var RE_MERCADO_VENCEDOR = /^(vencedor|resultado|1\s*x\s*2|money\s*line|match\s*winner)/i;
function selecoesDe(miolo, anoFeita, mesFeita, fusoMinutos) {
  const out = [];
  let ini = 0;
  for (let j = 1; j < miolo.length; j++) {
    const mo = RE_ODD2.exec(miolo[j]);
    if (!mo || j - ini < 1) continue;
    const mercado = miolo[j + 1];
    const jogo = miolo[j + 2];
    if (!mercado || !jogo || !RE_JOGO.test(jogo)) continue;
    const ts = jogo.split(RE_JOGO).map((x) => x.trim());
    if (ts.length !== 2 || !ts[0] || !ts[1]) return null;
    const times = [ts[0], ts[1]];
    let selecao = miolo.slice(ini, j).join(" ").trim();
    if (RE_MERCADO_VENCEDOR.test(mercado)) {
      if (selecao === "1") selecao = times[0];
      else if (selecao === "2") selecao = times[1];
      else if (/^x$/i.test(selecao)) selecao = "Empate";
    }
    let fim = j + 3;
    let inicio = null;
    const mi = RE_INICIO.exec(miolo[fim] ?? "");
    if (mi) {
      const ano = +mi[2] < mesFeita - 6 ? anoFeita + 1 : anoFeita;
      try {
        inicio = isoLocal(ano, +mi[2], +mi[1], +mi[3], +mi[4], fusoMinutos);
      } catch {
        return null;
      }
      fim++;
    } else if (RE_PLACAR.test(miolo[fim] ?? "")) fim++;
    if (!selecao) return null;
    out.push({ selecao, odd: odd(mo), mercado, times, inicio });
    ini = fim;
    j = fim - 1;
  }
  return out.length && ini === miolo.length ? out : null;
}
var velvetspin = { id: "velvetspin", nome: "Velvetspin", detectar(linhas, dica = {}) {
  return /(^|\.)velvetspin\.[a-z]+$/i.test(dica.host ?? "") || linhas.some((l) => /^© \d{4} VELVETSPIN\b/i.test(l));
}, ler(linhas, op) {
  const cheias = linhas.filter((l) => l !== "");
  const iDep = cheias.indexOf("Depositar");
  const ms = iDep > 0 ? RE_REAIS.exec(cheias[iDep - 1]) : null;
  if (!ms) throw new FalhaLeitura("nao_reconhecido", 'Não achei o saldo da Velvetspin ("R$" logo antes de "Depositar").');
  const saldo = { valor: reais2(ms), moeda: "BRL" };
  const apostas = [];
  const naoReconhecidas = /* @__PURE__ */ new Map();
  const avisos = [];
  let foraDoPadrao = 0;
  const vistos = /* @__PURE__ */ new Set();
  const ehCabeca = (n) => {
    if (!RE_ID2.test(cheias[n] ?? "")) return false;
    const k = cheias[n - 1] === "·" ? n - 2 : n - 1;
    return RE_FEITA3.test(cheias[k] ?? "") && RE_TIPO3.test(cheias[k - 1] ?? "");
  };
  for (let i = 2; i < cheias.length; i++) {
    const mid = RE_ID2.exec(cheias[i]);
    if (!mid) continue;
    const k = cheias[i - 1] === "·" ? i - 2 : i - 1;
    const mf = RE_FEITA3.exec(cheias[k] ?? "");
    const tipo = cheias[k - 1] ?? "";
    if (!mf || !RE_TIPO3.test(tipo)) continue;
    const id = mid[1].trim();
    const sit = situacaoDe(cheias[i + 1] ?? "");
    const iProxId = cheias.findIndex((x, n) => n > i && ehCabeca(n));
    const achou = cheias.indexOf("Aposta", i + 2);
    const iAposta = achou > 0 && (iProxId < 0 || achou < iProxId) ? achou : -1;
    const ok = sit && iAposta > 0 && iAposta - i <= 80;
    const mv = ok ? RE_REAIS.exec(cheias[iAposta + 1] ?? "") : null;
    const mo = ok && RE_ODD_TOTAL.test(cheias[iAposta + 2] ?? "") ? RE_ODD2.exec(cheias[iAposta + 3] ?? "") : null;
    const mr = ok && RE_RETORNO2.test(cheias[iAposta + 4] ?? "") ? RE_REAIS.exec(cheias[iAposta + 5] ?? "") : null;
    const anoFeita = anoDe(+mf[2], op.agora, op.fusoMinutos);
    const sels = ok ? selecoesDe(cheias.slice(i + 2, iAposta), anoFeita, +mf[2], op.fusoMinutos) : null;
    let feitaEm = null;
    try {
      feitaEm = isoLocal(anoFeita, +mf[2], +mf[1], +mf[3], +mf[4], op.fusoMinutos);
    } catch {
      feitaEm = null;
    }
    if (!sit || !mv || !mo || !mr || !sels || !feitaEm) {
      foraDoPadrao++;
      naoReconhecida(id, tipo, sit, iAposta - i <= 80 ? iAposta : -1, i, feitaEm);
      continue;
    }
    const vv = reais2(mv), oo = odd(mo), rr = reais2(mr);
    const bate = sit === "ABERTA" || (sit === "GREEN" ? Math.abs(vv * oo - rr) <= vv * 5e-3 + 0.01 : sit === "VOID" ? Math.abs(rr - vv) <= 0.01 : sit === "RED" ? rr === 0 : rr >= 0 && rr <= vv * oo + 0.01);
    if (!bate) {
      foraDoPadrao++;
      naoReconhecida(id, tipo, sit, iAposta, i, feitaEm);
      i = iAposta + 5;
      continue;
    }
    i = iAposta + 5;
    if (vistos.has(id)) continue;
    vistos.add(id);
    const valor = reais2(mv);
    const oddTotal = odd(mo);
    const retorno = reais2(mr);
    const s0 = sels[0];
    const multipla = sels.length > 1 || !/^simples$/i.test(tipo);
    const jogo = s0.times.join(" x ");
    const descricao = descricaoCurta2(sels.map((s) => `${s.times.join(" x ")} — ${s.mercado}: ${s.selecao}`).join(" + "));
    const esporte = esporteDoTexto(s0.mercado, jogo) ?? (/prorroga/i.test(s0.mercado) ? null : "Futebol");
    const aberta = sit === "ABERTA";
    apostas.push({ idExterno: `velvetspin:bet:${id}`, descricao, odd: oddTotal, valor, moeda: "BRL", data: feitaEm, dataDaAposta: true, ...aberta ? { situacao: "ABERTA" } : { situacao: "ENCERRADA", resultado: sit, retorno }, ...!aberta && s0.inicio ? { inicioJogo: sels.map((s) => s.inicio).filter(Boolean).sort().at(-1) } : {}, planilhar: { jogo, times: s0.times, mercado: s0.mercado, selecao: s0.selecao, odd: oddTotal, inicio: s0.inicio ?? feitaEm, esporte, ...esporte == null && /prorroga/i.test(s0.mercado) ? { esporteSugerido: "Basquete" } : {}, multipla, ...s0.inicio ? {} : { inicioEstimado: true } } });
  }
  if (foraDoPadrao) avisos.push(`${foraDoPadrao} aposta(s) da Velvetspin não foram lidas (cartão fora do padrão): aparecem no Planilhar como "mercado não reconhecido".`);
  const soPlanilhar = [...naoReconhecidas.values()].filter((x) => !vistos.has(x.idExterno.slice("velvetspin:bet:".length)));
  if (cheias.some((l) => RE_TRANSACOES.test(l))) avisos.push("As transações da Velvetspin ainda não são lidas (falta a amostra da página de transações): confira depósitos e saques à mão.");
  const iAb = cheias.indexOf("Abertas");
  const nAb = iAb >= 0 && /^\d{1,4}$/.test(cheias[iAb + 1] ?? "") ? Number(cheias[iAb + 1]) : null;
  const abertas = apostas.filter((a) => a.situacao === "ABERTA");
  const abertasCompletas = nAb !== null && !foraDoPadrao && nAb === abertas.length && cheias.includes("MINHAS APOSTAS") && (nAb > 0 || apostas.length > 0) ? abertas.map((a) => ({ idExterno: a.idExterno, descricao: a.descricao, valor: a.valor, odd: a.odd, data: a.data })) : void 0;
  return { leitor: "velvetspin", nomeCasa: "Velvetspin", saldo, transacoes: [], apostas, descartadas: 0, avisos, ...abertasCompletas ? { abertasCompletas } : {}, ...soPlanilhar.length ? { soPlanilhar } : {} };
  function naoReconhecida(id, tipo, sit, iAposta, iId, feitaEm) {
    if (naoReconhecidas.has(id)) return;
    const fimMiolo = iAposta > iId ? iAposta : Math.min(cheias.length, iId + 12);
    const prox = cheias.findIndex((_x, n) => n > iId + 1 && n < fimMiolo && ehCabeca(n));
    const miolo = cheias.slice(iId + 2, prox > 0 ? Math.max(iId + 2, prox - (cheias[prox - 1] === "·" ? 3 : 2)) : fimMiolo);
    const doCartao = iAposta > iId && prox < 0;
    const mv = doCartao ? RE_REAIS.exec(cheias[iAposta + 1] ?? "") : null;
    const mo = doCartao && RE_ODD_TOTAL.test(cheias[iAposta + 2] ?? "") ? RE_ODD2.exec(cheias[iAposta + 3] ?? "") : null;
    const linhaJogo = miolo.find((x) => RE_JOGO.test(x)) ?? "";
    const ts = linhaJogo.split(RE_JOGO).map((x) => x.trim());
    const times = ts.length === 2 && ts[0] && ts[1] ? [ts[0], ts[1]] : null;
    const mostrado = descricaoCurta2(miolo.filter((x) => x !== linhaJogo && x !== "·").join(" · ")).slice(0, 200) || "cartão sem os dados do jogo";
    const valor = mv ? reais2(mv) : 0;
    naoReconhecidas.set(id, { idExterno: `velvetspin:bet:${id}`, descricao: descricaoCurta2(`${times ? `${times.join(" x ")} — ` : ""}${mostrado}`), odd: mo ? odd(mo) : null, valor, moeda: "BRL", data: feitaEm ?? op.agora.toISOString(), dataDaAposta: true, situacao: sit === "ABERTA" ? "ABERTA" : "ENCERRADA", planilhar: { jogo: times ? times.join(" x ") : "", times, mercado: mostrado, selecao: "", odd: mo ? odd(mo) : null, inicio: null, esporte: null, multipla: !/^simples$/i.test(tipo), naoReconhecido: mostrado } });
  }
} };
var LEITORES = [stake, duel, duelAbertas, umWin, roobet, augebet, jogai, p2p, oddsturbo, velvetspin];
function lerPagina(texto, opcoes = {}, dica = {}) {
  const linhas = linhasDe(texto);
  const candidatos = LEITORES.filter((l) => l.detectar(linhas, dica));
  if (candidatos.length === 0) return { erro: "nao_reconhecido", detalhe: `Não reconheci a página. Casas suportadas: ${LEITORES.map((l) => l.nome).join(", ")}.` };
  if (candidatos.length > 1) return { erro: "ambiguo", detalhe: `O texto parece de mais de uma casa (${candidatos.map((c) => c.nome).join(", ")}). Copie só a página da casa.` };
  const fusoMinutos = opcoes.fusoMinutos ?? -(/* @__PURE__ */ new Date()).getTimezoneOffset();
  try {
    return candidatos[0].ler(linhas, { fusoMinutos, agora: opcoes.agora ?? /* @__PURE__ */ new Date() }, dica);
  } catch (e) {
    if (e instanceof FalhaLeitura) return { erro: e.tipo, detalhe: e.message, leitor: candidatos[0].nome };
    return { erro: "nao_reconhecido", detalhe: "Não consegui ler esta página.", leitor: candidatos[0].nome };
  }
}
function ehErro(r) {
  return "erro" in r;
}
function contaDe(prefixo, ids) {
  const vistos = new Set(ids.filter((v) => typeof v === "string" && v.trim() !== "" && v !== "[oculto]" || typeof v === "number" && Number.isFinite(v)).map((v) => String(v).trim()));
  if (!vistos.size) return void 0;
  if (vistos.size > 1) return "mista";
  return `${prefixo}:${fnv(`conta:${prefixo}:${[...vistos][0]}`)}`;
}
function juntarContas(a, b) {
  if (!a) return b;
  if (!b) return a;
  return a === b ? a : "mista";
}
var OP_BETBY = "betby:apostas";
var fora = (o) => new FalhaLeitura("nao_reconhecido", `Resposta da My Bets (Betby) fora do padrão (${o}).`);
var obj = (v) => v && typeof v === "object" && !Array.isArray(v) ? v : null;
function numTexto(v, o, falha = fora) {
  const n = typeof v === "number" ? v : typeof v === "string" && /^-?\d+(\.\d+)?$/.test(v.trim()) ? Number(v) : NaN;
  if (!Number.isFinite(n)) throw falha(o);
  return n;
}
var minutoIso = (ms) => new Date(ms - ms % 6e4).toISOString();
var STATUS_ENCERRADA = /* @__PURE__ */ new Set(["won", "lost", "refund", "refunded", "void", "cashout", "cashed_out", "canceled", "cancelled", "half_won", "half_lost"]);
function montar(b, moedaEsperada) {
  const id = typeof b.id === "string" && /^\d{5,25}$/.test(b.id) ? b.id : null;
  if (!id) throw fora("id da aposta");
  if (b.currency !== moedaEsperada) throw fora(`moeda "${String(b.currency)}"`);
  const valor = numTexto(b.sum, "valor apostado");
  if (!(valor > 0)) throw fora("aposta com valor zero");
  const status = typeof b.status === "string" ? b.status.trim().toLowerCase().replace(/[\s-]+/g, "_") : "";
  const aberta = status === "open";
  if (!aberta && !STATUS_ENCERRADA.has(status)) throw fora(`status "${String(b.status ?? "")}"`);
  const ts = numTexto(b.timestamp, "hora da aposta");
  const sels = Array.isArray(b.selections) ? b.selections.map(obj) : null;
  if (!sels || !sels.length || sels.some((s) => !s)) throw fora("seleções");
  const nomes = (s) => {
    const c = obj(s.desc)?.competitors;
    const n = Array.isArray(c) ? c.map((x) => obj(x)?.name).filter((x) => typeof x === "string" && !!x.trim()) : [];
    return n.length ? n.join(" x ") : "?";
  };
  const s0 = sels[0];
  const descricao = sels.length === 1 ? `${nomes(s0)} — ${String(s0.market_name ?? "?")}: ${String(s0.outcome_name ?? "?")}` : `Múltipla de ${sels.length} seleções — ${nomes(s0)}`;
  const odd2 = numTexto(b.k ?? b.total_k, "odd");
  const retorno = aberta ? null : numTexto(b.result_sum, "retorno");
  const inicios = sels.map((s) => Number(obj(s?.desc)?.scheduled)).filter((x) => Number.isFinite(x) && x > 0);
  const inicioJogo = inicios.length === sels.length ? Math.max(...inicios) * 1e3 : null;
  const c0 = obj(s0.desc)?.competitors;
  const t0 = Array.isArray(c0) ? c0.map((x) => obj(x)?.name).filter((x) => typeof x === "string" && !!x.trim()) : [];
  const sp = obj(obj(s0.desc)?.sport);
  const ini0 = Number(obj(s0.desc)?.scheduled);
  const planilhar = { jogo: nomes(s0), times: t0.length === 2 ? [t0[0], t0[1]] : null, mercado: String(s0.market_name ?? ""), selecao: String(s0.outcome_name ?? ""), odd: Math.round((odd2 > 1.001 || sels.length > 1 ? odd2 : Number(s0.k) > 1.001 ? Number(s0.k) : odd2) * 1e3) / 1e3, inicio: inicios.length ? new Date(Math.min(...inicios) * 1e3).toISOString() : Number.isFinite(ini0) && ini0 > 0 ? new Date(ini0 * 1e3).toISOString() : null, esporte: typeof sp?.name === "string" && sp.name ? sp.name : null, multipla: sels.length > 1, ...status === "half_won" ? { meia: "MEIO_GREEN" } : status === "half_lost" ? { meia: "MEIO_RED" } : {} };
  return { id, status, aberta, valor: centavos(valor), retorno: retorno === null ? null : centavos(retorno), odd: Math.round(odd2 * 1e3) / 1e3, feitaEm: Math.round(ts * 1e3), descricao: descricao.slice(0, 300), inicioJogo, planilhar };
}
function listas(respostas, moeda, ignorar) {
  return respostas.filter((r) => r.operacao === OP_BETBY && !r.falhou).map((r) => {
    const c = obj(r.corpo);
    if (!c || !Array.isArray(c.results)) throw fora("lista");
    const apostas = [];
    for (const x of c.results) {
      const b = obj(x);
      if (!b) throw fora("aposta");
      try {
        apostas.push(montar(b, moeda));
      } catch (e) {
        if (!ignorar || !(e instanceof FalhaLeitura)) throw e;
        ignorar.n++;
      }
    }
    return { apostas, count: typeof c.count === "number" ? c.count : null };
  });
}
function lerMyBetsBetby(respostas, moeda, op = {}) {
  const perdida = respostas.find((r) => r.operacao === OP_BETBY && r.falhou);
  if (perdida) throw new FalhaLeitura("nao_reconhecido", "A escuta não conseguiu copiar uma resposta da My Bets.");
  const ign = { n: 0 };
  const ls = listas(respostas, moeda, op.tolerante ? ign : void 0);
  const porId = /* @__PURE__ */ new Map();
  for (const l of ls) for (const a of l.apostas) if (!porId.get(a.id) || !a.aberta) porId.set(a.id, a);
  const soAbertas = ls.filter((l) => l.apostas.length > 0 && l.apostas.every((a) => a.aberta) && l.count !== null);
  const ultima = soAbertas.at(-1);
  let completa = null;
  if (ultima) {
    const uniao = /* @__PURE__ */ new Map();
    for (const l of soAbertas) if (l.count === ultima.count) for (const a of l.apostas) uniao.set(a.id, a);
    if (uniao.size === ultima.count) completa = [...uniao.values()];
  }
  const ultimaResposta = ls.at(-1);
  if (!completa && op.abaOpen && ultimaResposta && ls.every((l) => l.count === 0 && l.apostas.length === 0) && ign.n === 0) completa = [];
  const abertasCompletas = completa ? completa.filter((a) => porId.get(a.id)?.aberta) : null;
  const counts = ls.map((l) => l.count).filter((c) => c !== null);
  return { apostas: [...porId.values()], abertasCompletas, viu: ls.length > 0, contagem: counts.length ? Math.max(...counts) : null, ignorados: ign.n };
}
function paraApostaLida(a, prefixo, moeda) {
  const base2 = { chave: `${prefixo}:bet:${a.id}`, descricao: a.descricao, valor: a.valor, moeda, data: minutoIso(a.feitaEm), dataDaAposta: true, planilhar: a.planilhar };
  if (a.aberta) return { ...base2, odd: a.odd, situacao: "ABERTA" };
  const r = a.retorno ?? 0;
  const resultado = r < 5e-3 ? "RED" : Math.abs(r - a.valor) < 5e-3 ? "VOID" : r > a.valor ? "GREEN" : "CASHOUT";
  return { ...base2, odd: a.odd, situacao: "ENCERRADA", resultado, retorno: r, ...a.inicioJogo ? { inicioJogo: new Date(a.inicioJogo).toISOString() } : {} };
}
function comIds(brutas) {
  const ids = comOrdem(brutas.map((b) => b.chave));
  return brutas.map(({ chave: _c, ...b }, i) => ({ idExterno: ids[i], ...b }));
}
var OP_AUGEBET_TX = "augebet:transacoes";
var OPERACOES_AUGEBET = [OP_AUGEBET_TX, OP_BETBY];
var obj2 = (v) => v && typeof v === "object" && !Array.isArray(v) ? v : null;
var minutoIso2 = (ms) => new Date(ms - ms % 6e4).toISOString();
function lerRedeAugebet(respostas, casa = casaLumos("auge.bet")) {
  const fora6 = (o) => new FalhaLeitura("nao_reconhecido", `Resposta da ${casa.nome} fora do padrão (${o}).`);
  const perdida = respostas.find((r) => r.falhou && OPERACOES_AUGEBET.includes(r.operacao));
  if (perdida) throw new FalhaLeitura("nao_reconhecido", `A escuta não conseguiu copiar uma resposta da ${casa.nome} (${perdida.operacao}).`);
  if (!respostas.some((r) => OPERACOES_AUGEBET.includes(r.operacao))) throw new FalhaLeitura("nao_reconhecido", `A escuta da ${casa.nome} não trouxe transações nem apostas.`);
  const avisos = [];
  let descartadas = 0;
  const porId = /* @__PURE__ */ new Map();
  for (const r of respostas) {
    if (r.operacao !== OP_AUGEBET_TX) continue;
    const lista = obj2(obj2(r.corpo)?.transactions)?.data;
    if (!Array.isArray(lista)) throw fora6("lista de transações");
    for (const x of lista) {
      const t = obj2(x);
      if (!t || typeof t.id !== "number" && typeof t.id !== "string") throw fora6("transação");
      porId.set(String(t.id), t);
    }
  }
  const transacoes = [];
  let naoPagas = 0;
  for (const [id, t] of porId) {
    const tipo = t.type === "deposit" ? "DEPOSITO" : t.type === "withdraw" || t.type === "withdrawal" ? "SAQUE" : null;
    if (!tipo) throw fora6(`tipo de transação "${String(t.type)}"`);
    const valor = centavos(numTexto(t.amount, "valor da transação", fora6));
    const ms = typeof t.created_at === "string" ? Date.parse(t.created_at) : NaN;
    if (!Number.isFinite(ms)) throw fora6("data da transação");
    if (t.status === 0) {
      if (Date.now() - ms < 48 * 36e5) naoPagas++;
      descartadas++;
      continue;
    }
    if (t.status !== 1) throw fora6(`situação de transação "${String(t.status)}"`);
    if (!(valor > 0)) {
      descartadas++;
      continue;
    }
    transacoes.push({ idExterno: `${casa.leitor}:${tipo}:${id}`, tipo, valor, moeda: "BRL", data: minutoIso2(ms), statusCasa: "CONCLUIDO" });
  }
  if (naoPagas) avisos.push(`${naoPagas} transação(ões) da ${casa.nome} sem pagamento confirmado (situação 0) ficaram de fora.`);
  const mb = lerMyBetsBetby(respostas, "R$");
  const apostas = comIds(mb.apostas.map((a) => paraApostaLida(a, casa.leitor, "BRL")));
  const abertasCompletas = mb.abertasCompletas?.map((a) => ({ idExterno: `${casa.leitor}:bet:${a.id}:1`, descricao: a.descricao, valor: a.valor, odd: a.odd, data: minutoIso2(a.feitaEm) }));
  return { leitor: casa.leitor, nomeCasa: casa.nome, saldo: null, transacoes, apostas, descartadas, avisos, ...abertasCompletas ? { abertasCompletas } : {} };
}
var ehSiteAugebet = ehSiteLumos;
var OP_DUEL_TX = "duel:transacoes";
var OPERACOES_DUEL = [OP_DUEL_TX, OP_BETBY];
var fora2 = (o) => new FalhaLeitura("nao_reconhecido", `Resposta da Duel fora do padrão (${o}).`);
var obj3 = (v) => v && typeof v === "object" && !Array.isArray(v) ? v : null;
var STATUS_OK3 = /^(Complete|Completed|Confirmed|Success|Successful)$/i;
var STATUS_PENDENTE3 = /^(Pending|Processing|Awaiting.*|Confirming|Created|New)$/i;
var STATUS_DESCARTA3 = /^(Failed|Cancelled|Canceled|Rejected|Expired|Declined|Refunded)$/i;
var minutoIso3 = (ms) => new Date(ms - ms % 6e4).toISOString();
var chaveLocal = (ms, fuso) => new Date(ms + fuso * 6e4).toISOString().slice(0, 16);
var valorTabela = (v) => v.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
function transacoesDuel(respostas) {
  const porId = /* @__PURE__ */ new Map();
  const montar3 = (x, pai) => {
    const t = obj3(x);
    if (!t || typeof t.id !== "number" || typeof t.key !== "string") throw fora2(pai ? "transação relacionada" : "transação");
    const d = obj3(t.data);
    return { idCasa: t.id, key: t.key, tipoTxt: typeof t.type === "string" ? t.type : t.key, delta: numTexto(t.delta_coins, "valor da transação", fora2), ms: numTexto(t.timestamp_raw, "hora da transação", fora2), dataId: typeof d?.id === "number" ? d.id : pai?.dataId ?? null, status: typeof d?.status_name === "string" ? d.status_name : pai?.status ?? "" };
  };
  for (const r of respostas) {
    if (r.operacao !== OP_DUEL_TX) continue;
    const lista = obj3(r.corpo)?.data;
    if (!Array.isArray(lista)) throw fora2("lista de transações");
    for (const x of lista) {
      const t = montar3(x, null);
      porId.set(t.idCasa, t);
      const rel = obj3(x)?.related_transactions;
      if (rel !== void 0 && rel !== null && !Array.isArray(rel)) throw fora2("transações relacionadas");
      for (const y of rel ?? []) {
        const ry = montar3(y, t);
        if (ry.key === t.key && !porId.has(ry.idCasa)) porId.set(ry.idCasa, ry);
      }
    }
  }
  return [...porId.values()].sort((a, b) => b.ms - a.ms);
}
var resultadoPor = (valor, r) => r < 5e-3 ? "RED" : Math.abs(r - valor) < 5e-3 ? "VOID" : r > valor ? "GREEN" : "CASHOUT";
function lerRedeDuel(respostas, op) {
  const perdida = respostas.find((r) => r.falhou && OPERACOES_DUEL.includes(r.operacao));
  if (perdida) throw new FalhaLeitura("nao_reconhecido", `A escuta não conseguiu copiar uma resposta da Duel (${perdida.operacao}).`);
  const listou = respostas.some((r) => OPERACOES_DUEL.includes(r.operacao));
  if (!listou) throw new FalhaLeitura("nao_reconhecido", "A escuta da Duel não trouxe transações nem apostas.");
  const avisos = [];
  let descartadas = 0;
  const txs = transacoesDuel(respostas);
  const transacoes = [];
  for (const [key, tipo] of [["deposit_invoices", "DEPOSITO"], ["withdrawal_invoices", "SAQUE"]]) {
    const brutas = [];
    for (const t of txs.filter((x) => x.key === key)) {
      if (STATUS_DESCARTA3.test(t.status)) {
        descartadas++;
        continue;
      }
      if (!STATUS_OK3.test(t.status) && !STATUS_PENDENTE3.test(t.status)) throw fora2(`status de transação "${t.status}"`);
      const valor = centavos(Math.abs(t.delta));
      if (!(valor > 0)) {
        descartadas++;
        continue;
      }
      brutas.push({ chave: `duel:${tipo}:${chaveLocal(t.ms, op.fusoMinutos)}:${valorTabela(valor)}`, valor, iso: minutoIso3(t.ms), status: STATUS_OK3.test(t.status) ? "CONCLUIDO" : "PENDENTE" });
    }
    const ids = comOrdem(brutas.map((b) => b.chave));
    brutas.forEach((b, k) => transacoes.push({ idExterno: ids[k], tipo, valor: b.valor, moeda: "USD", data: b.iso, statusCasa: b.status }));
  }
  const porBet = /* @__PURE__ */ new Map();
  for (const t of txs.filter((x) => x.key === "match_betting_bet_slips")) {
    if (t.dataId === null) throw fora2("aposta sem Bet ID");
    const a = porBet.get(t.dataId) ?? { tipoTxt: t.tipoTxt, valor: 0, retorno: 0, feitaEm: Infinity, pagou: false, pagoEm: 0 };
    if (t.delta < 0) {
      a.valor += -t.delta;
      a.feitaEm = Math.min(a.feitaEm, t.ms);
    } else {
      a.retorno += t.delta;
      a.pagou = true;
      a.pagoEm = Math.max(a.pagoEm, t.ms);
    }
    porBet.set(t.dataId, a);
  }
  const apostas = [];
  for (const [betId, a] of porBet) {
    if (!(a.valor > 0)) {
      descartadas++;
      continue;
    }
    const valor = centavos(a.valor);
    const retorno = centavos(a.retorno);
    const pago = a.pagou && retorno > 0;
    apostas.push({ idExterno: `duel:bet:${betId}`, descricao: `${a.tipoTxt} — Bet ID ${betId}`.slice(0, 300), odd: pago ? Math.round(retorno / valor * 1e3) / 1e3 : null, valor, moeda: "USD", data: minutoIso3(a.feitaEm), situacao: "ENCERRADA", resultado: !pago ? "RED" : retorno > valor ? "GREEN" : retorno === valor ? "VOID" : "CASHOUT", retorno: pago ? retorno : 0, dataDaAposta: true, ...pago ? { fechadaEm: new Date(a.pagoEm).toISOString() } : { talvezAberta: true } });
  }
  descartadas += txs.filter((t) => !["deposit_invoices", "withdrawal_invoices", "match_betting_bet_slips"].includes(t.key)).length;
  const abaMb = (op.aba ?? "").trim().toLowerCase();
  const mb = lerMyBetsBetby(respostas, "$", { abaOpen: abaMb === "open", tolerante: abaMb === "all" });
  const encerradasMb = mb.apostas.filter((x) => !x.aberta && x.inicioJogo);
  const casa = (a, x) => Math.abs(a.valor - x.valor) <= 0.02 && Math.abs(a.feitaEm - x.feitaEm) <= 12e4;
  const feitaDe = new Map([...porBet].map(([id, a]) => [`duel:bet:${id}`, { valor: centavos(a.valor), feitaEm: a.feitaEm }]));
  for (const ap of apostas) {
    if (ap.fechadaEm) continue;
    const a = feitaDe.get(ap.idExterno);
    if (!a) continue;
    const cands = encerradasMb.filter((x) => casa(a, x));
    if (cands.length !== 1) continue;
    if ([...feitaDe.values()].filter((o) => casa(o, cands[0])).length !== 1) continue;
    ap.inicioJogo = new Date(cands[0].inicioJogo).toISOString();
  }
  const encerradasParaCruzar = mb.apostas.filter((x) => !x.aberta).map((x) => ({ valor: x.valor, data: new Date(x.feitaEm).toISOString(), perdida: x.status === "lost", ...x.inicioJogo ? { inicioJogo: new Date(x.inicioJogo).toISOString() } : {}, ...x.retorno !== null ? { retorno: x.retorno, resultado: resultadoPor(x.valor, x.retorno) } : {} }));
  const ehAll = abaMb === "all";
  let todasMyBets;
  if (ehAll) {
    if (!mb.viu) throw new FalhaLeitura("nao_reconhecido", 'A escuta não trouxe a lista "All" da My Bets da Duel.');
    const cartoes = mb.apostas.map((x) => ({ idExterno: `duel:ticket:${x.id}`, descricao: x.descricao, valor: x.valor, odd: x.odd, data: new Date(x.feitaEm).toISOString(), aberta: x.aberta, ...x.retorno !== null && !x.aberta && !(x.retorno < 5e-3 && x.status !== "lost") ? { retorno: x.retorno, resultado: resultadoPor(x.valor, x.retorno) } : {}, ...x.inicioJogo ? { inicioJogo: new Date(x.inicioJogo).toISOString() } : {}, planilhar: x.planilhar }));
    todasMyBets = { cartoes, completa: mb.contagem !== null && cartoes.length >= mb.contagem };
    avisos.push(`My Bets da Duel: ${cartoes.length} aposta(s) lida(s) no filtro "All"${todasMyBets.completa ? " (lista inteira)" : mb.contagem !== null ? ` de ${mb.contagem}` : ""}.`);
    if (mb.ignorados) avisos.push(`My Bets da Duel: ${mb.ignorados} cartão(ões) do "All" fora do padrão ignorado(s), as apostas deles ficam "resultado a conferir".`);
  }
  let abertasParaCruzar;
  if (mb.abertasCompletas && !ehAll) {
    abertasParaCruzar = mb.abertasCompletas.map((x) => ({ valor: x.valor, data: new Date(x.feitaEm).toISOString() }));
    avisos.push(`My Bets da Duel: ${abertasParaCruzar.length} aposta(s) aberta(s) lida(s) pela escuta, usadas para separar aberta × perdida no Payout "-".`);
  } else if (mb.viu && !txs.length && !encerradasParaCruzar.length && !ehAll) {
    throw new FalhaLeitura("nao_reconhecido", 'A escuta da My Bets da Duel não trouxe a lista completa do filtro "Open".');
  }
  const abertasCompletas = abertasParaCruzar && mb.abertasCompletas ? mb.abertasCompletas.map((x) => ({ idExterno: `duel:ticket:${x.id}`, descricao: x.descricao, valor: x.valor, odd: x.odd, data: new Date(x.feitaEm).toISOString() })) : void 0;
  if (encerradasParaCruzar.length && ehAll) avisos.push(`My Bets da Duel: ${encerradasParaCruzar.length} aposta(s) encerrada(s) lida(s) pela escuta, usadas para decidir o Payout "-".`);
  const conta = contaDe("duel", respostas.filter((r) => r.operacao === OP_DUEL_TX).flatMap((r) => {
    const l = obj3(r.corpo)?.data;
    return Array.isArray(l) ? l.map((x) => obj3(x)?.user_id) : [];
  }));
  return { leitor: "duel", nomeCasa: "Duel", saldo: null, transacoes, apostas, ...conta ? { conta } : {}, ...abertasParaCruzar ? { abertasParaCruzar, abertasCompletas } : {}, ...encerradasParaCruzar.length ? { encerradasParaCruzar } : {}, ...todasMyBets ? { todasMyBets } : {}, descartadas, avisos };
}
function minutoDaTransacaoDuel(idExterno) {
  return /^(duel:(?:DEPOSITO|SAQUE):\d{4}-\d{2}-\d{2}T\d{2}:\d{2}):/.exec(idExterno)?.[1] ?? null;
}
function mesmaTransacaoDuel(a, b) {
  const m = minutoDaTransacaoDuel(a.idExterno);
  return !!m && m === minutoDaTransacaoDuel(b.idExterno) && Math.abs(a.valor - b.valor) <= Math.max(0.02, Math.max(a.valor, b.valor) * 1e-3) + 1e-9;
}
var ehSiteDuel = (host) => /(^|\.)duel\.[a-z]+$/i.test(host);
var OPERACOES_STAKE = ["UserBalances", "ActiveBets_User", "FetchActiveSportBets", "ActiveBetCount_User", "SportSportList", "DepositList", "WithdrawalList"];
var ESTAVEIS = /* @__PURE__ */ new Set(["usdc", "usdt", "usd"]);
var STATUS_TX_OK = /* @__PURE__ */ new Set(["confirmed", "completed", "complete", "success"]);
var STATUS_TX_PENDENTE = /* @__PURE__ */ new Set(["pending", "unconfirmed", "confident", "processing", "allowed", "transferred", "queued", "review"]);
var STATUS_TX_DESCARTA = /* @__PURE__ */ new Set(["failed", "cancelled", "canceled", "rejected", "refunded", "expired", "declined"]);
var STATUS_AGUARDANDO = /* @__PURE__ */ new Set(["settledPending", "cashoutPending", "cancelPending"]);
var STATUS_ABERTA = /* @__PURE__ */ new Set(["confirmed", "pending"]);
var STATUS_ABERTA_FORA = /* @__PURE__ */ new Set(["settled", "settledManual", "cashout", "cancelled", ...STATUS_AGUARDANDO]);
var fora3 = (o) => new FalhaLeitura("nao_reconhecido", `Resposta da Stake fora do padrão (${o}).`);
var obj4 = (v) => v && typeof v === "object" && !Array.isArray(v) ? v : null;
var num = (v, o) => {
  if (typeof v !== "number" || !Number.isFinite(v) || v < 0) throw fora3(o);
  return v;
};
var txt = (v, o) => {
  if (typeof v !== "string" || !v.trim()) throw fora3(o);
  return v.trim();
};
var quando = (v, o) => {
  const t = typeof v === "string" ? Date.parse(v) : NaN;
  if (!Number.isFinite(t)) throw fora3(o);
  return t;
};
var r2 = (n) => Math.round(n * 100) / 100;
var minutoIso4 = (t) => new Date(t - t % 6e4).toISOString();
var diaLocal = (t, fusoMinutos) => new Date(t + fusoMinutos * 6e4).toISOString().slice(0, 10);
function usuario(r) {
  return obj4(obj4(obj4(r.corpo)?.data)?.user);
}
function oddDaAposta(b) {
  const precos = Array.isArray(b.customPrices) ? b.customPrices.map(obj4).filter((p) => p && typeof p.customOdds === "number") : [];
  if (precos.length > 1) throw fora3("mais de uma odd turbinada");
  if (precos.length === 1) return r2(num(precos[0].customOdds, "odd turbinada"));
  if (b.outcomes.length === 1) return r2(num(b.outcomes[0].odds, "odd"));
  return r2(num(b.potentialMultiplier, "odd total"));
}
function participantes(fx) {
  const comp = obj4(fx.data)?.competitors;
  const nomes = Array.isArray(comp) ? comp.map((c) => obj4(c)?.name).filter((n) => typeof n === "string" && !!n.trim()) : [];
  return nomes.length >= 1 && nomes.length <= 2 ? nomes : [txt(fx.name, "evento")];
}
function montar2(b, encerrada, avisos, soPlanilhar) {
  const moeda = txt(b.currency, "moeda da aposta").toLowerCase();
  const valor = num(b.amount, "valor apostado");
  if (!(valor > 0)) throw fora3("aposta com valor zero");
  if (!b.outcomes.length) throw fora3("aposta sem seleção");
  const pernas = b.outcomes.map((o) => {
    const fx = obj4(o.fixture);
    if (!fx) throw fora3("seleção sem evento");
    return { fx, inicio: quando(obj4(fx.data)?.startTime, "início do evento"), mercado: txt(obj4(o.market)?.name, "mercado"), selecao: txt(obj4(o.outcome)?.name, "seleção"), status: String(o.status ?? "") };
  });
  const sp = obj4(obj4(obj4(obj4(pernas[0].fx.tournament)?.category)?.sport));
  const esporte = typeof sp?.slug === "string" && sp.slug ? sp.slug : typeof sp?.name === "string" && sp.name ? sp.name : null;
  const odd2 = oddDaAposta(b);
  const valorTxt = valor.toFixed(8);
  let chave;
  let descricao;
  let data;
  if (pernas.length === 1) {
    const p = pernas[0];
    const times = participantes(p.fx);
    chave = `stake:aposta:${minutoIso4(p.inicio)}:${fnv([...times, p.mercado, p.selecao, odd2, valorTxt].join("|"))}`;
    descricao = `${times.join(" x ")} — ${p.mercado}: ${p.selecao}`;
    data = minutoIso4(p.inicio);
  } else {
    const titulo = b.customBet === true ? `Múltipla do Mesmo Jogo com ${pernas.length} seleções` : `Múltipla de ${pernas.length} seleções`;
    chave = `stake:aposta:multipla:${fnv([titulo, odd2, valorTxt].join("|"))}`;
    descricao = `${titulo} — ${participantes(pernas[0].fx).join(" x ")}`;
    const pend = pernas.filter((p) => p.status === "pending").map((p) => p.inicio);
    data = minutoIso4(pend.length ? Math.min(...pend) : Math.max(...pernas.map((p) => p.inicio)));
  }
  const nome = descricao.length > 80 ? descricao.slice(0, 80) + "…" : descricao;
  if (!ESTAVEIS.has(moeda)) {
    avisos.push(`Aposta em ${moeda.toUpperCase()} (${nome}) ficou de fora: só USDC/USDT valem US$ 1,00.`);
    return null;
  }
  const t0 = participantes(pernas[0].fx);
  const planilhar = { jogo: t0.join(" x "), times: t0.length === 2 ? [t0[0], t0[1]] : null, mercado: pernas[0].mercado, selecao: pernas[0].selecao, odd: odd2, inicio: new Date(Math.min(...pernas.map((p) => p.inicio))).toISOString(), esporte, multipla: pernas.length > 1 };
  const base2 = { chave, descricao, odd: odd2, valor: centavos(valor), moeda: "USD", data, planilhar };
  if (!encerrada) return { ...base2, situacao: "ABERTA" };
  const status = txt(b.status, "status da aposta");
  if (STATUS_AGUARDANDO.has(status)) return null;
  let pagamento = num(b.payout, "pagamento");
  let resultado;
  if (status === "cashout") resultado = "CASHOUT";
  else if (status === "cancelled") {
    resultado = "VOID";
    pagamento = valor;
  } else if (status === "settled" || status === "settledManual") {
    const promo = obj4(b.promotionBet);
    if (promo && pagamento > 0) {
      if (promo.status !== "settled") {
        avisos.push(`Aposta ganha com odd turbinada (${nome}) ficou de fora: o bônus da Stake ainda não foi pago.`);
        return null;
      }
      if (!ESTAVEIS.has(String(promo.currency ?? "").toLowerCase())) throw fora3("moeda do bônus");
      pagamento += num(promo.payout, "bônus da odd turbinada");
    }
    if (pagamento < 5e-3) resultado = "RED";
    else if (Math.abs(pagamento - valor) <= 5e-3) resultado = "VOID";
    else if (pagamento > valor) {
      resultado = "GREEN";
      if (pernas.length === 1 && Math.abs(pagamento - valor * (1 + odd2) / 2) <= 0.011 && Math.abs(pagamento - valor * odd2) > 0.011) planilhar.meia = "MEIO_GREEN";
    } else {
      avisos.push(`Aposta com pagamento parcial (${nome}: ${valor.toFixed(2)} → ${pagamento.toFixed(2)}) ficou de fora, lance à mão.`);
      if (soPlanilhar && pernas.length === 1 && Math.abs(pagamento - valor / 2) <= 0.011) {
        soPlanilhar.push({ ...base2, planilhar: { ...planilhar, meia: "MEIO_RED" }, situacao: "ENCERRADA", resultado: "CASHOUT", retorno: centavos(pagamento), ...fim() });
      }
      return null;
    }
  } else throw fora3(`status "${status}"`);
  return { ...base2, situacao: "ENCERRADA", resultado, retorno: centavos(pagamento), ...fim() };
  function fim() {
    const fechou = typeof b.updatedAt === "string" || typeof b.updatedAt === "number" ? new Date(b.updatedAt) : null;
    const fechadaEm = fechou && !Number.isNaN(fechou.getTime()) ? fechou.toISOString() : void 0;
    return fechadaEm ? { fechadaEm } : { inicioJogo: new Date(Math.max(...pernas.map((p) => p.inicio))).toISOString() };
  }
}
function lerTransacoes2(respostas, op, avisos) {
  const transacoes = [];
  let descartadas = 0;
  for (const [operacao, campo, tipo] of [["DepositList", "depositList", "DEPOSITO"], ["WithdrawalList", "withdrawalList", "SAQUE"]]) {
    const porId = /* @__PURE__ */ new Map();
    for (const r of respostas) {
      if (r.operacao !== operacao) continue;
      const lista = usuario(r)?.[campo];
      if (!Array.isArray(lista)) throw fora3(`lista de ${tipo === "DEPOSITO" ? "depósitos" : "saques"}`);
      for (const x of lista) {
        const t = obj4(x);
        if (!t) throw fora3("transação");
        porId.set(txt(t.id, "id da transação"), t);
      }
    }
    const brutas = [];
    for (const t of porId.values()) {
      const moeda = txt(t.currency, "moeda da transação").toLowerCase();
      const status = txt(t.status, "status da transação").toLowerCase();
      if (STATUS_TX_DESCARTA.has(status)) {
        descartadas++;
        continue;
      }
      const st = STATUS_TX_OK.has(status) ? "CONCLUIDO" : STATUS_TX_PENDENTE.has(status) ? "PENDENTE" : null;
      if (!st) throw fora3(`status de transação "${status}"`);
      const valor = num(t.amount, "valor da transação");
      if (!ESTAVEIS.has(moeda)) {
        avisos.push(`${tipo === "DEPOSITO" ? "Depósito" : "Saque"} em ${moeda.toUpperCase()} ficou de fora: só USDC/USDT valem US$ 1,00.`);
        descartadas++;
        continue;
      }
      const quandoFoi = quando(t.createdAt, "data da transação");
      brutas.push({ dia: diaLocal(quandoFoi, op.fusoMinutos), valorTxt: valor.toFixed(8), valor: centavos(valor), t: quandoFoi, status: st });
    }
    brutas.sort((a, b) => b.t - a.t);
    const ids = comOrdem(brutas.map((b) => `stake:${tipo}:${b.dia}:${b.valorTxt}`));
    brutas.forEach((b, k) => {
      if (!(b.valor > 0)) return void descartadas++;
      transacoes.push({ idExterno: ids[k], tipo, valor: b.valor, moeda: "USD", data: new Date(b.t).toISOString(), statusCasa: b.status });
    });
  }
  return { transacoes, descartadas };
}
function lerRedeStake(respostas, op) {
  const perdida = respostas.find((r) => r.falhou && OPERACOES_STAKE.includes(r.operacao));
  if (perdida) throw new FalhaLeitura("nao_reconhecido", `A escuta não conseguiu copiar a resposta ${perdida.operacao} da Stake.`);
  const uteis = respostas.filter((r) => OPERACOES_STAKE.includes(r.operacao) && usuario(r));
  if (!uteis.length) throw new FalhaLeitura("nao_reconhecido", "A escuta da Stake não trouxe saldo, apostas nem transações.");
  const avisos = [];
  let descartadas = 0;
  let saldo = null;
  const ultBal = uteis.filter((r) => r.operacao === "UserBalances").at(-1);
  if (ultBal) {
    const lista = usuario(ultBal).balances;
    if (!Array.isArray(lista) || !lista.length) throw fora3("saldos");
    let total = 0;
    let cofre = 0;
    const outras = [];
    for (const x of lista) {
      const disp = obj4(obj4(x)?.available);
      if (!disp) throw fora3("saldo");
      const moeda = txt(disp.currency, "moeda do saldo").toLowerCase();
      const v = num(disp.amount, "saldo");
      if (ESTAVEIS.has(moeda)) total += v;
      else if (v > 0) outras.push(moeda.toUpperCase());
      const vault = obj4(obj4(x)?.vault);
      if (vault && ESTAVEIS.has(String(vault.currency ?? "").toLowerCase()) && typeof vault.amount === "number") cofre += vault.amount;
    }
    saldo = { valor: centavos(total), moeda: "USD" };
    if (outras.length) avisos.push(`A carteira da Stake tem saldo em ${outras.join(", ")}: não entra (só USDC/USDT = US$ 1,00).`);
    if (cofre >= 5e-3) avisos.push(`O cofre (vault) da Stake tem US$ ${cofre.toFixed(2)}: não entra no saldo.`);
  }
  const abertas = /* @__PURE__ */ new Map();
  const encerradas = /* @__PURE__ */ new Map();
  const comoBet = (v, o) => {
    const b = obj4(v);
    if (!b || !Array.isArray(b.outcomes)) throw fora3(o);
    return b;
  };
  let contagem = null;
  let listouAbertas = false;
  let listouEncerradas = false;
  const ultimaAbertas = new Set(["ActiveBets_User", "FetchActiveSportBets"].map((op2) => uteis.filter((r) => r.operacao === op2).at(-1)).filter(Boolean));
  for (const r of uteis) {
    const u = usuario(r);
    if ((r.operacao === "ActiveBets_User" || r.operacao === "FetchActiveSportBets") && !ultimaAbertas.has(r)) continue;
    if (r.operacao === "ActiveBets_User" || r.operacao === "FetchActiveSportBets") {
      if (!Array.isArray(u.activeSportBets)) throw fora3("lista de abertas");
      listouAbertas = true;
      for (const v of u.activeSportBets) {
        const b = comoBet(v, "aposta aberta");
        abertas.set(txt(b.id, "id da aposta"), b);
      }
    } else if (r.operacao === "SportSportList") {
      if (!Array.isArray(u.sportBetList)) throw fora3("lista de encerradas");
      listouEncerradas = true;
      for (const v of u.sportBetList) {
        const b = obj4(obj4(v)?.bet);
        if (!b) throw fora3("aposta encerrada");
        if (b.__typename && b.__typename !== "SportBet") {
          descartadas++;
          continue;
        }
        encerradas.set(txt(b.id, "id da aposta"), comoBet(b, "aposta encerrada"));
      }
    } else if (r.operacao === "ActiveBetCount_User" && typeof u.activeSportBetCount === "number") contagem = u.activeSportBetCount;
  }
  const listaCompleta = listouAbertas && contagem !== null && abertas.size === contagem;
  for (const id of encerradas.keys()) abertas.delete(id);
  const apostas = [];
  const soPlanilharBrutas = [];
  let aguardando = 0;
  let abertaDeFora = false;
  for (const [lista, encerrada] of [[abertas, false], [encerradas, true]]) {
    const brutas = [];
    for (const b of lista.values()) {
      const status = String(b.status ?? "");
      if (!encerrada && !STATUS_ABERTA.has(status)) {
        if (!STATUS_ABERTA_FORA.has(status)) throw fora3(`status de aposta aberta "${status}"`);
        descartadas++;
        continue;
      }
      const m = montar2(b, encerrada, avisos, soPlanilharBrutas);
      if (m) brutas.push(m);
      else if (!encerrada) abertaDeFora = true, descartadas++;
      else if (encerrada && STATUS_AGUARDANDO.has(status)) aguardando++;
      else descartadas++;
    }
    const ids = comOrdem(brutas.map((b) => b.chave));
    brutas.forEach(({ chave: _c, ...b }, n) => apostas.push({ idExterno: ids[n], ...b }));
    if (ids.some((id) => !id.endsWith(":1"))) avisos.push("Há apostas idênticas (mesmo jogo, mercado, odd e valor) na Stake: confira se todas entraram.");
  }
  if (aguardando) avisos.push(`${aguardando} aposta(s) a Stake ainda está fechando: entram na próxima leitura.`);
  if (listouAbertas && contagem !== null && contagem > abertas.size) avisos.push(`A Stake diz ${contagem} apostas abertas, mas a página listou ${abertas.size}: confira as pendentes.`);
  const tx = lerTransacoes2(uteis, op, avisos);
  descartadas += tx.descartadas;
  const listouTx = uteis.some((r) => r.operacao === "DepositList" || r.operacao === "WithdrawalList");
  if (!saldo && !listouAbertas && !listouEncerradas && !listouTx) throw new FalhaLeitura("nao_reconhecido", "A escuta da Stake não trouxe saldo, apostas nem transações.");
  const abertasCompletas = listaCompleta && !abertaDeFora ? apostas.filter((a) => a.situacao === "ABERTA").map((a) => ({ idExterno: a.idExterno, descricao: a.descricao, valor: a.valor, odd: a.odd ?? null, data: a.data })) : void 0;
  const idsSo = comOrdem(soPlanilharBrutas.map((b) => b.chave));
  const soPlanilhar = soPlanilharBrutas.map(({ chave: _c, ...b }, n) => ({ idExterno: idsSo[n], ...b }));
  const conta = contaDe("stake", uteis.map((r) => usuario(r)?.id));
  return { leitor: "stake", nomeCasa: "Stake", saldo, transacoes: tx.transacoes, apostas, ...abertasCompletas ? { abertasCompletas } : {}, ...conta ? { conta } : {}, ...soPlanilhar.length ? { soPlanilhar } : {}, descartadas, avisos };
}
function mesmaApostaStake(a, b) {
  const ka = chaveGemeaStake(a.descricao);
  const datada = (x) => !/^stake:aposta:(aovivo|multipla):/.test(x.idExterno);
  const ms = (x) => new Date(x.data).getTime();
  return datada(a) && datada(b) && a.odd != null && b.odd != null && !!ka && ka === chaveGemeaStake(b.descricao) && Math.abs(a.valor - b.valor) < 5e-3 && Math.abs(a.odd - b.odd) <= 0.0100001 && Math.abs(ms(a) - ms(b)) <= 30 * 6e4;
}
function semGemeasDaEscuta(daEscuta, doTexto) {
  const par = (a) => {
    const e = daEscuta.filter((x) => mesmaApostaStake(x, a));
    return e.length === 1 && doTexto.filter((y) => mesmaApostaStake(e[0], y)).length === 1;
  };
  const restantes = doTexto.filter((a) => !par(a));
  const livres = daEscuta.filter((x) => !doTexto.some((y) => mesmaApostaStake(x, y)));
  const semCandidata = restantes.filter((a) => !daEscuta.some((x) => mesmaApostaStake(x, a)));
  const par2 = (a) => {
    if (!semCandidata.includes(a)) return false;
    const e = livres.filter((x) => mesmaApostaStakeSemNome(x, a));
    return e.length === 1 && semCandidata.filter((y) => mesmaApostaStakeSemNome(e[0], y)).length === 1;
  };
  const restantes2 = restantes.filter((a) => !par2(a));
  const livres3 = daEscuta.filter((x) => !doTexto.some((y) => mesmaApostaStake(x, y) || mesmaApostaStakeSemNome(x, y)));
  const vivos = restantes2.filter((a) => a.idExterno.startsWith("stake:aposta:aovivo:"));
  const par3 = (a) => {
    if (!vivos.includes(a)) return false;
    const e = livres3.filter((x) => aoVivoDaDatadaStake(a, x));
    return e.length === 1 && vivos.filter((y) => aoVivoDaDatadaStake(y, e[0])).length === 1;
  };
  return restantes2.filter((a) => !par3(a));
}
function aoVivoDaDatadaStake(vivo, datada) {
  if (!vivo.idExterno.startsWith("stake:aposta:aovivo:") || /^stake:aposta:(aovivo|multipla):/.test(datada.idExterno)) return false;
  if (vivo.odd == null || datada.odd == null || Math.abs(vivo.valor - datada.valor) >= 5e-3 || Math.abs(vivo.odd - datada.odd) > 0.0100001) return false;
  const colagem = new Date(vivo.data).getTime();
  const inicio = new Date(datada.data).getTime();
  if (!(colagem >= inicio - 60 * 6e4 && colagem <= inicio + 8 * 60 * 6e4)) return false;
  const k = chaveGemeaStake(vivo.descricao);
  const nums = numerosStake(vivo.descricao);
  return !!k && k === chaveGemeaStake(datada.descricao) || nums !== "" && nums === numerosStake(datada.descricao);
}
var numerosStake = (d) => (d.replace(/^Colar página — /, "").match(/-?\d+(?:[.,]\d+)?/g) ?? []).map((n) => n.replace(",", ".")).sort().join("|");
function mesmaApostaStakeSemNome(a, b) {
  const datada = (x) => !/^stake:aposta:(aovivo|multipla):/.test(x.idExterno);
  const ms = (x) => new Date(x.data).getTime();
  return datada(a) && datada(b) && a.odd != null && b.odd != null && Math.abs(a.valor - b.valor) < 5e-3 && Math.abs(a.odd - b.odd) <= 0.0100001 && Math.abs(ms(a) - ms(b)) <= 30 * 6e4 && numerosStake(a.descricao) === numerosStake(b.descricao);
}
function chaveGemeaStake(descricao) {
  const d = descricao.replace(/^Colar página — /, "");
  const times = d.split(" — ")[0]?.trim() ?? "";
  const i = d.lastIndexOf(": ");
  const selecao = i >= 0 ? d.slice(i + 2).trim().toLowerCase().replace(/\s+/g, " ") : "";
  const parte = (d.match(/\b(mapa|map|set|parte|half)\s*\d+|\b\d+\s*[ºª°]?\s*(set|parte|tempo|half)\b/gi) ?? []).map((x) => x.toLowerCase().replace(/\s+/g, " ")).join(",");
  return times.includes(" x ") && selecao ? `${times}|${parte}|${selecao}` : null;
}
var OP_P2P_ORDENS = "p2p:ordens";
var fora4 = (o) => new FalhaLeitura("nao_reconhecido", `Resposta da P2P fora do padrão (${o}).`);
var obj5 = (v) => v && typeof v === "object" && !Array.isArray(v) ? v : null;
function moedaDaOrdem(v) {
  if (typeof v !== "string" || !v.trim() || v.startsWith("[")) return null;
  const s = v.trim();
  if (/^0x[0-9a-f]*$/i.test(s)) {
    let t = "";
    for (let i = 2; i + 1 < s.length; i += 2) {
      const c = parseInt(s.slice(i, i + 2), 16);
      if (c) t += String.fromCharCode(c);
    }
    return t.toUpperCase();
  }
  return s.toUpperCase();
}
function lerRedeP2P(respostas) {
  const perdida = respostas.find((r) => r.falhou && r.operacao === OP_P2P_ORDENS);
  if (perdida) throw new FalhaLeitura("nao_reconhecido", "A escuta não conseguiu copiar a lista de ordens da P2P.");
  if (!respostas.some((r) => r.operacao === OP_P2P_ORDENS)) throw new FalhaLeitura("nao_reconhecido", "A escuta da P2P não trouxe a lista de ordens.");
  const porId = /* @__PURE__ */ new Map();
  for (const r of respostas) {
    if (r.operacao !== OP_P2P_ORDENS) continue;
    const lista = obj5(obj5(r.corpo)?.data)?.orders_collection;
    if (!Array.isArray(lista)) throw fora4("lista de ordens");
    for (const x of lista) {
      const o = obj5(x);
      if (!o || typeof o.orderId !== "string" || !/^\d+$/.test(o.orderId)) throw fora4("ordem");
      if (porId.get(o.orderId)?.status === 3 && o.status !== 3) continue;
      porId.set(o.orderId, o);
    }
  }
  const transacoes = [];
  const avisos = [];
  let descartadas = 0;
  for (const [id, o] of porId) {
    if (o.type !== 0 && o.type !== 1) throw fora4(`tipo de ordem "${String(o.type)}"`);
    if (typeof o.status !== "number") throw fora4(`situação da ordem ${id}`);
    if (o.status !== 3) {
      descartadas++;
      continue;
    }
    const moeda = moedaDaOrdem(o.currency);
    if (moeda && moeda !== "BRL") throw fora4(`moeda da ordem ${id} (${moeda.slice(0, 8)})`);
    const usdc = numTexto(o.usdcAmount, "USDC da ordem", fora4) / 1e6;
    const brl3 = numTexto(o.fiatAmount, "R$ da ordem", fora4) / 1e6;
    const seg = numTexto(o.placedAt, "data da ordem", fora4);
    if (!(seg > 16e8)) throw fora4("data da ordem");
    const valor = centavos(usdc);
    if (!(valor > 0) || !(brl3 > 0)) {
      descartadas++;
      continue;
    }
    const compra = o.type === 0;
    transacoes.push({ idExterno: `p2p:${compra ? "COMPRA" : "VENDA"}:${id}`, tipo: compra ? "DEPOSITO" : "SAQUE", valor, moeda: "USD", data: new Date(seg * 1e3).toISOString(), statusCasa: "CONCLUIDO", valorBrl: centavos(brl3) });
  }
  if (descartadas) avisos.push(`${descartadas} ordem(ns) da P2P não concluída(s) ficaram de fora.`);
  return { leitor: "p2p", nomeCasa: "P2P", saldo: null, transacoes, apostas: [], descartadas, avisos };
}
var OP_1WIN_SALDO = "1win:saldo";
var OP_1WIN_APOSTAS = "1win:apostas";
var OP_1WIN_TX = "1win:transacoes";
var ESTAVEIS2 = /* @__PURE__ */ new Set(["usdc", "usdt", "usd"]);
var fora5 = (o) => new FalhaLeitura("nao_reconhecido", `Resposta da 1win fora do padrão (${o}).`);
var obj6 = (v) => v && typeof v === "object" && !Array.isArray(v) ? v : null;
var num2 = (v, o) => numTexto(v, o, fora5);
var quando2 = (v, o) => {
  const t = typeof v === "string" ? Date.parse(v) : NaN;
  if (!Number.isFinite(t)) throw fora5(o);
  return t;
};
var brl2 = (v) => v.toFixed(2).replace(".", ",");
var minutoIso5 = (ms) => new Date(ms - ms % 6e4).toISOString();
var chaveLocal2 = (ms, fuso) => new Date(ms + fuso * 6e4).toISOString().slice(0, 16);
function ehListaDeSaldo(c) {
  return Array.isArray(c) && c.length > 0 && c.every((x) => obj6(x) && typeof obj6(x).currency === "string" && typeof obj6(x).balance === "number");
}
function carteirasComDinheiro(respostas) {
  const s = /* @__PURE__ */ new Set();
  let viu = false;
  for (const r of respostas) {
    if (r.operacao === OP_1WIN_APOSTAS) {
      const itens = obj6(obj6(r.corpo)?.result)?.items;
      for (const it of Array.isArray(itens) ? itens : []) {
        const b = obj6(obj6(it)?.bet);
        if (!b) continue;
        viu = true;
        const freebet = typeof b.freebetAmount === "number" && b.freebetAmount > 0;
        if (!freebet && typeof b.currencyCode === "string") s.add(b.currencyCode.toLowerCase());
      }
    } else if (r.operacao === OP_1WIN_TX) {
      const itens = obj6(r.corpo)?.items;
      for (const x of Array.isArray(itens) ? itens : []) {
        viu = true;
        const c = obj6(x)?.currency;
        if (typeof c === "string") s.add(c.toLowerCase());
      }
    }
  }
  return viu ? s : null;
}
function lerSaldo(respostas, avisos) {
  const ult = respostas.filter((r) => r.operacao === OP_1WIN_SALDO && ehListaDeSaldo(r.corpo)).at(-1);
  if (!ult) return null;
  const outras = [];
  const estaveis = [];
  for (const x of ult.corpo) {
    const moeda = String(x.currency).toLowerCase();
    const v = num2(x.balance, "saldo");
    if (v < 0) throw fora5("saldo negativo");
    if (ESTAVEIS2.has(moeda)) estaveis.push({ moeda, v });
    else if (v > 0) outras.push(moeda.toUpperCase());
  }
  const reais3 = carteirasComDinheiro(respostas);
  const usadas = reais3 && estaveis.some((e) => e.v > 0 && reais3.has(e.moeda)) ? estaveis.filter((e) => reais3.has(e.moeda)) : estaveis;
  const deFora = estaveis.filter((e) => e.v > 0 && !usadas.includes(e));
  const fmt = (l) => l.map((e) => `${e.moeda.toUpperCase()} ${brl2(e.v)}`).join(" + ");
  if (deFora.length) avisos.push(`1win: ${fmt(deFora)} em outra carteira, sem aposta com dinheiro nem depósito/saque (ex.: lucro de freebet), não conta no saldo (a 1win mostra a carteira ${usadas.filter((e) => e.v > 0).map((e) => e.moeda.toUpperCase()).join("/") || "principal"}).`);
  const comSaldo = usadas.filter((e) => e.v > 0);
  if (comSaldo.length > 1) avisos.push(`A 1win tem saldo em mais de uma carteira: ${fmt(comSaldo)} (somadas). Confira com a tela da casa.`);
  if (outras.length) avisos.push(`A 1win tem saldo em ${outras.join(", ")}: não entra (só USDC/USDT = US$ 1,00).`);
  return { valor: centavos(usadas.reduce((s, e) => s + e.v, 0)), moeda: "USD" };
}
var STATUS_ENCERRADA2 = /* @__PURE__ */ new Set([1, 2, 3, 4]);
function lerApostas2(respostas, avisos) {
  const porId = /* @__PURE__ */ new Map();
  let viu = false;
  let totalDaCasa = 0;
  for (const r of respostas) {
    if (r.operacao !== OP_1WIN_APOSTAS) continue;
    const itens = obj6(obj6(r.corpo)?.result)?.items;
    if (!Array.isArray(itens)) throw fora5("lista de apostas");
    viu = true;
    const total = obj6(obj6(obj6(r.corpo)?.result)?.meta)?.total;
    if (typeof total === "number" && total > totalDaCasa) totalDaCasa = total;
    for (const x of itens) {
      const bet = obj6(obj6(x)?.bet);
      const sels = obj6(x)?.selections;
      if (!bet || !Array.isArray(sels)) throw fora5("aposta");
      const id = typeof bet.id === "string" || typeof bet.id === "number" ? String(bet.id) : "";
      if (!/^\d{5,15}$/.test(id)) throw fora5("id da aposta");
      const antes = porId.get(id);
      if (!antes || bet.status !== 0 || antes.bet.status === 0) porId.set(id, { bet, sels: sels.map((s) => obj6(s) ?? {}) });
    }
  }
  if (totalDaCasa > porId.size) avisos.push(`Histórico de apostas da 1win: li ${porId.size} de ${totalDaCasa}, as mais antigas ficaram de fora (confira na 1win).`);
  const apostas = [];
  const soPlanilhar = [];
  let descartadas = 0;
  for (const [id, { bet, sels }] of porId) {
    const moeda = String(bet.currencyCode ?? "").toLowerCase();
    const valor = centavos(num2(bet.amount, "valor apostado"));
    if (!ESTAVEIS2.has(moeda)) {
      avisos.push(`Aposta da 1win em ${moeda.toUpperCase()} (ID ${id}) ficou de fora: só USDC/USDT valem US$ 1,00.`);
      descartadas++;
      continue;
    }
    const freebet = typeof bet.freebetAmount === "number" && bet.freebetAmount > 0;
    if (freebet) {
      avisos.push(`Aposta grátis (freebet) da 1win (ID ${id}) ficou de fora: lance à mão se quiser.`);
      descartadas++;
    } else if (!(valor > 0)) throw fora5("aposta com valor zero");
    const odd2 = Math.round(num2(bet.cf, "odd") * 1e3) / 1e3;
    const feitaEm = quando2(bet.createdAt, "data da aposta");
    const s0 = sels[0] ?? {};
    const m = obj6(s0.match) ?? {};
    const times = [obj6(m.homeTeam)?.name, obj6(m.awayTeam)?.name].filter((n) => typeof n === "string" && !!n.trim());
    const o = obj6(s0.odd) ?? {};
    const descricao = (sels.length > 1 ? `Múltipla de ${sels.length} seleções — ${times.join(" x ")}` : `${times.join(" x ") || "1win"} — ${String(o.groupName ?? "?")}: ${String(o.name ?? "?")}`).slice(0, 300);
    const ini = Number(m.startAt);
    const sp = obj6(s0.sport);
    const planilhar = { jogo: times.join(" x ") || "1win", times: times.length === 2 ? [times[0], times[1]] : null, mercado: String(o.groupName ?? ""), selecao: String(o.name ?? ""), odd: odd2, inicio: Number.isFinite(ini) && ini > 0 ? new Date(ini * 1e3).toISOString() : null, esporte: typeof sp?.slug === "string" && sp.slug ? sp.slug : typeof sp?.name === "string" && sp.name ? sp.name : null, freebet, multipla: sels.length > 1 };
    if (freebet) {
      const fb = { idExterno: `1win:freebet:${id}`, descricao, odd: odd2, valor: centavos(bet.freebetAmount), moeda: "USD", data: minutoIso5(feitaEm), dataDaAposta: true, planilhar };
      if (bet.status === 0) soPlanilhar.push({ ...fb, situacao: "ABERTA" });
      else if (bet.status === 1 || bet.status === 2 || bet.status === 3) {
        const retorno2 = centavos(num2(bet.profitAmount, "retorno"));
        soPlanilhar.push({ ...fb, situacao: "ENCERRADA", resultado: bet.status === 2 ? "GREEN" : bet.status === 3 ? "VOID" : "RED", retorno: retorno2 });
      }
      continue;
    }
    const base2 = { idExterno: `1win:bet:${id}`, descricao, odd: odd2, valor, moeda: "USD", data: minutoIso5(feitaEm), dataDaAposta: true, planilhar };
    if (bet.status === 0) {
      apostas.push({ ...base2, situacao: "ABERTA" });
      continue;
    }
    if (typeof bet.status !== "number" || !STATUS_ENCERRADA2.has(bet.status)) throw fora5(`status "${String(bet.status)}"`);
    const retorno = centavos(num2(bet.profitAmount, "retorno"));
    const resultado = retorno === 0 ? "RED" : retorno > valor ? "GREEN" : retorno === valor ? "VOID" : "CASHOUT";
    const fechou = typeof bet.closeAt === "string" ? Date.parse(bet.closeAt) : NaN;
    apostas.push({ ...base2, situacao: "ENCERRADA", resultado, retorno, ...Number.isFinite(fechou) ? { fechadaEm: new Date(fechou).toISOString() } : {} });
  }
  return { apostas, soPlanilhar, descartadas, viu };
}
function lerTransacoes3(respostas, op, avisos) {
  const porId = /* @__PURE__ */ new Map();
  let viu = false;
  for (const r of respostas) {
    if (r.operacao !== OP_1WIN_TX) continue;
    const itens = obj6(r.corpo)?.items;
    if (!Array.isArray(itens)) throw fora5("lista de transações");
    viu = true;
    for (const x of itens) {
      const t = obj6(x);
      if (!t || typeof t.id !== "number" && typeof t.id !== "string") throw fora5("transação");
      porId.set(String(t.id), t);
    }
  }
  let descartadas = 0;
  const brutas = [];
  for (const t of porId.values()) {
    const tipo = t.type === "deposit" ? "DEPOSITO" : t.type === "withdrawal" || t.type === "withdraw" ? "SAQUE" : null;
    if (!tipo) throw fora5(`tipo de transação "${String(t.type)}"`);
    const moeda = String(t.currency ?? "").toLowerCase();
    const valor = centavos(num2(t.amount, "valor da transação"));
    const ms = quando2(t.time, "data da transação");
    if (!ESTAVEIS2.has(moeda)) {
      avisos.push(`${tipo === "DEPOSITO" ? "Depósito" : "Saque"} da 1win em ${moeda.toUpperCase()} ficou de fora: só USDC/USDT valem US$ 1,00.`);
      descartadas++;
      continue;
    }
    const status = t.status === 1 ? "CONCLUIDO" : t.status === 0 ? "PENDENTE" : null;
    if (!status) {
      avisos.push(`${tipo === "DEPOSITO" ? "Depósito" : "Saque"} da 1win de US$ ${valor.toFixed(2)} com situação desconhecida (${String(t.status)}) ficou de fora: confira na 1win.`);
      descartadas++;
      continue;
    }
    if (!(valor > 0)) {
      descartadas++;
      continue;
    }
    brutas.push({ chave: `1win:${tipo}:${chaveLocal2(ms, op.fusoMinutos)}:${valor.toFixed(2)}`, tipo, valor, ms, status });
  }
  brutas.sort((a, b) => b.ms - a.ms);
  const ids = comOrdem(brutas.map((b) => b.chave));
  return { transacoes: brutas.map((b, k) => ({ idExterno: ids[k], tipo: b.tipo, valor: b.valor, moeda: "USD", data: minutoIso5(b.ms), statusCasa: b.status })), descartadas, viu };
}
function lerRede1win(respostas, op) {
  const perdida = respostas.find((r) => r.falhou && (r.operacao === OP_1WIN_APOSTAS || r.operacao === OP_1WIN_TX));
  if (perdida) throw new FalhaLeitura("nao_reconhecido", `A escuta não conseguiu copiar uma resposta da 1win (${perdida.operacao}).`);
  const avisos = [];
  const saldo = lerSaldo(respostas, avisos);
  const ap = lerApostas2(respostas, avisos);
  const tx = lerTransacoes3(respostas, op, avisos);
  if (!saldo && !ap.viu && !tx.viu) throw new FalhaLeitura("nao_reconhecido", "A escuta da 1win não trouxe saldo, apostas nem transações.");
  return { leitor: "1win", nomeCasa: "1win", saldo, transacoes: tx.transacoes, apostas: ap.apostas, ...ap.soPlanilhar.length ? { soPlanilhar: ap.soPlanilhar } : {}, descartadas: ap.descartadas + tx.descartadas, avisos };
}
function mesmaAposta1win(a, b) {
  const comId = (x) => /^1win:bet:\d+$/.test(x.idExterno);
  const semId = (x) => x.idExterno.startsWith("1win:bet:c:");
  const minuto = (x) => Math.floor(new Date(x.data).getTime() / 6e4);
  return (comId(a) && semId(b) || semId(a) && comId(b)) && Math.abs(a.valor - b.valor) < 5e-3 && minuto(a) === minuto(b);
}
var ehSite1win = (host) => /(^|\.)(1win\.[a-z.]+|1w[a-z0-9]{2,8}\.[a-z]+)$/i.test(host);
var ehStake = (host) => /(^|\.)stake\./i.test(host);
var temLeitorRede = (host) => ehStake(host) || ehSiteDuel(host) || ehSite1win(host) || ehSiteAugebet(host) || ehSiteP2P(host);
function casaDaRede(host) {
  return ehStake(host) ? "Stake" : ehSiteDuel(host) ? "Duel" : ehSite1win(host) ? "1win" : ehSiteAugebet(host) ? casaLumos(host).nome : ehSiteP2P(host) ? "P2P" : host;
}
function lerRede(host, respostas, op) {
  if (ehStake(host)) return lerRedeStake(respostas, op);
  if (ehSiteDuel(host)) return lerRedeDuel(respostas, op);
  if (ehSite1win(host)) return lerRede1win(respostas, op);
  if (ehSiteAugebet(host)) return lerRedeAugebet(respostas, casaLumos(host));
  if (ehSiteP2P(host)) return lerRedeP2P(respostas);
  throw new Error(`Sem leitor de rede para ${host}.`);
}
function semGemeas(daEscuta, doTexto, mesma) {
  const par = (a) => {
    const e = daEscuta.filter((x) => mesma(x, a));
    return e.length === 1 && doTexto.filter((y) => mesma(e[0], y)).length === 1;
  };
  return doTexto.filter((a) => !par(a));
}
function semGemeasDoTexto(host, daEscuta, doTexto) {
  if (ehStake(host)) return semGemeasDaEscuta(daEscuta, doTexto);
  if (ehSite1win(host)) return semGemeas(daEscuta, doTexto, mesmaAposta1win);
  return doTexto;
}
var CHAVES = [[/\bsaldo\b/, "Saldo"], [/\bbalance\b/, "Balance"], [/\bwallet\b/, "Wallet"], [/\bcarteira\b/, "Carteira"], [/\bdisponivel\b/, "Disponível"], [/\bavailable\b/, "Available"], [/\bbanca\b/, "Banca"], [/\bcash\b(?!\s*-?\s*out)/, "Cash"], [/\bwithdrawable\b/, "Withdrawable"], [/\bsacavel\b/, "Sacável"]];
var NEGATIVAS = /\b(bonus|bonificac|rollover|wager|apostad|aposta\b|stake\b|cash ?-?out|sacar\b|deposit|deposito|saque|withdrawals?\b|withdraw\b|retirada|minim|maxim|limite|limit|odds?\b|payout|pagamento|ganho|lucro|profit|cashback|pendente|pending|exposure|volume|jackpot|premio|prize|rakeback|vip|nivel|level)/;
var TOK = "(R\\$|US\\$|U\\$|USDT|USDC|USD|BRL|\\$)";
var MOEDA_ANTES = new RegExp(`${TOK}\\s?$`, "i");
var MOEDA_DEPOIS = new RegExp(`^\\s?${TOK}(?![a-z])`, "i");
var OUTRA_MOEDA = /(€|£|¥|₿|\b(EUR|GBP|BTC|ETH|LTC|SOL|TRX|BNB|DOGE|XRP|ADA|MATIC|POL)\b)/i;
var NUMERO = /\d{1,3}(?:[.,\s]\d{3})+(?:[.,]\d{1,8})?|\d+(?:[.,]\d{1,8})?/g;
var normalizar = (s) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
var moedaDe = (tok) => !tok ? null : /^(R\$|BRL)$/i.test(tok) ? "BRL" : "USD";
function numeroFlex(bruto, moeda) {
  const s = bruto.replace(/\s/g, "");
  const temP = s.includes("."), temV = s.includes(",");
  let n;
  if (temP && temV) {
    const dec = s.lastIndexOf(".") > s.lastIndexOf(",") ? "." : ",";
    n = s.split(dec === "." ? "," : ".").join("").replace(dec, ".");
  } else if (temV || temP) {
    const sep = temV ? "," : ".";
    const partes = s.split(sep);
    const todosMil = partes.slice(1).every((p) => p.length === 3);
    if (partes.length > 2 && !todosMil) return null;
    const ehMilhar = partes.length > 2 || todosMil && (sep === "," && moeda === "USD" || sep === "." && moeda === "BRL");
    n = ehMilhar ? partes.join("") : partes.join(".");
  } else n = s;
  const v = Number(n);
  return Number.isFinite(v) ? v : null;
}
function achadosDaLinha(l) {
  if (/%|\d{1,2}[/:]\d{2}|\d{4}-\d{2}-\d{2}/.test(l)) return [];
  const out = [];
  const sozinho = /^\d[\d.,\s]*$/.test(l);
  for (const m of l.matchAll(NUMERO)) {
    const ini = m.index ?? 0;
    const antes = l.slice(0, ini), depois = l.slice(ini + m[0].length);
    if (/[+\-−]\s?(R\$|US\$|U\$|\$)?\s?$/.test(antes)) continue;
    const ma = MOEDA_ANTES.exec(antes)?.[1];
    const md = MOEDA_DEPOIS.exec(depois)?.[1];
    if (!ma && /[a-z]$/i.test(antes)) continue;
    if (!md && /^[a-z]/i.test(depois)) continue;
    if (!ma && !md && (OUTRA_MOEDA.test(antes.slice(-6)) || OUTRA_MOEDA.test(depois.slice(0, 6)))) continue;
    const moeda = moedaDe(ma ?? md);
    if (!moeda && (!sozinho || !/[.,]/.test(m[0]))) continue;
    if (!moeda && /^\d+[.,]\d{3}$/.test(m[0])) continue;
    const valor = numeroFlex(m[0], moeda);
    if (valor == null || valor < 0 || valor > 1e8) continue;
    out.push({ valor: centavos(valor), moeda });
  }
  return out;
}
function lerSaldoUniversal(texto, max = 3, op = {}) {
  const limpa = (s) => s.replace(/\s+/g, " ").trim();
  const fora6 = new Set((op.ignorar ?? []).map(limpa).filter(Boolean));
  const linhas = linhasDe(texto).map((l) => l.replace(/\t/g, " ")).map((l) => fora6.has(limpa(l)) ? "" : l);
  const norm = linhas.map(normalizar);
  const naoVazias = linhas.flatMap((l, i) => l !== "" ? [i] : []);
  const chaveDa = (i) => CHAVES.find(([re]) => re.test(norm[i]))?.[1] ?? null;
  const porValor = /* @__PURE__ */ new Map();
  naoVazias.forEach((i, k) => {
    const achados = achadosDaLinha(linhas[i]);
    if (!achados.length) return;
    let rotulo = null, perto = 0;
    for (const [dist, pts] of [[0, 50], [-1, 40], [1, 35], [-2, 20], [2, 15], [-3, 15], [3, 10]]) {
      const j = naoVazias[k + dist];
      const c = j == null ? null : chaveDa(j);
      if (c && pts > perto) {
        rotulo = c;
        perto = pts;
      }
    }
    const acima = naoVazias[k - 1];
    const negativo = NEGATIVAS.test(norm[i]) || acima != null && NEGATIVAS.test(norm[acima]) && !chaveDa(i);
    for (const a of achados) {
      if (!a.moeda && !rotulo) continue;
      const pontos = Math.round(perto + (a.moeda ? 15 : 0) - (negativo ? 40 : 0) + 10 * (1 - k / Math.max(1, naoVazias.length)));
      const ja = porValor.get(a.valor);
      if (!ja) porValor.set(a.valor, { valor: a.valor, moeda: a.moeda, rotulo, pontos, vezes: 1 });
      else {
        ja.vezes++;
        if (pontos > ja.pontos) {
          ja.pontos = pontos;
          ja.rotulo = rotulo ?? ja.rotulo;
        }
        ja.moeda = ja.moeda ?? a.moeda;
      }
    }
  });
  return [...porValor.values()].map(({ vezes, ...c }) => ({ ...c, pontos: c.pontos + Math.min(15, (vezes - 1) * 5) })).filter((c) => c.pontos > 0).sort((a, b) => b.pontos - a.pontos || b.valor - a.valor).slice(0, max);
}
function adivinharCasa(texto, casas) {
  const t = normalizar(texto);
  const contagem = casas.map((c) => {
    const base2 = normalizar(c.nome.replace(/\s*\(.*\)\s*$/, "").trim());
    if (base2.length < 3) return { id: c.id, base: base2, n: 0 };
    const re = new RegExp(`(^|[^a-z0-9])${base2.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}(?![a-z0-9])`, "g");
    return { id: c.id, base: base2, n: (t.match(re) ?? []).length };
  }).filter((c) => c.n > 0).sort((a, b) => b.n - a.n);
  if (!contagem.length) return null;
  if (contagem.length > 1 && (contagem[0].base === contagem[1].base || contagem[0].n < 2 * contagem[1].n)) return null;
  return contagem[0].id;
}
function redeValida(r) {
  if (!Array.isArray(r)) return [];
  return r.filter((x) => x && typeof x === "object" && typeof x.operacao === "string" && (x.falhou === true || x.corpo && typeof x.corpo === "object")).slice(0, 400).map((x) => x.falhou === true ? { operacao: x.operacao, falhou: true } : { operacao: x.operacao, corpo: x.corpo });
}
function lerComEscuta(p, host, fusoMinutos, porTexto) {
  const rede = redeValida(p.rede);
  if (!rede.length || !temLeitorRede(host)) return { r: porTexto() };
  try {
    const r = lerRede(host, rede, { fusoMinutos: fusoMinutos ?? -(/* @__PURE__ */ new Date()).getTimezoneOffset(), aba: p.aba });
    let trocadas = [];
    const t = p.texto ? porTexto() : null;
    if (t && !ehErro(t)) {
      if (!r.saldo && t.saldo) r.saldo = t.saldo;
      const pagaNoTexto = new Map(t.apostas.filter((a) => a.situacao === "ENCERRADA" && !a.talvezAberta && (a.retorno ?? 0) > 0).map((a) => [a.idExterno, a]));
      r.apostas = r.apostas.map((a) => {
        const tx = a.talvezAberta ? pagaNoTexto.get(a.idExterno) : void 0;
        if (!tx) return a;
        const { talvezAberta: _t, ...resto } = a;
        return { ...resto, resultado: tx.resultado, retorno: tx.retorno, odd: tx.odd };
      });
      const ids = new Set([...r.apostas, ...r.transacoes].map((x) => x.idExterno));
      const soNoTexto = t.apostas.filter((a) => !ids.has(a.idExterno));
      const fonteUnica = (a) => !!r.abertasCompletas && a.situacao === "ABERTA" && !a.talvezAberta;
      const semPar = semGemeasDoTexto(host, r.apostas, soNoTexto);
      const ficam = semPar.filter((a) => !fonteUnica(a));
      const foraDaLista = semPar.length - ficam.length;
      if (foraDaLista) r.avisos.push(`${foraDaLista} aposta(s) aberta(s) do texto da página não estavam na lista de abertas da ${casaDaRede(host)} (escuta) e ficaram de fora: vale a lista da casa.`);
      r.apostas.push(...ficam);
      trocadas = soNoTexto.filter((a) => !ficam.includes(a)).map((a) => a.idExterno);
      r.transacoes.push(...t.transacoes.filter((x) => !ids.has(x.idExterno) && !r.transacoes.some((e) => mesmaTransacaoDuel(e, x))));
      if (!r.abertasParaCruzar && t.abertasParaCruzar) r.abertasParaCruzar = t.abertasParaCruzar;
      if (!r.encerradasParaCruzar && t.encerradasParaCruzar) r.encerradasParaCruzar = t.encerradasParaCruzar;
    }
    return { r, ...trocadas.length ? { trocadas } : {} };
  } catch (e) {
    return { r: porTexto(), aviso: `A escuta da ${casaDaRede(host)} falhou (${e instanceof Error ? e.message : "erro"}); li pelo texto da página.` };
  }
}
function detalhesValidos(d) {
  if (!Array.isArray(d)) return void 0;
  const ok = d.filter((x) => x && typeof x.texto === "string" && Array.isArray(x.linha) && x.linha.every((c) => typeof c === "string")).slice(0, 200).map((x) => ({ linha: x.linha.slice(0, 10).map((c) => c.slice(0, 100)), texto: x.texto.slice(0, 2e3) }));
  return ok.length ? ok : void 0;
}
var hostDe = (url) => {
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return url;
  }
};
var base = (nome) => nome.replace(/\s*\(.*\)\s*$/, "").trim().toLowerCase();
var compacto = (s) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/[^a-z0-9]/g, "");
function casaPeloSite(host, casas) {
  const partes = host.toLowerCase().replace(/^www\./, "").split(".");
  const formas = new Set([partes.join(""), partes.slice(0, -1).join(""), ...partes.length === 2 ? [partes[0]] : []].map(compacto).filter((f) => f.length >= 3));
  const achadas = casas.filter((c) => formas.has(compacto(base(c.nome))));
  return achadas.length === 1 ? achadas[0].id : null;
}
function casaDaPagina(o, casas, lembrados) {
  const ativas = casas.filter((c) => !c.arquivada);
  if (lembrados[o.host] && casas.some((c) => c.id === lembrados[o.host])) return lembrados[o.host];
  if (o.leitor !== "universal") {
    const doLeitor = ativas.filter((c) => c.leitor === o.leitor);
    if (doLeitor.length === 1) return doLeitor[0].id;
    const porNome = ativas.filter((c) => c.moeda === "USD" && base(c.nome) === o.nomeCasa.toLowerCase());
    if (porNome.length === 1) return porNome[0].id;
  }
  return casaPeloSite(o.host, o.moeda ? ativas.filter((c) => c.moeda === o.moeda) : ativas) ?? adivinharCasa(o.texto, ativas);
}
function agruparPaginas(paginas, casas, lembrados, fusoMinutos) {
  const grupos = /* @__PURE__ */ new Map();
  const trocadasNoGrupo = /* @__PURE__ */ new Map();
  const repetidas = /* @__PURE__ */ new Set();
  for (const p of [...paginas].filter((x) => x.soAmostra !== true && x.fonte !== "prostake").sort((a, b) => String(a.lidaEm).localeCompare(String(b.lidaEm)))) {
    const host = hostDe(p.url);
    const { r, aviso: avisoEscuta, trocadas } = lerComEscuta(p, host, fusoMinutos, () => p.texto ? lerPagina(p.texto, { agora: new Date(p.lidaEm), fusoMinutos }, { host, titulo: p.titulo, url: p.url, aba: p.aba, detalhes: detalhesValidos(p.detalhes) }) : { erro: "nao_reconhecido", detalhe: p.problema ?? "Página vazia.", leitor: void 0 });
    const completo = !ehErro(r);
    const candidatos = !completo && r.erro !== "moeda_nao_suportada" && p.texto ? lerSaldoUniversal(p.texto, 3, { ignorar: Array.isArray(p.controles) ? p.controles.filter((x) => typeof x === "string") : [] }) : [];
    const leitor = completo ? r.leitor : "universal";
    const falhou = !completo && r.leitor ? r.leitor : null;
    const moedaLida = completo ? r.saldo?.moeda ?? r.apostas[0]?.moeda ?? r.transacoes[0]?.moeda : void 0;
    const vinculada = typeof p.casaId === "string" && casas.some((c) => c.id === p.casaId && !c.arquivada && (!moedaLida || c.moeda === moedaLida)) ? p.casaId : null;
    const casaId = vinculada ?? casaDaPagina({ host, leitor: falhou ? `falhou:${falhou}` : leitor, nomeCasa: completo ? r.nomeCasa : falhou ?? "", texto: p.texto, moeda: completo ? r.saldo?.moeda ?? r.apostas[0]?.moeda ?? r.transacoes[0]?.moeda : void 0 }, casas, lembrados);
    const chave = casaId ?? `site:${host}`;
    let g = grupos.get(chave);
    if (!g) {
      g = { chave, casaId, host, leitor, saldo: null, saldoEm: 0, candidatos: [], transacoes: [], apostas: [], paginas: [], avisos: [], semLeitorCompleto: true };
      grupos.set(chave, g);
    }
    const repetiuAtivo = completo && r.leitor === "stake" && /^(definido|settled)$/i.test((p.aba ?? "").trim()) && r.apostas.length > 0 && r.apostas.every((a) => a.situacao === "ABERTA");
    const detalheRepetiu = "a aba Definido não trocou e repetiu a lista do Ativo (nenhum resultado lido).";
    g.paginas.push({ url: p.url, aba: p.aba, ok: completo || candidatos.length > 0, detalhe: p.problema ?? (ehErro(r) ? r.detalhe : repetiuAtivo ? detalheRepetiu : void 0), vazia: !!p.texto && !p.problema && !completo && !falhou && !candidatos.length });
    if (repetiuAtivo) {
      repetidas.add(g.paginas[g.paginas.length - 1]);
      const av = `Stake: ${detalheRepetiu.replace(/^a/, "A")} Os fechamentos ficam para a próxima leitura; as abertas do Ativo valem.`;
      if (!g.avisos.includes(av)) g.avisos.push(av);
      continue;
    }
    if (p.problema && p.texto) g.avisos.push(`${p.aba ?? host}: ${p.problema}`);
    if (typeof p.aviso === "string" && p.aviso.trim()) {
      const av = p.aviso.trim().slice(0, 300);
      if (!g.avisos.includes(av)) g.avisos.push(av);
    }
    if (avisoEscuta && !g.avisos.includes(avisoEscuta)) g.avisos.push(avisoEscuta);
    if (trocadas) trocadasNoGrupo.set(chave, /* @__PURE__ */ new Set([...trocadasNoGrupo.get(chave) ?? [], ...trocadas]));
    if (ehErro(r) && r.leitor && p.texto) {
      g.falhouLeitor = r.leitor;
      const av = `O leitor da ${r.leitor} reconheceu ${p.aba ? `a aba ${p.aba}` : "a página"}, mas não conseguiu ler: ${r.detalhe} Baixe a amostra anônima (botão abaixo) e avise o Claude.`;
      if (!g.avisos.includes(av)) g.avisos.push(av);
    }
    const topo = /(^|\.)duel\.[a-z]+$/i.test(host) && ehMyBetsDuel({ host, url: p.url, aba: p.aba }) ? saldoTopoMyBets(p.texto ?? "") : null;
    if (completo) {
      if (g.leitor !== "universal" && g.leitor !== r.leitor) g.avisos.push(`Páginas de leitores diferentes (${g.leitor} e ${r.leitor}) na mesma casa: confira a casa escolhida.`);
      g.leitor = r.leitor;
      g.semLeitorCompleto = false;
      g.falhouLeitor = void 0;
      if (r.saldo && Date.parse(p.lidaEm) >= g.saldoEm) g.saldo = r.saldo, g.saldoEm = Date.parse(p.lidaEm);
      else if (topo != null && r.leitor === "duel") g.saldoTopo = topo;
      for (const t of r.transacoes) {
        const i = g.transacoes.findIndex((x) => x.idExterno === t.idExterno);
        if (i < 0) g.transacoes.push(t);
        else if (g.transacoes[i].semHora && !t.semHora) {
          const x = g.transacoes[i];
          const igual = Math.abs(x.valor - t.valor) < 5e-3 && (x.valorBrl == null || t.valorBrl != null && Math.abs(x.valorBrl - t.valorBrl) < 5e-3);
          if (igual) g.transacoes[i] = t;
          else g.avisos.push(`${t.idExterno}: a escuta e o texto da página mostram valores diferentes; valeu o texto.`);
        }
      }
      for (const a of r.apostas) {
        const i = g.apostas.findIndex((x) => x.idExterno === a.idExterno);
        if (i < 0) g.apostas.push(a);
        else if (a.situacao === "ENCERRADA") g.apostas[i] = a;
      }
      if (r.abertasParaCruzar) g.abertasParaCruzar = [...g.abertasParaCruzar ?? [], ...r.abertasParaCruzar];
      if (r.encerradasParaCruzar && r.todasMyBets) g.encerradasParaCruzar = [...g.encerradasParaCruzar ?? [], ...r.encerradasParaCruzar];
      if (r.abertasCompletas) g.abertasNaCasa = { leitor: r.leitor, em: p.lidaEm, apostas: r.abertasCompletas };
      if (r.conta) g.conta = juntarContas(g.conta, r.conta);
      if (r.todasMyBets) {
        const cartoes = [...r.todasMyBets.cartoes].sort((a, b) => Date.parse(b.data) - Date.parse(a.data)).slice(0, 500);
        const ts = cartoes.map((c) => Date.parse(c.data)).filter(Number.isFinite);
        const inteira = r.todasMyBets.completa && cartoes.length === r.todasMyBets.cartoes.length;
        const desde = inteira || !ts.length ? null : new Date(Math.min(...ts)).toISOString();
        g.todasNaCasa = { leitor: r.leitor, em: p.lidaEm, desde, tabelaDesde: "", cartoes };
      }
      juntarParaPlanilhar(g, r);
      if (r.bilhetes?.length) g.bilhetes = [...g.bilhetes ?? [], ...r.bilhetes.map((b) => ({ ...b, lidaEm: Date.parse(p.lidaEm) || 0 }))];
      if (r.apostas.some((a) => a.situacao === "ENCERRADA" && /^oddsturbo:[A-Z0-9]{6,12}:/.test(a.idExterno))) g.resolvidasEm = Math.max(g.resolvidasEm ?? 0, Date.parse(p.lidaEm) || 0);
      for (const av of r.avisos) if (!g.avisos.includes(av)) g.avisos.push(av);
    } else if (candidatos.length && !g.candidatos.length) g.candidatos = candidatos;
  }
  for (const [chave, ids] of trocadasNoGrupo) {
    const g = grupos.get(chave);
    if (g) g.apostas = g.apostas.filter((a) => !(a.situacao === "ABERTA" && ids.has(a.idExterno)));
  }
  for (const g of grupos.values()) {
    const antigos = new Set(g.apostas.flatMap((a) => a.idAntigo?.startsWith("oddsturbo:aberta:") ? [a.idAntigo] : []));
    if (antigos.size) {
      g.apostas = g.apostas.filter((a) => !antigos.has(a.idExterno));
      if (g.paraPlanilhar) g.paraPlanilhar = g.paraPlanilhar.filter((e) => !antigos.has(e.id));
    }
    const completasRes = /* @__PURE__ */ new Map();
    const selDaChave = /* @__PURE__ */ new Map();
    for (const a of g.apostas) {
      const m = a.situacao === "ENCERRADA" && a.resultado ? /^oddsturbo:[A-Z0-9]{6,12}:([0-9a-f]{8}:\d+\.\d{2}):/.exec(a.idExterno) : null;
      if (m) completasRes.set(`${m[1]}:${a.resultado}`, (completasRes.get(`${m[1]}:${a.resultado}`) ?? 0) + 1);
      if (m) selDaChave.set(`${m[1]}:${a.resultado}`, a.planilhar?.selecao ?? a.descricao);
    }
    if (completasRes.size) {
      const tirar = /* @__PURE__ */ new Set();
      for (const a of g.apostas) {
        const m = /^oddsturbo:resolvida:([0-9a-f]{8}:\d+\.\d{2}):\d+$/.exec(a.idExterno);
        const ch = m && a.resultado ? `${m[1]}:${a.resultado}` : null;
        const n = ch ? completasRes.get(ch) ?? 0 : 0;
        if (ch && n > 0) {
          completasRes.set(ch, n - 1);
          tirar.add(a.idExterno);
        }
      }
      const norm = (s) => s.toLowerCase().replace(/\s+/g, " ").trim();
      for (const a of g.apostas) {
        if (tirar.has(a.idExterno) || !a.resultado || !/^oddsturbo:resolvida:/.test(a.idExterno)) continue;
        const sel = norm(a.descricao);
        const fim = `:${a.valor.toFixed(2)}:${a.resultado}`;
        const k = sel.length >= 3 ? [...completasRes].find(([ch, n]) => n > 0 && ch.endsWith(fim) && (norm(selDaChave.get(ch) ?? "").includes(sel) || sel.includes(norm(selDaChave.get(ch) ?? "")))) : void 0;
        if (k) {
          completasRes.set(k[0], k[1] - 1);
          tirar.add(a.idExterno);
        }
      }
      g.apostas = g.apostas.filter((a) => !tirar.has(a.idExterno));
      if (g.paraPlanilhar) g.paraPlanilhar = g.paraPlanilhar.filter((e) => !tirar.has(e.id));
    }
    const bilhetes = new Map((g.bilhetes ?? []).map((b) => [b.codigo, b]));
    if (bilhetes.size) {
      const trocadas = /* @__PURE__ */ new Map();
      for (const a of g.apostas) {
        const m = a.situacao === "ENCERRADA" ? /^oddsturbo:([A-Z0-9]{6,12}):/.exec(a.idExterno) : null;
        const b = m ? bilhetes.get(m[1]) : void 0;
        if (!b || Math.abs(b.aposta - a.valor) > 5e-3 || a.retorno != null && Math.abs(b.retorno - a.retorno) <= 0.01) continue;
        if (b.retorno < 5e-3 && b.lidaEm < (g.resolvidasEm ?? 0)) continue;
        if (b.retorno < 5e-3) {
          g.avisos.push(`OddsTurbo ${m[1]}: o cartão diz ${a.resultado ?? "?"} (R$ ${(a.retorno ?? 0).toFixed(2)}), mas a página Transações ainda não mostra dinheiro de volta — confira na casa.`);
          continue;
        }
        const resultado = Math.abs(b.retorno - a.valor) <= 0.01 ? "VOID" : "GREEN";
        g.avisos.push(`OddsTurbo ${m[1]}: o cartão diz ${a.resultado ?? "?"} (R$ ${(a.retorno ?? 0).toFixed(2)}), a página Transações mostra R$ ${b.retorno.toFixed(2)} de volta — valeu a página Transações.`);
        trocadas.set(a.idExterno, { resultado, retorno: b.retorno });
      }
      if (trocadas.size) {
        g.apostas = g.apostas.map((a) => trocadas.has(a.idExterno) ? { ...a, ...trocadas.get(a.idExterno) } : a);
        if (g.paraPlanilhar) g.paraPlanilhar = g.paraPlanilhar.map((e) => trocadas.has(e.id) ? { ...e, ...trocadas.get(e.id) } : e);
      }
    }
    const semJogo = g.apostas.filter((a) => a.situacao === "ABERTA" && a.idExterno.startsWith("oddsturbo:aberta:") && !a.planilhar?.multipla).length;
    if (semJogo) g.avisos.push(`OddsTurbo: ${semJogo} aposta(s) em aberto sem jogo, data e tipo de mercado (a aba "Em Aberto" de Minhas apostas não foi lida): não vão para o Planilhar.`);
  }
  const ultima = Math.max(0, ...paginas.filter((p) => p.fonte !== "prostake").map((p) => Date.parse(p.lidaEm)).filter(Number.isFinite));
  const falhaNoSite = /* @__PURE__ */ new Map();
  for (const g of grupos.values()) for (const p of g.paginas) if (!p.ok || !!p.detalhe) falhaNoSite.set(hostDe(p.url), [...falhaNoSite.get(hostDe(p.url)) ?? [], p]);
  for (const g of grupos.values()) {
    const ruins = [.../* @__PURE__ */ new Set([...g.paginas.filter((p) => !p.ok || !!p.detalhe), ...g.paginas.flatMap((p) => falhaNoSite.get(hostDe(p.url)) ?? [])])];
    if (!ruins.length) {
      cruzarAbertasDuel(g, ultima || Date.now());
      if (g.leitor === "duel") {
        const tabela = g.apostas.filter((a) => a.idExterno.startsWith("duel:bet:")).map((a) => Date.parse(a.data)).filter(Number.isFinite);
        if (!g.abertasNaCasa || !g.todasNaCasa || !tabela.length) {
          if (g.abertasNaCasa || g.todasNaCasa) g.avisos.push(`Duel: sem ${[!g.abertasNaCasa && "a lista Open", !g.todasNaCasa && 'o filtro "All"', !tabela.length && "a tabela Sports"].filter(Boolean).join(", ")} da My Bets nesta leitura, nenhuma aposta aberta foi fechada, reaberta ou criada.`);
          delete g.abertasNaCasa;
          delete g.todasNaCasa;
        } else g.todasNaCasa.tabelaDesde = new Date(Math.min(...tabela)).toISOString();
      }
      continue;
    }
    if (!(g.leitor === "stake" && ruins.every((p) => repetidas.has(p)))) delete g.abertasNaCasa;
    delete g.todasNaCasa;
    const fora6 = g.apostas.filter((a) => a.situacao === "ENCERRADA" || a.talvezAberta).length;
    g.apostas = g.apostas.filter((a) => a.situacao !== "ENCERRADA" && !a.talvezAberta);
    delete g.encerradasParaCruzar;
    g.avisos = g.avisos.filter((a) => !/Payout "-"/.test(a));
    const quais = ruins.map((p) => p.aba ?? hostDe(p.url)).join(", ");
    g.avisos.push(`Leitura incompleta (falhou: ${quais}), nenhum fechamento de aposta proposto nesta leitura${fora6 ? ` (${fora6} aposta(s) com resultado ficaram de fora)` : ""}; tente de novo.`);
  }
  for (const g of grupos.values()) if (!g.saldo && g.saldoTopo != null && g.paginas.some((p) => /\/transactions\//.test(p.url))) g.saldo = { valor: g.saldoTopo, moeda: "USD" };
  const novas = new Set(casas.filter((c) => c.nova === true && (c.inicialNestaLeitura === true || !Number(c.saldoAtual ?? 0))).map((c) => c.id));
  return [...grupos.values()].map(({ saldoEm: _s, saldoTopo: _t, ...g }) => {
    if (g.leitor !== "universal") return { ...g, candidatos: [] };
    if (!g.saldo && g.casaId && novas.has(g.casaId) && g.candidatos.length) {
      const c = g.candidatos[0];
      const moeda = c.moeda ?? casas.find((x) => x.id === g.casaId)?.moeda ?? "BRL";
      return { ...g, saldo: { valor: c.valor, moeda }, candidatos: [], saldoInicial: true };
    }
    return g;
  });
}
function juntarParaPlanilhar(g, r) {
  const lista = g.paraPlanilhar = g.paraPlanilhar ?? [];
  const por = (e) => {
    const i = lista.findIndex((x) => x.id === e.id);
    const nr = (x) => !!x.planilhar?.naoReconhecido;
    if (i < 0) lista.push(e);
    else if (nr(e) !== nr(lista[i])) {
      if (nr(lista[i])) lista[i] = e;
    } else if (!e.aberta || lista[i].aberta) lista[i] = { ...e, ...e.planilhar || !lista[i].planilhar ? {} : { planilhar: lista[i].planilhar } };
  };
  if (r.leitor === "duel") {
    for (const c of r.todasMyBets?.cartoes ?? []) por({ id: c.idExterno, valor: c.valor, aberta: c.aberta, ...c.resultado ? { resultado: c.resultado } : {}, retorno: c.retorno ?? null, ...c.planilhar ? { planilhar: c.planilhar } : {} });
    return;
  }
  for (const a of [...r.apostas, ...r.soPlanilhar ?? []]) {
    if (a.talvezAberta) continue;
    por({ id: a.idExterno, moeda: a.moeda, valor: a.valor, aberta: a.situacao === "ABERTA", ...a.resultado ? { resultado: a.resultado } : {}, retorno: a.retorno ?? null, ...a.planilhar ? { planilhar: a.planilhar } : {} });
  }
}
var DOIS_MIN = 2 * 6e4;
function cruzarAbertasDuel(g, _agora = Date.now()) {
  const enc = g.abertasParaCruzar ? (g.encerradasParaCruzar ?? []).map((x) => ({ ...x, t: Date.parse(x.data) })) : [];
  const abertasOpen = (g.abertasParaCruzar ?? []).map((x) => ({ valor: x.valor, t: Date.parse(x.data) }));
  if (enc.length) {
    const casa = (a, x) => Math.abs(x.valor - a.valor) <= 0.02 && Math.abs(x.t - Date.parse(a.data)) <= DOIS_MIN;
    const naOpen = (a, x) => Math.abs(x.valor - a.valor) <= 5e-3 && Math.abs(x.t - Date.parse(a.data)) <= DOIS_MIN;
    const tracos2 = g.apostas.filter((a) => a.talvezAberta);
    const resDe = (c) => c.perdida ? { resultado: "RED", retorno: 0 } : c.retorno !== void 0 && c.resultado && c.resultado !== "RED" ? { resultado: c.resultado, retorno: c.retorno } : null;
    const mesmoRes = (x, y) => !!x && !!y && x.resultado === y.resultado && y.retorno !== void 0 && Math.abs(x.retorno - y.retorno) <= 0.01 + 1e-9;
    const tomados = /* @__PURE__ */ new Set();
    const pagas = g.apostas.filter((l) => l.idExterno.startsWith("duel:bet:") && l.situacao === "ENCERRADA" && !l.talvezAberta && l.resultado);
    for (const l of pagas) {
      const t = Date.parse(l.data);
      const lr = { resultado: l.resultado, retorno: l.retorno ?? (l.resultado === "RED" ? 0 : void 0) };
      const c = enc.filter((x) => !tomados.has(x) && casa(l, x) && mesmoRes(resDe(x), lr)).sort((x, y) => Math.abs(x.t - t) - Math.abs(y.t - t))[0];
      if (c) tomados.add(c);
    }
    const livresEnc = enc.filter((x) => !tomados.has(x));
    let perdidas = 0;
    let outras = 0;
    g.apostas = g.apostas.map((a) => {
      if (!a.talvezAberta) return a;
      if (abertasOpen.some((x) => naOpen(a, x))) return a;
      let grupoT = [a];
      let grupoC = livresEnc.filter((x) => casa(a, x));
      if (!grupoC.length) return a;
      for (let mudou = true; mudou; ) {
        const t2 = tracos2.filter((o) => grupoC.some((x) => casa(o, x)));
        const c2 = livresEnc.filter((x) => t2.some((o) => casa(o, x)));
        mudou = t2.length > grupoT.length || c2.length > grupoC.length;
        grupoT = t2;
        grupoC = c2;
      }
      if (grupoC.length !== grupoT.length || grupoT.some((o) => !grupoC.some((x) => casa(o, x)))) return a;
      const res = resDe(grupoC[0]);
      if (!res || grupoC.some((x) => !mesmoRes(res, resDe(x)))) return a;
      const c = grupoC.filter((x) => casa(a, x)).length === 1 ? grupoC.find((x) => casa(a, x)) : { inicioJogo: void 0 };
      if (res.resultado === "RED") perdidas++;
      else outras++;
      const { talvezAberta: _t, ...resto } = a;
      return { ...resto, ...res, ...res.retorno > 0 ? { odd: Math.round(res.retorno / a.valor * 1e3) / 1e3 } : {}, ...c.inicioJogo && !a.inicioJogo ? { inicioJogo: c.inicioJogo } : {} };
    });
    if (perdidas + outras) g.avisos.push(`Duel: ${perdidas} perdida(s) e ${outras} ganha(s)/devolvida(s) com Payout "-" decidida(s) pela My Bets → All.`);
  }
  if (!g.abertasParaCruzar) {
    const sem3 = g.apostas.filter((a) => a.talvezAberta).length;
    if (sem3) g.avisos.push(`Duel: ${sem3} aposta(s) com Payout "-" sem a My Bets lida, não decidi (ficam desmarcadas; marque só se perdeu).`);
    return;
  }
  const livres = g.abertasParaCruzar.map((x) => ({ ...x, t: Date.parse(x.data), usada: false }));
  const pares = /* @__PURE__ */ new Map();
  const tracos = g.apostas.filter((x) => x.talvezAberta);
  const candidatos = tracos.flatMap((a) => {
    const t = Date.parse(a.data);
    return livres.flatMap((x, k) => Math.abs(x.valor - a.valor) <= 5e-3 && Math.abs(x.t - t) <= DOIS_MIN ? [{ id: a.idExterno, k, dt: Math.abs(x.t - t), t }] : []);
  });
  candidatos.sort((x, y) => x.dt - y.dt || x.t - y.t || x.k - y.k);
  for (const c of candidatos) {
    if (pares.get(c.id) || livres[c.k].usada) continue;
    livres[c.k].usada = true;
    pares.set(c.id, true);
  }
  const tsTabela = g.apostas.filter((a) => a.idExterno.startsWith("duel:bet:")).map((a) => Date.parse(a.data)).filter(Number.isFinite);
  const inicioTabela = tsTabela.length ? Math.min(...tsTabela) - DOIS_MIN : -Infinity;
  const antesDaTabela = livres.filter((x) => !x.usada && x.t < inicioTabela).length;
  let abertas = 0;
  g.apostas = g.apostas.map((a) => {
    if (!a.talvezAberta || !pares.get(a.idExterno)) return a;
    const { talvezAberta: _t, resultado: _r, retorno: _v, ...resto } = a;
    abertas++;
    return { ...resto, situacao: "ABERTA" };
  });
  const semDecidir = g.apostas.filter((a) => a.talvezAberta).length;
  const sobra = livres.filter((x) => !x.usada && (!Number.isFinite(x.t) || x.t >= inicioTabela)).length;
  if (antesDaTabela) g.avisos.push(`Duel: ${antesDaTabela} aposta(s) aberta(s) da My Bets feitas antes da linha mais antiga da tabela Sports lida (fora da página), não entram no casamento.`);
  if (abertas) g.avisos.push(`Duel: ${abertas} aposta(s) com Payout "-" ainda aberta(s) (achadas na My Bets → Open).`);
  if (semDecidir) g.avisos.push(`Duel: ${semDecidir} aposta(s) com Payout "-" sem confirmação na My Bets (nem na Open, nem no All), não decidi: ficam desmarcadas; marque só se perdeu.`);
  if (sobra) g.avisos.push(`Duel: ${sobra} aposta(s) aberta(s) da My Bets sem linha na tabela Sports, confira se a página Sports foi lida até o fim.`);
}
var VERSAO_LEITORES = "2026-11-27";
function urlsSemResultado(grupos) {
  const porUrl = /* @__PURE__ */ new Map();
  for (const g of grupos) for (const p of g.paginas) porUrl.set(p.url, (porUrl.get(p.url) ?? true) && !!p.vazia);
  return [...porUrl].filter(([, v]) => v).map(([u]) => u);
}
function juntarSemResultado(anteriores, grupos) {
  const lidas = new Set(grupos.flatMap((g) => g.paginas.map((p) => p.url)));
  return [.../* @__PURE__ */ new Set([...anteriores.filter((u) => !lidas.has(u)), ...urlsSemResultado(grupos)])];
}
var transacaoDuvidosa = (t) => t.situacao === "nova — mesmo dia do corte";
var transacaoNova = (t) => t.situacao.startsWith("nova") || t.situacao === "pendente na casa";
function contarApostasLidas(apostas) {
  const sai = (a) => a.acao === "SUMIU";
  const mostradas = apostas.filter((a) => !sai(a));
  const abertas = mostradas.filter((a) => a.situacao === "ABERTA");
  return { saemDoEmApostas: apostas.filter(sai).length, lidas: mostradas.length, abertas: abertas.length, abertasNovas: abertas.filter((a) => a.acao !== "NADA" && a.incluir).length, abertasNoApp: abertas.filter((a) => a.acao === "NADA").length, abertasDeFora: abertas.filter((a) => a.acao !== "NADA" && !a.incluir).length, antesDoSaldoInicial: apostas.filter((a) => a.estado.startsWith("antes do saldo inicial")).length };
}
function textoApostasLidas(c) {
  if (!c.lidas) return "";
  let t = `a casa mostrou ${c.lidas} aposta(s)`;
  if (c.abertas) t += `, ${c.abertas} aberta(s): ${c.abertasNovas} nova(s) agora, ${c.abertasNoApp} já na extensão${c.abertasDeFora ? `, ${c.abertasDeFora} deixada(s) de fora` : ""}`;
  if (c.saemDoEmApostas) t += ` · ${c.saemDoEmApostas} saem do Em apostas (não estão mais abertas na casa)`;
  if (c.antesDoSaldoInicial) t += ` · ${c.antesDoSaldoInicial} antes do saldo inicial (não entra)`;
  return t;
}
var apostaDuvidosa = (a) => a.acao !== "NADA" && !a.avisoMarcada && (!!a.aviso || /confira/i.test(a.estado));
function montarEnvio(g, previa, marcadas, abertas) {
  const tDuv = new Set(previa.itens.filter(transacaoDuvidosa).map((t) => t.idExterno));
  const aPrev = new Map(previa.apostas.map((a) => [a.idExterno, a]));
  const tPrev = new Set(previa.itens.map((t) => t.idExterno));
  const transacoes = g.transacoes.filter((t) => tPrev.has(t.idExterno) && (tDuv.has(t.idExterno) ? marcadas[t.idExterno] === true : marcadas[t.idExterno] !== false));
  const escolhas = [];
  const apostas = g.apostas.filter((a) => {
    const p = aPrev.get(a.idExterno);
    if (!p) return false;
    const duv = apostaDuvidosa(p);
    if (duv && marcadas[a.idExterno] !== true) return false;
    const e = { idExterno: a.idExterno };
    if (p.escolhivel && a.idExterno in marcadas) e.incluir = marcadas[a.idExterno];
    if (a.idExterno in abertas) e.aberta = abertas[a.idExterno];
    if (e.incluir !== void 0 || e.aberta !== void 0) escolhas.push(e);
    return true;
  });
  const lidas = new Set(g.apostas.map((a) => a.idExterno));
  for (const p of previa.apostas) if (!lidas.has(p.idExterno) && p.escolhivel && p.idExterno in marcadas) escolhas.push({ idExterno: p.idExterno, incluir: marcadas[p.idExterno] });
  return { casaId: g.casaId, leitor: g.leitor, transacoes, apostas, escolhas, ...g.conta ? { conta: g.conta } : {}, ...g.abertasNaCasa ? { abertasNaCasa: g.abertasNaCasa } : {}, ...g.todasNaCasa ? { todasNaCasa: g.todasNaCasa } : {} };
}
function resultadoDasCasas(grupos, saldoAuto, previas, confirmadas = {}, onde = "na extensão") {
  const out = {};
  const falhou = (motivo) => ({ ok: false, aviso: motivo, estado: "falhou", motivo });
  const confirmar = (motivo) => ({ ok: true, estado: "confirmar", motivo });
  for (const g of grupos) {
    if (!g.casaId) continue;
    const ruim = g.paginas.find((p2) => !p2.ok);
    if (ruim) {
      out[g.casaId] = falhou(ruim.detalhe || "Uma página não foi lida.");
      continue;
    }
    const s = saldoAuto[g.chave];
    const p = previas[g.chave];
    const temItens = g.transacoes.length > 0 || g.apostas.length > 0;
    if (s?.status === "gravando" || !s && g.saldo && (g.leitor !== "universal" || g.saldoInicial) || temItens && !p) continue;
    if (s?.status === "erro") {
      out[g.casaId] = falhou(`O saldo não foi gravado: ${s.erro ?? "erro"}`);
      continue;
    }
    if (p && "erro" in p) {
      out[g.casaId] = falhou(`Apostas e transações não conferidas: ${p.erro}`);
      continue;
    }
    if (confirmadas[g.casaId]) {
      out[g.casaId] = { ok: true, estado: "ok", motivo: `confirmado ${onde}` };
      continue;
    }
    const motivos = [];
    if (s?.status === "suspeita") motivos.push("saldo suspeito (muito diferente do anterior): confirme no resumo");
    if (g.leitor === "universal" && !g.saldo) {
      if (g.candidatos.length) motivos.push("toque no saldo certo no resumo");
      else {
        out[g.casaId] = falhou("Não achei o saldo na página.");
        continue;
      }
    } else if (!g.saldo && !temItens) {
      out[g.casaId] = falhou("Não achei o saldo na página.");
      continue;
    }
    const novos = p ? p.itens.filter(transacaoNova).length + p.apostas.filter((a) => a.acao !== "NADA" && a.incluir).length : 0;
    if (novos) motivos.push(`${novos} ${novos === 1 ? "item novo espera" : "itens novos esperam"} o Confirmar tudo ${onde}`);
    out[g.casaId] = motivos.length ? confirmar(motivos.join("; ")) : { ok: true, estado: "ok", motivo: g.saldo ? "saldo gravado" : "nada novo" };
  }
  return out;
}
var REGRAS = [["EMAIL", /[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/g], ["CARTEIRA", /\b0x[a-fA-F0-9]{40}\b/g], ["CARTEIRA", /\b(?:bc1|ltc1|tb1)[a-z0-9]{25,87}\b/gi], ["CARTEIRA", /\b[13][a-km-zA-HJ-NP-Z1-9]{25,34}\b/g], ["CARTEIRA", /\bT[1-9A-HJ-NP-Za-km-z]{33}\b/g], ["CARTEIRA", /\b[LMr][a-km-zA-HJ-NP-Z1-9]{25,34}\b/g], ["CARTEIRA", /\b[1-9A-HJ-NP-Za-km-z]{32,44}\b/g], ["HASH", /\b(?:0x)?[a-fA-F0-9]{24,}\b/g], ["HASH", /\b[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}\b/g], ["HASH", /\b(?:0x)?[a-zA-Z0-9]{4,10}(?:…|\.\.\.)[a-zA-Z0-9]{3,10}\b/g], ["CPF", /\b\d{3}\.\d{3}\.\d{3}-\d{2}\b/g], ["CPF", /(?<![\w*])(?=[\d.*-]*\d)[\d*]{3}\.[\d*]{3}\.[\d*]{3}-[\d*]{2}(?![\w*])/g], ["CPF", /(?<=\bCPF:?\s?)\d{11}\b/gi], ["TELEFONE", /(?:\+\d{1,3}\s?)?\(?\d{2}\)?\s?9?\d{4}-\d{4}\b/g], ["ID", /\b\d{10,}\b/g], ["ID", /\b(?=[A-Za-z0-9_-]*\d)(?=[A-Za-z0-9_-]*[A-Za-z])[A-Za-z0-9_-]{16,}\b/g], ["USUARIO", /(^|\s)@[A-Za-z0-9_.]{3,}/g], ["ID", /(?<=\bID:?\s?)\d{5,9}\b/g]];
var LINHA_ID = /^\s*(?:ID|CPF):?\s?\[(?:ID|CPF)-\d+\]\s*$/;
var PARECE_NOME = /^\s*[A-Za-zÀ-ÿ'´`-]{2,}(?:\s+[A-Za-zÀ-ÿ'´`-]{2,}){1,4}\s*$/;
var ROTULOS_USUARIO = /^\s*(?:username|user ?name|usuário|usuario|nome de usuário|nome|name|apelido|nickname|perfil|profile|conta|account|player|jogador|logged in as|conectado como|progresso vip|vip progress)\s*:?\s*$/i;
var ROTULO_INLINE = /\b(username|user ?name|usuário|usuario|nome de usuário|apelido|nickname|logged in as|conectado como|olá|ola|hi|hello|welcome|bem-vindo|bem vindo)(\s*[:,]?\s+)([^\s,!.]{2,40})/gi;
var escapar = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
function anonimizar(texto, meusNomes = []) {
  const mapas = {};
  const marcador = (tipo, original) => {
    const m = mapas[tipo] ??= /* @__PURE__ */ new Map();
    if (!m.has(original)) m.set(original, `[${tipo}-${m.size + 1}]`);
    return m.get(original);
  };
  let t = texto;
  for (const nome of meusNomes.map((n) => n.trim()).filter((n) => n.length >= 2).sort((a, b) => b.length - a.length)) t = t.replace(new RegExp(escapar(nome), "gi"), (c) => marcador("USUARIO", c.toLowerCase()));
  for (const [tipo, re] of REGRAS) {
    t = t.replace(re, (casou, ...g) => {
      if (tipo === "USUARIO") {
        const prefixo = typeof g[0] === "string" ? g[0] : "";
        return prefixo + marcador(tipo, casou.slice(prefixo.length));
      }
      return marcador(tipo, casou);
    });
  }
  t = t.replace(ROTULO_INLINE, (_, rotulo, sep, nome) => nome.startsWith("[") ? `${rotulo}${sep}${nome}` : `${rotulo}${sep}${marcador("USUARIO", nome)}`);
  const linhas = t.split(/\r?\n/);
  for (let i = 0; i < linhas.length - 1; i++) {
    if (ROTULOS_USUARIO.test(linhas[i])) {
      const prox = linhas[i + 1].trim();
      if (prox && !prox.startsWith("[") && prox.length <= 40 && !/\d[.,]\d/.test(prox)) linhas[i + 1] = linhas[i + 1].replace(prox, marcador("USUARIO", prox));
    }
  }
  for (let i = 1; i < linhas.length; i++) {
    if (linhas[i].trim() !== ":") continue;
    const l = linhas[i - 1].trim();
    if (l && !l.startsWith("[") && l.length <= 40 && !/\d[.,]\d/.test(l)) linhas[i - 1] = linhas[i - 1].replace(l, marcador("USUARIO", l));
  }
  for (let i = 0; i < linhas.length; i++) {
    if (!LINHA_ID.test(linhas[i])) continue;
    for (const passo of [-1, 1]) {
      let j = i + passo;
      if ((linhas[j] ?? "").trim() === "") j += passo;
      const l = (linhas[j] ?? "").trim();
      if (l && PARECE_NOME.test(l)) linhas[j] = linhas[j].replace(l, marcador("USUARIO", l));
    }
  }
  return { texto: linhas.join("\n"), contagem: Object.fromEntries(Object.entries(mapas).map(([k, m]) => [k, m.size])) };
}
var HOST_TERCEIRO = /intercom|useinsider|sanity\.io|google|gstatic|facebook|segment|sentry|datadog|hotjar|amplitude|mixpanel|cloudflareinsights|clarity|tiktok|doubleclick|onesignal|zendesk|livechat|fullstory|optimizely|launchdarkly|statsig|growthbook|braze|appsflyer|branch\.io|snapchat|twitter|bing|yandex|newrelic|bugsnag|logrocket|smartico|smartikowheel|smartigaming|walletconnect|web3modal|flowmetric|bundlecda|seon|\.on\.aws$|ipwho|ipapi|ipinfo|ip-api|ipify|ipgeolocation|geoip|jivosite|betsync/i;
var BANCO_DO_SITE = /^(firestore\.googleapis\.com|[a-z0-9-]+\.firebaseio\.com|firebasestorage\.googleapis\.com)$/i;
var ROTA_SEM_DADOS = /\/translations?\/|\/lang\/[a-z]{2}(-[a-z]{2})?\.json$|\/sdui\/templates/i;
var ROTA_PESSOAL = /login|logout|auth|passkey|session|kyc|identity|profile|password|2fa|tfa|otp|verify|captcha|turnstile|feature-?flag|\/flags|permission|preference|register|signup|cdn-cgi|initialuser|userinfo|currentuser|usermeta|\/me$|^me$|personal|veriff|intercom|announcement|nudge|tracker|heartbeat|fingerprint|geoip|geo-?location|^\/fp\/|visitor|consents|httpapi|product-visits/i;
var CHAVE_SENSIVEL = /token|senha|password|passwd|secret|session|cookie|authorization|e-?mail|phone|telefone|celular|cpf|cnpj|^nome$|nome_?completo|titular|document|address|endereco|iban|pix|2fa|otp|apikey|api_?key|seed|hash|jwt|signature|^dob$|birth|^first_?name$|^last_?name$|^full_?name$|^user_?name$|^nick_?name$|^display_?name$|^city|^zip|postal|^region_?name|street|^ip$|^ip_?address|user_?ids?$|^uuid$|insider_id|anonymous_id|targeting_?key|login_?code|signup_?code|referr|affiliate|wallet|^uid$|^channel$|socket_?id|latitude|longitude|^lat$|^lng$|^lon$|^isp$|^org$|^asn$|player_?id|customer_?id|account_?id|secure_?id|vault_?id|public_?user_?name|ext_?user|device_?id|deviceid|payment_?session|payment_?method_?ref|^cda_|trace_?id/i;
var CHAVE_DE_USUARIO = /^(e-?mail|email_?address|phone|phone_?number|dob|birthday|date_?of_?birth)$/i;
var NOME_DE_USUARIO = /^(name|username|user_?name|nick_?name|display_?name|login)$/i;
var PAI_USUARIO = /^(user|owner|player|account|viewer|customer|member)$/i;
var ID_OU_NOME = /^(id|uuid|name|username|user_?name|nick_?name|display_?name|login)$/i;
var ID_DO_USUARIO = /^(id|uuid|hash_?id|uid)$/i;
var URL_NO_TEXTO = /https?:\/\/[^\s"'<>]+/g;
var PADROES_VALOR = [/[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/g, /\b\d{3}\.\d{3}\.\d{3}-\d{2}\b/g, /\b\d{2}\.\d{3}\.\d{3}\/\d{4}-\d{2}\b/g, /(?:\+55\s?)?\(?\b\d{2}\)?\s?9\d{4}-?\d{4}\b/g, /\beyJ[\w-]{8,}\.[\w-]{8,}(?:\.[\w-]+)?/g, /\bBearer\s+[\w.~+/-]+=*/gi, /\b(?:\d{1,3}\.){3}\d{1,3}\b/g, /\b0x[a-fA-F0-9]{41,}/g, /\b0x[a-fA-F0-9]{40}\b/g, /\b(?:bc1|ltc1|tb1)[a-z0-9]{25,87}\b/gi, /\b[13LMT][a-km-zA-HJ-NP-Z1-9]{25,34}\b/g, /\b(?=[1-9A-HJ-NP-Za-km-z]*\d)(?=[1-9A-HJ-NP-Za-km-z]*[a-z])(?=[1-9A-HJ-NP-Za-km-z]*[A-Z])[1-9A-HJ-NP-Za-km-z]{32,44}\b/g, /\b[a-fA-F0-9]{32,}\b/g];
var OCULTO = "[oculto]";
var CONTRATOS_PUBLICOS = /* @__PURE__ */ new Set(["0x833589fcd6edb6e08f4c7c32d4f71b54bda02913", "0xa0b86991c6218b36c1d19d4a2e9eb0ce3606eb48", "0xdac17f958d2ee523a2206206994597c13d831ec7", "0x3c499c542cef5e3811e1192ce70d8cc03d5c3359", "0x2791bca1f2de4661ed88a30c99a7a9449aa84174", "0xc2132d05d31c914a87c6611c10748aeb04b58e8f"]);
var CARTEIRA_EVM = /\b0x[a-fA-F0-9]{40}\b/g;
var escapar2 = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
var Identidades = class {
  constructor() {
    this.nomes = /* @__PURE__ */ new Set();
  }
  adicionar(v) {
    if (typeof v === "string" && v.trim().length >= 3 && v !== OCULTO) this.nomes.add(v.trim());
    else if (typeof v === "number" && Number.isInteger(v) && String(v).length >= 6) this.nomes.add(String(v));
  }
  limparTexto(s) {
    let t = s;
    for (const n of [...this.nomes].sort((a, b) => b.length - a.length)) t = t.replace(new RegExp(/^\d+$/.test(n) ? `(?<!\\d)${n}(?!\\d)` : escapar2(n), "gi"), "[usuario]");
    return t;
  }
};
function limparString(s, ids) {
  let t = ids.limparTexto(s).replace(URL_NO_TEXTO, (u) => u.includes("?") || u.includes("#") ? limparUrl(u) : u);
  const contratos = [];
  t = t.replace(CARTEIRA_EVM, (a) => CONTRATOS_PUBLICOS.has(a.toLowerCase()) ? `\0${contratos.push(a) - 1}\0` : a);
  for (const re of PADROES_VALOR) t = t.replace(re, OCULTO);
  return contratos.length ? t.replace(/\u0000(\d+)\u0000/g, (_, i) => contratos[Number(i)]) : t;
}
function limparValor(v, ids, chave = "") {
  if (chave && CHAVE_SENSIVEL.test(chave) && v !== null && typeof v !== "object" && typeof v !== "boolean") return OCULTO;
  if (Array.isArray(v)) return v.map((x) => limparValor(x, ids));
  if (v && typeof v === "object") {
    const o = v;
    const ehUsuario = Object.keys(o).some((k) => CHAVE_DE_USUARIO.test(k));
    const ehFilhoUsuario = PAI_USUARIO.test(chave);
    const pessoal = (k) => ehUsuario && (NOME_DE_USUARIO.test(k) || ID_DO_USUARIO.test(k)) || ehFilhoUsuario && ID_OU_NOME.test(k);
    for (const [k, x] of Object.entries(o)) if (pessoal(k)) ids.adicionar(x);
    return Object.fromEntries(Object.entries(o).map(([k, x]) => [k, pessoal(k) && (x === null || typeof x !== "object") ? OCULTO : limparValor(x, ids, k)]));
  }
  if (typeof v === "string") return limparString(v, ids);
  if (typeof v === "number" && ids.nomes.has(String(v))) return OCULTO;
  return v;
}
function limparUrl(url) {
  try {
    const u = new URL(url);
    const caminho = u.pathname.split("/").map((p) => /^(?=.*\d)(?=.*[A-Za-z])[A-Za-z0-9_~.-]{20,}$/.test(p) ? OCULTO : p).join("/");
    const host = u.host.replace(/[a-f0-9]{24,}/gi, OCULTO);
    return `${u.protocol}//${host}${caminho}`;
  } catch {
    return OCULTO;
  }
}
function limparRegistro(r, ids) {
  let host = "";
  let caminho = "";
  try {
    const u = new URL(r.url);
    host = u.hostname;
    caminho = u.pathname;
  } catch {
    return null;
  }
  if (HOST_TERCEIRO.test(host) && !BANCO_DO_SITE.test(host) || ROTA_SEM_DADOS.test(caminho)) return null;
  if (ROTA_PESSOAL.test(caminho) || r.operacao && ROTA_PESSOAL.test(r.operacao)) {
    limparValor(r.corpo, ids);
    return null;
  }
  return { ...r, url: limparUrl(r.url), envio: limparValor(r.envio ?? null, ids), corpo: limparValor(r.corpo ?? null, ids) };
}
var ehMyBets = (p) => /[?&]bt-path=(\/|%2F)bets/i.test(p.url) || (p.aba ?? "").trim().toLowerCase() === "open";
function fraseDaFalha(nome, pagina, motivo = "") {
  const d = `${pagina?.detalhe ?? ""} ${motivo}`;
  if (pagina && ehMyBets(pagina)) {
    if (/sem permiss|permissão do quadro/i.test(d)) return `${nome}: falta a permissão da My Bets. Abra a My Bets e clique em "Dar permissão do quadro" na janela da extensão.`;
    return `${nome}: não consegui ler a My Bets. Abra a My Bets, espere as apostas aparecerem e tente de novo.`;
  }
  if (/não reconheci a página/i.test(d) && pagina?.url && !temLeitorDoSite(hostDe(pagina.url))) return `${nome}: ainda não leio este site (falta o leitor). A amostra anônima é baixada sozinha; veja "Pronta para usar?" na engrenagem, em Casas.`;
  if (/não reconheci a página/i.test(d)) return `${nome}: não reconheci a página. Abra a página da casa, espere carregar e tente de novo.`;
  if (/login|entre na|sessão/i.test(d)) return `${nome}: parece que saiu da conta. Entre na casa e tente de novo.`;
  if (/saldo/i.test(d)) return `${nome}: não achei o saldo. Abra a casa, espere o saldo aparecer e tente de novo.`;
  if (/permiss/i.test(d)) return `${nome}: sem permissão para ler a página. Abra a página e clique em "Adicionar esta página" na janela da extensão.`;
  if (/vazia|não carregou|tempo|instável/i.test(d)) return `${nome}: a página não carregou direito. Tente de novo.`;
  return `${nome}: não consegui ler. Abra a página da casa e tente de novo.`;
}
var NOVA_FRASE = "Casa nova: abra a página de saldo e de Minhas apostas e salve.";
var NOVA_FRASE_ERRO = "Casa nova: li a página, mas o saldo não foi gravado — veja Detalhes técnicos e tente de novo.";
function linhaDaCasa(o) {
  const { g, casa, resultado: r, saldo: s, previa: p } = o;
  const antes = s?.anterior ?? (typeof casa.saldoAtual === "number" ? casa.saldoAtual : null);
  const agora = g.saldo?.valor ?? null;
  const detalhes = [];
  for (const pg of g.paginas) if (!pg.ok) detalhes.push(`${pg.aba ? `Aba ${pg.aba}` : "Página"} não lida: ${pg.detalhe ?? "sem detalhe"}`);
  for (const av of g.avisos) if (!detalhes.includes(av)) detalhes.push(av);
  if (s?.status === "erro" && s.erro) detalhes.push(`Saldo não gravado: ${s.erro}`);
  if (p && "erro" in p) detalhes.push(`Apostas e transações não conferidas: ${p.erro}`);
  if (p && "apostas" in p && p.apostas.length) detalhes.push(`Conferência: ${textoApostasLidas(contarApostasLidas(p.apostas))}.`);
  detalhes.push(`Páginas lidas: ${g.paginas.map((pg) => `${pg.aba ?? hostDe(pg.url)}${pg.ok ? "" : " (falhou)"}`).join(", ")}.`);
  let icone = "andamento";
  let frase = null;
  if (r?.estado === "falhou") {
    icone = "falhou";
    const ruim = g.paginas.find((pg) => !pg.ok) ?? null;
    frase = ruim ? fraseDaFalha(casa.nome, ruim) : s?.status === "erro" ? /^saldo lido .*0,00/.test(s.erro ?? "") ? `${casa.nome}: ${s.erro}.` : `${casa.nome}: não gravei o saldo. Tente de novo.` : p && "erro" in p ? `${casa.nome}: não consegui conferir as apostas. Tente de novo.` : fraseDaFalha(casa.nome, null, r.motivo);
  } else if (r?.estado === "confirmar") {
    icone = "confira";
    const m = r.motivo ?? "";
    frase = /suspeito/.test(m) ? "Saldo caiu muito: confira em cima." : /toque no saldo/.test(m) ? "Escolha o saldo certo na extensão." : "Itens novos: confira em cima.";
  } else if (r?.estado === "ok") icone = "ok";
  else if (s?.status === "antiga") icone = "confira", frase = "Leitura antiga: atualize de novo.";
  if (casa.nova && (icone === "falhou" || icone === "confira" && /toque no saldo/.test(r?.motivo ?? ""))) {
    if (frase) detalhes.unshift(frase);
    icone = "nova";
    frase = s?.status === "erro" && !g.paginas.some((pg) => !pg.ok) ? NOVA_FRASE_ERRO : NOVA_FRASE;
  }
  return { icone, antes, agora, frase, detalhes };
}
var textoEsperaSaldo = (e) => !e || e.estado === "ok" ? "" : e.estado === "sem-login" ? " (a página estava sem login)" : ` (o saldo ${e.estado === "zero" ? "ficou em 0,00" : "não apareceu"} em ${Math.round((e.ms ?? 0) / 1e3)} s${e.recarregou ? ", nem depois de recarregar" : ""})`;
function checagemDaLeitura(o) {
  const problemas = [];
  let ok = 0;
  let pronta = true;
  for (const g of o.grupos) {
    if (!g.casaId) continue;
    const casa = o.casas.find((c) => c.id === g.casaId);
    const base2 = { casaId: g.casaId, host: g.host, casa: (casa?.nome ?? g.host).slice(0, 80) };
    const s = o.saldo[g.chave];
    const p = o.previa[g.chave];
    const ruins = g.paginas.filter((pg) => !pg.ok);
    if (ruins.length) {
      const motivos = [...new Set(ruins.map((pg) => {
        const esp = (o.paginas ?? []).find((x) => x.url === pg.url && (x.aba ?? null) === (pg.aba ?? null) && x.saldoEspera)?.saldoEspera;
        return `${pg.aba ? `aba ${pg.aba}` : "página"}: ${pg.detalhe ?? "não lida"}${textoEsperaSaldo(esp)}`;
      }))];
      problemas.push({ ...base2, etapa: "leitura", motivo: `${ruins.length} de ${g.paginas.length} página(s) falharam — ${motivos.join(" | ")}`.slice(0, 400) });
      continue;
    }
    if (s?.status === "gravando" || p && "carregando" in p) {
      pronta = false;
      continue;
    }
    if (s?.status === "erro") {
      problemas.push({ ...base2, etapa: "saldo", motivo: (s.erro ?? "o saldo não foi gravado").slice(0, 400) });
      continue;
    }
    if (p && "erro" in p) {
      problemas.push({ ...base2, etapa: "conferencia", motivo: p.erro.slice(0, 400), ...typeof p.status === "number" ? { status: p.status } : {} });
      continue;
    }
    ok++;
  }
  return { pronta, ok, problemas };
}
var SEGMENTOS = new Set("pt pt-br en es sports sport sportsbook esports bets bet my-bets mybets bet-history bets-history history casino transactions transaction deposits deposit withdrawals withdrawal withdraw account wallet profile settings open settled active apostas minhas-apostas".split(" "));
function montarAmostra(paginas, host, titulares = []) {
  const escutas = [];
  const textos = paginas.filter((p) => hostDe(p.url) === host).map((p) => {
    let end = "";
    try {
      const u = new URL(p.url);
      const caminho = u.pathname.split("/").map((s) => !s || SEGMENTOS.has(s.toLowerCase()) ? s : "…").join("/");
      const bt = u.searchParams.get("bt-path") ?? "";
      const q = [...u.searchParams.keys()].map((k) => k === "bt-path" && /^\/[a-z/-]{1,40}$/i.test(bt) ? `${k}=${bt}` : `${k}=…`).join("&");
      end = `${caminho}${q ? `?${q}` : ""}${u.hash ? "#…" : ""}`;
    } catch {
      end = "(endereço inválido)";
    }
    const meta = [`----- endereço: ${end}`, ...p.problema ? [`----- problema: ${p.problema}`] : [], ...p.aviso ? [`----- aviso: ${p.aviso}`] : [], ...!p.texto ? ["----- (sem texto)"] : []];
    return `===== ${host}${p.aba ? ` — ${p.aba}` : ""} =====
${meta.join("\n")}
${p.texto}${p.topo?.length ? `

----- topo da página (diagnóstico) -----
${p.topo.join("\n")}` : ""}${sitesValidos(p.sites).length ? `

${MARCA_SITES}
${sitesValidos(p.sites).join("\n")}` : ""}${p.rede?.length ? `

${MARCA_ESCUTA}
ESCUTA§${escutas.push(p.rede) - 1}§` : ""}${p.formatos?.length ? `

${MARCA_FORMATOS}
${JSON.stringify(p.formatos)}` : ""}`;
  });
  const ids = new Identidades();
  for (const t of titulares) ids.adicionar(t);
  const limpas = escutas.map((rede) => (Array.isArray(rede) ? rede : []).flatMap((r) => {
    const x = limparRegistro({ url: `https://${host}/`, operacao: r?.operacao ?? null, corpo: r?.corpo }, ids);
    return x ? [{ operacao: r.operacao, corpo: x.corpo }] : [];
  }));
  const finais = limpas.map((itens) => itens.map((r) => ({ operacao: r.operacao, corpo: limparValor(r.corpo, ids) })));
  const texto = ids.limparTexto(anonimizar(textos.join("\n\n"), titulares).texto);
  return texto.replace(/^ESCUTA§(\d+)§$/gm, (_, n) => JSON.stringify(finais[+n]));
}
var MARCA_SITES = "----- sites de scripts, quadros e pedidos da página (diagnóstico) -----";
var RE_NOME_SITE = /^(?=.{4,100}$)([a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z]{2,24}$/i;
var sitesValidos = (s) => Array.isArray(s) ? [...new Set(s.filter((x) => typeof x === "string" && RE_NOME_SITE.test(x)))].slice(0, 40) : [];
var MARCA_ESCUTA = "----- escuta (anonimizada) -----";
var MARCA_FORMATOS = "----- formato dos pedidos (só nomes) -----";
function linhaEmApostas(previa, marcadas, duvidosa) {
  if (!previa.emApostas) return null;
  const { app, casa } = previa.emApostas;
  let depois = app;
  for (const a of previa.apostas) {
    const marcado = duvidosa(a) ? !!marcadas[a.idExterno] : a.escolhivel ? marcadas[a.idExterno] ?? a.incluir : a.incluir;
    if (!marcado) continue;
    if (a.acao === "APOSTA" && a.situacao === "ABERTA" || a.acao === "REABRIR") depois += a.valor;
    else if (a.acao === "RESULTADO" || a.acao === "SUMIU") depois -= a.valor;
  }
  depois = Math.round(depois * 100) / 100;
  return { app, casa, depois, bate: Math.abs(depois - casa) <= 0.0100001 };
}
export { VERSAO_LEITORES, agruparPaginas, anonimizar, apostaDuvidosa, checagemDaLeitura, contarApostasLidas, fraseDaFalha, hostDe, juntarSemResultado, linhaDaCasa, linhaEmApostas, montarAmostra, montarEnvio, resultadoDasCasas, textoApostasLidas, transacaoDuvidosa, transacaoNova };
