import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ArticleByline from "@/components/ArticleByline";
import PrintButton from "@/components/PrintButton";

export const metadata: Metadata = {
  title: "Bodyweight at Home Plan: 4 Weeks, No Equipment",
  description:
    "A 4-week bodyweight plan you can do at home with no equipment. Five basic moves, three sessions a week, about 25 minutes — built for beginners.",
  alternates: {
    canonical: "/bodyweight-at-home-plan",
  },
};

const weeks = [
  {
    title: "Week 1 — Learn the moves",
    sessions: [
      "Day 1: Squats 2 × 10 · Knee push-ups 2 × 8 · Glute bridges 2 × 12 · Bird dogs 2 × 8 · Wall sit 2 × 30 sec",
      "Day 2: Squats 2 × 10 · Knee push-ups 2 × 8 · Glute bridges 2 × 12 · Bird dogs 2 × 8 · Wall sit 2 × 30 sec",
      "Day 3: Squats 2 × 10 · Knee push-ups 2 × 8 · Glute bridges 2 × 12 · Bird dogs 2 × 8 · Wall sit 2 × 30 sec",
    ],
  },
  {
    title: "Week 2 — The full workout",
    sessions: [
      "Day 1: Squats 3 × 15 · Knee push-ups 3 × 12 · Glute bridges 3 × 15 · Bird dogs 3 × 10 · Wall sit 3 × 45 sec",
      "Day 2: Squats 3 × 15 · Knee push-ups 3 × 12 · Glute bridges 3 × 15 · Bird dogs 3 × 10 · Wall sit 3 × 45 sec",
      "Day 3: Squats 3 × 15 · Knee push-ups 3 × 12 · Glute bridges 3 × 15 · Bird dogs 3 × 10 · Wall sit 3 × 45 sec",
    ],
  },
  {
    title: "Week 3 — A little more of everything",
    sessions: [
      "Day 1: Squats 3 × 18 · Knee push-ups 3 × 14 · Glute bridges 3 × 18 · Bird dogs 3 × 12 · Wall sit 3 × 55 sec",
      "Day 2: Squats 3 × 18 · Knee push-ups 3 × 14 · Glute bridges 3 × 18 · Bird dogs 3 × 12 · Wall sit 3 × 55 sec",
      "Day 3: Squats 3 × 18 · Knee push-ups 3 × 14 · Glute bridges 3 × 18 · Bird dogs 3 × 12 · Wall sit 3 × 55 sec",
    ],
  },
  {
    title: "Week 4 — Your strongest week",
    sessions: [
      "Day 1: Squats 4 × 15 · Knee push-ups 3 × 15 · Glute bridges 4 × 15 · Bird dogs 3 × 12 · Wall sit 3 × 60 sec",
      "Day 2: Squats 4 × 15 · Knee push-ups 3 × 15 · Glute bridges 4 × 15 · Bird dogs 3 × 12 · Wall sit 3 × 60 sec",
      "Day 3: Squats 4 × 15 · Knee push-ups 3 × 15 · Glute bridges 4 × 15 · Bird dogs 3 × 12 · Wall sit 3 × 60 sec",
    ],
  },
];

const faqs = [
  {
    q: "Do I really need zero equipment?",
    a: "Zero. A bit of floor space, a wall for the wall sit, and a chair nearby if you want something to hold for balance on the squats. That's the whole list.",
  },
  {
    q: "Knee push-ups feel too easy — or too hard. Now what?",
    a: "Too easy: slow them down (three seconds down, three seconds up), or try one set of full push-ups and finish the set from your knees. Too hard: do them against a wall or a sturdy countertop instead. The right version is the one where the last two reps are challenging with clean form.",
  },
  {
    q: "Can I do this every day?",
    a: "Three days a week is the plan — your muscles get stronger on the days between sessions. On the off days, walking is the perfect partner for this plan. If you want a fourth active day, make it a walk, not a fourth workout.",
  },
  {
    q: "Can I repeat a week?",
    a: "Yes — repeating a week is always better than struggling through the next one. The plan works if it takes you five or six weeks instead of four.",
  },
  {
    q: "Will bodyweight training actually make me stronger?",
    a: "For a beginner, yes — your muscles respond to challenge, not to where the challenge comes from. These five moves cover your legs, chest, glutes, and core, and the progression keeps the challenge growing for the full four weeks.",
  },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "Bodyweight at Home Plan: 4 Weeks, No Equipment",
  description:
    "A 4-week bodyweight plan you can do at home with no equipment. Five basic moves, three sessions a week, about 25 minutes — built for beginners.",
  author: {
    "@type": "Organization",
    name: "Stride",
    url: "https://www.stridefitapp.com",
  },
  publisher: {
    "@type": "Organization",
    name: "Stride",
    url: "https://www.stridefitapp.com",
  },
  mainEntityOfPage: {
    "@type": "WebPage",
    "@id": "https://www.stridefitapp.com/bodyweight-at-home-plan",
  },
};

