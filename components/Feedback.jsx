"use client";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const feedback = [
  ["Booking a cardiology visit took only a few minutes.", "Rahima A."],
  ["I could see the fee and time before booking.", "Tanvir H."],
  ["The online consultation saved me a long journey.", "Nusrat J."],
  ["My prescription was ready in my dashboard right after the visit.", "Sabbir K."],
];

export default function Feedback() {
  const [i, setI] = useState(0);
  const go = (n) => setI((i + n + feedback.length) % feedback.length);

  useEffect(() => {
    const t = setTimeout(() => setI((x) => (x + 1) % feedback.length), 6000);
    return () => clearTimeout(t);
  }, [i]);

  return (
    <section className="mx-auto max-w-6xl px-4 py-14">
      <p className="mb-8 rounded-xl bg-teal-800 p-6 text-center text-xl font-bold text-white">10,000+ Consultations | 98.4% Satisfaction</p>
      <div className="mx-auto flex max-w-2xl items-center gap-3">
        <button onClick={() => go(-1)} aria-label="Previous feedback" className="rounded-full border p-2"><ChevronLeft size={20} /></button>
        <div className="min-h-32 flex-1">
          <AnimatePresence mode="wait">
            <motion.blockquote key={i} initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }} transition={{ duration: 0.3 }} className="rounded-xl border bg-white p-6 text-center">
              <p>{feedback[i][0]}</p>
              <footer className="mt-3 text-sm text-slate-500">{feedback[i][1]} (sample feedback)</footer>
            </motion.blockquote>
          </AnimatePresence>
        </div>
        <button onClick={() => go(1)} aria-label="Next feedback" className="rounded-full border p-2"><ChevronRight size={20} /></button>
      </div>
      <div className="mt-4 flex justify-center gap-2">
        {feedback.map((_, n) => (
          <button key={n} onClick={() => setI(n)} aria-label={`Feedback ${n + 1}`} className={`h-2 w-2 rounded-full ${n === i ? "bg-teal-700" : "bg-slate-300"}`} />
        ))}
      </div>
    </section>
  );
}
