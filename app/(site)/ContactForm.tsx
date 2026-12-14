"use client";

import { useState } from "react";

type Status = "idle" | "sending" | "sent" | "error";

// Public Web3Forms access key, inlined at build time. It is safe to expose
// (that is how Web3Forms works); submissions are forwarded to the email the
// key is registered to. Set it as NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY in CI.
const ACCESS_KEY = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY;

/**
 * Contact form that submits to Web3Forms (a static form backend), which forwards
 * the message by email. No address is exposed in the page - only the public
 * access key above. This keeps the site fully static (deployable to GitHub
 * Pages). `company` is a honeypot field hidden from people but tempting to bots.
 */
export function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [company, setCompany] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    // Honeypot: a filled "company" field means a bot; pretend success, send nothing.
    if (company) {
      setStatus("sent");
      return;
    }
    if (!ACCESS_KEY) {
      setStatus("error");
      setError("The contact form is not configured yet. Please try again later.");
      return;
    }

    setStatus("sending");
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: ACCESS_KEY,
          name,
          email,
          replyto: email,
          message,
          from_name: "Acacia Faucett website",
          subject: `New message from ${name || "a visitor"} on acaciafaucett.com`,
        }),
      });
      const data = (await res.json().catch(() => ({}))) as {
        success?: boolean;
        message?: string;
      };
      if (res.ok && data.success) {
        setStatus("sent");
        setName("");
        setEmail("");
        setMessage("");
      } else {
        setStatus("error");
        setError(data.message || "Something went wrong. Please try again.");
      }
    } catch {
      setStatus("error");
      setError("Network error. Please try again.");
    }
  };

  if (status === "sent") {
    return (
      <div className="form-success" role="status">
        <p>Thank you, your message is on its way. I will be in touch soon.</p>
        <button
          type="button"
          className="btn-primary"
          onClick={() => setStatus("idle")}
        >
          Send another
        </button>
      </div>
    );
  }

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
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
          />
        </label>
      </div>
      <label className="field">
        <span>Message</span>
        <textarea
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Say hello..."
          rows={5}
          required
        />
      </label>

      {/* Honeypot: hidden from people, tempting to bots. */}
      <input
        type="text"
        name="company"
        className="hp-field"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        value={company}
        onChange={(e) => setCompany(e.target.value)}
      />

      {status === "error" && (
        <p className="form-error" role="alert">
          {error}
        </p>
      )}

      <button
        type="submit"
        className="btn-primary"
        disabled={status === "sending"}
      >
        {status === "sending" ? "Sending..." : "Send message"}
      </button>
    </form>
  );
}
