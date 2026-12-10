import type { Metadata } from "next";
import Link from "next/link";
import { Wordmark } from "@/components/Wordmark";
import { FilmStrip } from "@/components/landing/FilmStrip";
import { LAUNCH_OFFER, PLANS, SAVINGS_EXAMPLE } from "@/lib/pricing";

// Signed-in people never see this page: the proxy sends them to /roster.

export const metadata: Metadata = {
  title: "streamroll. Stream on a budget, roll with it.",
  description:
    "Keep one paid streaming service at a time. streamroll. plans your monthly rotation, matches it to your watchlist and reminds you before it's time to switch.",
};

const STEPS = [
  {
    title: "Pick your services",
    body: "Tick the ones you use. Netflix, Stan, Binge, Disney+, Prime Video and the rest are ready to go, and you can add your own.",
  },
  {
    title: "Plan your roll",
    body: "Pop one paid service into each month. Shuffle it around whenever you change your mind.",
  },
  {
    title: "Paste your watchlist",
    body: "Drop in the messy list from your Notes app. streamroll. tidies it up and works out where each show lives.",
  },
  {
    title: "Get the nudge",
    body: "Before the month turns over, you'll see what's left to watch and a link straight to the page where you cancel.",
  },
] as const;

const FREE_SERVICES = [
  "ABC iview",
  "SBS On Demand",
  "10 Play",
  "7plus",
  "9Now",
] as const;

const FAQS = [
  {
    q: "Does streamroll. cancel my subscriptions for me?",
    a: "No. We never ask for your streaming passwords or bank details. We tell you when it's time to switch and link you to the service's own account page, so you stay in charge of every cancel and every sign-up.",
  },
  {
    q: "Which services does it cover?",
    a: "Netflix, Stan, Disney+, Prime Video, Apple TV+, HBO Max, Binge and Paramount+, plus the free ones like ABC iview, SBS On Demand, 10 Play, 7plus and 9Now. If yours isn't there, you can add it.",
  },
  {
    q: "Is there an app?",
    a: "streamroll. runs in your phone's browser and you can add it to your home screen, where it works just like an app. It isn't in the App Store yet.",
  },
] as const;

function money(n: number) {
  return `$${n.toLocaleString("en-AU")}`;
}

function PrimaryCta({ children }: { children: React.ReactNode }) {
  return (
    <Link
      href="/login"
      className="inline-flex items-center justify-center rounded-md bg-signal px-6 py-3 text-base font-semibold text-ground"
    >
      {children}
    </Link>
  );
}

function SectionHeading({
  eyebrow,
  children,
}: {
  eyebrow: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-2">
      <p className="data text-xs text-static">{eyebrow}</p>
      <h2 className="font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
        {children}
      </h2>
    </div>
  );
}

