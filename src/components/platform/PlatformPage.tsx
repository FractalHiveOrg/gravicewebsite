import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  ChartColumn,
  Check,
  FileText,
  MessageCircle,
  Split,
  Zap,
} from "lucide-react";
import { Button } from "@/components/Button";
import { HeroGlobe } from "@/gravice/components/HeroGlobe";
import { NICO_HREF, kits } from "@/lib/navigation";
import { PlatformCapabilities } from "./PlatformCapabilities";
import { ProblemVisual } from "./ProblemVisual";
import { SecurityActivity } from "./SecurityActivity";

/**
 * GraviceOS platform page (Figma: "Platform — Desktop (v3)").
 * hero globe → the problem → one foundation → capabilities (sticky) → how it fits (rings)
 * → kits → security → products built on GraviceOS → closing CTA.
 * Header and footer come from the root layout.
 */

const CONTACT = "/company/contact";

/* —— Shared pieces —— */

function Eyebrow({ children, dark = false }: { children: ReactNode; dark?: boolean }) {
  return (
    <p
      className={`text-[12px] font-semibold uppercase tracking-[1.44px] ${
        dark ? "text-pull-orange" : "text-[#b4501f]"
      }`}
    >
      {children}
    </p>
  );
}

function SectionHeading({
  eyebrow,
  title,
  lede,
  dark = false,
  className = "max-w-[760px]",
}: {
  eyebrow: string;
  title: string;
  lede?: string;
  dark?: boolean;
  className?: string;
}) {
  return (
    <div className={`flex flex-col gap-4 ${className}`}>
      <Eyebrow dark={dark}>{eyebrow}</Eyebrow>
      <h2
        className={`font-serif text-[clamp(2rem,4vw,3rem)] leading-[1.12] ${dark ? "text-paper" : "text-deep-space"}`}
      >
        {title}
      </h2>
      {lede ? (
        <p className={`text-[18px] leading-normal ${dark ? "text-navy-200" : "text-[#5a6472]"}`}>{lede}</p>
      ) : null}
    </div>
  );
}

const WRAP = "page-x mx-auto max-w-360";
const BAND = "py-16 sm:py-28";

const PRODUCTS = [
  {
    name: "ElevateRM",
    symbol: "/elevateRmSymbol.svg",
    line: "Less paperwork, more deals for your relationship managers.",
    cta: "Talk to sales",
    href: CONTACT,
  },
  {
    name: "V-Track",
    symbol: "/vtrackSymbol.svg",
    line: "Every collateral revaluation tracked and on time, with nothing missed.",
    cta: "Talk to sales",
    href: CONTACT,
  },
  {
    name: "NICO",
    symbol: "/NicoSymbolNavy.svg",
    line: "Reads the paperwork your business runs on, and does the work that follows.",
    cta: "Explore NICO",
    href: NICO_HREF,
    external: false,
  },
];

function ProductLockup({ name, symbol, size }: { name: string; symbol: string; size: number }) {
  return (
    <span className="flex items-center gap-3">
      <Image src={symbol} alt="" width={size} height={size} className="shrink-0" unoptimized />
      <span className="flex flex-col">
        <span className={`font-serif leading-tight text-deep-space ${size > 32 ? "text-[20px]" : "text-[18px]"}`}>
          {name}
        </span>
        <span className="text-[12px] leading-tight text-[#5a6472]">by Gravice</span>
      </span>
    </span>
  );
}

/* —— Sections —— */

function Hero() {
  return (
    <section data-cursor-surface="dark" className="overflow-hidden bg-deep-space">
      <div className={`${WRAP} grid items-center gap-10 pb-16 pt-16 sm:pb-30 sm:pt-28 lg:grid-cols-[minmax(0,1fr)_520px]`}>
        <div className="flex flex-col items-start gap-6">
          <Eyebrow dark>GraviceOS</Eyebrow>
          <h1 className="font-serif text-[clamp(2.5rem,5.5vw,4rem)] leading-[1.08] text-paper">
            The operating layer behind every Gravice product.
          </h1>
          <p className="max-w-[640px] text-[clamp(1.0625rem,1.6vw,1.1875rem)] leading-normal text-navy-200">
           The same foundation that runs ElevateRM, V-Track and NICO. Use it through our products, or build on it with our kits.
          </p>
          <div className="flex flex-wrap gap-3.5">
            <Button href={CONTACT}>Contact us</Button>
            <Button href="#kits" variant="secondary-dark">
              Explore kits
            </Button>
          </div>
        </div>
        <div aria-hidden className="relative mx-auto aspect-square w-full max-w-[460px]">
          <HeroGlobe playIntro={false} followCursor={false} />
        </div>
      </div>
    </section>
  );
}

