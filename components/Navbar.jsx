import Link from "next/link";
import { HeartPulse } from "lucide-react";

const links = [
  ["Home", "/"],
  ["Find Specialists", "/doctors"],
  ["Clinics & Departments", "/departments"],
  ["How It Works", "/#how-it-works"],
  ["AI Health Assistant", "/assistant"],
];

export default function Navbar() {
  return (
    <header className="border-b border-slate-200 bg-white">
      <nav className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 py-4">
        <Link href="/" className="flex items-center gap-2 text-xl font-bold text-teal-700">
          <HeartPulse /> CareSync
        </Link>
        <div className="flex flex-wrap gap-5 text-sm font-medium text-slate-600">
          {links.map(([name, href]) => (
            <Link key={href} href={href} className="hover:text-teal-700">{name}</Link>
          ))}
        </div>
        <div className="flex gap-3 text-sm font-semibold">
          <Link href="/login" className="rounded-lg px-4 py-2 text-teal-700">Login</Link>
          <Link href="/register" className="rounded-lg bg-teal-700 px-4 py-2 text-white">Register</Link>
        </div>
      </nav>
    </header>
  );
}
