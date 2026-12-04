"use client";

import { useState } from "react";
import { PROFILE } from "./content";

/**
 * Backend-free contact form: composes a mailto: link and opens the
 * visitor's email client with the message prefilled.
 */
export function ContactForm() {
  const [name, setName] = useState("");
  const [from, setFrom] = useState("");
  const [message, setMessage] = useState("");

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(
      name ? `Hello from ${name}` : "Hello from your website"
    );
    const body = encodeURIComponent(
      `${message}\n\n${name}${from ? ` (${from})` : ""}`
    );
    window.location.href = `mailto:${PROFILE.formTo}?subject=${subject}&body=${body}`;
  };

  return (
    <form className="contact-form" onSubmit={submit}>
      <div className="field-row">
        <label className="field">
          <span>Name</span>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your name"
            required
          />
        </label>
        <label className="field">
          <span>Your email</span>
          <input
            type="email"
            value={from}
            onChange={(e) => setFrom(e.target.value)}
            placeholder="you@example.com"
          />
        </label>
      </div>
      <label className="field">
        <span>Message</span>
        <textarea
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Say hello…"
          rows={5}
          required
        />
      </label>
      <button type="submit" className="btn-primary">
        Open email
      </button>
    </form>
  );
}
