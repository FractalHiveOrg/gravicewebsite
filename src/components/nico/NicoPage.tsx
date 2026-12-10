import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Button } from "@/components/Button";
import { NicoOrb } from "@/gravice/components/ProductOrb";
import { ProductHowItWorks } from "@/components/product/ProductHowItWorks";
import type { ImageSlot as ScreenSlot } from "@/lib/productImages";

/**
 * NICO product page (Figma: "NICO — Desktop (v3, lean)").
 * hero → how NICO works (shared ProductHowItWorks) → built in → industries → use cases → closing CTA.
 * Header and footer come from the root layout.
 */

export const NICO_APP = "https://nico.gravicesolutions.com/";
const DEMO = "/demo?product=nico";

const WRAP = "page-x mx-auto max-w-360";
const BAND = "py-16 sm:py-28";

/* —— Shared pieces —— */

/* Band colours shared with the other product pages (gravice.css: gv-p-hero, gv-p-cream, gv-p-paper, gv-p-close). */
const NAVY = "bg-[#0e1a2b]";
const CREAM = "bg-[#f4f1ea]";
const CLOSE = "bg-[linear-gradient(180deg,#0e1a2b,#0a1422)]";

function Eyebrow({ children, dark = false }: { children: ReactNode; dark?: boolean }) {
  return (
    <p
      className={`text-[12px] font-semibold uppercase tracking-[1.44px] ${dark ? "text-pull-orange" : "text-[#b4501f]"}`}
    >
      {children}
    </p>
  );
}

function H2({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <h2 className={`font-serif text-[clamp(2rem,4vw,3rem)] leading-[1.12] text-deep-space ${className}`}>{children}</h2>
  );
}

function Actions({ source, className = "" }: { source: string; className?: string }) {
  // Both uses (hero, closing) sit on navy bands.
  return (
    <div className={`flex flex-wrap gap-3 ${className}`}>
      <Button
        href={NICO_APP}
        target="_blank"
        rel="noopener noreferrer"
        clarityEvent="nico_explore_click"
        claritySource={source}
        className="gap-2"
      >
        Explore NICO
        <ArrowUpRight className="size-[18px]" aria-hidden />
      </Button>
      <Button href={DEMO} variant="secondary-dark" clarityEvent="demo_click" claritySource={source}>
        Book a demo
      </Button>
    </div>
  );
}

/* —— Sections —— */

function Hero() {
  return (
    <section data-cursor-surface="dark" className={`overflow-hidden ${NAVY}`}>
      <div
        className={`${WRAP} grid items-center gap-12 pt-14 pb-16 sm:pt-[90px] sm:pb-[110px] lg:grid-cols-[minmax(0,600px)_minmax(0,560px)] lg:justify-between `}
      >
        <div className="flex flex-col items-start gap-[22px]">
          <Image src="/NicoLogo.svg" alt="NICO" width={139} height={58} unoptimized priority className="h-auto w-[139px]" />
          <Eyebrow dark>Intelligent automation</Eyebrow>
          <h1 className="font-serif text-[clamp(2.5rem,4.6vw,3.25rem)] leading-[1.12] text-paper">
            Automate the busywork. Keep the decisions.
          </h1>
          <p className="text-[clamp(1.0625rem,1.6vw,1.25rem)] leading-normal text-[#c3cdda]">
            NICO handles the routine work your business runs on, starting with paperwork. It reads invoices, bills and
            files, checks them against your rules and posts them to Tally, Zoho Books or your ERP. Your team only steps
            in when something needs a call.
          </p>
          <Actions source="nico_hero" />
          <p className="rounded-full border border-paper/20 px-[13px] py-[7px] text-[13px] font-medium text-[#c3cdda]">
            For Individuals and Enterprise.
          </p>
        </div>
        <div aria-hidden className="mx-auto w-full max-w-[500px]">
          <NicoOrb tone="dark" />
        </div>
      </div>
    </section>
  );
}

