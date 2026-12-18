import Link from "next/link";

const departments = [
  ["Cardiology", "Heart rhythm, blood pressure and chest pain care."],
  ["Neurology", "Headache, seizure, stroke recovery and nerve conditions."],
  ["Pediatrics", "Health care for infants, children and teenagers."],
  ["Dermatology", "Skin, hair and nail conditions."],
  ["Orthopedics", "Bone, joint and sports injury care."],
  ["General Medicine", "First consultation for fever, infection and everyday illness."],
];

export default function Departments() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-10">
      <h1 className="mb-6 text-2xl font-bold">Clinics & Departments</h1>
      <div className="grid gap-5 md:grid-cols-3">
        {departments.map(([name, text]) => (
          <div key={name} className="flex flex-col rounded-xl border bg-white p-6">
            <h2 className="font-semibold">{name}</h2>
            <p className="my-3 text-sm text-slate-500">{text}</p>
            <Link href={`/doctors?department=${encodeURIComponent(name)}`} className="mt-auto text-sm font-semibold text-teal-700">View specialists</Link>
          </div>
        ))}
      </div>
    </section>
  );
}
