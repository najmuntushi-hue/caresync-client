"use client";
import { useCallback, useEffect, useState } from "react";
import { toast } from "sonner";
import { api } from "@/lib/api";
import PrescriptionForm from "@/components/PrescriptionForm";

export default function OperatorDashboard() {
  const [slots, setSlots] = useState([]);
  const [appts, setAppts] = useState(null);
  const input = "rounded-lg border bg-white p-3";

  const load = useCallback(async () => {
    try {
      const me = JSON.parse(localStorage.getItem("caresync"))?.user;
      setSlots(await api(`/api/slots?doctorId=${me.id}`));
      setAppts(await api("/api/appointments"));
    } catch (e) {
      toast.error(e.message);
      setAppts([]);
    }
  }, []);
  useEffect(() => { load(); }, [load]);

  async function addSlot(e) {
    e.preventDefault();
    const form = e.target;
    try {
      await api("/api/slots", { method: "POST", body: JSON.stringify(Object.fromEntries(new FormData(form))) });
      toast.success("Slot added");
      form.reset();
      load();
    } catch (err) { toast.error(err.message); }
  }

  async function removeSlot(id) {
    try {
      await api(`/api/slots/${id}`, { method: "DELETE" });
      toast.success("Slot removed");
      load();
    } catch (err) { toast.error(err.message); }
  }

  async function setStatus(id, status) {
    try {
      await api(`/api/appointments/${id}/status`, { method: "PATCH", body: JSON.stringify({ status }) });
      toast.success("Status updated");
      load();
    } catch (err) { toast.error(err.message); }
  }

  return (
    <section className="mx-auto max-w-4xl space-y-10 px-4 py-10">
      <div>
        <h1 className="mb-2 text-2xl font-bold">Manage Schedule</h1><a href="/dashboard/operator/analytics" className="mb-4 inline-block text-sm font-semibold text-teal-700">View earnings and analytics</a>
        <form onSubmit={addSlot} className="grid gap-3 md:grid-cols-5">
          <input name="date" type="date" required className={input} />
          <input name="start" type="time" required className={input} />
          <input name="end" type="time" required className={input} />
          <input name="fee" type="number" min="0" required placeholder="Fee (BDT)" className={input} />
          <select name="mode" className={input}><option>In-Person</option><option>Online</option></select>
          <button className="rounded-lg bg-teal-700 p-3 font-semibold text-white md:col-span-5">Add slot</button>
        </form>
        <div className="mt-4 space-y-2">
          {slots.length === 0 && <p className="text-slate-500">No open slots.</p>}
          {slots.map((s) => (
            <div key={s._id} className="flex items-center justify-between rounded-xl border bg-white p-3 text-sm">
              <span>{s.date}, {s.start} - {s.end} | {s.mode} | BDT {s.fee}</span>
              <button onClick={() => removeSlot(s._id)} className="text-red-600">Remove</button>
            </div>
          ))}
        </div>
      </div>
      <div>
        <h2 className="mb-4 text-2xl font-bold">My Patients Queue</h2>
        {appts === null && <p>Loading...</p>}
        {appts?.length === 0 && <p className="text-slate-500">No appointments yet.</p>}
        <div className="space-y-3">
          {appts?.map((a) => (
            <div key={a._id} className="flex flex-wrap items-center justify-between gap-3 rounded-xl border bg-white p-4 text-sm">
              <div>
                <p className="font-semibold">{a.patientId?.name}</p>
                <p className="text-slate-500">{a.slotId?.date}, {a.slotId?.start} | {a.status} | {a.paymentStatus}</p>{a.symptoms && <p className="text-slate-500">Symptoms: {a.symptoms}</p>}<PrescriptionForm a={a} reload={load} />
              </div>
              <div className="flex gap-2">
                {["Pending", "Confirmed"].includes(a.status) && <button onClick={() => setStatus(a._id, "In-Progress")} className="rounded-lg border px-3 py-1">Start</button>}
                {a.status === "In-Progress" && <button onClick={() => setStatus(a._id, "Completed")} className="rounded-lg bg-teal-700 px-3 py-1 text-white">Complete</button>}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}



