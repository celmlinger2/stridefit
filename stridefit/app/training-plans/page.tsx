import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Training Plans for Beginners: Strength, Bodyweight, 5K & 10K",
  description:
    "Free beginner training plans from Stride: a 6-week strength plan, a 4-week bodyweight plan you can do at home, and walk-run plans for your first 5K and 10K.",
  alternates: {
    canonical: "/training-plans",
  },
};

const plans = [
  {
    href: "/beginner-strength-plan",
    tag: "Strength · 6 weeks",
    name: "Beginner Strength Plan",
    meta: "3 days a week · Dumbbells or bodyweight · ~35 min",
    copy: "Six weeks of full-body strength training built on two alternating workouts. Squat, push, row, hinge, core — one of everything, three days a week.",
  },
  {
    href: "/bodyweight-at-home-plan",
    tag: "Bodyweight · 4 weeks",
    name: "Bodyweight at Home Plan",
    meta: "3 days a week · No equipment · ~25 min",
    copy: "Four weeks of strength training in your living room. Five basic moves, no equipment, and a simple progression that makes them a little harder each week.",
  },
  {
    href: "/beginner-5k-training-plan",
    tag: "Running · 8 weeks",
    name: "8-Week Beginner 5K Training Plan",
    meta: "3 days a week · Walk-run method · ~30–45 min",
    copy: "Go from walk-run intervals to the finish line of a 5K. Three sessions a week, built gradually, with walk breaks planned in from the start.",
  },
  {
    href: "/beginner-10k-training-plan",
    tag: "Running · 10 weeks",
    name: "10-Week Beginner 10K Training Plan",
    meta: "3 days a week · For 5K finishers · ~40–60 min",
    copy: "Finished a 5K and wondering what's next? Ten weeks that build your long run up to 10K distance, using the same patient approach that got you to 5K.",
  },
];

export default function TrainingPlansPage() {
  return (
    <div className="min-h-screen bg-cream">
      <Navbar />
      <main className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <p className="eyebrow">Training Plans</p>
        <h1 className="mt-2 font-display text-5xl uppercase leading-[0.95] tracking-wide text-ink sm:text-6xl">
          Pick a plan. Follow it here.
        </h1>
        <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted">
          Every plan below is free, written for beginners, and built the same
          way: a few sessions a week, small steps, and rest days treated as
          part of the plan instead of a break from it. Two are strength plans
          you can do at home; two are running plans that start from wherever
          you are now.
        </p>

        <div className="mt-10 grid gap-5 sm:grid-cols-2">
          {plans.map((p) => (
            <Link
              key={p.href}
              href={p.href}
              className="group flex flex-col rounded-3xl border border-line bg-white p-6 hover:shadow-md"
            >
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-brand-600">
                {p.tag}
              </p>
              <h2 className="mt-2 font-display text-3xl uppercase leading-tight tracking-wide text-ink group-hover:underline">
                {p.name}
              </h2>
              <p className="mt-1 text-sm font-semibold text-muted">{p.meta}</p>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-700">
                {p.copy}
              </p>
              <p className="mt-4 text-sm font-bold text-brand-700">
                View the plan →
              </p>
            </Link>
          ))}
        </div>

        <section className="mt-12 rounded-3xl bg-sand p-6 sm:p-8">
          <h2 className="font-display text-3xl uppercase tracking-wide text-ink">
            How to pick
          </h2>
          <ul className="mt-3 space-y-2 leading-relaxed text-slate-700">
            <li>
              <strong className="text-ink">No equipment, starting from zero?</strong>{" "}
              Start with the{" "}
              <Link
                href="/bodyweight-at-home-plan"
                className="font-semibold text-brand-700 hover:underline"
              >
                Bodyweight at Home Plan
              </Link>
              . Four weeks, your living room, nothing to buy.
            </li>
            <li>
              <strong className="text-ink">Have dumbbells, or want to get stronger?</strong>{" "}
              The{" "}
              <Link
                href="/beginner-strength-plan"
                className="font-semibold text-brand-700 hover:underline"
              >
                Beginner Strength Plan
              </Link>{" "}
              is six weeks of the basics done well — and every exercise in it
              is a workout template inside Stride, so you can log each session
              as you go.
            </li>
            <li>
              <strong className="text-ink">Want to run your first race?</strong>{" "}
              The{" "}
              <Link
                href="/beginner-5k-training-plan"
                className="font-semibold text-brand-700 hover:underline"
              >
                5K plan
              </Link>{" "}
              starts with walk-run intervals and assumes nothing. Already
              finished a 5K? The{" "}
              <Link
                href="/beginner-10k-training-plan"
                className="font-semibold text-brand-700 hover:underline"
              >
                10K plan
              </Link>{" "}
              picks up right where it leaves off.
            </li>
            <li>
              <strong className="text-ink">Can you mix plans?</strong> Yes —
              plenty of people run the strength plan on the days between runs.
              Just keep at least one full rest day a week, and if two plans
              ever land on the same day, the run comes first while you&apos;re
              fresh.
            </li>
          </ul>
        </section>

        <div className="mt-12 rounded-3xl bg-navy-900 p-8 text-center">
          <h2 className="font-display text-4xl uppercase tracking-wide text-white">
            Log every session in Stride
          </h2>
          <p className="mx-auto mt-2 max-w-md text-cream/70">
            Whichever plan you pick, a free Stride account tracks the workouts,
            runs, and food in one place — so the plan becomes proof of how far
            you&apos;ve come. Free forever.
          </p>
          <Link
            href="/signup"
            className="mt-6 inline-block rounded-full bg-brand-500 px-6 py-3 font-bold text-white hover:bg-brand-600"
          >
            Create your free account
          </Link>
        </div>
      </main>
      <Footer />
    </div>
  );
}
