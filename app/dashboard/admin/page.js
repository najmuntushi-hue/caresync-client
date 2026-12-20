"use client";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { api } from "@/lib/api";
import AdminUsers from "@/components/AdminUsers";

export default function AdminDashboard() {
  const [overview, setOverview] = useState(null);
  const [doctors, setDoctors] = useState(null);
  const [txns, setTxns] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    Promise.all([api("/api/admin/overview"), api("/api/admin/doctors"), api("/api/admin/transactions")])
      .then(([o, d, t]) => { setOverview(o); setDoctors(d); setTxns(t); })
      .catch((e) => setError(e.message));
  }, []);

  async function change(id, action, field, value) {
    try {
      const updated = await api(`/api/admin/doctors/${id}/${action}`, { method: "PATCH", body: JSON.stringify({ [field]: value }) });
      setDoctors((list) => list.map((d) => (d._id === id ? updated : d)));
      toast.success("Updated");
    } catch (e) { toast.error(e.message); }
  }

  if (error) return <p className="p-10 text-center text-red-600">{error}</p>;
  if (!doctors) return <p className="p-10 text-center">Loading...</p>;
  const btn = "rounded-lg border px-3 py-1 text-sm";

  return (
    <section className="mx-auto max-w-5xl space-y-10 px-4 py-10">
      <div>
        <h1 className="mb-4 text-2xl font-bold">Platform Overview</h1>
        <div className="grid gap-4 md:grid-cols-3">
          <div className="rounded-xl border bg-white p-5"><p className="text-sm text-slate-500">Total revenue</p><p className="text-2xl font-bold text-teal-700">BDT {overview.totalRevenue}</p></div>
          <div className="rounded-xl border bg-white p-5"><p className="text-sm text-slate-500">Total users</p><p className="text-2xl font-bold text-teal-700">{overview.totalUsers}</p></div>
          <div className="rounded-xl border bg-white p-5"><p className="text-sm text-slate-500">Active appointments</p><p className="text-2xl font-bold text-teal-700">{overview.activeAppointments}</p></div>
        </div>
        <p className="mt-4 text-sm text-slate-600">Top specialties: {overview.topSpecialties.length ? overview.topSpecialties.map((s) => `${s._id} (${s.count})`).join(", ") : "no bookings yet"}</p>
      </div>
      <div>
        <h2 className="mb-4 text-2xl font-bold">Doctor Verification</h2>
        {doctors.length === 0 && <p className="text-slate-500">No doctor applications yet.</p>}
        <div className="space-y-3">
          {doctors.map((d) => (
            <div key={d._id} className="flex flex-wrap items-center justify-between gap-3 rounded-xl border bg-white p-4">
              <div>
                <p className="font-semibold">{d.name}</p>
                <p className="text-sm text-slate-500">{d.department} - {d.location} - {d.verified ? "Verified" : d.rejected ? "Rejected" : "Pending"}{d.suspended ? " - Suspended" : ""}</p>
              </div>
              <div className="flex gap-2">
                <button onClick={() => change(d._id, "verify", "verified", !d.verified)} className={btn}>{d.verified ? "Remove verification" : "Approve"}</button>
                <button onClick={() => change(d._id, "suspend", "suspended", !d.suspended)} className={btn}>{d.suspended ? "Reactivate" : "Suspend"}</button><button onClick={() => change(d._id, "reject", "rejected", true)} className={btn}>Reject</button>
              </div>
            </div>
          ))}
        </div>
      </div>
      <div>
        <h2 className="mb-4 text-2xl font-bold">Transaction Audit</h2>
        <div className="overflow-x-auto rounded-xl border bg-white">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50"><tr><th className="p-3">Transaction</th><th className="p-3">Patient</th><th className="p-3">Doctor</th><th className="p-3">Fee</th><th className="p-3">Payment</th></tr></thead>
            <tbody>
              {txns.length === 0 && <tr><td colSpan="5" className="p-3 text-slate-500">No transactions yet.</td></tr>}
              {txns.map((t) => (
                <tr key={t._id} className="border-t"><td className="p-3">{t.transactionId}</td><td className="p-3">{t.patientId?.name}</td><td className="p-3">{t.doctorId?.name}</td><td className="p-3">BDT {t.fee}</td><td className="p-3">{t.paymentStatus}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      <AdminUsers />
    </section>
  );
}

