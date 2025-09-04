"use client";
import { useState } from "react";

export default function Contact() {
  const [status, setStatus] = useState("");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);

    const res = await fetch("/api/contact", {
      method: "POST",
      body: JSON.stringify({
        name: formData.get("name"),
        email: formData.get("email"),
        message: formData.get("message"),
      }),
    });

    if (res.ok) setStatus("Message sent!");
    else setStatus("Something went wrong.");
  }

  return (
    <section className="max-w-lg">
      <h1 className="text-3xl font-bold mb-6">Contact Me</h1>
      <form onSubmit={handleSubmit} className="grid gap-4">
        <input name="name" placeholder="Your Name" className="border p-2 rounded" required />
        <input type="email" name="email" placeholder="Your Email" className="border p-2 rounded" required />
        <textarea name="message" placeholder="Your Message" className="border p-2 rounded" required />
        <button className="bg-gray-900 text-white rounded px-4 py-2">Send</button>
      </form>
      {status && <p className="mt-3 text-green-600">{status}</p>}
    </section>
  );
}
