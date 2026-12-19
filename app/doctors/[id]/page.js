"use client";
import { useCallback, useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { toast } from "sonner";

const API = process.env.NEXT_PUBLIC_API_URL;

export default function BookSlot() {
  const { id } = useParams();
  const [slots, setSlots] = useState(null);
  const [symptoms, setSymptoms] = useState("");

  const load = useCallback(async () => {
    try {
      const res = await fetch(`${API}/api/slots?doctorId=${id}`);
      if (!res.ok) throw new Error();
      setSlots(await res.json());
    } catch {
      setSlots([]);
      toast.error("Could not load slots");
    }
  }, [id]);

  useEffect(() => { load(); }, [load]);

  async function book(slotId) {
    let token;
    try { token = JSON.parse(localStorage.getItem("caresync"))?.token; } catch {}
    if (!token) return toast.error("Please log in as a patient");
    try {
      const res = await fetch(`${API}/api/appointments`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
        body: JSON.stringify({ slotId, symptoms }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message);
      toast.success("Appointment booked. Payment is pending.");
      load();
    } catch (err) {
      toast.error(err.message);
    }
  }

  return (
    <section className="mx-auto max-w-3xl px-4 py-10">
      <h1 className="mb-6 text-2xl font-bold">Available Slots {slots?.[0] && `- ${slots[0].doctorName}`}</h1>
      <textarea value={symptoms} onChange={(e) => setSymptoms(e.target.value)} rows="3" placeholder="Describe your symptoms (optional)" className="mb-6 w-full rounded-lg border bg-white p-3" />{slots === null && <p>Loading...</p>}
      {slots?.length === 0 && <p className="text-slate-500">No open slots right now.</p>}
      <div className="space-y-3">
        {slots?.map((s) => (
          <div key={s._id} className="flex flex-wrap items-center justify-between gap-3 rounded-xl border bg-white p-4">
            <p>{s.date}, {s.start} - {s.end} | {s.mode} | BDT {s.fee}</p>
            <button onClick={() => book(s._id)} className="rounded-lg bg-teal-700 px-4 py-2 text-sm font-semibold text-white">Book</button>
          </div>
        ))}
      </div>
    </section>
  );
}

