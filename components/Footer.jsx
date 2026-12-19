import Link from "next/link";
import { HeartPulse } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300 print:hidden">
      <div className="mx-auto max-w-6xl space-y-4 px-4 py-10 text-sm">
        <p className="flex items-center gap-2 text-lg font-bold text-white"><HeartPulse /> CareSync</p>
        <p>CareSync does not replace professional medical advice. In an emergency, go to the nearest hospital.</p>
        <div className="flex gap-5">
          <Link href="/about">About Us</Link>
          <Link href="/contact">Contact</Link>
          <Link href="/doctors">Find Specialists</Link>
          <a href="https://x.com" aria-label="X">
            <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current">
              <path d="M18.24 2.25h3.31l-7.23 8.26L23 21.75h-6.65l-5.21-6.82-5.97 6.82H1.86l7.73-8.84L1.44 2.25h6.83l4.71 6.23zm-1.16 17.52h1.83L7.08 4.13H5.12z" />
            </svg>
          </a>
        </div>
        <p>&copy; 2026 CareSync. All rights reserved.</p>
      </div>
    </footer>
  );
}

