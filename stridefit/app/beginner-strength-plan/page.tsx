import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ArticleByline from "@/components/ArticleByline";
import PrintButton from "@/components/PrintButton";

export const metadata: Metadata = {
  title: "Beginner Strength Plan: 6 Weeks, 3 Days a Week (Full-Body A/B)",
  description:
    "A 6-week beginner strength plan built on two alternating full-body workouts. Three sessions a week, dumbbells or bodyweight, no experience needed.",
  alternates: {
    canonical: "/beginner-strength-plan",
  },
};

const weeks = [
  {
    title: "Week 1 — Learn the moves",
    sessions: [
      "Mon (A): Goblet squats 2 × 10 · Push-ups 2 × 8 · Bent-over rows 2 × 10 · Glute bridges 2 × 12 · Dead bugs 2 × 8",
      "Wed (B): Romanian deadlifts 2 × 10 · Overhead press 2 × 8 · Reverse lunges 2 × 8 · Plank 2 × 30 sec · Calf raises 2 × 15",
      "Fri (A): Goblet squats 2 × 10 · Push-ups 2 × 8 · Bent-over rows 2 × 10 · Glute bridges 2 × 12 · Dead bugs 2 × 8",
    ],
  },
  {
    title: "Week 2 — Same moves, one more set",
    sessions: [
      "Mon (B): Romanian deadlifts 3 × 10 · Overhead press 3 × 8 · Reverse lunges 3 × 8 · Plank 3 × 30 sec · Calf raises 3 × 15",
      "Wed (A): Goblet squats 3 × 10 · Push-ups 3 × 8 · Bent-over rows 3 × 10 · Glute bridges 3 × 12 · Dead bugs 3 × 8",
      "Fri (B): Romanian deadlifts 3 × 10 · Overhead press 3 × 8 · Reverse lunges 3 × 8 · Plank 3 × 30 sec · Calf raises 3 × 15",
    ],
  },
  {
    title: "Week 3 — The full standard workout",
    sessions: [
      "Mon (A): Goblet squats 3 × 12 · Push-ups 3 × 12 · Bent-over rows 3 × 12 · Glute bridges 3 × 15 · Dead bugs 3 × 10",
      "Wed (B): Romanian deadlifts 3 × 12 · Overhead press 3 × 10 · Reverse lunges 3 × 10 · Plank 3 × 45 sec · Calf raises 3 × 20",
      "Fri (A): Goblet squats 3 × 12 · Push-ups 3 × 12 · Bent-over rows 3 × 12 · Glute bridges 3 × 15 · Dead bugs 3 × 10",
    ],
  },
  {
    title: "Week 4 — Consolidation week (slightly easier — this is on purpose)",
    sessions: [
      "Mon (B): Romanian deadlifts 2 × 12 · Overhead press 2 × 10 · Reverse lunges 2 × 10 · Plank 2 × 45 sec · Calf raises 2 × 20",
      "Wed (A): Goblet squats 2 × 12 · Push-ups 2 × 12 · Bent-over rows 2 × 12 · Glute bridges 2 × 15 · Dead bugs 2 × 10",
      "Fri (B): Romanian deadlifts 2 × 12 · Overhead press 2 × 10 · Reverse lunges 2 × 10 · Plank 2 × 45 sec · Calf raises 2 × 20",
    ],
  },
  {
    title: "Week 5 — Add a little",
    sessions: [
      "Mon (A): Goblet squats 3 × 14 · Push-ups 3 × 12 · Bent-over rows 3 × 14 · Glute bridges 3 × 18 · Dead bugs 3 × 12",
      "Wed (B): Romanian deadlifts 3 × 14 · Overhead press 3 × 12 · Reverse lunges 3 × 12 · Plank 3 × 50 sec · Calf raises 3 × 22",
      "Fri (A): Goblet squats 3 × 14 · Push-ups 3 × 12 · Bent-over rows 3 × 14 · Glute bridges 3 × 18 · Dead bugs 3 × 12",
    ],
  },
  {
    title: "Week 6 — Your strongest week",
    sessions: [
      "Mon (B): Romanian deadlifts 4 × 12 · Overhead press 3 × 12 · Reverse lunges 3 × 12 · Plank 3 × 60 sec · Calf raises 3 × 25",
      "Wed (A): Goblet squats 4 × 12 · Push-ups 3 × 14 · Bent-over rows 4 × 12 · Glute bridges 3 × 20 · Dead bugs 3 × 12",
      "Fri (B): Romanian deadlifts 4 × 12 · Overhead press 3 × 12 · Reverse lunges 3 × 12 · Plank 3 × 60 sec · Calf raises 3 × 25",
    ],
  },
];

