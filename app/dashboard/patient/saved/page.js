"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { toast } from "sonner";
import { api } from "@/lib/api";
import { toggleSaved } from "@/lib/saved";

export default function Saved() {
  const [list, setList] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    api("/api/auth/saved").then(setList).catch((e) => setError(e.message));
  }, []);

  async function remove(id) {
    try {
      await toggleSaved(id, false);
      setList((l) => l.filter((d) => d._id !== id));
      toast.success("Removed from saved list");
    } catch (err) { toast.error(err.message); }
  }

  if (error) return <p className="p-10 text-center text-red-600">{error}</p>;
  if (!list) return <p className="p-10 text-center">Loading...</p>;

  return (
    <section className="mx-auto max-w-4xl px-4 py-10">
      <h1 className="mb-6 text-2xl font-bold">Saved Specialists</h1>
      {list.length === 0 && <p className="text-slate-500">You have not saved any specialists yet.</p>}
      <div className="grid gap-5 md:grid-cols-2">
        {list.map((d) => (
          <div key={d._id} className="flex flex-col rounded-xl border bg-white p-5">
            <h2 className="font-semibold">{d.name}</h2>
            <p className="text-sm text-slate-500">{d.department} - {d.location}</p>
            <p className="my-3 font-bold text-teal-700">BDT {d.fee}</p>
            <div className="mt-auto flex gap-3 text-sm font-semibold">
              <Link href={`/doctors/${d._id}`} className="flex-1 rounded-lg bg-teal-700 p-2 text-center text-white">Book now</Link>
              <button onClick={() => remove(d._id)} className="rounded-lg border px-3">Remove</button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
