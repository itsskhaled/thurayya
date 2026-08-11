"use client";

import { useRef, useState } from "react";
import Button, { Arrow } from "@/components/ui/Button";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import { EVENTS, track } from "@/lib/analytics";
import { AUTHOR, WHATSAPP_MESSAGE, WHATSAPP_NUMBER } from "@/lib/content";
import { useLanguage } from "@/lib/language-context";
import { cn } from "@/lib/utils";

const EMPTY = { name: "", email: "", phone: "", interest: "", message: "" };

export default function Contact() {
  const { t, lang } = useLanguage();
  const form = t.contact.form;

  const [values, setValues] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle"); // idle | sending | sent

  const started = useRef(false);

  const update = (field) => (event) => {
    // Fires once, on the first keystroke: the difference between visitors who
    // saw the form and visitors who engaged with it.
    if (!started.current) {
      started.current = true;
      track(EVENTS.formStart);
    }
    setValues((current) => ({ ...current, [field]: event.target.value }));
    setErrors((current) => ({ ...current, [field]: undefined }));
  };

  const validate = () => {
    const next = {};
    if (!values.name.trim()) next.name = form.required;
    if (!values.email.trim()) next.email = form.required;
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) next.email = form.invalidEmail;
    if (!values.phone.trim()) next.phone = form.required;
    return next;
  };

  const onSubmit = async (event) => {
    event.preventDefault();
    const found = validate();
    setErrors(found);

    if (Object.keys(found).length > 0) {
      track(EVENTS.formInvalid, { fields: Object.keys(found).join(",") });
      return;
    }

    setStatus("sending");
    track(EVENTS.formSubmit, { interest: values.interest || "unspecified" });

    // Nothing is transmitted: the submission is the point, not the payload.
    // The pause is only there so the reveal doesn't snap in mid-click.
    await new Promise((resolve) => setTimeout(resolve, 700));
    setStatus("sent");
  };

  const reset = () => {
    setValues(EMPTY);
    setErrors({});
    setStatus("idle");
    started.current = false;
  };

  const whatsappHref = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    WHATSAPP_MESSAGE[lang]
  )}`;

  return (
    <section
      id="contact"
      className="relative bg-bone-dim px-6 py-28 sm:px-10 sm:py-36 lg:px-16 lg:py-44"
    >
      <div className="mx-auto max-w-[100rem]">
        <div className="grid gap-16 lg:grid-cols-12 lg:gap-20">
          {/* Left rail — pitch, WhatsApp, reception details */}
          <div className="lg:col-span-5">
            <SectionHeading
              eyebrow={t.contact.eyebrow}
              title={t.contact.title}
              body={t.contact.body}
            />

            <Reveal delay={0.1} className="mt-12">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => track(EVENTS.whatsapp, { from: "contact" })}
                className={cn(
                  "group inline-flex items-center gap-4 border border-olive/45 bg-olive/5 px-7 py-5",
                  "transition-colors duration-500 hover:border-olive hover:bg-olive hover:text-bone"
                )}
              >
                <WhatsAppMark />
                <span className="text-[0.8125rem] tracking-[0.12em] uppercase">
                  {t.contact.whatsapp}
                </span>
                <Arrow />
              </a>
              <p className="mt-4 text-[0.75rem] tracking-[0.1em] text-stone">
                {t.contact.whatsappNote}
              </p>
            </Reveal>

            <Reveal delay={0.14} className="mt-14 border-t border-clay/50 pt-8">
              <h3 className="text-[0.8125rem] tracking-[0.26em] text-stone uppercase">
                {t.contact.office.title}
              </h3>
              <address className="mt-5 space-y-1 text-[0.9375rem] leading-[1.9] font-light text-ink-soft not-italic">
                {t.contact.office.lines.map((line) => (
                  <p key={line}>{line}</p>
                ))}
              </address>
              <p className="mt-4 text-[0.8125rem] font-light text-stone">
                {t.contact.office.hours}
              </p>
            </Reveal>
          </div>

          {/* Right rail — the form */}
          <div className="lg:col-span-6 lg:col-start-7">
            <Reveal variant="fade" duration={1.2}>
              {status === "sent" ? (
                /* The reveal. Faking a "we'll be in touch" would be a lie —
                   there is no sales team — and it would waste the one moment
                   where the visitor has proved the page works on them. */
                <div
                  role="status"
                  className="flex min-h-[28rem] flex-col justify-center border border-olive/35 bg-olive/5 p-10 sm:p-14"
                >
                  <div className="flex items-center gap-4">
                    <span aria-hidden="true" className="h-px w-10 bg-olive" />
                    <span className="text-[0.8125rem] tracking-[0.22em] text-olive uppercase">
                      {form.demo.label}
                    </span>
                  </div>

                  <p className="font-display mt-7 text-[clamp(1.5rem,3vw,2.25rem)] leading-snug font-light text-balance text-ink">
                    {form.demo.title}
                  </p>

                  <div className="mt-6 space-y-4">
                    {form.demo.body.map((paragraph) => (
                      <p
                        key={paragraph}
                        className="text-[0.9375rem] leading-[1.95] font-light text-ink-soft"
                      >
                        {paragraph}
                      </p>
                    ))}
                  </div>

                  <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
                    <Button
                      as="a"
                      href={whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      variant="solid"
                      onClick={() => track(EVENTS.ctaClick, { from: "demo_reveal" })}
                    >
                      {form.demo.cta}
                      <Arrow />
                    </Button>

                    <button
                      type="button"
                      onClick={reset}
                      className="group inline-flex items-center gap-3 text-[0.8125rem] tracking-[0.12em] text-stone uppercase transition-colors duration-500 hover:text-ink"
                    >
                      {form.again}
                    </button>
                  </div>

                  <p className="mt-8 border-t border-olive/25 pt-6 text-[0.8125rem] text-stone">
                    {form.demo.author}{" "}
                    <a
                      href={AUTHOR.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => track(EVENTS.authorClick, { from: "demo_reveal" })}
                      className="text-olive underline decoration-olive/40 underline-offset-4 transition-colors duration-500 hover:text-olive-deep"
                    >
                      {AUTHOR.name}
                    </a>
                  </p>
                </div>
              ) : (
                <form onSubmit={onSubmit} noValidate className="grid gap-8 sm:grid-cols-2">
                  <Field
                    label={form.name}
                    placeholder={form.namePlaceholder}
                    value={values.name}
                    onChange={update("name")}
                    error={errors.name}
                    autoComplete="name"
                    className="sm:col-span-2"
                  />
                  <Field
                    label={form.email}
                    type="email"
                    inputMode="email"
                    placeholder={form.emailPlaceholder}
                    value={values.email}
                    onChange={update("email")}
                    error={errors.email}
                    autoComplete="email"
                    dir="ltr"
                  />
                  <Field
                    label={form.phone}
                    type="tel"
                    inputMode="tel"
                    placeholder={form.phonePlaceholder}
                    value={values.phone}
                    onChange={update("phone")}
                    error={errors.phone}
                    autoComplete="tel"
                    dir="ltr"
                  />

                  <label className="block sm:col-span-2">
                    <span className="text-[0.8125rem] tracking-[0.22em] text-stone uppercase">
                      {form.interest}
                    </span>
                    <div className="relative mt-3">
                      <select
                        value={values.interest}
                        onChange={update("interest")}
                        className={cn(
                          "w-full appearance-none border-b border-clay/70 bg-transparent pb-3 pe-8",
                          "text-[1rem] font-light text-ink transition-colors duration-500",
                          "focus:border-olive focus:outline-none"
                        )}
                      >
                        <option value="">—</option>
                        {form.interestOptions.map((option) => (
                          <option key={option} value={option}>
                            {option}
                          </option>
                        ))}
                      </select>
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute end-0 bottom-3 text-stone"
                      >
                        ▾
                      </span>
                    </div>
                  </label>

                  <label className="block sm:col-span-2">
                    <span className="text-[0.8125rem] tracking-[0.22em] text-stone uppercase">
                      {form.message}
                    </span>
                    <textarea
                      rows={3}
                      value={values.message}
                      onChange={update("message")}
                      placeholder={form.messagePlaceholder}
                      className={cn(
                        "mt-3 w-full resize-none border-b border-clay/70 bg-transparent pb-3",
                        "text-[1rem] font-light text-ink transition-colors duration-500",
                        "placeholder:text-stone-soft/70 focus:border-olive focus:outline-none"
                      )}
                    />
                  </label>

                  <div className="sm:col-span-2">
                    <Button type="submit" variant="solid" disabled={status === "sending"}>
                      {status === "sending" ? form.submitting : form.submit}
                      {status === "sending" ? null : <Arrow />}
                    </Button>
                    <p className="mt-6 text-[0.75rem] leading-relaxed text-stone">
                      {form.privacy}
                    </p>
                  </div>
                </form>
              )}
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

function Field({ label, error, className, ...rest }) {
  return (
    <label className={cn("block", className)}>
      <span className="text-[0.8125rem] tracking-[0.22em] text-stone uppercase">{label}</span>
      <input
        {...rest}
        aria-invalid={Boolean(error)}
        className={cn(
          "mt-3 w-full border-b bg-transparent pb-3 text-[1rem] font-light text-ink",
          "transition-colors duration-500 placeholder:text-stone-soft/70 focus:outline-none",
          error ? "border-red-800/60 focus:border-red-800" : "border-clay/70 focus:border-olive"
        )}
      />
      {error ? <span className="mt-2 block text-[0.75rem] text-red-800/80">{error}</span> : null}
    </label>
  );
}

function WhatsAppMark() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-5 w-5 shrink-0 fill-current"
      role="presentation"
      aria-hidden="true"
    >
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38a9.9 9.9 0 0 0 4.79 1.22h.01c5.46 0 9.9-4.45 9.9-9.91C21.95 6.45 17.5 2 12.04 2Zm0 18.15h-.01a8.2 8.2 0 0 1-4.19-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.2 8.2 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.25-8.24 2.2 0 4.27.86 5.83 2.42a8.2 8.2 0 0 1 2.41 5.83c0 4.54-3.7 8.23-8.24 8.23Zm4.52-6.16c-.25-.13-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.13-.16.24-.64.8-.78.97-.15.16-.29.18-.53.06-.25-.13-1.05-.39-1.99-1.23-.74-.66-1.23-1.47-1.38-1.71-.14-.25-.01-.38.11-.5.11-.11.25-.29.37-.44.13-.15.17-.25.25-.42.08-.16.04-.31-.02-.44-.06-.12-.56-1.34-.76-1.84-.2-.48-.4-.42-.56-.42h-.47c-.16 0-.43.06-.65.31-.22.24-.85.83-.85 2.03s.87 2.35.99 2.51c.12.16 1.71 2.61 4.14 3.66.58.25 1.03.4 1.38.51.58.19 1.11.16 1.53.1.47-.07 1.44-.59 1.64-1.16.2-.57.2-1.05.14-1.16-.06-.1-.22-.16-.47-.29Z" />
    </svg>
  );
}
