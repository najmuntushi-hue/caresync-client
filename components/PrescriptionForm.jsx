"use client";
import { useState } from "react";
import { toast } from "sonner";
import { api } from "@/lib/api";

export default function PrescriptionForm({ a, reload }) {
  const [open, setOpen] = useState(false);
  const [prescription, setPrescription] = useState(a.prescription || "");
  const [notes, setNotes] = useState(a.notes || "");
  const box = "w-full rounded-lg border bg-white p-2 text-sm";

  async function save() {
    try {
      await api(`/api/appointments/${a._id}/prescription`, { method: "PATCH", body: JSON.stringify({ prescription, notes }) });
      toast.success("Prescription saved");
      setOpen(false);
      reload();
    } catch (err) { toast.error(err.message); }
  }

  if (!open) return <button onClick={() => setOpen(true)} className="mt-2 text-sm font-semibold text-teal-700">{a.prescription ? "Edit prescription" : "Write prescription"}</button>;
  return (
    <div className="mt-2 space-y-2">
      <textarea value={prescription} onChange={(e) => setPrescription(e.target.value)} rows="3" placeholder="Prescription" className={box} />
      <textarea value={notes} onChange={(e) => setNotes(e.target.value)} rows="2" placeholder="Consultation notes" className={box} />
      <button onClick={save} className="rounded-lg bg-teal-700 px-3 py-1 text-sm font-semibold text-white">Save</button>
    </div>
  );
}
