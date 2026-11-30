import type { ImageSlot } from "@/lib/productImages";
import { cn } from "@/lib/utils";

type Props = {
  slot: ImageSlot;
  /** Merged last (tailwind-merge), so it can override size, background or radius. */
  className?: string;
  /** Alt text once a real screenshot is set. */
  alt?: string;
  /** Placeholder palette: "light" for cream/white bands, "dark" for navy bands. */
  tone?: "light" | "dark";
};

const BASE = "relative m-0 grid place-items-center overflow-hidden rounded-[14px]";

const PLACEHOLDER = {
  light:
    "border-[1.5px] border-dashed border-[#9fb0c8] bg-[#f7f8fb] bg-[image:repeating-linear-gradient(135deg,rgba(74,111,165,.06)_0_12px,rgba(74,111,165,.02)_12px_24px)]",
  dark: "border-[1.5px] border-dashed border-[#5a6e8e] bg-[#16253b] bg-[image:repeating-linear-gradient(135deg,rgba(255,255,255,.04)_0_12px,rgba(255,255,255,.015)_12px_24px)]",
};

const CAPTION = {
  light: { text: "text-[#3a4558]", small: "text-[#5b6678]" },
  dark: { text: "text-[#c3cdda]", small: "text-[#9aa8bc]" },
};

/** A product screenshot, or its dashed "IMG-xx" placeholder until the screenshot exists. */
export function ProductImage({ slot, className, alt, tone = "light" }: Props) {
  if (slot.src) {
    return (
      <figure className={cn(BASE, className)}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={slot.src} alt={alt ?? slot.label} loading="lazy" className="block size-full object-cover" />
      </figure>
    );
  }
  return (
    <figure className={cn(BASE, PLACEHOLDER[tone], className)} data-img={slot.id}>
      <figcaption
        className={`flex flex-col items-center gap-1 p-3 text-center text-[14px] ${CAPTION[tone].text}`}
      >
        <b className="font-sans text-[12px] leading-normal font-semibold tracking-[.1em] text-[#4a6fa5]">
          {slot.id}
        </b>{" "}
        {slot.label}
        <small className={`text-[12px] ${CAPTION[tone].small}`}>
          {slot.size}
          {slot.note ? ` · ${slot.note}` : ""}
        </small>
      </figcaption>
    </figure>
  );
}