/* "How NICO works": same sticky flow as the other product pages. */
const STEPS = [
  {
    title: "Documents come in",
    body: "From WhatsApp, cloud drives or a simple upload. Everything lands in one place.",
  },
  {
    title: "NICO reads and checks",
    body: "NICO picks out the information that matters and checks it against your rules.",
  },
  {
    title: "Your team decides",
    body: "Anything that doesn't pass a check goes to the right person, with the reason attached. Everything else moves on its own.",
  },
  {
    title: "Posted, with a record",
    body: "The result goes to the right system or person, with a record of who approved what, and when.",
  },
];

/** Screenshot per step (Figma IMG-02 … IMG-05, exported to /public/nico). */
const STEP_SCREENS: ScreenSlot[] = [
  { id: "IMG-02", label: "NICO inbox with documents from WhatsApp, OneDrive and upload", size: "1200 × 860", src: "/nico/how-01-inbox.png" },
  { id: "IMG-03", label: "NICO reviewing extracted invoice details", size: "1200 × 860", src: "/nico/how-02-review.png" },
  { id: "IMG-04", label: "Documents flagged for the team to decide", size: "1200 × 860", src: "/nico/how-03-team-decides.png" },
  { id: "IMG-05", label: "Approved entries posted to Zoho Books", size: "1200 × 860", src: "/nico/how-04-posted.png" },
];

const FEATURES = [
  {
    title: "Connectors",
    body: "Pick up documents from WhatsApp and OneDrive. Post entries straight to Tally and Zoho Books.",
    image: {
      src: "/nico/built-in-connectors.png",
      alt: "Documents from WhatsApp and OneDrive flow into NICO, which posts entries to Zoho Books and Tally",
      width: 972,
      height: 560,
    },
  },
  {
    title: "Workspace",
    body: "Bring your whole team into one shared workspace. Everyone sees the same work, so nothing gets missed or done twice.",
    image: {
      src: "/nico/built-in-workspace.png",
      alt: "NICO workspace with three of five seats used, team members, and Priya joining the shared inbox",
      width: 874,
      height: 579,
    },
  },
];

