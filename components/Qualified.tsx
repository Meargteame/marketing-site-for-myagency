import { qualified, qualifier } from "@/lib/content";
import { Qualifier } from "./Qualifier";

/** The four tests a lead must pass, then the live 60-second check. */
export function Qualified() {
  return (
    <section aria-labelledby="qualified-h" className="frame bg-sky py-[var(--section)]">
      <div data-reveal className="grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-8">
        <h2 id="qualified-h" className="head lg:col-span-7">
          {qualified.heading}
        </h2>
        <p className="lead max-w-[36ch] lg:col-span-5">{qualified.intro}</p>
      </div>

      <ol
        className="mt-12 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4"
        data-reveal
      >
        {qualified.items.map((item) => (
          <li key={item.title}>
            <span className="block text-[clamp(32px,3.4vw,52px)] font-black leading-[1] tracking-[-0.03em]">
              {item.title}
            </span>
            <span className="mt-3 block text-body">{item.detail}</span>
          </li>
        ))}
      </ol>

      <div
        id="check"
        className="mt-[var(--section)] grid gap-10 lg:grid-cols-12 lg:gap-8"
        data-reveal
      >
        <div className="lg:col-span-5">
          <h2 className="head">{qualifier.heading}</h2>
          <p className="lead mt-6 max-w-[34ch]">{qualifier.body}</p>
        </div>
        <div className="lg:col-span-7">
          <Qualifier />
        </div>
      </div>
    </section>
  );
}
