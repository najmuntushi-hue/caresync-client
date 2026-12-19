"use client";
import { useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";

const departments = ["Cardiology", "Neurology", "Pediatrics", "Dermatology", "Orthopedics", "General Medicine"];

export default function Departments() {
  const [active, setActive] = useState(null);
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);
  const latest = useRef(null);

  async function pick(name) {
    latest.current = name;
    setActive(name);
    setLoading(true);
    setError(false);
    setDoctors([]);
    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/doctors?department=${encodeURIComponent(name)}&limit=6`);
      if (!res.ok) throw new Error();
      const data = await res.json();
      if (latest.current === name) setDoctors(data.doctors);
    } catch {
      if (latest.current === name) setError(true);
    }
    if (latest.current === name) setLoading(false);
  }

  return (
    <section className="mx-auto max-w-6xl px-4 py-14">
      <h2 className="mb-6 text-2xl font-bold">Browse by Specialty</h2>
      <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
        {departments.map((d, i) => (
          <motion.button
            key={d}
            onClick={() => pick(d)}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: i * 0.07 }}
            whileHover={{ y: -6, scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            className={`rounded-xl border p-6 text-center font-semibold ${active === d ? "border-teal-600 bg-teal-50 text-teal-700" : "bg-white"}`}
          >
            {d}
          </motion.button>
        ))}
      </div>
      <AnimatePresence mode="wait">
        {active && (
          <motion.div key={active} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="mt-8">
            <div className="mb-4 flex items-center justify-between">
              <h3 className="text-xl font-bold">{active} Specialists</h3>
              <Link href={`/doctors?department=${encodeURIComponent(active)}`} className="text-sm font-semibold text-teal-700">See all</Link>
            </div>
            {loading && <p className="text-slate-500">Loading...</p>}
            {error && <p className="text-red-600">Could not load doctors. Please try again.</p>}
            {!loading && !error && doctors.length === 0 && <p className="text-slate-500">No verified {active} specialists yet.</p>}
            <div className="grid gap-5 md:grid-cols-3">
              {doctors.map((d, i) => (
                <motion.div
                  key={d._id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.08 }}
                  whileHover={{ y: -6 }}
                  className="flex flex-col rounded-xl border bg-white p-5"
                >
                  <h4 className="font-semibold">{d.name}</h4>
                  <p className="text-sm text-slate-500">{d.department} - {d.location}</p>
                  <p className="my-3 font-bold text-teal-700">BDT {d.fee}</p>
                  <Link href={`/doctors/${d._id}`} className="mt-auto rounded-lg bg-teal-700 p-2 text-center text-sm font-semibold text-white">Book now</Link>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
