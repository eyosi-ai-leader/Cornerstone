"use client";
import { useState } from "react";
import { documentTypes } from "@/data/translation";

export default function RequestForm() {
  const [name, setName] = useState(null);

  function handleSubmit(e) {
    e.preventDefault();
    // Step 7 will send this to your real email
    setName(String(new FormData(e.currentTarget).get("name")).trim());
  }

  if (name !== null) {
    return (
      <div role="status" className="card bg-tint p-7 font-bold text-accent">
        Thank you{name ? `, ${name}` : ""}! This design demo does not send messages yet.
        We will connect it to your real inbox later.
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="card grid gap-3.5 p-7">
      <div>
        <label htmlFor="tname" className="label">Your name</label>
        <input id="tname" name="name" required className="field" />
      </div>
      <div>
        <label htmlFor="ttype" className="label">Document type</label>
        <select id="ttype" name="type" className="field">
          {documentTypes.map((t) => (
            <option key={t}>{t}</option>
          ))}
        </select>
      </div>
      <div>
        <label htmlFor="tmsg" className="label">Tell us about the text</label>
        <textarea id="tmsg" name="message" rows={4} className="field" />
      </div>
      <button type="submit" className="btn btn-red btn-lg">
        Request a translation quote
      </button>
    </form>
  );
}