const quadros = /* @__PURE__ */ new Map();
let seq = 0;
const espera = /* @__PURE__ */ new Map();
window.addEventListener("message", (e) => {
  if (e.data?.cc !== "quadro-resposta") return;
  const f = espera.get(e.data.id);
  if (!f || e.source !== quadros.get(f.chave)?.el.contentWindow) return;
  espera.delete(e.data.id);
  f.ok(e.data.resultado);
});
const chaveDe = (c) => typeof c === "string" && /^[a-z0-9-]{1,20}$/.test(c) ? c : "ps";
function fechar(chave) {
  quadros.get(chave)?.el.remove();
  quadros.delete(chave);
  for (const [id, f] of espera) if (f.chave === chave) espera.delete(id), f.ok({ erro: "quadro fechado" });
}
function abrir(url, nonce, chave) {
  fechar(chave);
  const el = document.createElement("iframe");
  el.src = `${url}#cc-quadro=${nonce}`;
  quadros.set(chave, { el, nonce });
  document.body.append(el);
  return new Promise((ok) => {
    el.addEventListener("load", () => ok({ ok: true }), { once: true });
    setTimeout(() => ok({ ok: true, semLoad: true }), 2e4);
  });
}
function pedir(chave, pedido, ms = 2e4) {
  const q = quadros.get(chave);
  if (!q?.el.contentWindow) return Promise.resolve({ erro: "quadro fechado" });
  const id = ++seq;
  return new Promise((ok) => {
    espera.set(id, { chave, ok });
    q.el.contentWindow.postMessage({ cc: "quadro-pedido", id, nonce: q.nonce, pedido }, new URL(q.el.src).origin);
    setTimeout(() => {
      if (espera.delete(id)) ok({ erro: "sem resposta da página no quadro" });
    }, Math.min(pedido?.tipo === "gravar" ? 19e4 : 6e4, Math.max(500, Number(ms) || 2e4)));
  });
}
chrome.runtime.onMessage.addListener((msg, sender, responder) => {
  if (sender.id !== chrome.runtime.id || msg?.alvo !== "offscreen") return;
  const chave = chaveDe(msg.chave);
  if (msg.tipo === "quadro-abrir" && typeof msg.url === "string" && /^[A-Za-z0-9-]{16,64}$/.test(String(msg.nonce))) {
    abrir(msg.url, msg.nonce, chave).then(responder, (e) => responder({ erro: String(e?.message ?? e) }));
    return true;
  }
  if (msg.tipo === "quadro-pedir") {
    pedir(chave, msg.pedido, msg.ms).then(responder);
    return true;
  }
  if (msg.tipo === "quadro-fechar") {
    if (msg.chave === "*") for (const c of [...quadros.keys()]) fechar(c);
    else fechar(chave);
    responder(true);
  }
});