const PROBLEMS = [
  { title: "Systems that don’t share data.", body: "The same details get typed in again and again." },
  { title: "Hand-offs by email and spreadsheet.", body: "Work stalls between people and teams." },
  { title: "No single record of who did what.", body: "Every audit turns into a hunt." },
];

function Problem() {
  return (
    <section data-cursor-surface="light" className="bg-paper">
      <div className={`${WRAP} ${BAND} grid items-center gap-12 lg:grid-cols-[minmax(0,1fr)_560px] lg:gap-20`}>
        <div className="flex flex-col gap-8">
          <div className="flex max-w-[560px] flex-col gap-4">
            <Eyebrow>The problem</Eyebrow>
            <h2 className="font-serif text-[clamp(2rem,4vw,3rem)] leading-[1.12] text-deep-space">
              Most business software is held together by hand.
            </h2>
          </div>
          <ul className="flex flex-col gap-5">
            {PROBLEMS.map((p) => (
              <li key={p.title} className="flex items-start gap-4">
                <span aria-hidden className="mt-[9px] size-2.5 shrink-0 rounded-full bg-pull-orange" />
                <div className="flex flex-col gap-0.5 leading-normal">
                  <p className="text-[19px] font-semibold text-deep-space">{p.title}</p>
                  <p className="text-[17px] text-[#5a6472]">{p.body}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
        <ProblemVisual />
      </div>
    </section>
  );
}

const BENEFITS = [
  {
    title: "Live in weeks, not months",
    body: "The foundation is already built and proven, so Gravice products and kits plug into your systems quickly, without a long build.",
  },
  {
    title: "Automate the whole job",
    body: "Work flows from the moment it arrives to the moment it’s filed, without anyone retyping it.",
  },
  {
    title: "Start with connected data",
    body: "Intelligence works better when everything it reads is already in one place.",
  },
];

function Foundation() {
  return (
    <section data-cursor-surface="light" className="bg-white">
      <div className={`${WRAP} ${BAND} flex flex-col gap-14`}>
        <SectionHeading
          eyebrow="One foundation"
          title="When everything runs on one foundation, work moves faster."
          lede="GraviceOS replaces the tools, hand-offs and manual steps in between with one shared layer."
        />
        <div className="grid gap-10 md:grid-cols-3">
          {BENEFITS.map((b) => (
            <div key={b.title} className="flex flex-col gap-2.5 border-t-2 border-pull-orange pt-5">
              <p className="text-[20px] font-semibold leading-[1.4] text-deep-space">{b.title}</p>
              <p className="text-[16px] leading-[1.55] text-[#5a6472]">{b.body}</p>
            </div>
          ))}
        </div>

        <div aria-hidden className="flex flex-col gap-4 rounded-[24px] bg-deep-space px-5 py-8 sm:px-16 sm:py-12">
          <div className="grid gap-3 sm:grid-cols-3 sm:gap-5">
            {PRODUCTS.map((p) => (
              <div key={p.name} className="flex items-center justify-center rounded-[14px] bg-paper px-5 py-[18px]">
                <ProductLockup name={p.name} symbol={p.symbol} size={32} />
              </div>
            ))}
          </div>
          <div className="hidden w-full justify-between sm:flex sm:px-[16.8%]">
            {PRODUCTS.map((p) => (
              <span key={p.name} className="h-7 w-0.5 bg-pull-orange/70" />
            ))}
          </div>
          <div className="relative h-[107px] w-full overflow-hidden rounded-2xl border border-pull-orange bg-[#13233a]">
            {/* Dots fan out from the bottom-right corner, where the core glows. */}
            <Image
              src="/platform/bar-core-glow.svg"
              alt=""
              width={500}
              height={500}
              unoptimized
              className="absolute -top-[144px] -right-[249px] max-w-none"
            />
            <Image
              src="/platform/bar-concentric-dots.svg"
              alt=""
              width={1072}
              height={107}
              unoptimized
              className="absolute -top-px -right-px max-w-none"
            />
            <Image
              src="/platform/bar-core.svg"
              alt=""
              width={56}
              height={56}
              unoptimized
              className="absolute top-[78px] -right-[27px] max-w-none"
            />
            <span className="absolute top-1/2 left-[43px] -translate-y-1/2 font-serif text-[34px] leading-none text-paper">
              GraviceOS
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

const LAYERS = [
  { title: "The flow", body: "Sign in, connect, move the work and send it back.", mark: "border-paper" },
  { title: "Every step recorded", body: "A full trail around everything that happens.", mark: "border-[#8fa3bf]" },
  { title: "Intelligence throughout", body: "Reads, summarises, reports and acts, across the whole flow.", mark: "border-pull-orange" },
];

/** Points evenly spaced on a circle around (300, 300). */
function ring(count: number, r: number) {
  return Array.from({ length: count }, (_, i) => {
    const a = (i / count) * Math.PI * 2;
    return [300 + r * Math.cos(a), 300 + r * Math.sin(a)] as const;
  });
}
const RECORD_MARKS = ring(16, 200);
const INTELLIGENCE_DOTS = ring(36, 270);

/* Diagram labels: [text, centre x, centre y] on the 600 × 600 diagram. */
const FLOW_NODES: [string, number, number][] = [
  ["Sign in", 300, 170],
  ["Connect", 430, 300],
  ["Work moves", 300, 430],
  ["Send back", 170, 300],
];

const pct = (v: number) => `${(v / 600) * 100}%`;

function RingsDiagram() {
  return (
    <div aria-hidden className="relative mx-auto aspect-square w-full max-w-[600px]">
      <svg viewBox="0 0 600 600" className="absolute inset-0 size-full overflow-visible">
        <defs>
          <radialGradient id="gv-intel-glow">
            <stop offset="0.8" stopColor="#F6682E" stopOpacity="0" />
            <stop offset="0.9" stopColor="#F6682E" stopOpacity="0.32" />
            <stop offset="1" stopColor="#F6682E" stopOpacity="0" />
          </radialGradient>
        </defs>
        <circle cx="300" cy="300" r="300" fill="url(#gv-intel-glow)" />
        <circle cx="300" cy="300" r="269" fill="#0E1B2C" stroke="#F6682E" strokeWidth="2" />
        {/* Rings turn slowly (outer clockwise, middle counter-clockwise); labels stay put. */}
        <g className="origin-center animate-spin motion-reduce:animate-none" style={{ animationDuration: "90s" }}>
          {INTELLIGENCE_DOTS.map(([x, y], i) => (
            <circle key={i} cx={x} cy={y} r="2" fill="#F6682E" />
          ))}
        </g>
        <circle cx="300" cy="300" r="200" fill="#13233A" />
        <g
          className="origin-center animate-spin motion-reduce:animate-none"
          style={{ animationDuration: "70s", animationDirection: "reverse" }}
        >
          <circle cx="300" cy="300" r="200" fill="none" stroke="#8FA3BF" strokeWidth="1.25" strokeDasharray="5 6" />
          {RECORD_MARKS.map(([x, y], i) => (
            <circle key={i} cx={x} cy={y} r="2.5" fill="#8FA3BF" />
          ))}
        </g>
        <circle cx="300" cy="300" r="130" fill="#1A2A42" stroke="#F7F5F0" strokeOpacity="0.45" strokeWidth="1.25" />
      </svg>

      {FLOW_NODES.map(([label, x, y]) => (
        <span
          key={label}
          style={{ left: pct(x), top: pct(y) }}
          className="absolute -translate-1/2 rounded-full bg-paper px-3 py-[7px] text-[13px] font-semibold whitespace-nowrap text-deep-space max-sm:px-2 max-sm:py-1 max-sm:text-[10px]"
        >
          {label}
        </span>
      ))}
      <span
        style={{ left: "50%", top: "50%" }}
        className="absolute -translate-1/2 font-serif text-[16px] whitespace-nowrap text-paper max-sm:text-[13px]"
      >
        Your work
      </span>
      <span
        style={{ left: "50%", top: pct(100) }}
        className="absolute -translate-1/2 rounded-full border border-[#8fa3bf] bg-deep-space px-3 py-1.5 text-[12px] font-semibold whitespace-nowrap text-[#c9d3e0] max-sm:text-[10px]"
      >
        Every step recorded
      </span>
      <span
        style={{ left: "50%", top: pct(30) }}
        className="absolute -translate-1/2 rounded-full border border-pull-orange bg-deep-space px-3 py-1.5 text-[12px] font-semibold whitespace-nowrap text-pull-orange max-sm:text-[10px]"
      >
        Intelligence throughout
      </span>
    </div>
  );
}

function HowItFits() {
  return (
    <section data-cursor-surface="dark" className="overflow-hidden bg-deep-space">
      <div className={`${WRAP} ${BAND} grid items-center gap-14 lg:grid-cols-[minmax(0,1fr)_600px] lg:gap-20`}>
        <div className="flex flex-col gap-5">
          <Eyebrow dark>How it fits together</Eyebrow>
          <h2 className="font-serif text-[clamp(2rem,3.6vw,2.75rem)] leading-[1.14] text-paper">
            Your work at the centre.<br /> Everything else wraps around it.
          </h2>
          <p className="text-[18px] leading-normal text-navy-200">
            Work flows through the centre. Every step is recorded around it, and intelligence wraps the whole thing.
          </p>
          <ul className="flex flex-col pt-3">
            {LAYERS.map((l) => (
              <li key={l.title} className="flex items-start gap-4 border-t border-paper/12 py-4">
                <span aria-hidden className={`mt-1 size-3.5 shrink-0 rounded-full border-2 ${l.mark}`} />
                <div className="flex flex-col gap-[3px]">
                  <p className="text-[18px] font-semibold text-paper">{l.title}</p>
                  <p className="text-[15px] leading-normal text-navy-200">{l.body}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
        <RingsDiagram />
      </div>
    </section>
  );
}

type Kit = {hideContact?:boolean, name: string; headline: string; line: string; bullets: string[] };

/** Same icon each kit has in the header menu (lib/navigation). */
function KitIcon({ name }: { name: string }) {
  const Icon = kits.find((k) => k.label === name)?.icon;
  return Icon ? <Icon aria-hidden className="size-6 shrink-0 text-pull-orange" strokeWidth={1.5} /> : null;
}

const KITS: Kit[] = [
  {
    name: "Relay",
    headline: "Put approvals and alerts into any process.",
    line: "Relay routes work through the right steps, applies your rules, and tells the right people when something needs them.",
    bullets: [
      "Route work through steps, hand-offs and approvals",
      "Change checks and limits without writing code",
      "Alert the right person when something needs them",
    ],
  },
  {
    name: "Relay Pro",
    headline: "Relay, connected to the tools your teams use.",
    line: "Everything in Relay, plus MCP. Your other tools and AI assistants can start, check and act on Relay workflows.",
    bullets: [
      "Everything in Relay: steps, approvals, checks and alerts",
      "MCP connects Relay to the tools and AI assistants you already use",
      "Start and act on workflows from outside the app",
    ],
  },
];

const CONDUIT: Kit = {
   hideContact:true,
  name: "Conduit",
  headline: "Connect your product to the systems your customers use.",
  line: "Conduit links your software to the tools around it, so data moves without manual exports. Add it to Relay or Relay Pro.",
  bullets: [
    "Connect to the tools your customers already run",
    "Move data in and out, with no manual exports",
    "Keep every sync on the record",
  ],
};

const INTELLIGENCE_FEATURES = [
  {
    title: "Reads any document",
    body: "Pulls data from invoices, notices and forms, accurately and at speed.",
    icon: FileText,
  },
  {
    title: "Answers from your knowledge",
    body: "Ask in plain language and get answers from your organisation’s own data.",
    icon: MessageCircle,
  },
  { title: "Builds workflows", body: "Describe what you need and it creates the workflow in Relay.", icon: Zap },
  {
    title: "Summarises and reports",
    body: "Turns documents and activity into summaries and reports on request.",
    icon: ChartColumn,
  },
  {
    title: "Takes the next step",
    body: "Updates records and moves work forward, with every action on the trail.",
    icon: Check,
  },
  {
    title: "Routes approvals intelligently",
    body: "Sends each approval to the right person, based on your Relay workflows.",
    icon: Split,
  },
];

/** White kit card: name and contact on top, pitch beside "What it does", included features below. */
function KitCard({ kit }: { kit: Kit }) {
  return (
    <article className="flex flex-col gap-6 rounded-[20px] border border-[#e4e0d6] bg-white p-6 sm:p-8">
      <div className="flex items-center justify-between gap-4">
        <h3 className="flex items-center gap-3 font-serif text-[30px] leading-tight text-deep-space">
          <KitIcon name={kit.name} />
          {kit.name}
        </h3>
       {!kit.hideContact&& <Button href={CONTACT} size="sm">
          Contact us
        </Button>}
      </div>
      <div className="grid gap-6 md:grid-cols-[minmax(0,1fr)_1px_minmax(0,1fr)] md:gap-8">
        <div className="flex flex-col gap-4">
          <p className="text-[19px] font-semibold leading-[1.4] text-deep-space">{kit.headline}</p>
          <p className="text-[15px] leading-[1.6] text-[#5a6472]">{kit.line}</p>
        </div>
        <span aria-hidden className="hidden bg-[#e4e0d6] md:block" />
        <div className="flex flex-col gap-4">
          <p className="text-[12px] font-semibold uppercase tracking-[1.44px] text-[#5a6472]">What it does</p>
          <ul className="flex flex-col gap-3">
            {kit.bullets.map((b) => (
              <li key={b} className="flex items-start gap-3 text-[15px] leading-normal text-deep-space">
                <span aria-hidden className="mt-2 size-1.5 shrink-0 rounded-full bg-pull-orange" />
                {b}
              </li>
            ))}
          </ul>
        </div>
      </div>
      <p className="mt-auto rounded-lg bg-paper px-3 py-2 text-[13px] font-medium text-[#5a6472]">
        Included: secure sign-in and full audit trail
      </p>
    </article>
  );
}

function IntelligenceCard() {
  return (
    <article className="flex flex-col gap-6 rounded-[20px] bg-deep-space p-6 sm:p-8">
      <div className="flex items-center justify-between gap-4">
        <h3 className="flex items-center gap-3 font-serif text-[30px] leading-tight text-paper">
          <KitIcon name="Gravice Intelligence" />
          Gravice Intelligence
        </h3>
       
      </div>
      <div className="flex flex-col gap-2">
        <p className="text-[19px] font-semibold leading-[1.4] text-paper">
          An intelligence layer that knows your organisation.
        </p>
        <p className="text-[15px] leading-[1.6] text-navy-200">
          Add it to Relay or Relay Pro and your workflows can read, decide, answer and build for you, using your
          organisation’s own information.
        </p>
      </div>
      <span aria-hidden className="h-px w-full bg-paper/12" />
      <p className="text-[12px] font-semibold uppercase tracking-[1.44px] text-pull-orange">What it does</p>
      <ul className="grid gap-x-8 gap-y-7 sm:grid-cols-2 lg:grid-cols-3">
        {INTELLIGENCE_FEATURES.map((f) => (
          <li key={f.title} className="flex items-start gap-4">
            <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-[#22324d]">
              <f.icon aria-hidden className="size-[18px] text-pull-orange" strokeWidth={1.75} />
            </span>
            <span className="flex flex-col gap-1.5">
              <span className="text-[15px] font-semibold text-paper">{f.title}</span>
              <span className="text-[14px] leading-[1.55] text-navy-200">{f.body}</span>
            </span>
          </li>
        ))}
      </ul>
    </article>
  );
}

function Kits() {
  return (
    <section id="kits" data-cursor-surface="light" className="scroll-mt-(--gv-header-h) bg-paper">
      <div className={`${WRAP} ${BAND} flex flex-col gap-12`}>
        <SectionHeading
          eyebrow="Kits"
          title="GraviceOS, inside your software."
          lede="Start with Relay or Relay Pro, then add Conduit or Gravice Intelligence when you need them. Every kit includes secure sign-in and a full audit trail."
        />
        <div className="grid gap-6 lg:grid-cols-2">
          {KITS.map((k) => (
            <KitCard key={k.name} kit={k} />
          ))}
        </div>
        <div className="flex flex-col gap-6">
          <Eyebrow>Add-ons</Eyebrow>
          <KitCard kit={CONDUIT} />
          <IntelligenceCard />
        </div>
      </div>
    </section>
  );
}

const SECURITY_POINTS = [
  "Sign-in controls and roles in every product",
  "A full trail of every action, kept by default",
  "Built for regulated industries like banking",
];

function Security() {
  return (
    <section data-cursor-surface="dark" className="bg-[#0a1422]">
      <div className={`${WRAP} grid items-center gap-12 py-16 sm:py-26 lg:grid-cols-[minmax(0,1fr)_540px] lg:gap-20`}>
        <div className="flex flex-col items-start gap-5">
          <Eyebrow dark>Security</Eyebrow>
          <h2 className="font-serif text-[clamp(2rem,3.6vw,2.75rem)] leading-[1.14] text-paper">
            Your data is safe with GraviceOS.
          </h2>
          <p className="text-[18px] leading-normal text-navy-200">
            Security isn’t added to each product separately. It’s part of the foundation every product and kit is
            built on.
          </p>
          <ul className="flex flex-col gap-3 pt-1">
            {SECURITY_POINTS.map((p) => (
              <li key={p} className="flex items-center gap-3 text-[16px] font-medium text-paper">
                <Image src="/platform/security-point-dot.svg" alt="" width={8} height={8} unoptimized className="shrink-0" />
                {p}
              </li>
            ))}
          </ul>
          <div className="pt-3">
            <Button href={CONTACT} variant="secondary-dark">
              Talk to us
            </Button>
          </div>
        </div>
        <SecurityActivity />
      </div>
    </section>
  );
}

function BuiltOn() {
  return (
    <section data-cursor-surface="light" className="bg-white">
      <div className={`${WRAP} ${BAND} flex flex-col gap-12`}>
        <SectionHeading
          eyebrow="Built on GraviceOS"
          title="Proven in our own products."
          lede="ElevateRM, V-Track and NICO run on GraviceOS every day, for banks, lenders and businesses."
        />
        <div className="grid gap-6 md:grid-cols-3">
          {PRODUCTS.map((p) => {
            const Arrow = p.external ? ArrowUpRight : ArrowRight;
            const card = (
              <>
                <div className="flex flex-1 flex-col gap-3.5 p-6">
                  <ProductLockup name={p.name} symbol={p.symbol} size={40} />
                  <p className="text-[14px] text-[#5a6472]">{p.line}</p>
                </div>
                <div className="flex items-center justify-between border-t border-[#e4e0d6] bg-[#fbfaf7] px-6 py-4 text-[14px] font-semibold text-deep-space">
                  {p.cta}
                  <Arrow
                    className={`size-[18px] transition-transform duration-200 ${
                      p.external
                        ? "group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                        : "group-hover:translate-x-0.5"
                    }`}
                    aria-hidden
                  />
                </div>
              </>
            );
            const className =
              "group flex min-h-[200px] flex-col overflow-hidden rounded-[14px] border border-[#e4e0d6] bg-white transition-[border-color,box-shadow] duration-200 hover:border-deep-space/20 hover:shadow-[0_12px_28px_-18px_rgba(14,27,44,0.45)]";
            return p.external ? (
              <a key={p.name} href={p.href} target="_blank" rel="noopener noreferrer" className={className}>
                {card}
              </a>
            ) : (
              <Link key={p.name} href={p.href} className={className}>
                {card}
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function Closing() {
  return (
    <section data-cursor-surface="dark" className="bg-deep-space">
      <div className={`${WRAP} flex flex-col items-center gap-8 py-16 text-center sm:py-30`}>
        <div aria-hidden className="relative aspect-square w-full max-w-[220px]">
          <HeroGlobe playIntro={false} followCursor={false} />
        </div>
        <SectionHeading
          dark
          eyebrow="Get started"
          title="Talk to us about GraviceOS."
          lede="Tell us what you’re building. We’ll show you which kit fits, or which Gravice product already does the job."
          className="max-w-[760px] items-center"
        />
        <div className="flex flex-wrap justify-center gap-3.5">
          <Button href={CONTACT}>Contact us</Button>
          <Button href="/demo" variant="secondary-dark">
            Book a demo
          </Button>
        </div>
      </div>
    </section>
  );
}

export function PlatformPage() {
  return (
    <>
      <Hero />
      <Problem />
      <Foundation />
      <PlatformCapabilities />
      <HowItFits />
      <Kits />
      <Security />
      <BuiltOn />
      <Closing />
    </>
  );
}
