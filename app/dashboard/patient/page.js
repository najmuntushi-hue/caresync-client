"use client";
import { useCallback, useEffect, useState } from "react";
import { toast } from "sonner";
import { api } from "@/lib/api";
import { downloadNotes } from "@/lib/notes";

export default function PatientDashboard() {
  const [appts, setAppts] = useState(null);

  const load = useCallback(async () => {
    try { setAppts(await api("/api/appointments")); }
    catch (e) { toast.error(e.message); setAppts([]); }
  }, []);
  useEffect(() => { load(); }, [load]);

  async function pay(id) {
    try {
      const data = await api("/api/payment/init", { method: "POST", body: JSON.stringify({ appointmentId: id }) });
      window.location.href = data.url;
    } catch (err) { toast.error(err.message); }
  }
  async function act(id, action, body) {
    try {
      await api(`/api/appointments/${id}/${action}`, { method: "PATCH", body: JSON.stringify(body || {}) });
      toast.success(action === "cancel" ? "Appointment cancelled" : "Thanks for your rating");
      load();
    } catch (err) { toast.error(err.message); }
  }

  const badge = { Pending: "bg-amber-100", Confirmed: "bg-blue-100", Completed: "bg-green-100", Cancelled: "bg-red-100" };

  return (
    <section className="mx-auto max-w-4xl px-4 py-10">
      <h1 className="mb-2 text-2xl font-bold">My Appointments</h1><div className="mb-6 flex gap-5 text-sm font-semibold text-teal-700"><a href="/dashboard/patient/payments">View payment history</a><a href="/dashboard/patient/saved">Saved specialists</a></div>
      {appts === null && <p>Loading...</p>}
      {appts?.length === 0 && <p className="text-slate-500">No appointments yet.</p>}
      <div className="space-y-3">
        {appts?.map((a) => (
          <div key={a._id} className="flex flex-wrap items-center justify-between gap-3 rounded-xl border bg-white p-4 text-sm">
            <div>
              <p className="font-semibold">{a.doctorId?.name}</p>
              <p className="text-slate-500">{a.slotId?.date}, {a.slotId?.start} - {a.slotId?.end} | BDT {a.fee} | {a.paymentStatus}</p>{a.prescription && <button onClick={() => downloadNotes(a)} className="mt-2 block text-sm font-semibold text-teal-700">Download consultation notes (PDF)</button>}{a.prescription && <p className="mt-2 whitespace-pre-wrap rounded bg-teal-50 p-2">Prescription: {a.prescription}{a.notes ? ` | Notes: ${a.notes}` : ""}</p>}
            </div>
            <div className="flex items-center gap-3">
              <span className={`rounded px-2 py-1 ${badge[a.status] || "bg-slate-100"}`}>{a.status}</span>
              {a.status === "Pending" && a.paymentStatus === "Unpaid" && <button onClick={() => pay(a._id)} className="rounded-lg bg-teal-700 px-3 py-1 text-white">Pay now</button>} {a.status === "Pending" && <button onClick={() => act(a._id, "cancel")} className="text-red-600">Cancel</button>}
              {a.status === "Completed" && !a.rating && (
                <select defaultValue="" onChange={(e) => act(a._id, "rating", { rating: Number(e.target.value) })} className="rounded border p-1">
                  <option value="" disabled>Rate</option>
                  {[1, 2, 3, 4, 5].map((n) => <option key={n} value={n}>{n}</option>)}
                </select>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}





