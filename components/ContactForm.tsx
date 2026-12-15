"use client";

import { useRef, useState, type FormEvent } from "react";

export function ContactForm({ formId }: { formId?: string }) {
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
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
      setMessage("Thanks! Your message was sent. I’ll get back to you soon.");
    } catch {
      setStatus("error");
      setMessage("Your message couldn’t be sent. Your fields are saved here. Please try again or email me directly.");
    } finally {
      sending.current = false;
    }
  }

  return <form aria-label="Contact Ronan" method="post" onSubmit={submit} noValidate>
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
      <button className="button primary send" type="submit">{status === "sending" ? "Sending…" : "Send Message"}</button>
    </fieldset>
    <div className={`form-feedback ${status}`} role="status" aria-live="polite" aria-atomic="true">
      {message && <p>{message}</p>}
      {(!configured || status === "error") && <p>{!message && "You can also reach me directly: "}<a href="mailto:ronanantoque0@gmail.com">ronanantoque0@gmail.com</a></p>}
    </div>
    <noscript><style>{'form[aria-label="Contact Ronan"] fieldset { display: none; }'}</style><p>Please email <a href="mailto:ronanantoque0@gmail.com">ronanantoque0@gmail.com</a> to get in touch.</p></noscript>
  </form>;
}
