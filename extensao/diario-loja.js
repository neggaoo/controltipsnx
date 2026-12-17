import { diario as D } from "./leitores.js";
export async function lerDiario() {
  const { diario } = await chrome.storage.local.get("diario");
  return D.diarioValido(diario);
}
export function mudarDiario(fn) {
  return navigator.locks.request("diario", async () => {
    const { diario } = await chrome.storage.local.get("diario");
    const d = D.diarioValido(diario);
    if (D.diarioEstragado(diario)) await chrome.storage.local.set({ diarioAntigo: diario });
    const r = await fn(d);
    await chrome.storage.local.set({ diario: d });
    return r;
  });
}