const faqs = [
  {
    q: "What weights should I start with?",
    a: "Lighter than you think. Pick a weight where the last two reps of a set feel challenging but your form stays clean. For most beginners that's 5–15 lb dumbbells for upper-body moves and 10–25 lb for squats and deadlifts — and bodyweight alone is a fine place to start for the first week or two.",
  },
  {
    q: "I don't have dumbbells. Can I still do this plan?",
    a: "Yes. Every move has a bodyweight version: squats without the goblet hold, push-ups as they are, rows swapped for a backpack row or a second set of glute bridges. If no equipment at all is the point, our Bodyweight at Home Plan is built for exactly that.",
  },
  {
    q: "Can I repeat a week?",
    a: "Absolutely — repeating a week is always better than struggling through the next one. The plan works if you finish it in eight weeks instead of six.",
  },
  {
    q: "Should I be sore after every workout?",
    a: "No. Some soreness in the first week or two is normal, especially a day or two after. After that, most sessions should leave you feeling worked, not wrecked. Soreness is not the scoreboard — showing up and adding a little over time is.",
  },
  {
    q: "What if I miss a session?",
    a: "Just do the next one in the rotation. Never stack two strength sessions into one day to catch up, and don't restart the week — the A/B pattern picks up right where you left off.",
  },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "Beginner Strength Plan: 6 Weeks, 3 Days a Week (Full-Body A/B)",
  description:
    "A 6-week beginner strength plan built on two alternating full-body workouts. Three sessions a week, dumbbells or bodyweight, no experience needed.",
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
    "@id": "https://www.stridefitapp.com/beginner-strength-plan",
  },
};