function BuiltIn() {
  return (
    <section data-cursor-surface="light" className="bg-white">
      <div className={`${WRAP} ${BAND} flex flex-col gap-12`}>
        <H2>Built In</H2>
        <div className="grid items-start gap-12 md:grid-cols-2 md:gap-8">
          {FEATURES.map((f) => (
            <div key={f.title} className="flex flex-col gap-3">
              <Image
                src={f.image.src}
                alt={f.image.alt}
                width={f.image.width}
                height={f.image.height}
                // 2× exports: shown at half their pixel width, centred in the column (as in Figma).
                style={{ maxWidth: f.image.width / 2 }}
                sizes={`(min-width: 768px) ${f.image.width / 2}px, 100vw`}
                className="mx-auto mb-5 h-auto w-full"
              />
              <h3 className="font-serif text-[26px] leading-tight text-deep-space">{f.title}</h3>
              <p className="text-[17px] leading-normal text-[#5a6472]">{f.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

const INDUSTRIES: { title: string; body: string; href?: string }[] = [
  {
    title: "Accounting",
    body: "Invoices and bills read, checked and posted to Tally or Zoho Books, so the books close on time.",
    href:"https://nico.gravicesolutions.com/accounting"
  },
  {
    title: "Manufacturing",
    body: "Purchase orders, delivery notes and supplier invoices captured and matched as they arrive.",
    href: "https://nico.gravicesolutions.com/manufacturing",
  },
  {
    title: "Banking",
    body: "Loan files, KYC documents and lender notices read, checked and routed to the right team.",
    href: "https://nico.gravicesolutions.com/banking",
  },
  {
    title: "Healthcare",
    body: "Patient forms, claims and supplier bills processed without anyone retyping them.",
    href:"https://nico.gravicesolutions.com/healthcare"
  },
  {
    title: "Studio",
    body: "Client briefs, contracts and invoices kept in one place, with nothing chased by hand.",
    href:"https://nico.gravicesolutions.com/studio"
  },
];

function Industries() {
  return (
    <section data-cursor-surface="light" className={CREAM}>
      <div className={`${WRAP} ${BAND} flex flex-col gap-11`}>
        <div className="flex max-w-[820px] flex-col gap-4">
          <Eyebrow>Industries</Eyebrow>
          <H2>Built for the way your industry runs.</H2>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {INDUSTRIES.map((ind) => (
            <article
              key={ind.title}
              className="flex min-h-[208px] flex-col gap-3 rounded-[14px] border border-[#e4e0d6] bg-white p-7"
            >
              <h3 className="font-serif text-[24px] leading-tight text-deep-space">{ind.title}</h3>
              <p className="text-[16px] leading-normal text-[#5a6472]">{ind.body}</p>
              {ind.href ? (
                <Link
                  href={ind.href}
                  className="group mt-auto inline-flex items-center gap-1.5 pt-2 text-[15px] font-semibold text-[#b4501f]"
                >
                  Learn more
                  <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-0.5" aria-hidden />
                </Link>
              ) : null}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

const USE_CASES = [
  { title: "Accounts payable", body: "Supplier invoices read, matched and posted, without retyping." },
  { title: "Order processing", body: "Purchase orders and delivery notes captured as they arrive." },
  { title: "Customer onboarding", body: "KYC and onboarding documents collected and checked in one place." },
  { title: "Lending operations", body: "Loan files read and structured, ready for credit review." },
  { title: "Enterprise operations", body: "Custom workflows for processes that span teams and systems." },
];

function UseCases() {
  return (
    <section data-cursor-surface="light" className="bg-white">
      <div className={`${WRAP} ${BAND} flex flex-col gap-14`}>
        <div className="flex max-w-[640px] flex-col gap-4">
          <Eyebrow>Use cases</Eyebrow>
          <h2 className="font-serif text-[clamp(2rem,3vw,2.5rem)] leading-[1.2]! text-wrap! text-deep-space">
            Where NICO fits, from the factory floor to the loan file.
          </h2>
        </div>
        <ol className="relative grid gap-8 lg:grid-cols-5 lg:gap-6">
          {/* Dashed line from the first marker's centre to the last (desktop only); markers sit on top of it. */}
          <span
            aria-hidden
            className="absolute top-[27px] right-[calc((100%-96px)/10)] left-[calc((100%-96px)/10)] hidden h-[2px] bg-[repeating-linear-gradient(90deg,#8f9bb0_0_4px,transparent_4px_10px)] lg:block"
          />
          {USE_CASES.map((u, i) => (
            <li
              key={u.title}
              className="relative flex items-start gap-5 lg:flex-col lg:items-center lg:gap-3 lg:px-2 lg:text-center"
            >
              <span className="flex size-10 shrink-0 items-center justify-center rounded-full border-[1.5px] border-[#9aa8bc] bg-white lg:mt-2">
                <span className="flex size-[30px] items-center justify-center rounded-full bg-[#1e3a5f] text-[13px] font-semibold text-white tabular-nums">
                  {String(i + 1).padStart(2, "0")}
                </span>
              </span>
              <div className="flex flex-col gap-2 lg:gap-3">
                {/* ! beats the unlayered .font-serif rule in globals.css (weight 400, leading 1.15); 500 is the heaviest serif weight loaded. */}
                <h3 className="font-serif text-[20px] leading-[27px]! font-medium! text-deep-space">{u.title}</h3>
                <p className="text-[16px] leading-[1.5] text-[#5b6678]">{u.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Closing() {
  return (
    <section data-cursor-surface="dark" className={CLOSE}>
      <div className={`${WRAP} flex flex-col items-center gap-6 py-16 text-center sm:py-[100px]`}>
        <div aria-hidden className="w-[160px] sm:w-[200px]">
          <NicoOrb tone="dark" />
        </div>
        <h2 className="max-w-[600px] font-serif text-[clamp(2rem,3.4vw,2.75rem)] leading-[1.15] text-paper">
          Send the paperwork to NICO. Get your team’s time back.
        </h2>
        <p className="max-w-[640px] text-[18px] leading-normal text-[#c3cdda]">
          See plans, use cases and a free trial on the NICO site, or book a 30-minute demo to walk through your process.
        </p>
        <Actions source="nico_closing" className="justify-center pt-2" />
      </div>
    </section>
  );
}

export function NicoPage() {
  return (
    <>
      <Hero />
      <ProductHowItWorks name="NICO" steps={STEPS} screens={STEP_SCREENS} />
      <BuiltIn />
      <Industries />
      <UseCases />
      <Closing />
    </>
  );
}