export default function BodyweightAtHomePlanPage() {
  return (
    <div className="min-h-screen bg-cream">
      <Navbar />
      <main className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <p className="eyebrow">Strength · Bodyweight Plan</p>
        <h1 className="mt-2 font-display text-5xl uppercase leading-[0.95] tracking-wide text-ink sm:text-6xl">
          Bodyweight at Home Plan: 4 Weeks, No Equipment
        </h1>
        <ArticleByline published="Dec 3, 2026" readMinutes={7} />
        <p className="mt-4 text-lg leading-relaxed text-muted">
          Four weeks from now, you can be stronger and moving better — with
          no gym, no dumbbells, and nothing to buy. Just five basic moves,
          three short sessions a week, in whatever room you have.
        </p>
        <p className="mt-4 leading-relaxed text-muted">
          The workout at the heart of this plan is Stride&apos;s Bodyweight
          Beginner template, and our{" "}
          <Link
            href="/beginner-bodyweight-workout"
            className="font-semibold text-brand-600 hover:underline"
          >
            beginner bodyweight workout guide
          </Link>{" "}
          walks through each move in detail. This page is the plan itself:
          what to do each week, and how it builds.
        </p>

        {/* Table of contents */}
        <nav aria-label="On this page" className="no-print mt-8 rounded-2xl bg-sand p-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="font-display text-xl uppercase tracking-wide text-ink">On this page</p>
            <PrintButton />
          </div>
          <ul className="mt-3 grid gap-1.5 text-sm sm:grid-cols-2">
            <li><a href="#how-it-works" className="font-semibold text-brand-700 hover:underline">How the plan works</a></li>
            <li><a href="#schedule" className="font-semibold text-brand-700 hover:underline">The 4-week schedule</a></li>
            {weeks.map((w, i) => (
              <li key={w.title}>
                <a href={`#week-${i + 1}`} className="text-muted hover:text-brand-700 hover:underline">
                  Week {i + 1} — {w.title.split("—")[1]?.trim()}
                </a>
              </li>
            ))}
            <li><a href="#form" className="font-semibold text-brand-700 hover:underline">Form notes for the five moves</a></li>
            <li><a href="#whats-next" className="font-semibold text-brand-700 hover:underline">After week 4: what&apos;s next</a></li>
            <li><a href="#faq" className="font-semibold text-brand-700 hover:underline">Frequently asked questions</a></li>
          </ul>
        </nav>

        <section id="how-it-works" className="mt-10 scroll-mt-24">
          <h2 className="font-display text-4xl uppercase tracking-wide text-ink">
            How the plan works
          </h2>
          <ul className="mt-4 space-y-3">
            <li className="rounded-2xl bg-sand p-4 text-slate-700">
              <strong className="text-ink">One workout, three days a week.</strong>{" "}
              The same five moves every session — squats, knee push-ups,
              glute bridges, bird dogs, and a wall sit. Repetition is the
              point: you get better at the moves quickly, and what changes
              across the month is how much of each you do.
            </li>
            <li className="rounded-2xl bg-sand p-4 text-slate-700">
              <strong className="text-ink">Any three non-consecutive days.</strong>{" "}
              Monday, Wednesday, Friday is the usual pattern, but the plan
              doesn&apos;t care which days — only that a rest day sits
              between sessions. That&apos;s when the getting-stronger part
              happens.
            </li>
            <li className="rounded-2xl bg-sand p-4 text-slate-700">
              <strong className="text-ink">
                Every session has the same shape:
              </strong>{" "}
              march in place for a minute, then 5 slow squats and 5 wall
              push-ups to warm up. Then the five moves in order, resting
              60–90 seconds between sets. About 25 minutes, start to finish.
            </li>
            <li className="rounded-2xl bg-sand p-4 text-slate-700">
              <strong className="text-ink">The progression is written in.</strong>{" "}
              Week 1 is shorter on purpose — you&apos;re learning positions.
              Week 2 is the full standard workout. Weeks 3 and 4 add reps,
              seconds, and finally a fourth set on the two biggest moves. No
              guessing what &ldquo;harder&rdquo; means this week.
            </li>
            <li className="rounded-2xl bg-sand p-4 text-slate-700">
              <strong className="text-ink">The last-two-reps rule.</strong>{" "}
              The final two reps of a set should feel genuinely challenging
              while your form stays clean. If a move feels easy all the way
              through, slow it down before you add more of it — tempo is a
              free progression that needs no equipment either.
            </li>
          </ul>
        </section>

        <section id="schedule" className="mt-10 scroll-mt-24">
          <h2 className="font-display text-4xl uppercase tracking-wide text-ink">
            The 4-week schedule
          </h2>
          <p className="mt-3 leading-relaxed text-muted">
            Each session lists the moves in order, as sets × reps (the wall
            sit is sets × seconds). The three days each week are identical —
            what changes is the week. Tap a week to expand it.
          </p>
          <div className="mt-4 space-y-4">
            {weeks.map((w, i) => (
              <details
                key={w.title}
                id={`week-${i + 1}`}
                open={i === 0}
                className="group scroll-mt-24 rounded-2xl bg-sand p-5"
              >
                <summary className="cursor-pointer list-none font-display text-2xl uppercase tracking-wide text-ink">
                  <span className="flex items-center justify-between gap-3">
                    {w.title}
                    <span className="text-sm font-sans font-bold normal-case tracking-normal text-brand-700 group-open:hidden">
                      Expand +
                    </span>
                    <span className="hidden text-sm font-sans font-bold normal-case tracking-normal text-brand-700 group-open:inline">
                      Collapse −
                    </span>
                  </span>
                </summary>
                <ul className="mt-2 space-y-1 text-slate-700">
                  {w.sessions.map((s) => (
                    <li key={s}>• {s}</li>
                  ))}
                </ul>
              </details>
            ))}
          </div>
          <p className="mt-4 leading-relaxed text-muted">
            Week 2&apos;s numbers are the standard sets and reps for this
            workout in Stride&apos;s exercise library. If week 2 still feels
            like plenty in week 3, stay there another week — the schedule
            serves you, not the other way around.
          </p>
        </section>

        <section id="form" className="mt-10 scroll-mt-24">
          <h2 className="font-display text-4xl uppercase tracking-wide text-ink">
            Form notes for the five moves
          </h2>
          <ul className="mt-4 space-y-3">
            <li className="rounded-2xl bg-sand p-4 text-slate-700">
              <strong className="text-ink">Squats.</strong> Feet about
              shoulder-width, sit back like you&apos;re aiming for a chair
              behind you, chest tall. A real chair is a good target for the
              first week — tap it, then stand.
            </li>
            <li className="rounded-2xl bg-sand p-4 text-slate-700">
              <strong className="text-ink">Knee push-ups.</strong> One
              straight line from your knees to your head. Lower with control,
              elbows at roughly 45 degrees — not flared straight out.
            </li>
            <li className="rounded-2xl bg-sand p-4 text-slate-700">
              <strong className="text-ink">Glute bridges.</strong> Heels
              close enough to touch with your fingertips. Push through your
              heels, squeeze at the top for a second, lower slowly.
            </li>
            <li className="rounded-2xl bg-sand p-4 text-slate-700">
              <strong className="text-ink">Bird dogs.</strong> On all fours,
              reach one arm and the opposite leg out long without your hips
              rocking side to side. Slow beats far — this one is about
              control, not height.
            </li>
            <li className="rounded-2xl bg-sand p-4 text-slate-700">
              <strong className="text-ink">Wall sit.</strong> Back flat
              against the wall, knees over ankles, thighs as close to
              parallel as you can manage. Slide up a little if your knees
              complain — the angle is adjustable, the effort is the point.
            </li>
          </ul>
          <p className="mt-4 leading-relaxed text-muted">
            Every move here has a demo video and step-by-step guide in
            Stride&apos;s{" "}
            <Link
              href="/exercises"
              className="font-semibold text-brand-600 hover:underline"
            >
              exercise library
            </Link>{" "}
            — worth a look before your first session.
          </p>
        </section>

        <section id="whats-next" className="mt-10 scroll-mt-24">
          <h2 className="font-display text-4xl uppercase tracking-wide text-ink">
            After week 4: what&apos;s next
          </h2>
          <p className="mt-3 leading-relaxed text-muted">
            You&apos;ve built the habit and the base. From here, pick the
            direction that sounds most like you:
          </p>
          <ul className="mt-3 list-disc space-y-2 pl-6 text-muted">
            <li>
              <strong className="text-slate-800">Keep cycling this plan.</strong>{" "}
              Add reps, slow the tempo, graduate a move to its harder version
              (full push-ups, single-leg glute bridges). The same four weeks
              can carry you for a few months.
            </li>
            <li>
              <strong className="text-slate-800">Step up to the full strength plan.</strong>{" "}
              Our{" "}
              <Link
                href="/beginner-strength-plan"
                className="font-semibold text-brand-700 hover:underline"
              >
                Beginner Strength Plan
              </Link>{" "}
              adds dumbbell moves and a second workout to alternate — the
              natural next step when bodyweight starts feeling easy.
            </li>
            <li>
              <strong className="text-slate-800">Add walking or running days.</strong>{" "}
              Strength three days a week plus walks on the off days is a
              complete, sustainable routine. If a finish line appeals, the{" "}
              <Link
                href="/beginner-5k-training-plan"
                className="font-semibold text-brand-700 hover:underline"
              >
                8-week beginner 5K plan
              </Link>{" "}
              starts gently from walking.
            </li>
            <li>
              <strong className="text-slate-800">See every plan.</strong>{" "}
              Browse the full list on the{" "}
              <Link
                href="/training-plans"
                className="font-semibold text-brand-700 hover:underline"
              >
                training plans hub
              </Link>
              .
            </li>
          </ul>
        </section>

        <section id="faq" className="mt-10 scroll-mt-24">
          <h2 className="font-display text-4xl uppercase tracking-wide text-ink">
            Frequently asked questions
          </h2>
          <div className="mt-4 space-y-4">
            {faqs.map((f) => (
              <div key={f.q} className="rounded-2xl bg-sand p-5">
                <p className="font-bold text-ink">{f.q}</p>
                <p className="mt-2 text-sm leading-relaxed text-muted">{f.a}</p>
              </div>
            ))}
          </div>
        </section>

        <div className="mt-12 rounded-3xl bg-navy-900 p-8 text-center">
          <h2 className="font-display text-4xl uppercase tracking-wide text-white">
            Pick your three days this week
          </h2>
          <p className="mx-auto mt-2 max-w-md text-cream/70">
            Then log every session in Stride — this workout is built in as a
            template, ready to go. Free forever.
          </p>
          <Link
            href="/signup"
            className="mt-6 inline-block rounded-full bg-brand-500 px-6 py-3 font-bold text-white hover:bg-brand-600"
          >
            Create your free account
          </Link>
        </div>

        <p className="mt-10 rounded-2xl bg-sand p-4 text-xs leading-relaxed text-muted">
          <strong>Not medical advice:</strong> This article provides general
          fitness information only and is not a substitute for professional
          medical advice, diagnosis, or treatment. If you have a health
          condition, talk to a qualified professional before starting a new
          exercise program.
        </p>
      </main>
      <Footer />
    </div>
  );
}
