import { ligarServidor } from "./local.js";
import { atender } from "./servidor.js";
ligarServidor(atender);
const daExtensao = (s) => s.id === chrome.runtime.id && !!s.url?.startsWith(chrome.runtime.getURL(""));
chrome.runtime.onMessage.addListener((msg, sender, responder) => {
  if (msg?.tipo !== "servidor-local" || !daExtensao(sender)) return;
  atender({ metodo: String(msg.metodo), caminho: String(msg.caminho), corpo: msg.corpo ?? null }).then(responder, (e) => responder({ status: 500, corpo: JSON.stringify({ error: String(e?.message ?? e) }) }));
  return true;
});
