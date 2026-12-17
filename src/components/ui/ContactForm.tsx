import React, { useState } from "react";
import { profile } from "../../data/profile";

type Status = "idle" | "sending" | "sent" | "mailto" | "error";

const INITIAL = { name: "", email: "", topic: "Internship or job", message: "" };

const field =
  "w-full bg-blueprint-deep border border-white/25 rounded-[3px] px-3.5 py-2.5 text-white placeholder:text-white/45 focus:outline-none focus:border-signal transition-colors";
const label = "block mb-1.5 text-[0.95rem] text-mist";

export const ContactForm: React.FC = () => {
  const [formData, setFormData] = useState(INITIAL);
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState<string | null>(null);

  const update =
    (key: keyof typeof INITIAL) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
      setFormData((prev) => ({ ...prev, [key]: e.target.value }));

  const subject = `[Portfolio] ${formData.topic} from ${formData.name}`;

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      setError("Fill in your name, email and message.");
      return;
    }
    setError(null);

    // No form backend configured: hand off to the visitor's mail app.
    if (!profile.formEndpoint) {
      const body = `Name: ${formData.name}\nEmail: ${formData.email}\n\n${formData.message}`;
      window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      setStatus("mailto");
      return;
    }

    // Honeypot: bots fill hidden fields, people don't.
    const trap = (e.currentTarget.elements.namedItem("_gotcha") as HTMLInputElement | null)?.value;
    if (trap) {
      setStatus("sent");
      return;
    }

    setStatus("sending");
    try {
      const res = await fetch(profile.formEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ ...formData, _subject: subject }),
      });
      if (!res.ok) throw new Error(String(res.status));
      setStatus("sent");
      setFormData(INITIAL);
    } catch {
      setStatus("error");
      setError(`The message didn't send. Email me directly at ${profile.email}.`);
    }
  };

  if (status === "sent" || status === "mailto") {
    return (
      <div role="status" className="border-t-2 border-white pt-6">
        <p className="text-2xl font-semibold tracking-tight">
          {status === "sent" ? "Message sent. Thank you." : "Your email app should be open now."}
        </p>
        <p className="mt-2 text-mist">
          {status === "sent" ? (
            "I'll reply to the address you gave."
          ) : (
            <>
              If it didn't open, write to{" "}
              <a href={`mailto:${profile.email}`} className="link text-white">
                {profile.email}
              </a>
              .
            </>
          )}
        </p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="mt-6 link text-white font-semibold cursor-pointer"
        >
          Write another message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="border-t-2 border-white pt-6 flex flex-col gap-5">
      <h3 className="text-xl font-semibold tracking-tight">Or send a message here</h3>

      {error && (
        <p role="alert" className="text-signal font-medium">
          {error}
        </p>
      )}

      <input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />

      <div className="grid sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="name" className={label}>
            Name
          </label>
          <input id="name" name="name" autoComplete="name" required value={formData.name} onChange={update("name")} className={field} />
        </div>
        <div>
          <label htmlFor="email" className={label}>
            Email
          </label>
          <input id="email" name="email" type="email" autoComplete="email" required value={formData.email} onChange={update("email")} className={field} />
        </div>
      </div>

      <div>
        <label htmlFor="topic" className={label}>
          What's it about?
        </label>
        <select id="topic" name="topic" value={formData.topic} onChange={update("topic")} className={field}>
          <option>Internship or job</option>
          <option>Robotics or computer vision</option>
          <option>Backend or systems work</option>
          <option>Something else</option>
        </select>
      </div>

      <div>
        <label htmlFor="message" className={label}>
          Message
        </label>
        <textarea id="message" name="message" rows={5} required value={formData.message} onChange={update("message")} className={`${field} resize-y`} />
      </div>

      <button
        type="submit"
        disabled={status === "sending"}
        className="glass relative self-start inline-flex items-center gap-2.5 rounded-full pl-6 pr-2 py-2 font-semibold hover:brightness-125 active:scale-[0.98] disabled:opacity-60 disabled:cursor-wait transition-[filter,transform] cursor-pointer"
      >
        {status === "sending" ? "Sending…" : "Send message"}
        <span aria-hidden="true" className="grid place-items-center w-9 h-9 rounded-full bg-plaster text-blueprint">
          <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.25" strokeLinecap="round" strokeLinejoin="round">
            <path d="M22 2 11 13M22 2l-7 20-4-9-9-4 20-7Z" />
          </svg>
        </span>
      </button>
    </form>
  );
};
