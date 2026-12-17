"use client";
import { useEffect, useState } from "react";
import { toast } from "sonner";

async function api(path, options = {}) {
  let token;
  try { token = JSON.parse(localStorage.getItem("caresync"))?.token; } catch {}
  const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/admin${path}`, {
    ...options,
    headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.message);
  return data;
}

export default function AdminDashboard() {
  const [doctors, setDoctors] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    api("/doctors").then(setDoctors).catch((e) => setError(e.message));
  }, []);

  async function verify(id, verified) {
    try {
      const updated = await api(`/doctors/${id}/verify`, { method: "PATCH", body: JSON.stringify({ verified }) });
      setDoctors((list) => list.map((d) => (d._id === id ? updated : d)));
      toast.success(verified ? "Doctor verified" : "Verification removed");
    } catch (e) {
      toast.error(e.message);
    }
  }

  return (
    <section className="mx-auto max-w-4xl px-4 py-10">
      <h1 className="mb-6 text-2xl font-bold">Doctor Verification</h1>
      {error && <p className="text-red-600">{error}</p>}
      {!error && doctors === null && <p>Loading...</p>}
      {doctors?.length === 0 && <p className="text-slate-500">No doctor applications yet.</p>}
      <div className="space-y-3">
        {doctors?.map((d) => (
          <div key={d._id} className="flex flex-wrap items-center justify-between gap-3 rounded-xl border bg-white p-4">
            <div>
              <p className="font-semibold">{d.name}</p>
              <p className="text-sm text-slate-500">{d.department} - {d.location} - {d.verified ? "Verified" : "Pending"}</p>
            </div>
            <button onClick={() => verify(d._id, !d.verified)} className="rounded-lg bg-teal-700 px-4 py-2 text-sm font-semibold text-white">
              {d.verified ? "Remove verification" : "Approve"}
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}
