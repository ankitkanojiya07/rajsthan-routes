"use client";

import { useState, type FormEvent } from "react";
import { hotelCategories, type EnquiryErrors } from "@/lib/enquiry";

type Status = "idle" | "sending" | "sent" | "error";

export function EnquiryForm({
  cities,
  source,
  defaultCities = [],
  whatsappHref,
}: {
  cities: string[];
  source: string;
  defaultCities?: string[];
  whatsappHref: string | null;
}) {
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<EnquiryErrors>({});
  const [selected, setSelected] = useState<string[]>(defaultCities);

  const toggleCity = (c: string) => setSelected((s) => (s.includes(c) ? s.filter((x) => x !== c) : [...s, c]));

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const payload = { ...Object.fromEntries(fd.entries()), cities: selected, source };
    setStatus("sending");
    setErrors({});
    try {
      const res = await fetch("/api/enquiry/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const json = (await res.json()) as { ok: boolean; errors?: EnquiryErrors };
      if (json.ok) {
        setStatus("sent");
        return;
      }
      if (json.errors) setErrors(json.errors);
      setStatus("error");
    } catch {
      setStatus("error");
    }
  }

  if (status === "sent") {
    return (
      <div role="status" className="rounded-2xl bg-white p-8 text-center ring-1 ring-line">
        <div className="mx-auto grid size-12 place-items-center rounded-full bg-whatsapp/10 text-whatsapp">
          <svg viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
            <path d="M5 12.5l4.5 4.5L19 7.5" />
          </svg>
        </div>
        <h3 className="mt-4 text-2xl">Thank you. We have your enquiry.</h3>
        <p className="mt-2 text-muted">We reply with a day-wise plan and price within 24 hours.</p>
        {whatsappHref && (
          <a href={whatsappHref} className="btn mt-5 bg-whatsapp text-white hover:opacity-90" target="_blank" rel="noopener noreferrer">
            Faster reply on WhatsApp
          </a>
        )}
      </div>
    );
  }

  const err = (k: keyof EnquiryErrors) =>
    errors[k] ? (
      <p id={`${k}-error`} className="mt-1 text-sm text-terracotta-dark">
        {errors[k]}
      </p>
    ) : null;
  const aria = (k: keyof EnquiryErrors) => (errors[k] ? { "aria-invalid": true, "aria-describedby": `${k}-error` } : {});

  return (
    <form onSubmit={onSubmit} noValidate className="relative rounded-2xl bg-white p-5 ring-1 ring-line sm:p-8">
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <label htmlFor="name" className="label">Name</label>
          <input id="name" name="name" autoComplete="name" required className="field" {...aria("name")} />
          {err("name")}
        </div>
        <div>
          <label htmlFor="phone" className="label">Phone / WhatsApp</label>
          <input id="phone" name="phone" type="tel" autoComplete="tel" inputMode="tel" placeholder="+91 98765 43210" required className="field" {...aria("phone")} />
          {err("phone")}
        </div>
        <div>
          <label htmlFor="email" className="label">Email</label>
          <input id="email" name="email" type="email" autoComplete="email" required className="field" {...aria("email")} />
          {err("email")}
        </div>
        <div>
          <label htmlFor="startDate" className="label">Travel from</label>
          <input id="startDate" name="startDate" type="date" className="field" />
        </div>
        <div>
          <label htmlFor="endDate" className="label">Travel to</label>
          <input id="endDate" name="endDate" type="date" className="field" {...aria("endDate")} />
          {err("endDate")}
        </div>
        <div>
          <label htmlFor="adults" className="label">Adults</label>
          <input id="adults" name="adults" type="number" min={1} max={50} defaultValue={2} className="field" />
        </div>
        <div>
          <label htmlFor="children" className="label">Children</label>
          <input id="children" name="children" type="number" min={0} max={50} defaultValue={0} className="field" />
        </div>

        <fieldset className="sm:col-span-2">
          <legend className="label">Cities of interest</legend>
          <div className="flex flex-wrap gap-2">
            {cities.map((c) => {
              const on = selected.includes(c);
              return (
                <button
                  key={c}
                  type="button"
                  aria-pressed={on}
                  onClick={() => toggleCity(c)}
                  className={`rounded-full border px-3.5 py-1.5 text-sm transition-colors ${
                    on ? "border-terracotta bg-terracotta text-indigo-dark" : "border-line bg-sand-50 text-ink hover:border-terracotta/50"
                  }`}
                >
                  {c}
                </button>
              );
            })}
          </div>
        </fieldset>

        <fieldset className="sm:col-span-2">
          <legend className="label">Hotel category</legend>
          <div className="flex flex-wrap gap-2">
            {hotelCategories.map((h) => (
              <label key={h} className="cursor-pointer">
                <input type="radio" name="hotel" value={h} className="peer sr-only" />
                <span className="inline-block rounded-full border border-line bg-sand-50 px-3.5 py-1.5 text-sm peer-checked:border-indigo peer-checked:bg-indigo peer-checked:text-white peer-focus-visible:outline-2 peer-focus-visible:outline-terracotta">
                  {h}
                </span>
              </label>
            ))}
          </div>
        </fieldset>

        <div className="sm:col-span-2">
          <label htmlFor="message" className="label">Message</label>
          <textarea id="message" name="message" rows={4} className="field" placeholder="Anything we should know: occasion, pace, must-sees, mobility needs." />
        </div>

        {/* Honeypot, hidden from people and screen readers. */}
        <div aria-hidden className="absolute -left-[9999px]">
          <label htmlFor="website">Website</label>
          <input id="website" name="website" tabIndex={-1} autoComplete="off" />
        </div>
      </div>

      {status === "error" && !Object.keys(errors).length && (
        <p role="alert" className="mt-5 rounded-xl bg-terracotta-50 px-4 py-3 text-sm text-terracotta-dark">
          We couldn&apos;t send the form just now.{" "}
          {whatsappHref ? (
            <a href={whatsappHref} className="font-semibold underline">Message us on WhatsApp</a>
          ) : (
            "Please try again or contact us directly."
          )}
        </p>
      )}

      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-muted">We reply within 24 hours. No spam, no sharing your details.</p>
        <button type="submit" className="btn-primary px-7 py-3" disabled={status === "sending"}>
          {status === "sending" ? "Sending…" : "Get My Free Itinerary"}
        </button>
      </div>
    </form>
  );
}