export default function Landing() {
  const allYear = SAVINGS_EXAMPLE.services * SAVINGS_EXAMPLE.monthlyEach * 12;
  const oneAtATime = SAVINGS_EXAMPLE.monthlyEach * 12;
  const saved = allYear - oneAtATime;

  return (
    <div className="flex flex-col">
      <header className="mx-auto flex w-full max-w-5xl items-center justify-between px-6 py-5">
        <Wordmark />
        <nav className="flex items-center gap-5 text-sm">
          <Link href="/login" className="text-static hover:text-paper">
            Sign in
          </Link>
          <Link
            href="/login"
            className="rounded-md border border-line px-3 py-2 font-medium text-paper hover:border-signal"
          >
            Start free
          </Link>
        </nav>
      </header>

      <main className="flex flex-col gap-24 pb-24">
        {/* Hero */}
        <section className="mx-auto flex w-full max-w-5xl flex-col gap-10 px-6 pt-10 sm:pt-16">
          <div className="flex max-w-2xl flex-col gap-6">
            <p className="data text-xs text-signal">You&apos;re on a roll</p>
            <h1
              className="font-display text-5xl font-extrabold leading-[1.02] tracking-tight sm:text-6xl"
              style={{ fontVariationSettings: "'wdth' 112" }}
            >
              Stream on a budget. Roll with it.
            </h1>
            <p className="text-lg text-static">
              Most of us pay for more streaming services than we can watch in
              a month. streamroll. plans which one to keep each month, matches
              it to your watchlist, and gives you a nudge before it&apos;s
              time to switch.
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <PrimaryCta>Start free</PrimaryCta>
              <a href="#how" className="text-sm text-paper underline">
                See how it works
              </a>
            </div>
            <p className="text-sm text-static">{LAUNCH_OFFER.headline}.</p>
          </div>
        </section>

        <section className="flex flex-col gap-4">
          <FilmStrip />
          <p className="mx-auto w-full max-w-5xl px-6 text-sm text-static">
            Your year on a roll. One paid service a month, lined up against
            the shows you actually want to watch.
          </p>
        </section>

        {/* Savings */}
        <section className="mx-auto flex w-full max-w-5xl flex-col gap-10 px-6">
          <SectionHeading eyebrow="Mainstream savings">
            Same shows. A fraction of the bills.
          </SectionHeading>
          <dl className="grid gap-4 sm:grid-cols-3">
            <div className="rounded-md border border-line bg-standby p-5">
              <dt className="text-sm text-static">
                Paying for {SAVINGS_EXAMPLE.services} services all year
              </dt>
              <dd className="data mt-2 text-3xl text-paper">
                {money(allYear)}
              </dd>
            </div>
            <div className="rounded-md border border-line bg-standby p-5">
              <dt className="text-sm text-static">
                Rolling through them one at a time
              </dt>
              <dd className="data mt-2 text-3xl text-paper">
                {money(oneAtATime)}
              </dd>
            </div>
            <div className="rounded-md border border-signal bg-standby p-5">
              <dt className="text-sm text-static">Back in your pocket</dt>
              <dd className="data mt-2 text-3xl text-signal">
                {money(saved)}
              </dd>
            </div>
          </dl>
          <p className="text-xs text-static">
            Example only, based on {SAVINGS_EXAMPLE.services} services at
            around {money(SAVINGS_EXAMPLE.monthlyEach)} a month each. Your
            prices and plans will vary.
          </p>
        </section>

        {/* How it works */}
        <section
          id="how"
          className="mx-auto flex w-full max-w-5xl scroll-mt-8 flex-col gap-10 px-6"
        >
          <SectionHeading eyebrow="How it works">
            Stream smarter, in four steps.
          </SectionHeading>
          <ol className="grid gap-4 sm:grid-cols-2">
            {STEPS.map((step, i) => (
              <li
                key={step.title}
                className="flex flex-col gap-2 rounded-md border border-line bg-standby p-5"
              >
                <span className="data text-xs text-signal">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="font-display text-xl font-bold tracking-tight">
                  {step.title}
                </h3>
                <p className="text-sm text-static">{step.body}</p>
              </li>
            ))}
          </ol>
        </section>

        {/* Free services and trust */}
        <section className="mx-auto grid w-full max-w-5xl gap-4 px-6 sm:grid-cols-2">
          <div className="flex flex-col gap-3 rounded-md border border-line p-6">
            <h3 className="font-display text-2xl font-bold tracking-tight">
              Free is free.
            </h3>
            <p className="text-sm text-static">
              The free services never take up a month on your roll. We flag
              shows you can watch right now for nothing, so you never pay for
              something that&apos;s already free.
            </p>
            <ul className="flex flex-wrap gap-2 pt-1">
              {FREE_SERVICES.map((s) => (
                <li
                  key={s}
                  className="rounded-full border border-line px-3 py-1 text-xs text-paper"
                >
                  {s}
                </li>
              ))}
            </ul>
          </div>
          <div className="flex flex-col gap-3 rounded-md border border-line p-6">
            <h3 className="font-display text-2xl font-bold tracking-tight">
              We never touch your money.
            </h3>
            <p className="text-sm text-static">
              No bank logins, no streaming passwords, no cancelling on your
              behalf. streamroll. just tells you what to do and when. You stay
              in charge of every subscription.
            </p>
          </div>
        </section>

        {/* Pricing */}
        <section
          id="pricing"
          className="mx-auto flex w-full max-w-5xl scroll-mt-8 flex-col gap-10 px-6"
        >
          <SectionHeading eyebrow="Pricing">
            Start free. Go unlimited when you&apos;re ready.
          </SectionHeading>

          <div className="rounded-md border border-signal bg-standby p-5">
            <p className="font-display text-lg font-bold tracking-tight text-signal">
              {LAUNCH_OFFER.headline}
            </p>
            <p className="mt-1 text-sm text-static">{LAUNCH_OFFER.detail}</p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {[PLANS.free, PLANS.plus].map((plan) => (
              <div
                key={plan.name}
                className="flex flex-col gap-4 rounded-md border border-line bg-standby p-6"
              >
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="font-display text-2xl font-bold tracking-tight">
                    {plan.name}
                  </h3>
                  <p>
                    <span className="data text-2xl text-paper">
                      {plan.price}
                    </span>
                    {plan.period && (
                      <span className="ml-1 text-sm text-static">
                        {plan.period}
                      </span>
                    )}
                  </p>
                </div>
                <p className="text-sm text-static">{plan.blurb}</p>
                <ul className="flex flex-col gap-2 text-sm">
                  {plan.features.map((f) => (
                    <li key={f} className="flex gap-2">
                      <span className="text-signal" aria-hidden>
                        ✓
                      </span>
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* FAQ */}
        <section className="mx-auto flex w-full max-w-5xl flex-col gap-8 px-6">
          <SectionHeading eyebrow="Questions">Good to know.</SectionHeading>
          <div className="flex flex-col divide-y divide-line border-y border-line">
            {FAQS.map((item) => (
              <details key={item.q} className="group py-4">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-medium">
                  {item.q}
                  <span
                    className="text-static transition-transform group-open:rotate-45"
                    aria-hidden
                  >
                    +
                  </span>
                </summary>
                <p className="mt-3 text-sm text-static">{item.a}</p>
              </details>
            ))}
          </div>
        </section>

        {/* Closing call to action */}
        <section className="mx-auto flex w-full max-w-5xl flex-col items-start gap-6 px-6">
          <h2
            className="font-display text-4xl font-extrabold tracking-tight sm:text-5xl"
            style={{ fontVariationSettings: "'wdth' 112" }}
          >
            Living the stream starts here.
          </h2>
          <PrimaryCta>Start free</PrimaryCta>
        </section>
      </main>

      <footer className="border-t border-line">
        <div className="mx-auto flex w-full max-w-5xl flex-col gap-2 px-6 py-8 text-sm text-static sm:flex-row sm:items-center sm:justify-between">
          <Wordmark />
          <p>Go with the stream.</p>
        </div>
      </footer>
    </div>
  );
}
