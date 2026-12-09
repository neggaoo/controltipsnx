export const APP_LOCAL = "https://app.invalid";
const original = globalThis.fetch.bind(globalThis);
let atenderAqui = null;
export const ligarServidor = (fn) => atenderAqui = fn;
const pedir = (p) => atenderAqui ? atenderAqui(p) : chrome.runtime.sendMessage({ tipo: "servidor-local", ...p });
globalThis.fetch = async (alvo, op = {}) => {
  const url = typeof alvo === "string" ? alvo : alvo?.url ?? String(alvo);
  if (!url.startsWith(`${APP_LOCAL}/`)) return original(alvo, op);
  const r = await pedir({ metodo: (op.method ?? "GET").toUpperCase(), caminho: url.slice(APP_LOCAL.length), corpo: op.body ?? null });
  if (!r) throw new TypeError("A extensão não respondeu.");
  return new Response(r.corpo, { status: r.status, headers: { "content-type": "application/json" } });
};
