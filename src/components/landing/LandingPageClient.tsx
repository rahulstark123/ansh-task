"use client";

import { useEffect, useRef, useState, useSyncExternalStore, type ReactNode } from "react";
import Link from "next/link";
import { useTheme } from "next-themes";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronDown,
  ClipboardList,
  FolderKanban,
  Layers,
  LifeBuoy,
  Lightbulb,
  Mail,
  Megaphone,
  Menu,
  MessagesSquare,
  Monitor,
  Moon,
  Palette,
  Phone,
  Rocket,
  Sparkles,
  Sun,
  UserPlus,
  Users,
  X,
  Zap,
  type LucideIcon,
} from "lucide-react";
import type { BillingLocaleInfo } from "@/lib/billing/charge-region";
import {
  formatChargeAmount,
  getMonthlyPriceMajor,
  getYearlyPriceMajorPerSeat,
} from "@/lib/billing/charge-region";
import { TEAM_SPACE_ENABLED } from "@/config/features";
import { LANDING_FAQS } from "@/lib/landing-seo";
import { SAATHI_URL } from "@/lib/site";
import { BrandLockup, RasimLabsCredit, RasimMark } from "@/components/brand/brand-mark";
import { BRAND_WORDMARK, PARENT_NAME, PARENT_URL } from "@/lib/site";
import { ActivityTimeline, CopilotMockup, HeroAppMockup } from "@/components/landing/landing-mockups";

/*
 * TasksOS landing page — follows the Rasim Labs (parent company) style guide:
 * black, white and greys; Instrument Sans + JetBrains Mono; calm, honest copy.
 * Tokens (bg-rl-*, text-rl-*) and atoms (.rl-hero-mesh, .rl-bg-grid, .rl-text-gradient)
 * live in globals.css under the `.rl` scope so the in-app theme is untouched.
 */

/* ------------------------------------------------------------------ */
/* Content                                                             */
/* ------------------------------------------------------------------ */

const CONTACT_PHONE = "+919625727372";
const WHATSAPP_URL = `https://wa.me/919625727372?text=${encodeURIComponent("Hi")}`;

const NAV_LINKS = [
  { label: "Features", href: "#features" },
  { label: "Copilot", href: "#copilot" },
  { label: "Pricing", href: "#pricing" },
  { label: "Compare", href: "#compare" },
  { label: "FAQ", href: "#faq" },
] as const;

const SOCIAL_LINKS = [
  { name: "Facebook", href: "https://www.facebook.com/anshapps" },
  { name: "Instagram", href: "https://www.instagram.com/anshapps?igsh=d2hwZHVmMWQ3cjJ1" },
  { name: "YouTube", href: "https://www.youtube.com/@anshapps" },
  { name: "WhatsApp", href: WHATSAPP_URL },
] as const;

type Feature = { title: string; description: string; Icon: LucideIcon };

const FEATURES: Feature[] = [
  {
    title: "Kanban boards",
    description: "Assign owners, set due dates and move work across columns. Subtasks and priorities keep every job clear.",
    Icon: FolderKanban,
  },
  {
    title: "Brain Boards",
    description: "Sketch flows and cluster sticky notes. Turn any idea into a task your team can pick up.",
    Icon: Lightbulb,
  },
  {
    title: "TasksOS Copilot",
    description: "Draft project plans, checklists, sticky notes, announcements and team summaries in seconds.",
    Icon: Sparkles,
  },
  ...(TEAM_SPACE_ENABLED
    ? [
        {
          title: "Team Space",
          description: "Shared channels, private rooms and direct messages that sit right next to your work.",
          Icon: MessagesSquare,
        },
      ]
    : [
        {
          title: "Activity feed",
          description: "One timeline of task updates, new projects, team joins and tickets. No chat noise.",
          Icon: Zap,
        },
        {
          title: "Announcements",
          description: "Pin deadlines, holiday notices and policy updates so every teammate sees them.",
          Icon: Megaphone,
        },
      ]),
  {
    title: "Teams and roles",
    description: "Group people into teams, set access rights and see recent logs. Control stays with you.",
    Icon: Users,
  },
  {
    title: "Your look",
    description: "Pick an accent colour and switch between light, dark and system themes.",
    Icon: Palette,
  },
  {
    title: "Built-in support",
    description: "Raise and track help tickets from inside the app, without leaving your work.",
    Icon: LifeBuoy,
  },
];

const HOW_IT_WORKS: Feature[] = [
  { title: "Create a workspace", description: "Sign up and name your workspace. It takes about two minutes.", Icon: Layers },
  { title: "Invite your team", description: "Add teammates by email and give each one the right role.", Icon: UserPlus },
  { title: "Plan and assign", description: "Create projects and tasks, or let Copilot draft them for you.", Icon: ClipboardList },
  { title: "Track and ship", description: "Follow progress on boards and in the activity feed until it is done.", Icon: Rocket },
];

const COPILOT_POINTS = [
  { title: "Project and task templates", description: "HR onboarding, store schedules, GST preparation or a 7-day campaign, drafted for you." },
  { title: "Brainstorming", description: "Generate and arrange sticky notes on a Brain Board to start a planning session." },
  { title: "Announcements", description: "Draft and format workspace notices, pinned updates and holiday messages." },
  { title: "Team summaries", description: "Summarise task history, overdue work and highlights for reviews." },
] as const;

