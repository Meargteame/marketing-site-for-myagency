"use client";

import { useState, type FormEvent } from "react";
import { config, finalCta } from "@/lib/content";
import { CalEmbed } from "./CalEmbed";

type Status = "idle" | "submitting" | "success" | "error";

const cell =
  "h-[60px] w-full bg-lime-deep px-5 text-body text-ink placeholder:text-ink/75 transition-colors focus:bg-[#e3fb9a] focus:outline-none focus-visible:outline-3 focus-visible:outline-soil md:h-[84px] md:text-body";

export function FinalCta() {
  const [status, setStatus] = useState<Status>("idle");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    setStatus("submitting");
    try {
      const res = await fetch(config.formEndpoint, {
        method: "POST",
        body: data,
        headers: { Accept: "application/json" },
      });
      if (res.ok) {
        setStatus("success");
        form.reset();
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  }

  const f = finalCta.form.fields;
  return (
    <section id="book" aria-labelledby="book-h" className="scroll-mt-0 bg-lime py-[var(--section)]">
      <div className="frame">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-8">
          <h2 id="book-h" className="head lg:col-span-7">
            {finalCta.heading}
          </h2>
          <div className="lg:col-span-5">
            <p className="lead max-w-[36ch]">{finalCta.subhead}</p>
            {config.phoneHref && (
              <a
                href={`tel:${config.phoneHref}`}
                className="link mt-4 inline-block text-lead font-medium"
              >
                Or call {config.phoneDisplay}
              </a>
            )}
          </div>
        </div>

        {config.calLink ? (
          <CalEmbed calLink={config.calLink} />
        ) : status === "success" ? (
          <div role="status" className="on-soil mt-10 bg-soil px-7 py-8 text-paper">
            <p className="text-lead font-black tracking-[-0.02em]">{finalCta.form.successTitle}</p>
            <p className="mt-2 text-body">{finalCta.form.successBody}</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-10">
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3">
              <label className="sr-only" htmlFor="name">{f.name}</label>
              <input id="name" name="name" required placeholder={f.name} autoComplete="name" className={cell} />
              <label className="sr-only" htmlFor="phone">{f.phone}</label>
              <input id="phone" name="phone" type="tel" required placeholder={f.phone} autoComplete="tel" className={cell} />
              <label className="sr-only" htmlFor="email">{f.email}</label>
              <input id="email" name="email" type="email" required placeholder={f.email} autoComplete="email" className={cell} />
              <label className="sr-only" htmlFor="company">{f.company}</label>
              <input id="company" name="company" placeholder={f.company} autoComplete="organization" className={cell} />
              <label className="sr-only" htmlFor="serviceArea">{f.serviceArea}</label>
              <input id="serviceArea" name="service_area" placeholder={f.serviceArea} className={cell} />
              <label className="sr-only" htmlFor="monthlyJobs">{f.monthlyJobs}</label>
              <input id="monthlyJobs" name="monthly_replacement_jobs" inputMode="numeric" placeholder={f.monthlyJobs} className={cell} />
            </div>
            <button
              type="submit"
              disabled={status === "submitting"}
              className="btn btn-soil mt-2 h-[68px] w-full text-lead md:h-[84px]"
            >
              {status === "submitting" ? "Sending…" : finalCta.form.submit}
            </button>
            {status === "error" && (
              <p role="alert" className="mt-4 text-body font-medium">
                {finalCta.form.errorBody}
              </p>
            )}
            <p className="mt-4 max-w-[60ch] text-small">{finalCta.form.disclaimer}</p>
          </form>
        )}
      </div>
    </section>
  );
}
