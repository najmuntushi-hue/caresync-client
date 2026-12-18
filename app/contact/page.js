"use client";
import { useState } from "react";
import { toast } from "sonner";

export default function Contact() {
  const [busy, setBusy] = useState(false);
  const input = "w-full rounded-lg border bg-white p-3";

  async function submit(e) {
    e.preventDefault();
    const form = e.target;
    setBusy(true);
    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/contact`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(new FormData(form))),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message);
      toast.success("Message sent. Our team will reply by email.");
      form.reset();
    } catch (err) {
      toast.error(err.message);
    }
    setBusy(false);
  }

  return (
    <section className="mx-auto grid max-w-5xl gap-8 px-4 py-10 md:grid-cols-2">
      <div className="space-y-6">
        <h1 className="text-2xl font-bold">Contact & Support</h1>
        <form onSubmit={submit} className="space-y-3">
          <input name="name" required placeholder="Name" className={input} />
          <input name="email" type="email" required placeholder="Email" className={input} />
          <input name="subject" required placeholder="Subject" className={input} />
          <textarea name="message" required rows="5" placeholder="Message" className={input} />
          <button disabled={busy} className="w-full rounded-lg bg-teal-700 p-3 font-semibold text-white">{busy ? "Sending..." : "Submit support ticket"}</button>
        </form>
      </div>
      <div className="space-y-5">
        <div className="rounded-xl border bg-white p-5 text-sm">
          <p className="font-semibold">Emergency helplines (Bangladesh)</p>
          <p className="mt-2">National emergency service: 999</p>
          <p>Health information line (DGHS): 16263</p>
          <p className="mt-3 text-slate-500">For booking or payment help, write to the form or email support@caresync.com.</p>
        </div>
        <iframe title="CareSync office map" className="h-72 w-full rounded-xl border" src="https://www.openstreetmap.org/export/embed.html?bbox=91.80%2C24.87%2C91.92%2C24.93&layer=mapnik" />
      </div>
    </section>
  );
}
