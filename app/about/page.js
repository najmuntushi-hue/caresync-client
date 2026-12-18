export default function About() {
  const blocks = [
    ["Our Vision", "Everyone should be able to find a verified specialist, see the schedule and fee, and book without calling around."],
    ["Our Mission", "Connect patients with trusted doctors through clear slots, secure payment and organized consultation records."],
    ["Clinical Standards", "Every doctor is reviewed by an administrator before appearing in search. Fees and times are shown before booking."],
    ["Advisory Team", "A panel of practicing physicians reviews how specialties and consultation flows are presented on CareSync."],
  ];
  return (
    <section className="mx-auto max-w-4xl px-4 py-10">
      <h1 className="mb-6 text-2xl font-bold">About CareSync</h1>
      <div className="grid gap-5 md:grid-cols-2">
        {blocks.map(([title, text]) => (
          <div key={title} className="rounded-xl border bg-white p-6">
            <h2 className="mb-2 font-semibold text-teal-700">{title}</h2>
            <p className="text-sm text-slate-600">{text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
