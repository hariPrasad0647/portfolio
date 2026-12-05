import { useState, type FormEvent } from "react";
import { ValidationError } from "yup";

import SectionHeading from "@/components/ui/section-heading";
import { SOCIALS } from "@/components/layout/footer";
import { Mug } from "@/components/ui/doodles";
import { mailValidationSchema } from "@/utility/mail-schema";
import { siteMetadata } from "@/data/siteMetaData.mjs";

type Fields = { name: string; email: string; subject: string; message: string };
type Status = "idle" | "sending" | "sent" | "error";

const EMPTY: Fields = { name: "", email: "", subject: "", message: "" };

export default function Contact() {
  const [values, setValues] = useState<Fields>(EMPTY);
  const [errors, setErrors] = useState<Partial<Record<keyof Fields, string>>>(
    {},
  );
  const [status, setStatus] = useState<Status>("idle");
  const [serverMessage, setServerMessage] = useState("");

  const update = (key: keyof Fields) => (value: string) => {
    setValues((v) => ({ ...v, [key]: value }));
    if (errors[key]) setErrors((e) => ({ ...e, [key]: undefined }));
  };

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    try {
      await mailValidationSchema.validate(values, { abortEarly: false });
    } catch (err) {
      if (err instanceof ValidationError) {
        const next: Partial<Record<keyof Fields, string>> = {};
        err.inner.forEach((issue) => {
          const key = issue.path as keyof Fields;
          if (key && !next[key]) next[key] = issue.message;
        });
        setErrors(next);
      }
      return;
    }

    setStatus("sending");
    try {
      const res = await fetch("/api/sendmail", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      if (res.ok) {
        setStatus("sent");
        setValues(EMPTY);
        return;
      }
      setServerMessage(
        res.status === 429
          ? "You've sent a few messages already. Please try again in an hour."
          : "The message didn't go through.",
      );
      setStatus("error");
    } catch {
      setServerMessage("The message didn't go through.");
      setStatus("error");
    }
  }

  return (
    <section id="contact" className="py-20 sm:py-28">
      <div className="container-cozy grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        <div>
          <SectionHeading
            eyebrow="Contact"
            title="Pull up a chair. Let's talk."
          >
            Tell me what you&apos;re building, or what&apos;s broken. I usually
            reply within a day or two.
          </SectionHeading>

          <div data-reveal className="mt-8 space-y-4">
            <a
              href={`mailto:${siteMetadata.email}`}
              className="inline-flex items-center gap-3 font-serif text-xl font-semibold text-clay underline decoration-dashed decoration-2 underline-offset-[6px] hover:decoration-solid sm:text-2xl"
            >
              {siteMetadata.email}
            </a>
            <ul className="flex flex-wrap gap-3">
              {SOCIALS.filter((s) => s.label !== "Email").map(
                ({ label, href, Icon }) => (
                  <li key={label}>
                    <a
                      href={href}
                      target="_blank"
                      rel="noreferrer"
                      className="chip gap-2 py-1.5 transition hover:border-clay hover:text-clay"
                    >
                      <Icon className="h-4 w-4" />
                      {label}
                    </a>
                  </li>
                ),
              )}
            </ul>
          </div>
        </div>

        {/* The letter */}
        <div data-reveal className="relative">
          <div className="paper-card relative overflow-hidden p-6 sm:p-9">
            {/* a faint margin line, like notebook paper */}
            <span
              aria-hidden
              className="absolute inset-y-0 left-4 w-px bg-rose/30 sm:left-6"
            />
            {status === "sent" ? (
              <div
                className="flex flex-col items-center py-12 text-center"
                role="status"
              >
                <Mug className="h-20 w-20" />
                <h3 className="mt-4 font-serif text-3xl font-semibold">
                  Got it, thank you!
                </h3>
                <p className="mt-2 max-w-sm text-ink-soft">
                  Your note is on its way. I&apos;ll get back to you soon.
                </p>
                <button
                  type="button"
                  className="btn-ghost mt-6"
                  onClick={() => setStatus("idle")}
                >
                  Write another
                </button>
              </div>
            ) : (
              <form noValidate onSubmit={onSubmit} className="space-y-5">
                <p className="font-serif text-2xl italic text-ink-soft">
                  Dear Hari,
                </p>
                <div className="grid gap-5 sm:grid-cols-2">
                  <Field
                    id="name"
                    label="Your name"
                    autoComplete="name"
                    value={values.name}
                    onChange={update("name")}
                    error={errors.name}
                  />
                  <Field
                    id="email"
                    label="Your email"
                    type="email"
                    autoComplete="email"
                    value={values.email}
                    onChange={update("email")}
                    error={errors.email}
                  />
                </div>
                <Field
                  id="subject"
                  label="What's it about?"
                  value={values.subject}
                  onChange={update("subject")}
                  error={errors.subject}
                />
                <Field
                  id="message"
                  label="Your message"
                  multiline
                  value={values.message}
                  onChange={update("message")}
                  error={errors.message}
                />

                {status === "error" && (
                  <p
                    role="alert"
                    className="rounded-2xl bg-rose-soft px-4 py-3 text-sm font-semibold text-rose"
                  >
                    {serverMessage} You can also email me directly at{" "}
                    <a
                      className="underline"
                      href={`mailto:${siteMetadata.email}`}
                    >
                      {siteMetadata.email}
                    </a>
                    .
                  </p>
                )}

                <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                  <p className="font-serif text-lg italic text-ink-soft">
                    Warmly, {values.name.trim() || "you"}
                  </p>
                  <button
                    type="submit"
                    className="btn-primary disabled:cursor-wait disabled:opacity-70"
                    disabled={status === "sending"}
                  >
                    {status === "sending" ? "Sending…" : "Send letter"}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

function Field({
  id,
  label,
  value,
  onChange,
  error,
  multiline,
  type = "text",
  autoComplete,
}: {
  id: string;
  label: string;
  value: string;
  onChange: (v: string) => void; // eslint-disable-line no-unused-vars
  error?: string;
  multiline?: boolean;
  type?: string;
  autoComplete?: string;
}) {
  const describedBy = error ? `${id}-error` : undefined;
  const common = {
    id,
    name: id,
    value,
    "aria-invalid": !!error,
    "aria-describedby": describedBy,
    className: `field ${error ? "border-rose" : ""}`,
  };
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm font-bold">
        {label}
      </label>
      {multiline ? (
        <textarea
          {...common}
          rows={6}
          className={`${common.className} resize-y`}
          onChange={(e) => onChange(e.target.value)}
        />
      ) : (
        <input
          {...common}
          type={type}
          autoComplete={autoComplete}
          onChange={(e) => onChange(e.target.value)}
        />
      )}
      {error && (
        <p
          id={`${id}-error`}
          className="mt-1.5 text-sm font-semibold text-rose"
        >
          {error}
        </p>
      )}
    </div>
  );
}
