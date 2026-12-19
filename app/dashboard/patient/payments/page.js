"use client";
import { useEffect, useState } from "react";
import { api } from "@/lib/api";
import { downloadInvoice } from "@/lib/invoice";

export default function Payments() {
  const [list, setList] = useState(null);
  const [error, setError] = useState("");
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    api("/api/appointments")
      .then((a) => setList(a.filter((x) => x.paymentStatus === "Paid")))
      .catch((e) => setError(e.message));
  }, []);

  if (error) return <p className="p-10 text-center text-red-600">{error}</p>;
  if (!list) return <p className="p-10 text-center">Loading...</p>;

  return (
    <section className="mx-auto max-w-3xl px-4 py-10">
      <h1 className="mb-6 text-2xl font-bold print:hidden">Payment History</h1>
      {list.length === 0 && <p className="text-slate-500 print:hidden">No payments yet.</p>}
      <div className="space-y-3 print:hidden">
        {list.map((a) => (
          <div key={a._id} className="flex flex-wrap items-center justify-between gap-3 rounded-xl border bg-white p-4 text-sm">
            <div>
              <p className="font-semibold">{a.doctorId?.name}</p>
              <p className="text-slate-500">{a.transactionId} | BDT {a.fee} | {new Date(a.updatedAt).toLocaleDateString()}</p>
            </div>
            <button onClick={() => setSelected(a)} className="rounded-lg border px-3 py-1">View receipt</button>
          </div>
        ))}
      </div>
      {selected && (
        <div className="mt-8 rounded-xl border bg-white p-6 text-sm">
          <h2 className="mb-4 text-xl font-bold text-teal-700">CareSync Payment Receipt</h2>
          <p>Transaction ID: {selected.transactionId}</p>
          <p>Doctor: {selected.doctorId?.name}</p><p>Registration no: {selected.doctorId?.regNo || "Not provided"}</p>
          <p>Patient: {selected.patientId?.name}</p>
          <p>Appointment: {selected.slotId?.date}, {selected.slotId?.start} - {selected.slotId?.end} ({selected.slotId?.mode})</p>
          <p>Consultation fee: BDT {selected.fee}</p>
          <p>Payment status: {selected.paymentStatus}</p>
          <p>Paid on: {new Date(selected.updatedAt).toLocaleString()}</p>
          <div className="mt-5 flex gap-3 print:hidden"><button onClick={() => downloadInvoice(selected)} className="rounded-lg bg-teal-700 px-4 py-2 font-semibold text-white">Download PDF invoice</button><button onClick={() => window.print()} className="rounded-lg border px-4 py-2">Print</button></div>
        </div>
      )}
    </section>
  );
}