export default function BeginnerStrengthPlanPage() {
  return (
    <div className="min-h-screen bg-cream">
      <Navbar />
      <main className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <p className="eyebrow">Strength · Beginner Strength Plan</p>
        <h1 className="mt-2 font-display text-5xl uppercase leading-[0.95] tracking-wide text-ink sm:text-6xl">
          Beginner Strength Plan: 6 Weeks, 3 Days a Week
        </h1>
        <ArticleByline published="Dec 3, 2026" readMinutes={8} />
        <p className="mt-4 text-lg leading-relaxed text-muted">
          Six weeks from now, you can be noticeably stronger — not by living
          in a gym, and not by learning forty exercises, but by doing ten
          basic moves, three days a week, and adding a little at a time.
        </p>
        <p className="mt-4 leading-relaxed text-muted">
          This plan is built on the two full-body workouts that live inside
          Stride — Full-Body Strength A and Full-Body Strength B — so every
          session here is a template you can pull up and log in the app. If
          you&apos;re brand new to lifting, our{" "}
          <Link
            href="/strength-training-for-beginners"
            className="font-semibold text-brand-600 hover:underline"
          >
            strength training for beginners guide
          </Link>{" "}
          covers the same moves with form cues first; this page is the plan
          itself, week by week.
        </p>

        {/* Table of contents */}
        <nav aria-label="On this page" className="no-print mt-8 rounded-2xl bg-sand p-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="font-display text-xl uppercase tracking-wide text-ink">On this page</p>
            <PrintButton />
          </div>
          <ul className="mt-3 grid gap-1.5 text-sm sm:grid-cols-2">
            <li><a href="#how-it-works" className="font-semibold text-brand-700 hover:underline">How the plan works</a></li>
            <li><a href="#schedule" className="font-semibold text-brand-700 hover:underline">The 6-week schedule</a></li>
            {weeks.map((w, i) => (
              <li key={w.title}>
                <a href={`#week-${i + 1}`} className="text-muted hover:text-brand-700 hover:underline">
                  Week {i + 1} — {w.title.split("—")[1]?.trim()}
                </a>
              </li>
            ))}
            <li><a href="#weights" className="font-semibold text-brand-700 hover:underline">Picking your weights</a></li>
            <li><a href="#whats-next" className="font-semibold text-brand-700 hover:underline">After week 6: what&apos;s next</a></li>
            <li><a href="#faq" className="font-semibold text-brand-700 hover:underline">Frequently asked questions</a></li>
          </ul>
        </nav>

        <section id="how-it-works" className="mt-10 scroll-mt-24">
          <h2 className="font-display text-4xl uppercase tracking-wide text-ink">
            How the plan works
          </h2>
          <ul className="mt-4 space-y-3">
            <li className="rounded-2xl bg-sand p-4 text-slate-700">
              <strong className="text-ink">Two workouts, alternated.</strong>{" "}
              Workout A and Workout B each train your whole body — squat,
              push, row, hinge, and core across the pair. You simply alternate
              them: A, B, A one week; B, A, B the next. Nothing to memorize
              beyond whose turn it is.
            </li>
            <li className="rounded-2xl bg-sand p-4 text-slate-700">
              <strong className="text-ink">Three sessions a week.</strong>{" "}
              Monday, Wednesday, Friday is the classic layout, but any three
              non-consecutive days work. Your muscles get stronger on the
              days between sessions, not during them — rest days are part of
              the plan.
            </li>
            <li className="rounded-2xl bg-sand p-4 text-slate-700">
              <strong className="text-ink">
                Every session has the same shape:
              </strong>{" "}
              a couple of minutes of easy movement to warm up, the five moves
              listed for that day, done in order. Rest 60–90 seconds between
              sets. Form first — weight second.
            </li>
            <li className="rounded-2xl bg-sand p-4 text-slate-700">
              <strong className="text-ink">Progression is small and planned.</strong>{" "}
              Week 1 is about learning the moves at low volume. Sets and reps
              climb a little each week, week 4 deliberately backs off, and
              weeks 5–6 build to your strongest week. You never need to guess
              what &ldquo;harder&rdquo; means — it&apos;s written into the
              schedule.
            </li>
            <li className="rounded-2xl bg-sand p-4 text-slate-700">
              <strong className="text-ink">The last-two-reps rule.</strong>{" "}
              The final two reps of a set should feel genuinely challenging
              while your form stays clean. If you could have done ten more,
              the weight is too light. If your form breaks down halfway
              through, it&apos;s too heavy. That rule picks your weights
              better than any chart.
            </li>
          </ul>
        </section>

        <section id="schedule" className="mt-10 scroll-mt-24">
          <h2 className="font-display text-4xl uppercase tracking-wide text-ink">
            The 6-week schedule
          </h2>
          <p className="mt-3 leading-relaxed text-muted">
            Each session lists the moves in order, as sets × reps (the plank
            is sets × seconds). Tap a week to expand it.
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
            Total time per session is about 30–40 minutes. The week 3 numbers
            are the standard sets and reps for these workouts in Stride&apos;s
            exercise library — by then you&apos;ve earned them, one small
            step at a time.
          </p>
        </section>

        <section id="weights" className="mt-10 scroll-mt-24">
          <h2 className="font-display text-4xl uppercase tracking-wide text-ink">
            Picking your weights
          </h2>
          <ul className="mt-4 space-y-3">
            <li className="rounded-2xl bg-sand p-4 text-slate-700">
              <strong className="text-ink">Start lighter than you think.</strong>{" "}
              Week 1 is for learning positions, not testing limits. A weight
              that feels almost too easy in week 1 is the right weight —
              there are five more weeks to add.
            </li>
            <li className="rounded-2xl bg-sand p-4 text-slate-700">
              <strong className="text-ink">One pair of dumbbells is enough.</strong>{" "}
              Adjustable dumbbells are ideal, but a single moderate pair — or
              a backpack loaded with books for rows and squats — covers this
              whole plan. Push-ups, glute bridges, dead bugs, planks, and
              calf raises need nothing at all.
            </li>
            <li className="rounded-2xl bg-sand p-4 text-slate-700">
              <strong className="text-ink">Add reps before weight.</strong>{" "}
              When a move feels easy at the listed reps, add two reps per set
              the next session. When you&apos;re past the top of the range
              with clean form, then go up in weight and drop back to the
              lower rep count.
            </li>
            <li className="rounded-2xl bg-sand p-4 text-slate-700">
              <strong className="text-ink">Soreness vs. pain.</strong>{" "}
              Muscle soreness for a day or two after the early sessions is
              normal. Sharp pain, or joint pain that changes how you move, is
              not — stop that exercise and get it checked before you train it
              again.
            </li>
          </ul>
        </section>

        <section id="whats-next" className="mt-10 scroll-mt-24">
          <h2 className="font-display text-4xl uppercase tracking-wide text-ink">
            After week 6: what&apos;s next
          </h2>
          <p className="mt-3 leading-relaxed text-muted">
            First, notice what changed — write down the weights and reps from
            your last week next to week 1. Then pick a direction:
          </p>
          <ul className="mt-3 list-disc space-y-2 pl-6 text-muted">
            <li>
              <strong className="text-slate-800">Run it again, one notch up.</strong>{" "}
              The same A/B structure works for months. Start the cycle over
              with slightly heavier weights or the harder version of a move —
              plenty of people do exactly this.
            </li>
            <li>
              <strong className="text-slate-800">Add a fourth day.</strong>{" "}
              Once three days feels routine, a short core or cardio session
              fits on a fourth day without disturbing the plan.
            </li>
            <li>
              <strong className="text-slate-800">Train for a race, too.</strong>{" "}
              Strength and running pair well. Our{" "}
              <Link
                href="/beginner-5k-training-plan"
                className="font-semibold text-brand-700 hover:underline"
              >
                8-week beginner 5K plan
              </Link>{" "}
              runs three days a week as well — put the runs on the days
              between strength sessions.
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
          <p className="mt-3 leading-relaxed text-muted">
            Whatever you choose, keep logging it. Six weeks of entries in
            Stride turns &ldquo;I should work out more&rdquo; into a record
            you can actually look at.
          </p>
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
            Then log every session in Stride — both workouts are built in as
            templates, ready to go. Free forever.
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
