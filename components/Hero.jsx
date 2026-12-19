"use client";
import { motion, useReducedMotion } from "motion/react";
import { Activity, HeartPulse, Stethoscope } from "lucide-react";

const departments = ["Cardiology", "Neurology", "Pediatrics", "Dermatology", "Orthopedics", "General Medicine"];

export default function Hero() {
  const reduce = useReducedMotion();
  const float = (delay, distance) =>
    reduce ? {} : {
      animate: { y: [0, -distance, 0] },
      transition: { duration: 4 + delay, repeat: Infinity, ease: "easeInOut", delay },
    };
  const rise = (delay) => ({
    initial: { opacity: 0, y: 28 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6, delay },
  });

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-teal-900 via-teal-800 to-teal-600 px-4 py-24 text-center text-white">
      <motion.div {...float(0, 18)} className="pointer-events-none absolute -left-16 top-10 h-56 w-56 rounded-full bg-teal-400/20 blur-2xl" />
      <motion.div {...float(1, 24)} className="pointer-events-none absolute -right-10 bottom-0 h-72 w-72 rounded-full bg-amber-300/20 blur-2xl" />
      <motion.div {...float(0.5, 14)} className="pointer-events-none absolute left-[8%] top-1/3 hidden text-teal-200 md:block"><Stethoscope size={44} /></motion.div>
      <motion.div {...float(1.5, 16)} className="pointer-events-none absolute right-[10%] top-1/4 hidden text-teal-200 md:block"><HeartPulse size={52} /></motion.div>
      <motion.div {...float(2, 12)} className="pointer-events-none absolute bottom-16 left-[18%] hidden text-teal-300 md:block"><Activity size={36} /></motion.div>

      <div className="relative mx-auto max-w-3xl">
        <motion.p {...rise(0)} className="mb-4 inline-block rounded-full bg-white/15 px-4 py-1 text-sm">Verified specialists. Real schedules.</motion.p>
        <motion.h1 {...rise(0.1)} className="text-4xl font-bold md:text-5xl">Find the right specialist, book with confidence</motion.h1>
        <motion.p {...rise(0.25)} className="mt-4 text-teal-100">Verified doctors, clear schedules and transparent fees.</motion.p>
        <motion.form {...rise(0.4)} action="/doctors" className="mx-auto mt-8 flex max-w-2xl flex-wrap gap-3">
          <select name="department" className="flex-1 rounded-lg bg-white p-3 text-slate-800">
            <option value="">All specialties</option>
            {departments.map((d) => <option key={d}>{d}</option>)}
          </select>
          <input name="location" placeholder="City" className="flex-1 rounded-lg bg-white p-3 text-slate-800" />
          <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.96 }} className="rounded-lg bg-amber-400 px-6 font-semibold text-slate-900">Search</motion.button>
        </motion.form>
        <motion.div {...rise(0.6)} className="mt-8 flex flex-wrap justify-center gap-3 text-sm text-teal-50">
          {["Instant slot booking", "Secure payment", "AI health assistant"].map((t) => (
            <span key={t} className="rounded-full border border-white/25 px-4 py-1">{t}</span>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