const PRICING_PLANS = [
  {
    id: "free",
    name: "Free",
    badge: "For micro teams",
    description: "For founders and small teams who want to run daily task lists and plan on a whiteboard.",
    features: [
      { label: "Up to 2 team members", included: true },
      { label: "Up to 3 projects", included: true },
      { label: "50 tasks per month", included: true },
      { label: "20 AI credits per month", included: true },
      { label: "Brain Board", included: true },
      { label: "Activity feed", included: false },
      { label: "Announcements", included: false },
      ...(TEAM_SPACE_ENABLED ? [{ label: "Team Space", included: false }] : []),
      { label: "Advanced analytics", included: false },
    ],
    cta: "Start for free",
    footnote: "No credit card needed",
  },
  {
    id: "pro",
    name: "Pro",
    badge: "For growing teams",
    description: "For small and medium businesses that need unlimited work, team updates and reporting.",
    features: [
      { label: "Team members based on paid seats", included: true },
      { label: "Unlimited projects", included: true },
      { label: "Unlimited tasks", included: true },
      { label: "100 AI credits per month", included: true },
      { label: "Brain Board", included: true },
      { label: "Activity feed", included: true },
      { label: "Announcements (post and pin)", included: true },
      ...(TEAM_SPACE_ENABLED ? [{ label: "Team Space channels and DMs", included: true }] : []),
      { label: "Advanced analytics", included: true },
    ],
    cta: "Start 14-day free trial",
    footnote: "Try every Pro feature for 14 days",
  },
] as const;

const COMPETITOR_COMPARISONS = [
  {
    title: "Compared to Zoho Projects",
    summary: "Built for daily work, not rigid corporate suites.",
    them: "An enterprise interface with complex workflow setup, and AI that is generic and costly.",
    us: "Visual and lightweight, with TasksOS Copilot tuned for real business work like retail checklists, HR and compliance.",
  },
  {
    title: "Compared to ClickUp and Monday",
    summary: "Save on seat licences without a slow dashboard.",
    them: "Extra monthly fees per user just to use AI features.",
    us: "AI credits included (20 a month on Free, 100 on Pro), with low-cost one-time top-ups, in a fast interface.",
  },
  {
    title: "Compared to Trello and Slack",
    summary: "Stop paying for several tools to get tasks and updates.",
    them: "No single place to draft checklists, sticky notes, announcements or team summaries with AI.",
    us: "Kanban, Brain Boards, support and TasksOS Copilot in one workspace.",
  },
] as const;

/* ------------------------------------------------------------------ */
/* Style atoms                                                         */
/* ------------------------------------------------------------------ */

const CONTAINER = "mx-auto w-full max-w-6xl px-4 sm:px-6";
const SECTION = "py-24 sm:py-32";
const FOCUS = "outline-none focus-visible:ring-[3px] focus-visible:ring-rl-fg/30";
const BTN_BASE = `inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 whitespace-nowrap text-sm font-medium transition-all duration-200 [&_svg]:size-4 ${FOCUS}`;
const BTN_PRIMARY = `${BTN_BASE} bg-rl-primary text-rl-primary-fg shadow-sm hover:bg-rl-primary/90`;
const BTN_OUTLINE = `${BTN_BASE} border border-rl-border bg-rl-bg shadow-sm hover:bg-rl-muted`;
const PILL =
  "inline-flex items-center gap-2 rounded-full border border-rl-border bg-rl-bg/70 px-3.5 py-1.5 text-sm text-rl-muted-fg shadow-sm backdrop-blur";
const EYEBROW = "inline-flex items-center gap-1.5 rounded-full bg-rl-muted px-3 py-1 text-[0.8125rem] font-medium text-rl-fg";
const ICON_BOX = "flex size-11 items-center justify-center rounded-xl border border-rl-border bg-rl-muted text-rl-fg";
const LINK = `rounded-sm text-sm text-rl-muted-fg transition-colors hover:text-rl-fg ${FOCUS}`;

const noopSubscribe = () => () => {};

function pad(n: number) {
  return String(n).padStart(2, "0");
}

/* ------------------------------------------------------------------ */
/* Building blocks                                                     */
/* ------------------------------------------------------------------ */

/** Fades and rises content into view once. Reduced-motion users see it immediately. */
function Reveal({ children, delay = 0, className = "" }: { children: ReactNode; delay?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    // Reduced-motion users already see the content through the motion-reduce classes.
    if (typeof IntersectionObserver === "undefined" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { rootMargin: "0px 0px -60px 0px" },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}s` }}
      className={`transition-[opacity,transform] duration-600 ease-out motion-reduce:transition-none ${visible ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0 motion-reduce:translate-y-0 motion-reduce:opacity-100"} ${className}`}
    >
      {children}
    </div>
  );
}

function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
  dark = false,
}: {
  eyebrow: string;
  title: ReactNode;
  description?: string;
  align?: "left" | "center";
  dark?: boolean;
}) {
  const alignment = align === "center" ? "mx-auto items-center text-center" : "items-start text-left";
  return (
    <Reveal className={`flex max-w-3xl flex-col gap-5 ${alignment}`}>
      <span className={dark ? "inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-[0.8125rem] font-medium text-zinc-200" : EYEBROW}>
        {eyebrow}
      </span>
      <h2 className={`text-4xl font-bold tracking-[-0.02em] sm:text-6xl ${dark ? "text-white" : "text-rl-fg"}`}>{title}</h2>
      {description && (
        <p className={`text-pretty text-base leading-relaxed sm:text-lg ${dark ? "text-zinc-400" : "text-rl-muted-fg"}`}>{description}</p>
      )}
    </Reveal>
  );
}

