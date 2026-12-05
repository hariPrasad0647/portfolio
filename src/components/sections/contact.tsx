import { useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ValidationError } from "yup";

import SectionTitle from "@/components/ui/section-title";
import Reveal from "@/components/ui/reveal";
import { SOCIALS } from "@/components/layout/footer";
import { ART, DISPLAY_FONT } from "@/components/art/palette";
import { MiniMugArt } from "@/components/art/mini-mug";
import { Star } from "@/components/art/shapes";
import MiniMug from "@/components/art/mini-mug";
import { mailValidationSchema } from "@/utility/mail-schema";
import { siteMetadata } from "@/data/siteMetaData.mjs";

type Fields = { name: string; email: string; subject: string; message: string };
type Status = "idle" | "sending" | "sent" | "error";

const EMPTY: Fields = { name: "", email: "", subject: "", message: "" };

function Stamp() {
  return (
    <div className="relative w-28 rotate-3 sm:w-32">
      <div className="border-[7px] border-dotted border-card bg-[#F3E0A8] p-1.5 shadow-retro-sm">
        <svg viewBox="0 0 100 120" className="block h-auto w-full" aria-hidden>
          <rect
            x="2"
            y="2"
            width="96"
            height="116"
            fill={ART.pine}
            stroke={ART.ink}
            strokeWidth="3"
          />
          <circle cx="68" cy="30" r="12" fill={ART.mustard} />
          <circle cx="74" cy="25" r="10" fill={ART.pine} />
          <Star x={26} y={24} r={5} fill={ART.mustardPale} />
          <Star x={44} y={44} r={3.5} fill={ART.mustardPale} />
          <g transform="translate(18 46) scale(1)">
            <MiniMugArt steam={false} />
          </g>
          <text
            x="50"
            y="112"
            textAnchor="middle"
            fontFamily={DISPLAY_FONT}
            fontSize="15"
            fill={ART.cream}
            letterSpacing="1.5"
          >
            HYD ₹5
          </text>
        </svg>
      </div>
      {/* postmark */}
      <svg
        viewBox="0 0 120 120"
        className="absolute -bottom-10 -left-14 w-28 opacity-80"
        aria-hidden
      >
        <defs>
          <path
            id="postmark-ring"
            d="M60,60 m-42,0 a42,42 0 1,1 84,0 a42,42 0 1,1 -84,0"
          />
        </defs>
        <circle
          cx="60"
          cy="60"
          r="54"
          fill="none"
          stroke="rgb(var(--rust))"
          strokeWidth="3"
        />
        <circle
          cx="60"
          cy="60"
          r="32"
          fill="none"
          stroke="rgb(var(--rust))"
          strokeWidth="2"
        />
        <text
          fontFamily={DISPLAY_FONT}
          fontSize="14"
          fill="rgb(var(--rust))"
          letterSpacing="2"
        >
          <textPath
            href="#postmark-ring"
            textLength={258}
            lengthAdjust="spacing"
          >
            HYDERABAD ✦ INDIA ✦ HYDERABAD ✦ INDIA ✦
          </textPath>
        </text>
        <text
          x="60"
          y="66"
          textAnchor="middle"
          fontFamily={DISPLAY_FONT}
          fontSize="18"
          fill="rgb(var(--rust))"
        >
          2026
        </text>
      </svg>
    </div>
  );
}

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
    <section id="contact" className="py-24 sm:py-32">
      <div className="container-cozy">
        <SectionTitle eyebrow="Contact" title="Send me a postcard.">
          Tell me what you&apos;re building, or what&apos;s broken. I usually
          reply within a day or two.
        </SectionTitle>

        <Reveal delay={0.1} className="mt-14">
          <AnimatePresence mode="wait" initial={false}>
            {status === "sent" ? (
              <motion.div
                key="thanks"
                initial={{ opacity: 0, scale: 0.9, y: 30 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ type: "spring", stiffness: 180, damping: 18 }}
                className="poster-card flex flex-col items-center px-6 py-16 text-center shadow-retro-lg"
                role="status"
              >
                <MiniMug className="h-24 w-24 animate-bob" />
                <h3 className="mt-4 text-6xl">Posted! Thank you.</h3>
                <p className="mt-2 max-w-sm text-ink-soft">
                  Your note is on its way. I&apos;ll get back to you soon.
                </p>
                <button
                  type="button"
                  className="btn-secondary mt-7"
                  onClick={() => setStatus("idle")}
                >
                  Write another
                </button>
              </motion.div>
            ) : (
              <motion.div
                key="card"
                exit={{ x: 260, y: -120, rotate: 14, opacity: 0, scale: 0.85 }}
                transition={{ duration: 0.6, ease: [0.65, 0, 0.35, 1] }}
                className="poster-card grid overflow-hidden shadow-retro-lg md:grid-cols-[1.25fr_auto_0.75fr]"
              >
                {/* Message side */}
                <form
                  noValidate
                  onSubmit={onSubmit}
                  className="space-y-6 p-6 sm:p-10"
                >
                  <p className="font-display text-4xl text-rust">Dear Hari,</p>
                  <div className="grid gap-6 sm:grid-cols-2">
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
                      className="rounded-xl border-2 border-rust bg-orange-soft px-4 py-3 text-sm font-bold text-ink"
                    >
                      {serverMessage} You can also email me at{" "}
                      <a
                        className="underline"
                        href={`mailto:${siteMetadata.email}`}
                      >
                        {siteMetadata.email}
                      </a>
                      .
                    </p>
                  )}

                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <p className="font-display text-2xl tracking-wide text-ink-soft">
                      Warmly, {values.name.trim() || "you"}
                    </p>
                    <button
                      type="submit"
                      className="btn-primary disabled:cursor-wait disabled:opacity-70"
                      disabled={status === "sending"}
                    >
                      {status === "sending" ? "Posting…" : "Post it"}
                    </button>
                  </div>
                </form>

                {/* Divider */}
                <span
                  aria-hidden
                  className="mx-6 border-t-[3px] border-dashed border-line md:mx-0 md:my-8 md:border-l-[3px] md:border-t-0"
                />

                {/* Address side */}
                <div className="relative flex flex-col p-6 sm:p-10">
                  <div className="flex justify-end">
                    <Stamp />
                  </div>
                  <div className="mt-14 space-y-3">
                    <p className="font-display text-xl tracking-[0.2em] text-ink-soft">
                      To:
                    </p>
                    {[
                      "Hari Prasad",
                      "Node.js Developer",
                      "Hyderabad, India",
                    ].map((line) => (
                      <p
                        key={line}
                        className="border-b-2 border-dashed border-line pb-1 font-display text-3xl leading-none"
                      >
                        {line}
                      </p>
                    ))}
                    <a
                      href={`mailto:${siteMetadata.email}`}
                      className="block break-all pt-2 font-bold text-rust underline decoration-dashed decoration-2 underline-offset-4 hover:decoration-solid"
                    >
                      {siteMetadata.email}
                    </a>
                  </div>
                  <ul className="mt-6 flex flex-wrap gap-2">
                    {SOCIALS.filter((s) => s.label !== "Email").map(
                      ({ label, href, Icon }) => (
                        <li key={label}>
                          <a
                            href={href}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-2 rounded-full border-2 border-outline px-3 pb-0.5 pt-1 font-display text-lg tracking-wide transition hover:-translate-y-0.5 hover:bg-mustard-soft"
                          >
                            <Icon className="h-4 w-4" />
                            {label}
                          </a>
                        </li>
                      ),
                    )}
                  </ul>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </Reveal>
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
  const common = {
    id,
    name: id,
    value,
    "aria-invalid": !!error,
    "aria-describedby": error ? `${id}-error` : undefined,
    className: `field ${error ? "border-rust" : ""}`,
  };
  return (
    <div>
      <label
        htmlFor={id}
        className="block font-display text-lg tracking-[0.12em] text-ink-soft"
      >
        {label}
      </label>
      {multiline ? (
        <textarea
          {...common}
          rows={5}
          className={`${common.className} resize-y bg-[repeating-linear-gradient(transparent,transparent_2.2rem,rgb(var(--line))_2.2rem,rgb(var(--line))_calc(2.2rem+2px))] leading-[2.2rem]`}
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
        <p id={`${id}-error`} className="mt-1.5 text-sm font-bold text-rust">
          {error}
        </p>
      )}
    </div>
  );
}
