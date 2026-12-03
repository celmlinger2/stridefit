import Link from "next/link";
import Logo from "@/components/Logo";

export default function Footer() {
  return (
    <footer className="bg-navy-900 text-cream">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
          <div>
            <Link href="/">
              <Logo dark markClassName="h-8 w-8" textClassName="text-2xl" />
            </Link>
            <p className="mt-3 max-w-sm text-sm text-cream/70">
              Diet tracking, workouts, and cardio events in one free,
              beginner-friendly place.
            </p>
          </div>
          <div className="flex gap-12 text-sm">
            <div className="flex flex-col gap-2">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-brand-400">Tools</p>
              <Link href="/exercises" className="text-cream/70 hover:text-white">Exercise library</Link>
              <Link href="/training-plans" className="text-cream/70 hover:text-white">Training plans</Link>
              <Link href="/events" className="text-cream/70 hover:text-white">Race events</Link>
              <Link href="/calculators/tdee" className="text-cream/70 hover:text-white">TDEE calculator</Link>
              <Link href="/calculators/macros" className="text-cream/70 hover:text-white">Macro calculator</Link>
              <Link href="/calculators/pace" className="text-cream/70 hover:text-white">Pace calculator</Link>
            </div>
            <div className="flex flex-col gap-2">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-brand-400">Guides</p>
              <Link href="/beginners-guide-to-running-walking" className="text-cream/70 hover:text-white">Beginner&apos;s running guide</Link>
              <Link href="/beginner-5k-training-plan" className="text-cream/70 hover:text-white">8-week 5K training plan</Link>
              <Link href="/beginner-10k-training-plan" className="text-cream/70 hover:text-white">10-week 10K training plan</Link>
              <Link href="/beginner-strength-plan" className="text-cream/70 hover:text-white">Beginner strength plan</Link>
              <Link href="/bodyweight-at-home-plan" className="text-cream/70 hover:text-white">Bodyweight at home plan</Link>
              <Link href="/how-to-track-macros" className="text-cream/70 hover:text-white">How to track macros</Link>
              <Link href="/calories-to-lose-weight" className="text-cream/70 hover:text-white">Calories to lose weight</Link>
              <Link href="/strength-training-for-beginners" className="text-cream/70 hover:text-white">Strength training for beginners</Link>
              <Link href="/how-to-pace-a-10k" className="text-cream/70 hover:text-white">How to pace a 10K</Link>
              <Link href="/what-to-eat-before-and-after-a-run" className="text-cream/70 hover:text-white">What to eat before &amp; after a run</Link>
              <Link href="/walking-for-weight-management" className="text-cream/70 hover:text-white">Walking for weight management</Link>
              <Link href="/beginner-bodyweight-workout" className="text-cream/70 hover:text-white">Beginner bodyweight workout</Link>
              <Link href="/how-to-log-food-without-obsessing" className="text-cream/70 hover:text-white">Log food without obsessing</Link>
              <Link href="/how-to-choose-your-first-5k-or-10k" className="text-cream/70 hover:text-white">Choose your first 5K or 10K</Link>
              <Link href="/best-free-fitness-apps-for-beginners" className="text-cream/70 hover:text-white">Best free fitness apps</Link>
              <Link href="/how-many-days-a-week-should-you-work-out" className="text-cream/70 hover:text-white">How many days a week to work out</Link>
            </div>
            <div className="flex flex-col gap-2">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-brand-400">Legal</p>
              <Link href="/privacy" className="text-cream/70 hover:text-white">Privacy policy</Link>
              <Link href="/terms" className="text-cream/70 hover:text-white">Terms of service</Link>
            </div>
          </div>
        </div>
        <div className="mt-10 flex items-center gap-4 border-t border-cream/15 pt-6">
          {/* Fazier launch badge (directory listing verification) */}
          <a href="https://fazier.com" target="_blank" rel="noreferrer">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="https://fazier.com/api/v1//public/badges/launch_badges.svg?badge_type=launched&theme=light"
              alt="Fazier badge"
              className="h-7 w-auto"
            />
          </a>
        </div>
        <p className="mt-4 text-xs text-cream/60">
          Stride provides general fitness information only and is not medical
          advice. Consult a qualified professional before changing your diet or
          exercise routine.
        </p>
      </div>
    </footer>
  );
}
