"use client";

import { useRef, useState, type FormEvent } from "react";
import { playEffect } from "@/lib/sound-effects";
import { Tides } from "./Island";
import { Wavv } from "./Wavv";
import styles from "./ContactForm.module.css";

type Status = "idle" | "sending" | "success" | "error";

function SendButton({ status }: { status: Status }) {
  const active = status === "sending" || status === "success";
  return (
    <button type="submit" disabled={active} className={styles.send} data-state={status}>
      <span className={styles.label}>
        {status === "success" && <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
          <path d="m3 12 6 6L21 5" pathLength="1" />
        </svg>}
        {status === "success" ? "Message sent" : status === "sending" ? "Sending…" : "Send Message"}
      </span>
      <span className={styles.sky} aria-hidden="true">
        <span className={styles.flight}>
          <svg className={styles.plane} width="38" height="26" viewBox="0 0 42 30" fill="var(--cream)" stroke="currentColor" strokeWidth="2.4" strokeLinejoin="round">
            <path d="M2 7 40 2 19 28 15 17Z" />
            <path d="M2 7 40 2 15 17Z" fill="white" />
            <path d="m15 17 25-15-20 17-1 9Z" fill="var(--gold)" />
          </svg>
        </span>
      </span>
      {active && <span className={styles.receiver} aria-hidden="true">
        <Wavv />
        {status === "success" && <svg className={styles.letter} viewBox="0 0 38 28" fill="var(--cream)" stroke="currentColor" strokeWidth="2.5" strokeLinejoin="round">
          <rect x="2" y="2" width="34" height="24" rx="2" />
          <path d="m3 4 16 12L35 4" />
        </svg>}
      </span>}
      <Tides />
    </button>
  );
}

export function ContactForm({ formId }: { formId?: string }) {
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const sending = useRef(false);
  const configured = !!formId && /^[a-zA-Z0-9]+$/.test(formId);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sending.current) return;
    const form = event.currentTarget;
    const data = new FormData(form);
    const invalid: Record<string, string> = {};
    for (const name of ["name", "email", "message"]) {
      if (!String(data.get(name) ?? "").trim()) invalid[name] = `Please enter ${name === "name" ? "your name" : name === "email" ? "your email address" : "a message"}.`;
    }
    const email = form.elements.namedItem("email") as HTMLInputElement;
    if (!invalid.email && !email.validity.valid) invalid.email = "Please enter a valid email address.";
    setErrors(invalid);
    if (Object.keys(invalid).length) {
      setStatus("error");
      setMessage("Please check the highlighted fields.");
      (form.elements.namedItem(Object.keys(invalid)[0]) as HTMLElement).focus();
      return;
    }
    if (!configured) {
      setStatus("error");
      setMessage("The contact form isn’t connected yet. Please email me directly.");
      return;
    }
    sending.current = true;
    playEffect("sending");
    setStatus("sending");
    setMessage("Sending your message…");
    try {
      const response = await fetch(`https://formspree.io/f/${formId}`, {
        method: "POST",
        body: data,
        headers: { Accept: "application/json" },
        signal: AbortSignal.timeout(20000),
      });
      if (!response.ok) throw new Error("Formspree did not accept the submission.");
      form.reset();
      setStatus("success");
      playEffect("sent");
      setMessage("Thanks! Your message was sent. I’ll get back to you soon.");
    } catch {
      setStatus("error");
      setMessage("Your message couldn’t be sent. Your fields are saved here. Please try again or email me directly.");
    } finally {
      sending.current = false;
    }
  }

  return <form aria-label="Contact Ronan" method="post" onSubmit={submit} noValidate data-ambient=""
    onInput={event => {
      const field = event.target;
      if (!(field instanceof HTMLInputElement || field instanceof HTMLTextAreaElement)) return;
      if (errors[field.name] && field.validity.valid && field.value.trim()) {
        const remaining = { ...errors };
        delete remaining[field.name];
        setErrors(remaining);
        if (Object.keys(remaining).length) return;
      } else if (status !== "success") return;
      setStatus("idle");
      setMessage("");
    }}>
    <fieldset disabled={status === "sending"} aria-busy={status === "sending"}>
      <label htmlFor="contact-name">Your name</label>
      <input id="contact-name" name="name" placeholder="Your name" autoComplete="name" required maxLength={150} aria-invalid={!!errors.name} aria-describedby={errors.name ? "name-error" : undefined} />
      {errors.name && <p className="field-error" id="name-error">{errors.name}</p>}
      <label htmlFor="contact-email">Email address</label>
      <input id="contact-email" name="email" type="email" placeholder="you@example.com" autoComplete="email" required maxLength={254} aria-invalid={!!errors.email} aria-describedby={errors.email ? "email-error" : undefined} />
      {errors.email && <p className="field-error" id="email-error">{errors.email}</p>}
      <label htmlFor="contact-subject">Subject (optional)</label>
      <input id="contact-subject" name="subject" placeholder="What’s on your mind?" maxLength={200} />
      <label htmlFor="contact-message">Message</label>
      <textarea id="contact-message" name="message" placeholder="Tell me about the opportunity or idea…" rows={5} required maxLength={10000} aria-invalid={!!errors.message} aria-describedby={errors.message ? "message-error" : undefined} />
      {errors.message && <p className="field-error" id="message-error">{errors.message}</p>}
      <SendButton status={status} />
    </fieldset>
    <div className={`form-feedback ${status}`} role="status" aria-live="polite" aria-atomic="true">
      {message && <p>{message}</p>}
      {(!configured || status === "error") && <p>{!message && "You can also reach me directly: "}<a href="mailto:ronanantoque0@gmail.com">ronanantoque0@gmail.com</a></p>}
    </div>
    <noscript><style>{'form[aria-label="Contact Ronan"] fieldset { display: none; }'}</style><p>Please email <a href="mailto:ronanantoque0@gmail.com">ronanantoque0@gmail.com</a> to get in touch.</p></noscript>
  </form>;
}
