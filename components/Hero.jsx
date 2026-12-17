export default function Hero() {
  return (
    <section className="bg-teal-800 px-4 py-20 text-center text-white">
      <h1 className="text-4xl font-bold">Find the right specialist, book with confidence</h1>
      <p className="mt-3 text-teal-100">Verified doctors, clear schedules and transparent fees.</p>
      <form action="/doctors" className="mx-auto mt-8 flex max-w-2xl flex-wrap gap-3">
        <select name="department" className="flex-1 rounded-lg bg-white p-3 text-slate-800">
          <option value="">All specialties</option>
          {["Cardiology", "Neurology", "Pediatrics", "Dermatology", "Orthopedics", "General Medicine"].map((d) => <option key={d}>{d}</option>)}
        </select>
        <input name="location" placeholder="City" className="flex-1 rounded-lg bg-white p-3 text-slate-800" />
        <button className="rounded-lg bg-amber-400 px-6 font-semibold text-slate-900">Search</button>
      </form>
    </section>
  );
}
