import Link from "next/link";

export default function Departments() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-14">
      <h2 className="mb-6 text-2xl font-bold">Browse by Specialty</h2>
      <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
        {["Cardiology", "Neurology", "Pediatrics", "Dermatology", "Orthopedics", "General Medicine"].map((d) => (
          <Link key={d} href={`/doctors?department=${encodeURIComponent(d)}`} className="rounded-xl border bg-white p-6 text-center font-semibold hover:border-teal-600">{d}</Link>
        ))}
      </div>
    </section>
  );
}
