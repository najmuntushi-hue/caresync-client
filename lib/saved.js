import { api } from "@/lib/api";

let cache = null;

export function loadSaved() {
  if (!cache) {
    cache = api("/api/auth/saved")
      .then((list) => new Set(list.map((d) => d._id)))
      .catch(() => { cache = null; return new Set(); });
  }
  return cache;
}

export async function toggleSaved(id, save) {
  await api(`/api/auth/saved/${id}`, { method: "PATCH", body: JSON.stringify({ saved: save }) });
  const set = await loadSaved();
  if (save) set.add(id); else set.delete(id);
}
