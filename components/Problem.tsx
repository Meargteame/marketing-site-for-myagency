import { problem } from "@/lib/content";

/** The three things that waste a contractor's week, each title sitting right on its explanation. */
export function Problem() {
  return (
    <section aria-labelledby="problem-h" className="frame bg-orange py-[var(--section)]">
      <div data-reveal>
        <h2 id="problem-h" className="head">
          {problem.heading}
        </h2>
        <div className="mt-12 grid gap-10 lg:mt-16 lg:grid-cols-3 lg:gap-8">
          {problem.points.map((p) => (
            <div key={p.title}>
              <h3 className="text-[clamp(32px,3.4vw,52px)] font-black leading-[1] tracking-[-0.03em]">
                {p.title}
              </h3>
              <p className="mt-4 max-w-[38ch] text-body">{p.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
