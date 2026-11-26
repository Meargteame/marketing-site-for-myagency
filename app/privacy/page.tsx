import type { Metadata } from "next";
import { Logo } from "@/components/ui/Logo";
import { config } from "@/lib/content";

export const metadata: Metadata = {
  title: "Privacy policy | Groundwork Leads",
  description: "How Groundwork Leads collects and uses your information.",
  robots: { index: false, follow: true },
};

export default function PrivacyPage() {
  return (
    <main className="frame min-h-[100svh] bg-orange py-10 sm:py-14">
      <div className="max-w-[760px]">
        <a href="/" aria-label="Groundwork Leads home">
          <Logo />
        </a>

        <h1 className="head mt-16">
          Privacy policy
        </h1>
        <p className="mt-4 text-small">
          [PLACEHOLDER: Last updated date]
        </p>

        <div className="mt-10 flex flex-col gap-8 text-body">
          <p>
            This is a starter privacy policy for Groundwork Leads. Replace this copy with
            a reviewed policy before launch. The sections below are a plain-English
            outline of what most lead-generation sites need to cover.
          </p>

          <section>
            <h2 className="text-lead font-black tracking-[-0.02em]">What we collect</h2>
            <p className="mt-2">
              When you book a call or submit the contact form, we collect the details you
              give us, such as your name, company, phone number, email and service area.
              We also use analytics tools that may collect standard usage data.
              [PLACEHOLDER: confirm the exact data you collect.]
            </p>
          </section>

          <section>
            <h2 className="text-lead font-black tracking-[-0.02em]">How we use it</h2>
            <p className="mt-2">
              We use your information only to contact you about working together and to
              improve our marketing. We do not sell your personal information.
              [PLACEHOLDER: confirm your actual use and any third parties, e.g. Calendly,
              Formspree, Google, Meta.]
            </p>
          </section>

          <section>
            <h2 className="text-lead font-black tracking-[-0.02em]">Contact</h2>
            <p className="mt-2">
              Questions about this policy? Email{" "}
              <a href={`mailto:${config.email}`} className="link">
                {config.email}
              </a>
              {config.phoneHref && (
                <>
                  {" "}
                  or call{" "}
                  <a href={`tel:${config.phoneHref}`} className="link">
                    {config.phoneDisplay}
                  </a>
                </>
              )}
              .
            </p>
          </section>
        </div>

        <div className="mt-12">
          <a href="/" className="btn btn-soil">
            Back to home
          </a>
        </div>
      </div>
    </main>
  );
}
