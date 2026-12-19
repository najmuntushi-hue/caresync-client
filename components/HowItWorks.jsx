import MotionCard from "./MotionCard";

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="mx-auto max-w-6xl px-4 py-14">
      <h2 className="mb-6 text-2xl font-bold">How CareSync Works</h2>
      <div className="grid gap-4 md:grid-cols-4">
        {["Find Doctor", "Pick Slot", "Instant Payment", "Get Consultation"].map((s, i) => (
          <MotionCard key={s} delay={i * 0.1} className="rounded-xl bg-teal-50 p-6 font-semibold">
            <span className="mb-2 block text-2xl text-teal-700">{i + 1}</span>{s}
          </MotionCard>
        ))}
      </div>
    </section>
  );
}
