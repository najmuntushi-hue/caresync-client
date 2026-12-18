"use client";
import { useState } from "react";
import { toast } from "sonner";
import { api } from "@/lib/api";

export default function Assistant() {
  const [messages, setMessages] = useState([]);
  const [text, setText] = useState("");
  const [busy, setBusy] = useState(false);

  async function send(e) {
    e.preventDefault();
    if (!text.trim() || busy) return;
    const next = [...messages, { role: "user", text: text.trim() }];
    setMessages(next);
    setText("");
    setBusy(true);
    try {
      const data = await api("/api/ai/chat", { method: "POST", body: JSON.stringify({ messages: next }) });
      setMessages([...next, { role: "model", text: data.reply }]);
    } catch (err) {
      toast.error(err.message);
    }
    setBusy(false);
  }

  return (
    <section className="mx-auto max-w-2xl px-4 py-10">
      <h1 className="mb-2 text-2xl font-bold">AI Health Assistant</h1>
      <p className="mb-6 rounded-lg bg-amber-50 p-3 text-sm text-amber-800">
        This assistant gives general guidance only and does not replace professional medical advice. In an emergency, go to the nearest hospital.
      </p>
      <div className="mb-4 min-h-64 space-y-3 rounded-xl border bg-white p-4">
        {messages.length === 0 && <p className="text-slate-500">Describe your symptoms, for example: I have had a headache and blurred vision for two days.</p>}
        {messages.map((m, i) => (
          <p key={i} className={`whitespace-pre-wrap rounded-lg p-3 text-sm ${m.role === "user" ? "ml-10 bg-teal-50" : "mr-10 bg-slate-100"}`}>{m.text}</p>
        ))}
        {busy && <p className="text-sm text-slate-500">Thinking...</p>}
      </div>
      <form onSubmit={send} className="flex gap-3">
        <input value={text} onChange={(e) => setText(e.target.value)} placeholder="Describe your symptoms" className="flex-1 rounded-lg border bg-white p-3" />
        <button disabled={busy} className="rounded-lg bg-teal-700 px-5 font-semibold text-white">Send</button>
      </form>
    </section>
  );
}
