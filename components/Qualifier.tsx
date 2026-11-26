"use client";

import { useState } from "react";
import { qualifier, type QualifierOption } from "@/lib/content";

type Turn = { ask: string; answer: string };
type Outcome = { kind: "booked" } | { kind: "filtered"; reason: string } | null;

function clock(s: number) {
  return `0:${String(s).padStart(2, "0")}`;
}

/**
 * The live thing: the visitor plays the homeowner and answers the
 * qualifier's four questions. The clock shows how long the real one takes.
 */
export function Qualifier() {
  const [step, setStep] = useState(0);
  const [turns, setTurns] = useState<Turn[]>([]);
  const [seconds, setSeconds] = useState(0);
  const [outcome, setOutcome] = useState<Outcome>(null);

  const current = qualifier.steps[step];

  function answer(opt: QualifierOption) {
    const nextSeconds = seconds + opt.seconds;
    setTurns((t) => [...t, { ask: current.ask, answer: opt.label }]);
    setSeconds(nextSeconds);
    if (opt.reject) {
      setOutcome({ kind: "filtered", reason: opt.reject });
    } else if (step === qualifier.steps.length - 1) {
      setOutcome({ kind: "booked" });
    } else {
      setStep(step + 1);
    }
  }

  function reset() {
    setStep(0);
    setTurns([]);
    setSeconds(0);
    setOutcome(null);
  }

  return (
    <div data-ui className="on-soil bg-soil p-5 text-paper md:p-8">
      <div className="flex items-baseline justify-between gap-4 text-body">
        <span className="font-medium">New lead, texting now</span>
        <span className="tabular-nums" aria-label={`${seconds} seconds of 60`}>
          {clock(seconds)} <span className="opacity-80">of 1:00</span>
        </span>
      </div>
      {/* progress through the 60 seconds */}
      <div className="mt-3 h-2 bg-soil-2" aria-hidden="true">
        <div
          className="h-full bg-lime transition-[width] duration-500"
          style={{ width: `${Math.min(100, (seconds / 60) * 100)}%` }}
        />
      </div>

      <ol className="mt-6 flex min-h-[200px] flex-col gap-3" aria-live="polite">
        {turns.map((t, i) => (
          <li key={i} className="flex flex-col gap-3">
            <p className="max-w-[85%] self-start bg-soil-2 px-4 py-3 text-body leading-[1.45]">
              {t.ask}
            </p>
            <p className="max-w-[85%] self-end bg-lime px-4 py-3 text-body font-medium leading-[1.45] text-ink">
              {t.answer}
            </p>
          </li>
        ))}

        {!outcome && (
          <li className="flex flex-col gap-4">
            <p className="max-w-[85%] self-start bg-soil-2 px-4 py-3 text-body leading-[1.45]">
              {current.ask}
            </p>
            <div className="flex flex-wrap justify-end gap-2" role="group" aria-label="Answer as the homeowner">
              {current.options.map((o) => (
                <button
                  key={o.label}
                  type="button"
                  onClick={() => answer(o)}
                  className="btn btn-orange min-h-[48px] px-4 text-body"
                >
                  {o.label}
                </button>
              ))}
            </div>
          </li>
        )}

        {outcome && (
          <li
            className={`mt-2 px-5 py-5 text-ink ${outcome.kind === "booked" ? "bg-lime" : "bg-orange"}`}
          >
            <p className="text-lead font-black leading-[1.25] tracking-[-0.01em]">
              {outcome.kind === "booked" ? qualifier.booked : outcome.reason}
            </p>
            <p className="mt-2 text-body">
              {outcome.kind === "booked"
                ? `Qualified in ${seconds} seconds.`
                : `Sorted in ${seconds} seconds. You never spent a minute on it.`}
            </p>
          </li>
        )}
      </ol>

      {outcome && (
        <button type="button" onClick={reset} className="btn btn-accent mt-5">
          {qualifier.restart}
        </button>
      )}
    </div>
  );
}
