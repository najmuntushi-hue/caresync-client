"use client";
import { useEffect, useRef } from "react";
import Script from "next/script";
import { toast } from "sonner";

export default function GoogleButton() {
  const box = useRef(null);
  const clientId = process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID;

  async function onCredential(response) {
    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/auth/google`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ credential: response.credential }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message);
      localStorage.setItem("caresync", JSON.stringify(data));
      window.location.href = "/";
    } catch (err) {
      toast.error(err.message);
    }
  }

  function init() {
    if (!window.google || !box.current) return;
    window.google.accounts.id.initialize({ client_id: clientId, callback: onCredential });
    window.google.accounts.id.renderButton(box.current, { theme: "outline", size: "large", width: 340 });
  }

  useEffect(() => { init(); });

  if (!clientId) return null;
  return (
    <>
      <Script src="https://accounts.google.com/gsi/client" strategy="afterInteractive" onLoad={init} />
      <div ref={box} className="flex justify-center" />
    </>
  );
}
