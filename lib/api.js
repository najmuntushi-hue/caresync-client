export async function api(path, options = {}) {
  let token;
  try { token = JSON.parse(localStorage.getItem("caresync"))?.token; } catch {}
  const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}${path}`, {
    ...options,
    headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.message);
  return data;
}
