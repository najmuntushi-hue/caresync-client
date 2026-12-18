"use client";
import { useEffect, useState } from "react";
import { api } from "@/lib/api";

export default function Analytics() {
  const [data, setData] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    api("/api/analytics/operator").then(setData).catch((e) => setError(e.message));
  }, []);

  if (error) return <p className="p-10 text-center text-red-600">{error}</p>;
  if (!data) return <p className="p-10 text-center">Loading...</p>;

  return (
    <section className="mx-auto max-w-4xl space-y-6 px-4 py-10">
      <h1 className="text-2xl font-bold">Analytics & Earnings</h1>
      <div className="grid gap-4 md:grid-cols-2">
        <div className="rounded-xl border bg-white p-6"><p className="text-sm text-slate-500">Total revenue</p><p className="text-3xl font-bold text-teal-700">BDT {data.totalRevenue}</p></div>
        <div className="rounded-xl border bg-white p-6"><p className="text-sm text-slate-500">Total appointments</p><p className="text-3xl font-bold text-teal-700">{data.totalAppointments}</p></div>
      </div>
      <div className="overflow-x-auto rounded-xl border bg-white">
        <table className="w-full text-left text-sm">
          <thead className="bg-slate-50"><tr><th className="p-3">Month</th><th className="p-3">Appointments</th><th className="p-3">Revenue</th><th className="p-3">Avg rating</th></tr></thead>
          <tbody>
            {data.monthly.length === 0 && <tr><td colSpan="4" className="p-3 text-slate-500">No data yet.</td></tr>}
            {data.monthly.map((m) => (
              <tr key={m.month} className="border-t"><td className="p-3">{m.month}</td><td className="p-3">{m.appointments}</td><td className="p-3">BDT {m.revenue}</td><td className="p-3">{m.averageRating ? m.averageRating.toFixed(1) : "-"}</td></tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
