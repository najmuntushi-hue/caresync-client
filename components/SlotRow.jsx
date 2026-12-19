"use client";
import { useState } from "react";
import { toast } from "sonner";
import { api } from "@/lib/api";

export default function SlotRow({ s, reload, onRemove }) {
  const [editing, setEditing] = useState(false);
  const box = "rounded-lg border bg-white p-2";

  async function save(e) {
    e.preventDefault();
    try {
      await api(`/api/slots/${s._id}`, { method: "PATCH", body: JSON.stringify(Object.fromEntries(new FormData(e.target))) });
      toast.success("Slot updated");
      setEditing(false);
      reload();
    } catch (err) { toast.error(err.message); }
  }

  if (!editing) {
    return (
      <div className="flex items-center justify-between rounded-xl border bg-white p-3 text-sm">
        <span>{s.date}, {s.start} - {s.end} | {s.mode} | BDT {s.fee}</span>
        <div className="flex gap-4">
          <button onClick={() => setEditing(true)} className="text-teal-700">Edit</button>
          <button onClick={() => onRemove(s._id)} className="text-red-600">Remove</button>
        </div>
      </div>
    );
  }
  return (
    <form onSubmit={save} className="grid gap-2 rounded-xl border bg-white p-3 text-sm md:grid-cols-6">
      <input name="date" type="date" defaultValue={s.date} required className={box} />
      <input name="start" type="time" defaultValue={s.start} required className={box} />
      <input name="end" type="time" defaultValue={s.end} required className={box} />
      <input name="fee" type="number" min="0" defaultValue={s.fee} required className={box} />
      <select name="mode" defaultValue={s.mode} className={box}><option>In-Person</option><option>Online</option></select>
      <div className="flex gap-2">
        <button className="rounded-lg bg-teal-700 px-3 py-2 text-white">Save</button>
        <button type="button" onClick={() => setEditing(false)} className="rounded-lg border px-3 py-2">Cancel</button>
      </div>
    </form>
  );
}
