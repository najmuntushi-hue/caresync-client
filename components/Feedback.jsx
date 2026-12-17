const feedback = [
  ["Booking a cardiology visit took only a few minutes.", "Rahima A."],
  ["I could see the fee and time before booking.", "Tanvir H."],
  ["The online consultation saved me a long journey.", "Nusrat J."],
];

export default function Feedback() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-14">
      <p className="mb-6 rounded-xl bg-teal-800 p-6 text-center text-xl font-bold text-white">10,000+ Consultations | 98.4% Satisfaction</p>
      <div className="flex snap-x gap-4 overflow-x-auto">
        {feedback.map(([text, name]) => (
          <blockquote key={name} className="min-w-72 flex-1 snap-start rounded-xl border bg-white p-6">
            <p>{text}</p>
            <footer className="mt-3 text-sm text-slate-500">{name} (sample feedback)</footer>
          </blockquote>
        ))}
      </div>
    </section>
  );
}