function LogoMark({ size = "md" }: { size?: "md" | "sm" }) {
  return (
    <BrandLockup
      size={size === "md" ? 36 : 28}
      textClassName="text-[1.0625rem] text-rl-fg"
    />
  );
}

function ThemeToggle({ mounted }: { mounted: boolean }) {
  const { resolvedTheme, setTheme } = useTheme();
  const isDark = mounted && resolvedTheme === "dark";
  return (
    <button
      type="button"
      onClick={() => setTheme(isDark ? "light" : "dark")}
      aria-label={isDark ? "Switch to light theme" : "Switch to dark theme"}
      className={`inline-flex size-10 cursor-pointer items-center justify-center rounded-lg border border-rl-border bg-rl-bg text-rl-fg transition-colors hover:bg-rl-muted ${FOCUS}`}
    >
      {mounted ? isDark ? <Sun className="size-4" aria-hidden="true" /> : <Moon className="size-4" aria-hidden="true" /> : <span className="size-4" />}
    </button>
  );
}

/* ------------------------------------------------------------------ */
/* Page                                                                */
/* ------------------------------------------------------------------ */

export function LandingPageClient() {
  const { theme, resolvedTheme, setTheme } = useTheme();
  // True only on the client, so theme-dependent UI never mismatches the server render.
  const mounted = useSyncExternalStore(
    noopSubscribe,
    () => true,
    () => false,
  );
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [billingCycle, setBillingCycle] = useState<"monthly" | "yearly">("monthly");
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [billingLocale, setBillingLocale] = useState<BillingLocaleInfo | null>(null);

  useEffect(() => {
    if (!localStorage.getItem("theme")) setTheme("light");
  }, [setTheme]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const res = await fetch("/api/billing/fx", { cache: "no-store" });
        const json = await res.json();
        if (!cancelled && json.success) {
          setBillingLocale({
            countryCode: json.countryCode,
            chargeCurrency: json.chargeCurrency,
            monthlyPriceMajor: json.monthlyPriceMajor,
            yearlyPriceMajorPerSeat: json.yearlyPriceMajorPerSeat,
            yearlyPriceTotalPerSeat: json.yearlyPriceTotalPerSeat,
            monthlyMinorPerSeat: json.monthlyMinorPerSeat,
            disclaimer: json.disclaimer,
          });
        }
      } catch {
        /* INR fallback */
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  const currency = billingLocale?.chargeCurrency ?? "INR";
  const monthlyPrice = billingLocale?.monthlyPriceMajor ?? getMonthlyPriceMajor("INR");
  const yearlyPerMonth = billingLocale?.yearlyPriceMajorPerSeat ?? getYearlyPriceMajorPerSeat("INR");
  const proPrice = billingCycle === "yearly" ? yearlyPerMonth : monthlyPrice;
  const isDark = mounted && resolvedTheme === "dark";

  return (
    <div className="rl relative min-h-screen overflow-x-clip antialiased selection:bg-rl-fg selection:text-rl-bg">
      <a
        href="#main"
        className="sr-only z-[60] rounded-md bg-rl-primary px-4 py-2 text-sm font-medium text-rl-primary-fg focus:not-sr-only focus:fixed focus:top-4 focus:left-4"
      >
        Skip to content
      </a>

      {/* ---------------------------------------------------------- */}
      {/* Navbar                                                      */}
      {/* ---------------------------------------------------------- */}
      <header
        className={`sticky top-0 z-50 w-full border-b transition-all duration-300 ${
          scrolled || menuOpen ? "border-rl-border bg-rl-bg/75 shadow-sm backdrop-blur-md" : "border-transparent bg-transparent"
        }`}
      >
        <nav aria-label="Main" className={`${CONTAINER} flex h-16 items-center justify-between gap-4`}>
          <Link href="/" aria-label={`${BRAND_WORDMARK} home`} className={`shrink-0 rounded-md ${FOCUS}`}>
            <LogoMark />
          </Link>

          <ul className="hidden items-center gap-1 lg:flex">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className={`rounded-md px-3 py-2 text-sm font-medium text-rl-muted-fg transition-colors hover:bg-rl-muted hover:text-rl-fg ${FOCUS}`}
                >
                  {link.label}
                </a>
              </li>
            ))}
            <li>
              <a
                href={SAATHI_URL}
                target="_blank"
                rel="noopener noreferrer"
                className={`rounded-md px-3 py-2 text-sm font-medium text-rl-muted-fg transition-colors hover:bg-rl-muted hover:text-rl-fg ${FOCUS}`}
              >
                Partners
              </a>
            </li>
          </ul>

          <div className="flex items-center gap-2">
            <ThemeToggle mounted={mounted} />
            <Link href="/login" className={`${BTN_BASE} h-10 rounded-lg px-4 text-rl-fg hover:bg-rl-muted max-md:hidden`}>
              Sign in
            </Link>
            <Link href="/signup" className={`${BTN_PRIMARY} h-10 rounded-lg px-5 max-md:hidden`}>
              Start free trial
            </Link>
            <button
              type="button"
              onClick={() => setMenuOpen((o) => !o)}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              className={`inline-flex size-10 cursor-pointer items-center justify-center rounded-lg border border-rl-border bg-rl-bg text-rl-fg hover:bg-rl-muted lg:hidden ${FOCUS}`}
            >
              {menuOpen ? <X className="size-5" aria-hidden="true" /> : <Menu className="size-5" aria-hidden="true" />}
            </button>
          </div>
        </nav>

        {menuOpen && (
          <div id="mobile-menu" className="border-t border-rl-border bg-rl-bg lg:hidden">
            <ul className={`${CONTAINER} flex flex-col gap-1 py-4`}>
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={() => setMenuOpen(false)}
                    className={`block rounded-md px-3 py-3 text-base font-medium text-rl-fg hover:bg-rl-muted ${FOCUS}`}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li>
                <a href={SAATHI_URL} target="_blank" rel="noopener noreferrer" className={`block rounded-md px-3 py-3 text-base font-medium text-rl-fg hover:bg-rl-muted ${FOCUS}`}>
                  Become an Saathi
                </a>
              </li>
              <li className="grid grid-cols-2 gap-2 pt-2 md:hidden">
                <Link href="/login" onClick={() => setMenuOpen(false)} className={`${BTN_OUTLINE} h-11 rounded-lg`}>
                  Sign in
                </Link>
                <Link href="/signup" onClick={() => setMenuOpen(false)} className={`${BTN_PRIMARY} h-11 rounded-lg`}>
                  Start free trial
                </Link>
              </li>
            </ul>
          </div>
        )}
      </header>

      <main id="main">
        {/* -------------------------------------------------------- */}
        {/* Hero                                                      */}
        {/* -------------------------------------------------------- */}
        <section id="top" className="relative -mt-16 overflow-hidden pt-16">
          <div aria-hidden="true" className="rl-hero-mesh pointer-events-none absolute inset-0" />
          <div aria-hidden="true" className="rl-bg-grid pointer-events-none absolute inset-0 opacity-60" />

          <div className={`${CONTAINER} relative pt-20 pb-14 text-center md:pt-28 md:pb-20`}>
            <a href="#copilot" className={`${PILL} transition-colors hover:text-rl-fg ${FOCUS}`}>
              <span aria-hidden="true" className="relative flex size-2">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-rl-fg/40" />
                <span className="relative inline-flex size-2 rounded-full bg-rl-fg" />
              </span>
              TasksOS Copilot AI is now built in
              <ArrowRight className="size-3.5" aria-hidden="true" />
            </a>

            <h1 className="mx-auto mt-8 max-w-4xl text-5xl font-bold leading-[1.02] tracking-[-0.03em] text-rl-fg sm:text-7xl lg:text-[5.5rem]">
              Assign work. Track progress. <span className="rl-text-gradient">Ship together.</span>
            </h1>
            <p className="mx-auto mt-7 max-w-2xl text-pretty text-lg leading-relaxed text-rl-muted-fg sm:text-xl">
              TasksOS brings Kanban boards, Brain Boards, an activity feed, announcements and AI into one calm
              workspace, so your team always knows what to do next.
            </p>
            <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Link href="/signup" className={`${BTN_PRIMARY} group h-12 rounded-full px-7 text-base shadow-xl shadow-black/15`}>
                Start 14-day free trial
                <ArrowRight aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
              <a href="#product" className={`${BTN_OUTLINE} h-12 rounded-full bg-rl-bg/70 px-7 text-base backdrop-blur`}>
                See how it works
              </a>
            </div>
            <ul className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-rl-muted-fg">
              {["Free plan, always", "No credit card needed", "Set up in about two minutes"].map((item) => (
                <li key={item} className="inline-flex items-center gap-1.5">
                  <Check className="size-4 text-rl-fg" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <Reveal delay={0.1} className={`${CONTAINER} relative pb-24 sm:pb-32`}>
            <div id="product" className="scroll-mt-24">
              <HeroAppMockup isDark={isDark} />
            </div>
            <p className="mt-5 text-center text-sm text-rl-muted-fg">
              Try it: switch views and pick an accent colour in the preview above.
            </p>
          </Reveal>
        </section>

        {/* -------------------------------------------------------- */}
        {/* Features                                                  */}
        {/* -------------------------------------------------------- */}
        <section id="features" className={`scroll-mt-20 bg-rl-muted/50 ${SECTION}`}>
          <div className={CONTAINER}>
            <SectionHeading
              eyebrow="What's inside"
              title="One workspace instead of five tools"
              description="Tasks, planning, updates, AI and support live together. You pay for one plan and your team learns one app."
            />

            <ol className="mt-16 grid gap-px overflow-hidden rounded-3xl border border-rl-border bg-rl-border sm:grid-cols-2 lg:grid-cols-3">
              {FEATURES.map(({ title, description, Icon }, index) => (
                <li key={title} className="bg-rl-bg">
                  <Reveal
                    delay={(index % 3) * 0.06}
                    className="group flex h-full flex-col p-7 transition-colors duration-300 hover:bg-rl-muted/60 sm:p-8"
                  >
                    <div className="flex items-center justify-between">
                      <span className={`${ICON_BOX} transition-colors duration-300 group-hover:bg-rl-fg group-hover:text-rl-bg`}>
                        <Icon className="size-5" aria-hidden="true" />
                      </span>
                      <span className="font-mono text-sm tabular-nums text-rl-muted-fg">{pad(index + 1)}</span>
                    </div>
                    <h3 className="mt-8 text-lg font-semibold tracking-[-0.01em] text-rl-fg">{title}</h3>
                    <p className="mt-2 text-[0.95rem] leading-relaxed text-rl-muted-fg">{description}</p>
                  </Reveal>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* -------------------------------------------------------- */}
        {/* Copilot (black section)                                   */}
        {/* -------------------------------------------------------- */}
        <section id="copilot" className={`relative scroll-mt-20 overflow-hidden bg-black text-white ${SECTION}`}>
          <div aria-hidden="true" className="pointer-events-none absolute top-0 left-1/2 h-96 w-[48rem] -translate-x-1/2 rounded-full bg-white/5 blur-3xl" />
          <div aria-hidden="true" className="rl-bg-grid-dark pointer-events-none absolute inset-0 opacity-50" />
          <div className={`${CONTAINER} relative grid items-center gap-14 lg:grid-cols-2`}>
            <div>
              <SectionHeading
                dark
                align="left"
                eyebrow="TasksOS Copilot"
                title="AI that does the busywork"
                description="Copilot is built into your workspace. Describe what you need and get a plan you can add to your board in one click."
              />
              <ol className="mt-12 divide-y divide-white/10 border-y border-white/10">
                {COPILOT_POINTS.map((point, index) => (
                  <li key={point.title}>
                    <Reveal delay={index * 0.06} className="flex gap-5 py-5">
                      <span className="pt-0.5 font-mono text-sm tabular-nums text-zinc-500">{pad(index + 1)}</span>
                      <div>
                        <h3 className="font-semibold tracking-[-0.01em] text-white">{point.title}</h3>
                        <p className="mt-1 text-[0.95rem] leading-relaxed text-zinc-400">{point.description}</p>
                      </div>
                    </Reveal>
                  </li>
                ))}
              </ol>
              <p className="mt-6 text-sm text-zinc-400">
                <span className="font-mono tabular-nums text-zinc-200">20</span> credits a month on Free,{" "}
                <span className="font-mono tabular-nums text-zinc-200">100</span> on Pro. Top up any time.
              </p>
            </div>
            <Reveal delay={0.1}>
              <CopilotMockup />
            </Reveal>
          </div>
        </section>

        {/* -------------------------------------------------------- */}
        {/* How it works                                              */}
        {/* -------------------------------------------------------- */}
        <section id="how-it-works" className={`scroll-mt-20 ${SECTION}`}>
          <div className={CONTAINER}>
            <SectionHeading
              eyebrow="How it works"
              title="From sign-up to shipped"
              description="No consultants and no long setup. Most teams are assigning tasks on the first day."
            />
            <div className="relative mt-16">
              <div
                aria-hidden="true"
                className="absolute top-0 bottom-0 left-6 w-px bg-rl-border md:top-6 md:bottom-auto md:left-[12.5%] md:h-px md:w-[75%]"
              />
              <ol className="relative grid gap-10 md:grid-cols-4 md:gap-6">
                {HOW_IT_WORKS.map(({ title, description, Icon }, index) => (
                  <li key={title}>
                    <Reveal delay={index * 0.08} className="relative flex gap-5 md:flex-col md:items-center md:text-center">
                      <span className="relative z-10 flex size-12 shrink-0 items-center justify-center rounded-full border-4 border-rl-bg bg-rl-primary font-mono text-sm font-semibold text-rl-primary-fg shadow-md">
                        {pad(index + 1)}
                      </span>
                      <div className="space-y-2 md:mt-6">
                        <div className="flex items-center gap-2 md:justify-center">
                          <Icon className="size-4 text-rl-fg" aria-hidden="true" />
                          <h3 className="text-lg font-semibold text-rl-fg">{title}</h3>
                        </div>
                        <p className="text-sm leading-relaxed text-rl-muted-fg">{description}</p>
                      </div>
                    </Reveal>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        {/* -------------------------------------------------------- */}
        {/* Workspace updates                                         */}
        {/* -------------------------------------------------------- */}
        <section id="workspace-updates" className={`scroll-mt-20 border-t border-rl-border ${SECTION}`}>
          <div className={`${CONTAINER} grid items-center gap-14 lg:grid-cols-2`}>
            <Reveal className="order-2 lg:order-1">
              <div className="rounded-3xl border border-rl-border bg-rl-muted/50 p-5 sm:p-8">
                <div className="mb-5 flex items-center justify-between">
                  <p className="text-sm font-semibold text-rl-fg">Activity</p>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-rl-bg px-2.5 py-1 text-[0.8125rem] font-medium text-rl-muted-fg ring-1 ring-rl-border">
                    <span className="size-1.5 rounded-full bg-rl-fg/40" />
                    Live
                  </span>
                </div>
                <ActivityTimeline />
              </div>
            </Reveal>
            <div className="order-1 lg:order-2">
              <SectionHeading
                align="left"
                eyebrow="Stay aligned"
                title="Everyone sees what changed"
                description="The activity feed logs every update across tasks and projects. Announcements let leaders pin what the whole team must read today."
              />
              <ul className="mt-10 space-y-4">
                {[
                  "Automatic timeline of tasks, projects, tickets and new members",
                  "Pinned announcements for deadlines, closures and policy updates",
                  "Included on Pro, with no extra chat subscription",
                ].map((item, index) => (
                  <li key={item}>
                    <Reveal delay={index * 0.06} className="flex items-start gap-3">
                      <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-rl-primary text-rl-primary-fg">
                        <Check className="size-3" strokeWidth={3} aria-hidden="true" />
                      </span>
                      <span className="text-base text-rl-fg">{item}</span>
                    </Reveal>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* -------------------------------------------------------- */}
        {/* Pricing                                                   */}
        {/* -------------------------------------------------------- */}
        <section id="pricing" className={`scroll-mt-20 bg-rl-muted/50 ${SECTION}`}>
          <div className={CONTAINER}>
            <SectionHeading
              eyebrow="Pricing"
              title="Simple plans for every team"
              description="Start free. Move to Pro when you need unlimited work, team updates and analytics."
            />

            <Reveal className="mt-10 flex flex-col items-center gap-3">
              <div role="radiogroup" aria-label="Billing cycle" className="inline-flex rounded-full border border-rl-border bg-rl-bg p-1 shadow-sm">
                {(["monthly", "yearly"] as const).map((cycle) => (
                  <button
                    key={cycle}
                    type="button"
                    role="radio"
                    aria-checked={billingCycle === cycle}
                    onClick={() => setBillingCycle(cycle)}
                    className={`inline-flex cursor-pointer items-center gap-2 rounded-full px-5 py-2 text-sm font-medium transition-colors duration-200 ${FOCUS} ${
                      billingCycle === cycle ? "bg-rl-primary text-rl-primary-fg" : "text-rl-muted-fg hover:text-rl-fg"
                    }`}
                  >
                    {cycle === "monthly" ? "Monthly" : "Yearly"}
                    {cycle === "yearly" && (
                      <span className={`rounded-full px-1.5 py-0.5 font-mono text-[10px] ${billingCycle === "yearly" ? "bg-rl-primary-fg/15" : "bg-rl-muted"}`}>
                        −19%
                      </span>
                    )}
                  </button>
                ))}
              </div>
              {billingLocale?.chargeCurrency === "USD" && (
                <p className="max-w-xl text-center text-xs text-rl-muted-fg">{billingLocale.disclaimer}</p>
              )}
            </Reveal>

            <div className="mx-auto mt-12 grid max-w-5xl gap-6 lg:grid-cols-2">
              {PRICING_PLANS.map((plan, index) => {
                const featured = plan.id === "pro";
                const price = featured ? proPrice : 0;
                return (
                  <Reveal key={plan.id} delay={index * 0.08} className="h-full">
                    <div
                      className={`relative flex h-full flex-col overflow-hidden rounded-3xl border p-8 transition-all duration-300 hover:-translate-y-1 sm:p-10 ${
                        featured
                          ? "border-white/10 bg-black text-white shadow-xl shadow-black/15"
                          : "border-rl-border bg-rl-card text-rl-fg shadow-sm hover:shadow-lg"
                      }`}
                    >
                      {featured && (
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_80%_at_100%_0%,rgb(255_255_255/0.14),transparent_70%)]"
                        />
                      )}
                      <div className="relative flex items-center justify-between">
                        <h3 className="text-xl font-semibold tracking-[-0.01em]">{plan.name}</h3>
                        <span
                          className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[0.8125rem] font-medium ${
                            featured ? "bg-white/10 text-zinc-300" : "bg-rl-muted text-rl-muted-fg"
                          }`}
                        >
                          <span className={`size-1.5 rounded-full ${featured ? "bg-zinc-300" : "bg-rl-fg/40"}`} />
                          {plan.badge}
                        </span>
                      </div>
                      <p className={`relative mt-3 text-[0.95rem] leading-relaxed ${featured ? "text-zinc-400" : "text-rl-muted-fg"}`}>
                        {plan.description}
                      </p>

                      <div className="relative mt-8 flex items-end gap-2">
                        <span className="text-5xl font-bold tracking-[-0.03em] tabular-nums">{formatChargeAmount(price, currency)}</span>
                        <span className={`pb-1.5 text-sm ${featured ? "text-zinc-400" : "text-rl-muted-fg"}`}>
                          {featured ? "/ user / month" : "/ workspace"}
                        </span>
                      </div>
                      <p className={`relative mt-1 h-5 text-xs ${featured ? "text-zinc-500" : "text-rl-muted-fg"}`}>
                        {featured
                          ? `${billingCycle === "yearly" ? "Billed yearly" : "Billed monthly"}${currency === "INR" ? " · + GST 18%" : ""}`
                          : "Free forever"}
                      </p>

                      <Link
                        href="/signup"
                        className={`${BTN_BASE} group relative mt-8 h-12 rounded-full px-7 text-base ${
                          featured ? "bg-white text-zinc-950 hover:bg-zinc-200" : "bg-rl-primary text-rl-primary-fg shadow-sm hover:bg-rl-primary/90"
                        }`}
                      >
                        {plan.cta}
                        <ArrowRight aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1" />
                      </Link>
                      <p className={`relative mt-3 text-center text-xs ${featured ? "text-zinc-500" : "text-rl-muted-fg"}`}>{plan.footnote}</p>

                      <ul className={`relative mt-8 space-y-3 border-t pt-8 ${featured ? "border-white/10" : "border-rl-border"}`}>
                        {plan.features.map((feature) => (
                          <li key={feature.label} className="flex items-start gap-3">
                            {feature.included ? (
                              <Check className={`mt-0.5 size-4 shrink-0 ${featured ? "text-white" : "text-rl-fg"}`} aria-hidden="true" />
                            ) : (
                              <X className={`mt-0.5 size-4 shrink-0 ${featured ? "text-zinc-600" : "text-rl-silver"}`} aria-hidden="true" />
                            )}
                            <span
                              className={`text-sm ${
                                feature.included
                                  ? featured
                                    ? "text-zinc-200"
                                    : "text-rl-fg"
                                  : featured
                                    ? "text-zinc-600 line-through"
                                    : "text-rl-muted-fg line-through"
                              }`}
                            >
                              <span className="sr-only">{feature.included ? "Included: " : "Not included: "}</span>
                              {feature.label}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </section>

        {/* -------------------------------------------------------- */}
        {/* Compare                                                   */}
        {/* -------------------------------------------------------- */}
        <section id="compare" className={`scroll-mt-20 ${SECTION}`}>
          <div className={CONTAINER}>
            <SectionHeading
              eyebrow="Why TasksOS"
              title="Why teams switch to TasksOS X Rasim Labs"
              description="Built for small and medium businesses that want real work done, cleaner teamwork and no setup friction."
            />

            <ol className="mt-16 grid gap-px overflow-hidden rounded-3xl border border-rl-border bg-rl-border lg:grid-cols-3">
              {COMPETITOR_COMPARISONS.map((item, index) => (
                <li key={item.title} className="bg-rl-bg">
                  <Reveal delay={index * 0.06} className="flex h-full flex-col p-7 sm:p-8">
                    <span className="font-mono text-sm tabular-nums text-rl-muted-fg">{pad(index + 1)}</span>
                    <h3 className="mt-6 text-xl font-semibold tracking-[-0.01em] text-rl-fg">{item.title}</h3>
                    <p className="mt-2 text-[0.95rem] leading-relaxed text-rl-muted-fg">{item.summary}</p>
                    <dl className="mt-8 space-y-5 border-t border-rl-border pt-6 text-sm leading-relaxed">
                      <div>
                        <dt className="text-xs font-medium uppercase tracking-widest text-rl-muted-fg">Them</dt>
                        <dd className="mt-1.5 text-rl-muted-fg">{item.them}</dd>
                      </div>
                      <div>
                        <dt className="text-xs font-medium uppercase tracking-widest text-rl-fg">TasksOS</dt>
                        <dd className="mt-1.5 text-rl-fg">{item.us}</dd>
                      </div>
                    </dl>
                  </Reveal>
                </li>
              ))}
            </ol>

            <div className="mt-6 grid gap-6 md:grid-cols-2">
              <Reveal className="h-full">
                <div className="relative h-full overflow-hidden rounded-3xl border border-white/10 bg-black p-8 text-white shadow-xl shadow-black/15">
                  <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_80%_at_100%_0%,rgb(255_255_255/0.14),transparent_70%)]" />
                  <p className="relative text-sm font-medium uppercase tracking-widest text-zinc-400">The TasksOS way</p>
                  <p className="relative mt-4 text-lg leading-relaxed text-zinc-200">
                    One tool any employee can learn in minutes. Tasks, whiteboards, activity feed, announcements and support live
                    together, with no hidden setup or extra licence costs.
                  </p>
                </div>
              </Reveal>
              <Reveal delay={0.08} className="h-full">
                <div className="h-full rounded-3xl border border-rl-border bg-rl-muted/50 p-8">
                  <p className="text-sm font-medium uppercase tracking-widest text-rl-muted-fg">The bloated-suite way</p>
                  <p className="mt-4 text-lg leading-relaxed text-rl-muted-fg">
                    Steep learning curves, complex configuration, costly per-user licences and separate bills for chat,
                    whiteboards and ticketing.
                  </p>
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        {/* -------------------------------------------------------- */}
        {/* FAQ                                                       */}
        {/* -------------------------------------------------------- */}
        <section id="faq" className={`scroll-mt-20 border-t border-rl-border ${SECTION}`}>
          <div className="mx-auto max-w-3xl px-4 sm:px-6">
            <SectionHeading eyebrow="FAQ" title="Questions we often hear" />
            <Reveal className="mt-12 divide-y divide-rl-border rounded-2xl border border-rl-border bg-rl-card px-6 shadow-sm">
              {LANDING_FAQS.map((faq, index) => {
                const open = openFaq === index;
                return (
                  <div key={faq.question}>
                    <h3>
                      <button
                        type="button"
                        id={`faq-trigger-${index}`}
                        aria-expanded={open}
                        aria-controls={`faq-panel-${index}`}
                        onClick={() => setOpenFaq(open ? null : index)}
                        className={`flex w-full cursor-pointer items-center justify-between gap-4 py-5 text-left text-base font-medium text-rl-fg transition-colors hover:text-rl-muted-fg ${FOCUS}`}
                      >
                        {faq.question}
                        <ChevronDown
                          className={`size-4 shrink-0 text-rl-muted-fg transition-transform duration-200 ${open ? "rotate-180" : ""}`}
                          aria-hidden="true"
                        />
                      </button>
                    </h3>
                    <div
                      id={`faq-panel-${index}`}
                      role="region"
                      aria-labelledby={`faq-trigger-${index}`}
                      className={`grid transition-[grid-template-rows] duration-200 ease-out ${open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
                    >
                      <div className="overflow-hidden">
                        <p className="pb-5 text-[0.95rem] leading-relaxed text-rl-muted-fg">{faq.answer}</p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </Reveal>
          </div>
        </section>

        {/* -------------------------------------------------------- */}
        {/* CTA banner                                                */}
        {/* -------------------------------------------------------- */}
        <section className="px-4 py-20 sm:px-6 sm:py-28">
          <Reveal className="relative mx-auto max-w-6xl overflow-hidden rounded-3xl bg-black px-6 py-16 text-center text-white ring-1 ring-white/10 sm:px-12 sm:py-24">
            <div aria-hidden="true" className="rl-bg-grid-dark pointer-events-none absolute inset-0 opacity-60" />
            <div className="relative mx-auto flex max-w-3xl flex-col items-center gap-7">
              <h2 className="text-4xl font-bold tracking-[-0.02em] sm:text-6xl">Give your team one place to work</h2>
              <p className="max-w-xl text-pretty text-base leading-relaxed text-zinc-400 sm:text-lg">
                Create your workspace in about two minutes. No credit card needed. Every Pro feature is yours for 14 days.
              </p>
              <div className="flex flex-col items-center gap-3 sm:flex-row">
                <Link href="/signup" className={`${BTN_BASE} group h-12 rounded-full bg-white px-7 text-base text-zinc-950 hover:bg-zinc-200`}>
                  Start 14-day free trial
                  <ArrowRight aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
                <a
                  href={PARENT_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`${BTN_BASE} h-12 rounded-full border border-white/15 px-7 text-base text-white hover:bg-white/10`}
                >
                  Visit Rasim Labs
                  <ArrowUpRight aria-hidden="true" />
                </a>
              </div>
            </div>
          </Reveal>
        </section>
      </main>

      {/* ---------------------------------------------------------- */}
      {/* Footer                                                      */}
      {/* ---------------------------------------------------------- */}
      <footer className="border-t border-rl-border bg-rl-bg">
        <div className={`${CONTAINER} grid gap-10 py-14 md:grid-cols-2 lg:grid-cols-4`}>
          <div className="space-y-4">
            <LogoMark size="sm" />
            <p className="max-w-xs text-sm leading-relaxed text-rl-muted-fg">
              Task and project management for small and medium businesses. An initiative by Rasim Labs.
            </p>
            <ul className="flex flex-wrap gap-2">
              {SOCIAL_LINKS.map((social) => (
                <li key={social.name}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`inline-flex rounded-full border border-rl-border px-3 py-1 text-[0.8125rem] font-medium text-rl-muted-fg transition-colors hover:bg-rl-muted hover:text-rl-fg ${FOCUS}`}
                  >
                    {social.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <nav aria-label="Product">
            <h2 className="text-sm font-semibold text-rl-fg">Product</h2>
            <ul className="mt-4 space-y-3">
              <li><a href="#features" className={LINK}>Features</a></li>
              <li><a href="#copilot" className={LINK}>TasksOS Copilot</a></li>
              <li><a href="#workspace-updates" className={LINK}>Activity feed</a></li>
              <li><a href="#pricing" className={LINK}>Pricing</a></li>
              <li><a href="#compare" className={LINK}>Compare</a></li>
              <li><a href={SAATHI_URL} target="_blank" rel="noopener noreferrer" className={LINK}>Saathi</a></li>
            </ul>
          </nav>

          <nav aria-label="Account">
            <h2 className="text-sm font-semibold text-rl-fg">Account</h2>
            <ul className="mt-4 space-y-3">
              <li><Link href="/login" className={LINK}>Sign in</Link></li>
              <li><Link href="/signup" className={LINK}>Create account</Link></li>
              <li><Link href="/support" className={LINK}>Support desk</Link></li>
              <li><Link href="/contact" className={LINK}>Contact us</Link></li>
            </ul>
          </nav>

          <div>
            <h2 className="text-sm font-semibold text-rl-fg">Contact</h2>
            <ul className="mt-4 space-y-3">
              <li>
                <a href="mailto:hello@anshapps.com" className={`${LINK} inline-flex items-center gap-2`}>
                  <Mail className="size-4" aria-hidden="true" />
                  hello@anshapps.com
                </a>
              </li>
              <li>
                <a href={`tel:${CONTACT_PHONE}`} className={`${LINK} inline-flex items-center gap-2 font-mono`}>
                  <Phone className="size-4" aria-hidden="true" />
                  {CONTACT_PHONE}
                </a>
              </li>
              <li className="text-sm text-rl-muted-fg">Proudly Indian</li>
            </ul>
            <div className="mt-6">
              <p className="text-sm font-semibold text-rl-fg">Theme</p>
              <div role="radiogroup" aria-label="Theme" className="mt-3 inline-flex rounded-lg border border-rl-border bg-rl-bg p-1">
                {([
                  { id: "light", label: "Light", Icon: Sun },
                  { id: "system", label: "System", Icon: Monitor },
                  { id: "dark", label: "Dark", Icon: Moon },
                ] as const).map(({ id, label, Icon }) => {
                  const active = mounted && theme === id;
                  return (
                    <button
                      key={id}
                      type="button"
                      role="radio"
                      aria-checked={active}
                      aria-label={`${label} theme`}
                      title={`${label} theme`}
                      onClick={() => setTheme(id)}
                      className={`inline-flex size-8 cursor-pointer items-center justify-center rounded-md transition-colors ${FOCUS} ${
                        active ? "bg-rl-primary text-rl-primary-fg" : "text-rl-muted-fg hover:text-rl-fg"
                      }`}
                    >
                      <Icon className="size-4" aria-hidden="true" />
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-rl-border">
          <div className={`${CONTAINER} flex flex-col gap-2 py-6 text-sm text-rl-muted-fg sm:flex-row sm:items-center sm:justify-between`}>
            <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:gap-4"><p>&copy; {new Date().getFullYear()} {BRAND_WORDMARK}. All rights reserved.</p><RasimLabsCredit className="px-0 py-0 hover:bg-transparent" /></div>
            <nav aria-label="Legal" className="flex flex-wrap gap-x-5 gap-y-2">
              <Link href="/privacy" className={LINK}>Privacy Policy</Link>
              <Link href="/terms" className={LINK}>Terms of Service</Link>
            </nav>
          </div>
        </div>

      </footer>
    </div>
  );
}
