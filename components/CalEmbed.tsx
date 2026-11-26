"use client";

import { useEffect, useRef, useState } from "react";
import { finalCta } from "@/lib/content";

type CalApi = ((...args: unknown[]) => void) & {
  loaded?: boolean;
  ns: Record<string, (...args: unknown[]) => void>;
  q?: unknown[];
};

declare global {
  interface Window {
    Cal?: CalApi;
  }
}

const NAMESPACE = "groundwork";

/** Cal.com's own loader (from the embed snippet), unchanged apart from typing. */
function loadCal() {
  /* eslint-disable */
  (function (C: any, A: string, L: string) {
    let p = function (a: any, ar: any) { a.q.push(ar); };
    let d = C.document;
    C.Cal = C.Cal || function () {
      let cal = C.Cal; let ar = arguments;
      if (!cal.loaded) { cal.ns = {}; cal.q = cal.q || []; d.head.appendChild(d.createElement("script")).src = A; cal.loaded = true; }
      if (ar[0] === L) {
        const api: any = function () { p(api, arguments); };
        const namespace = ar[1]; api.q = api.q || [];
        if (typeof namespace === "string") { cal.ns[namespace] = cal.ns[namespace] || api; p(cal.ns[namespace], ar); p(cal, ["initNamespace", namespace]); }
        else p(cal, ar);
        return;
      }
      p(cal, ar);
    };
  })(window, "https://app.cal.com/embed/embed.js", "init");
  /* eslint-enable */
}

type Done =
  | { kind: "message"; text: string }
  | { kind: "booked"; startTime?: string };

type CalEvent = { detail?: { data?: Record<string, unknown> } };

function formatTime(iso?: string) {
  if (!iso) return "";
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "";
  return d.toLocaleString(undefined, {
    weekday: "long",
    month: "long",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
  });
}

/**
 * The Cal.com routing form, embedded inline. It asks the qualifying questions and
 * books the call or shows your custom message. When it finishes, the embed is swapped
 * for a full-width confirmation in the site's own style (Cal's own thank-you card is tiny).
 */
export function CalEmbed({ calLink }: { calLink: string }) {
  const elementId = "cal-inline-groundwork";
  const [ready, setReady] = useState(false);
  const [done, setDone] = useState<Done | null>(null);
  const doneRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = document.getElementById(elementId);
    // React runs effects twice in development; only mount the embed once.
    if (!el || el.dataset.calMounted) return;
    el.dataset.calMounted = "true";

    loadCal();
    const Cal = window.Cal!;
    Cal("init", NAMESPACE, { origin: "https://app.cal.com" });
    (Cal as unknown as { config: Record<string, unknown> }).config = {
      ...((Cal as unknown as { config?: Record<string, unknown> }).config || {}),
      forwardQueryParams: true,
    };
    Cal.ns[NAMESPACE]("inline", {
      elementOrSelector: `#${elementId}`,
      config: { layout: "month_view", useSlotsViewOnSmallScreen: "true" },
      calLink,
    });
    const on = (action: string, callback: (e: CalEvent) => void) =>
      Cal.ns[NAMESPACE]("on", { action, callback });
    on("linkReady", () => setReady(true));
    // Routing form finished with your custom message ("Thanks! We'll call you...")
    on("routed", (e) => {
      const d = e.detail?.data || {};
      if (d.actionType === "customPageMessage") {
        setDone({ kind: "message", text: String(d.actionValue || "") });
      }
    });
    // Routed to an event type and a time was booked
    const booked = (e: CalEvent) =>
      setDone({ kind: "booked", startTime: e.detail?.data?.startTime as string | undefined });
    on("bookingSuccessfulV2", booked);
    on("dryRunBookingSuccessfulV2", booked);
    Cal.ns[NAMESPACE]("ui", {
      theme: "light",
      hideEventTypeDetails: false,
      layout: "month_view",
      cssVarsPerTheme: { light: { "cal-brand": "#161615" } },
    });
  }, [calLink]);

  // Bring the confirmation into view when it appears
  useEffect(() => {
    if (done) doneRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
  }, [done]);

  const when = done?.kind === "booked" ? formatTime(done.startTime) : "";

  return (
    <div className="mt-10">
      {done && (
        <div
          ref={doneRef}
          role="status"
          className="on-soil bg-soil px-7 py-12 text-paper md:px-12 md:py-16"
        >
          <p className="head text-lime">
            {done.kind === "booked" ? finalCta.done.bookedHeading : finalCta.done.messageHeading}
          </p>
          <p className="lead mt-6 max-w-[40ch]">
            {done.kind === "booked"
              ? when
                ? `${when}. ${finalCta.done.bookedBody}`
                : finalCta.done.bookedBody
              : done.text || finalCta.done.messageBody}
          </p>
        </div>
      )}

      {/* Shown until the form loads, and if scripts are blocked */}
      {!ready && !done && (
        <p className="p-7 text-body">
          Loading the booking form…{" "}
          <a href={`https://app.cal.com/${calLink}`} className="link font-medium">
            Open it in a new tab
          </a>
          .
        </p>
      )}
      {/* Kept in the page (Cal manages it) but hidden once the form is finished */}
      <div
        id={elementId}
        className={`w-full ${ready ? "" : "min-h-[480px]"} ${done ? "hidden" : ""}`}
      />
    </div>
  );
}
