import Link from "next/link";
import SaveButton from "@/components/SaveButton";

export default async function Doctors({ searchParams }) {
  const query = await searchParams;
  const page = Number(query.page) || 1;
  let data = { doctors: [], pages: 0 };
  let error = false;
  try {
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/doctors?${new URLSearchParams(query)}`, { cache: "no-store" });
    if (!res.ok) throw new Error();
    data = await res.json();
  } catch { error = true; }
  const input = "rounded-lg border bg-white p-3";
  const link = (p) => `/doctors?${new URLSearchParams({ ...query, page: p })}`;

  return (
    <section className="mx-auto max-w-6xl px-4 py-10">
      <h1 className="mb-6 text-2xl font-bold">Find Specialists</h1>
      <form className="mb-8 grid gap-3 md:grid-cols-3">
        <input name="search" placeholder="Doctor name" defaultValue={query.search} className={input} />
        <select name="department" defaultValue={query.department} className={input}>
          <option value="">All departments</option>
          {["Cardiology", "Neurology", "Pediatrics", "Dermatology", "Orthopedics", "General Medicine"].map((d) => <option key={d}>{d}</option>)}
        </select>
        <input name="location" placeholder="City" defaultValue={query.location} className={input} />
        <input name="minFee" type="number" min="0" placeholder="Min fee" defaultValue={query.minFee} className={input} />
        <input name="maxFee" type="number" min="0" placeholder="Max fee" defaultValue={query.maxFee} className={input} />
        <select name="sort" defaultValue={query.sort} className={input}>
          <option value="">Newest</option>
          <option value="fee_asc">Fee: low to high</option>
          <option value="fee_desc">Fee: high to low</option>
        </select>
        <button className="rounded-lg bg-teal-700 p-3 font-semibold text-white md:col-span-3">Search</button>
      </form>
      {error && <p className="text-red-600">Could not load doctors. Please try again.</p>}
      {!error && data.doctors.length === 0 && <p className="text-slate-500">No doctors found.</p>}
      <div className="grid gap-5 md:grid-cols-3">
        {data.doctors.map((d) => (
          <div key={d._id} className="flex flex-col rounded-xl border bg-white p-5">
            <h2 className="font-semibold">{d.name}</h2>
            <p className="text-sm text-slate-500">{d.department} - {d.location}</p>
            <p className="text-sm text-slate-500">{d.clinic}</p>
            <p className="my-3 font-bold text-teal-700">BDT {d.fee}</p>
            <div className="mt-auto flex gap-2"><Link href={`/doctors/${d._id}`} className="flex-1 rounded-lg bg-teal-700 p-2 text-center text-sm font-semibold text-white">Book now</Link><SaveButton id={d._id} /></div>
          </div>
        ))}
      </div>
      <div className="mt-8 flex justify-center gap-4">
        {page > 1 && <Link href={link(page - 1)}>Previous</Link>}
        {page < data.pages && <Link href={link(page + 1)}>Next</Link>}
      </div>
    </section>
  );
}

