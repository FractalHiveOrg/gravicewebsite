"use client";

import { ProductImage } from "@/components/product/ProductImage";
import { useScrollStep } from "@/gravice/hooks/useScrollStep";
import type { ImageSlot } from "@/lib/productImages";

type Props = {
  name: string;
  steps: { title: string; body: string }[];
  /** One screenshot slot per step, shown in the sticky centre column. */
  screens: ImageSlot[];
};

/* Desktop: heading and screenshot stay pinned beside the scrolling steps. ≤900px: one column. */
const PINNED =
  "sticky top-[calc(var(--gv-header-h)+env(safe-area-inset-top,0px))] h-[calc(100vh-var(--gv-header-h))]";

/**
 * Product page "How it works": sticky heading | sticky screenshot stage | scrolling steps.
 * The step nearest the focus line is lit and its screenshot crossfades in.
 */
export function ProductHowItWorks({ name, steps, screens }: Props) {
  const { active, register } = useScrollStep(steps.length);
  return (
    <section
      data-cursor-surface="light"
      className="relative bg-[#f4f1ea] font-sans text-[#0e1a2b] antialiased"
    >
      <div className="mx-auto box-border grid max-w-[1240px] grid-cols-[.85fr_1.6fr_.85fr] gap-10 pr-[max(24px,env(safe-area-inset-right,0px))] pl-[max(24px,env(safe-area-inset-left,0px))] max-[900px]:grid-cols-1 max-[900px]:gap-0 max-[480px]:pr-[max(16px,env(safe-area-inset-right,0px))] max-[480px]:pl-[max(16px,env(safe-area-inset-left,0px))]">
        <div
          className={`${PINNED} flex flex-col justify-center gap-4 max-[900px]:static max-[900px]:h-auto max-[900px]:pt-[72px] max-[900px]:pb-3`}
        >
          <h2 className="m-0 font-serif text-[48px] leading-[1.15] font-normal tracking-[-0.01em] text-balance">
            How <span className="whitespace-nowrap">{name}</span> works
          </h2>
          <ol
            aria-hidden="true"
            className="relative mt-6 flex list-none flex-col gap-[22px] pl-[26px] before:absolute before:-top-2.5 before:-bottom-2.5 before:left-0 before:border-l-2 before:border-dotted before:border-[#cfc8b8] before:content-[''] max-[900px]:hidden"
          >
            {steps.map((step, i) => {
              const on = i === active;
              // Dot centred on the 2px line: 1px (line centre) − 26px (list padding) − 6px (half the dot) = −31px.
              return (
                <li
                  key={step.title}
                  className={`relative flex items-baseline gap-3.5 text-[18px] leading-[1.3] transition-colors duration-300 before:absolute before:top-1/2 before:-left-[31px] before:-mt-1.5 before:size-3 before:rounded-full before:bg-[#f26b2f] before:transition-transform before:duration-300 before:content-[''] ${
                    on ? "font-semibold text-[#0e1a2b] before:scale-100" : "text-[#5b6678] before:scale-0"
                  }`}
                >
                  <span
                    className={`font-sans text-[13px] leading-normal font-semibold tracking-[.1em] transition-colors duration-300 ${
                      on ? "text-[#b4501f]" : "text-[#9a9384]"
                    }`}
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  {step.title}
                </li>
              );
            })}
          </ol>
        </div>

        <div
          aria-hidden="true"
          className={`${PINNED} grid w-full grid-cols-[100%] content-center max-[900px]:z-[3] max-[900px]:h-auto max-[900px]:bg-[#f4f1ea] max-[900px]:py-3`}
        >
          {screens.map((slot, i) => (
            <ProductImage
              key={slot.id}
              slot={slot}
              // Merged by ProductImage (tailwind-merge), so bg-white replaces its placeholder fill.
              className={`col-start-1 row-start-1 aspect-[1.4] w-full bg-white [transition:opacity_.6s_ease,transform_.7s_cubic-bezier(.2,.8,.2,1)] motion-reduce:transition-none ${
                i === active ? "transform-none opacity-100" : "translate-y-4 scale-[.98] opacity-0"
              }`}
            />
          ))}
        </div>

        <ol className="m-0 list-none p-0">
          {steps.map((step, i) => (
            <li
              key={step.title}
              ref={register(i)}
              className={`flex min-h-[calc(100vh-var(--gv-header-h))] flex-col justify-center gap-3 transition-opacity duration-500 first:pt-[8vh] last:pb-[8vh] max-[900px]:min-h-[60vh] max-[900px]:opacity-100 ${
                i === active ? "opacity-100" : "opacity-[.28]"
              }`}
            >
              <span className="font-sans text-[13px] font-semibold tracking-[.12em] text-[#b4501f] uppercase">
                Step {i + 1}
              </span>
              <h3 className="m-0 font-serif text-[40px] leading-[1.15] font-normal tracking-[-0.01em] text-balance">
                {step.title}
              </h3>
              <p className="m-0 text-[16px] leading-[1.6] text-[#5b6678]">{step.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
