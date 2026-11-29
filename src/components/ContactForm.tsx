"use client";

import { useState } from "react";

export function ContactForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error();
      form.reset();
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  }

  const field = "w-full border-b border-neutral-300 bg-transparent py-3 text-base outline-none focus:border-black";

  return (
    <form onSubmit={onSubmit} className="max-w-md space-y-6">
      <label className="block text-sm">
        Name
        <input name="name" required maxLength={100} autoComplete="name" className={field} />
      </label>
      <label className="block text-sm">
        Email
        <input name="email" type="email" required maxLength={200} autoComplete="email" className={field} />
      </label>
      <label className="block text-sm">
        Message
        <textarea name="message" required maxLength={5000} rows={5} className={field} />
      </label>
      {/* Honeypot: hidden from people, bots fill it in */}
      <input name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
      <button
        type="submit"
        disabled={status === "sending"}
        className="bg-black px-6 py-3 text-sm text-white disabled:opacity-50"
      >
        {status === "sending" ? "Sending…" : "Send"}
      </button>
      <p role="status" className="text-sm">
        {status === "sent" && "Thanks — your message was sent."}
        {status === "error" && "Something went wrong. Please try again or email directly."}
      </p>
    </form>
  );
}
