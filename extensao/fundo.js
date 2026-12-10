import { ligarServidor } from "./local.js";
import { atender, fixarDesdePlanilhar } from "./servidor.js";
ligarServidor(atender);
fixarDesdePlanilhar().catch(() => {
});
chrome.storage.onChanged.addListener((m, area) => {
  if (area === "local" && m.opcoes && !/^\d{4}-\d{2}-\d{2}$/.test(m.opcoes.newValue?.planilharDesde ?? "")) fixarDesdePlanilhar().catch(() => {
  });
});
const daExtensao = (s) => s.id === chrome.runtime.id && !!s.url?.startsWith(chrome.runtime.getURL(""));
chrome.runtime.onMessage.addListener((msg, sender, responder) => {
  if (msg?.tipo !== "servidor-local" || !daExtensao(sender)) return;
  atender({ metodo: String(msg.metodo), caminho: String(msg.caminho), corpo: msg.corpo ?? null }).then(responder, (e) => responder({ status: 500, corpo: JSON.stringify({ error: String(e?.message ?? e) }) }));
  return true;
});
