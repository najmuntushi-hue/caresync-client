import Link from "next/link";
import MotionCard from "./MotionCard";

export default async function FeaturedDoctors() {
  let doctors = [];
  try {
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/doctors/featured`, { cache: "no-store" });
    doctors = (await res.json()).doctors || [];
  } catch {}
  return (
    <section className="mx-auto max-w-6xl px-4 py-14">
      <h2 className="mb-6 text-2xl font-bold">Featured Medical Specialists</h2>
      {doctors.length === 0 && <p className="text-slate-500">Verified specialists will appear here soon.</p>}
      <div className="grid gap-5 md:grid-cols-3">
        {doctors.map((d, i) => (
          <MotionCard key={d._id} delay={i * 0.1} className="rounded-xl border bg-white p-5">
            <h3 className="font-semibold">{d.name}</h3>
            <p className="text-sm text-slate-500">{d.department} - {d.location}</p>
            <p className="mt-1 text-sm text-amber-600">{d.averageRating ? `Rated ${d.averageRating.toFixed(1)} / 5 (${d.ratingCount} reviews)` : "New on CareSync"}</p>
            <p className="my-3 font-bold text-teal-700">BDT {d.fee}</p>
            <Link href={`/doctors/${d._id}`} className="text-sm font-semibold text-teal-700">Book now</Link>
          </MotionCard>
        ))}
      </div>
    </section>
  );
}
