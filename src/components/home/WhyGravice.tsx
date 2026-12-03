import Image from "next/image";
import { Reveal } from "@/components/Reveal";

const pillars = [
  {
    icon: "/brand/icon-structure.svg",
    title: "Structure by design",
    body: "We turn slow, manual processes into clear, trackable workflows that your teams and auditors can rely on.",
  },
  {
    icon: "/brand/icon-execution.svg",
    title: "Execution you can count on",
    body: "We commit to what we can deliver, then deliver on it, and stay with you long after go-live.",
  },
  {
    icon: "/brand/icon-partnership.svg",
    title: "Fair partnership",
    body: "Every deal has to work for both partners. That is how we build long relationships with the institutions we serve.",
  },
];

const partners = [
  { name: "Microsoft", src: "/partners/microsoft.png", width: 214, height: 60, className: "h-9" },
  { name: "Anthropic", src: "/partners/anthropic.png", width: 432, height: 64, className: "h-5 contrast-125" },
  { name: "Redington", src: "/partners/redington.png", width: 380, height: 100, className: "h-9" },
];

/** Logos per half of the track; enough that one half is wider than the container. */
const marqueeSet = [...partners, ...partners];

export function WhyGravice() {
  return (
    <section id="why" className="section-pad bg-white" data-cursor-surface="light">
      <div className="mx-auto max-w-300">
        <Reveal className="mb-14 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="flex max-w-160 flex-col gap-4">
            <p className="text-[12px] font-semibold uppercase tracking-[0.96px] text-pull-orange-deep">
              Why Gravice
            </p>
            <h2 className="font-serif text-[clamp(2rem,4vw,2.75rem)] font-normal leading-[1.15] tracking-[-0.01em] text-deep-space">
              A partner that brings order,<br />and keeps their word.
            </h2>
          </div>
       
        </Reveal>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {pillars.map((p, i) => (
            <Reveal key={p.title} delay={i * 90}>
              <article className="motion-card flex h-full min-w-0 flex-col gap-4 rounded-[20px] border border-transparent bg-paper p-6 sm:p-8 hover:border-navy-100">
                <Image
                  src={p.icon}
                  alt=""
                  width={44}
                  height={44}
                  className="size-11 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
                  unoptimized
                />
                <h3 className="font-serif text-[clamp(1.25rem,2.5vw,1.5rem)] font-normal leading-[1.15] text-deep-space">
                  {p.title}
                </h3>
                <p className="text-[16px] leading-[1.6] text-slate">{p.body}</p>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-20 flex flex-col items-center gap-10 border-t border-navy-100 pt-14">
          <p className="text-[12px] font-semibold uppercase tracking-[0.96px] text-pull-orange-deep">
            Partnerships
          </p>

          <div className="w-full overflow-hidden mask-[linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]">
            <ul
              aria-label="Our partners"
              className="flex w-max animate-marquee hover:[animation-play-state:paused] motion-reduce:w-full motion-reduce:animate-none motion-reduce:flex-wrap motion-reduce:justify-center"
            >
              {[0, 1].map((half) =>
                marqueeSet.map((p, i) => {
                  const duplicate = half === 1 || i >= partners.length;
                  return (
                    <li
                      key={`${half}-${i}`}
                      aria-hidden={duplicate || undefined}
                      className={`flex shrink-0 items-center px-8 md:px-12 ${duplicate ? "motion-reduce:hidden" : ""}`}
                    >
                      <Image
                        src={p.src}
                        alt={p.name}
                        width={p.width}
                        height={p.height}
                        className={`${p.className} w-auto mix-blend-multiply`}
                      />
                    </li>
                  );
                }),
              )}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
