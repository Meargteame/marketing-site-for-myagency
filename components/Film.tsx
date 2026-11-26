import { film } from "@/lib/content";

/** One moving picture, bleeding off both edges, with its caption on a solid bar. */
export function Film() {
  return (
    <section aria-labelledby="film-h" className="bg-soil">
      <div className="relative h-[62svh] min-h-[360px] md:h-[78svh]" style={{ overflow: "clip" }}>
        <video
          className="absolute inset-0 h-full w-full object-cover"
          src="/images/excavator.webm"
          poster="/images/excavator-poster.jpg"
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          aria-label="An excavator digging a field and loading a dump truck"
        />
      </div>
      <div
        data-reveal
        className="frame grid gap-4 bg-sky py-10 lg:grid-cols-12 lg:items-end lg:gap-8 md:py-12"
      >
        <h2 id="film-h" className="head lg:col-span-7">
          {film.heading}
        </h2>
        <p className="lead max-w-[36ch] lg:col-span-5">{film.caption}</p>
      </div>
    </section>
  );
}
