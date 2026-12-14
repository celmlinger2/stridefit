import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ArticleByline from "@/components/ArticleByline";

const SLUG = "/how-to-stick-to-a-workout-routine";
const TITLE = "How to Stick to a Workout Routine: A Consistency System";
const DESCRIPTION =
  "How to stick to a workout routine when motivation fades: fixed days, a minimum version for bad days, and a simple weekly system beginners can keep.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: SLUG },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: SLUG,
    type: "article",
    images: ["/guides/consistency.webp"],
  },
};

const week = [
  { day: "Monday", session: "Full-body strength, 30–40 min", fallback: "10 min: squats, push-ups, glute bridges, one set each" },
  { day: "Tuesday", session: "Walk, 20–30 min", fallback: "Walk around the block once, about 10 min" },
  { day: "Wednesday", session: "Off", fallback: "Nothing. Rest is part of the plan" },
  { day: "Thursday", session: "Full-body strength, 30–40 min", fallback: "10 min minimum version, same as Monday" },
  { day: "Friday", session: "Off or an easy walk", fallback: "Whatever the day allows" },
  { day: "Saturday", session: "Walk-run or a longer walk, 30 min", fallback: "15 min walk, any pace" },
  { day: "Sunday", session: "Off — 5-minute weekly review", fallback: "Just the review. Check the week, set the next one" },
];

const mistakes = [
  {
    title: "Starting with six days a week.",
    fix: "A plan you can only do on a perfect week is not a plan, it is a countdown to quitting. Three planned days done for eight weeks beats six planned days done for nine days, every time. Start with the smallest schedule that still moves you forward, then earn the right to add a day after a month of actually doing it.",
  },
  {
    title: "Treating a missed day as a ruined week.",
    fix: "One missed workout is a scheduling problem. Quitting until Monday is a thinking problem. The rule that fixes it: never miss twice in a row on purpose. If Tuesday fell apart, Thursday is not optional, even if Thursday has to be the 10-minute version. The streak that matters is weeks with something in them, not perfect days.",
  },
  {
    title: "Changing the program every two weeks.",
    fix: "New programs feel motivating because they are new, not because they are better. Beginners improve on almost any sensible plan for months. Pick one plan, write down what you did, and give it eight weeks before you judge it. Boredom in week three is usually just what week three feels like.",
  },
  {
    title: "Waiting to feel like it.",
    fix: "Motivation is a mood, and moods are weather. The people who train for years are not more motivated, they have fewer decisions to make: the day is fixed, the time is fixed, the clothes are out. Decide once, on Sunday, and the rest of the week you are just following a note you left yourself.",
  },
];

const faqs = [
  {
    q: "How long does it take for working out to become a habit?",
    a: "Longer than the 21 days you have probably heard. In a well-known study of habit formation, people took an average of about 66 days to feel a new behaviour was automatic, with a wide range — roughly 18 to 254 days depending on the person and the habit. That is good news, not bad: if week four still feels like effort, nothing is wrong with you. You are in the normal middle of it.",
  },
  {
    q: "How many days a week do I actually need?",
    a: "For most beginners, two to three strength days plus walking on other days is enough to make real progress. Federal activity guidelines call for at least 150 minutes of moderate aerobic activity a week plus muscle-strengthening work on two days — a three-day routine with walks clears that bar. Stride's guide to how many days a week a beginner should work out walks through 2-day, 3-day, and 4-day versions.",
  },
  {
    q: "What should I do after a bad week where I did nothing?",
    a: "Do not make it up. No double sessions, no punishment workout, no restarting the whole plan from day one. Just do the next scheduled session at the normal size — or the minimum version if that is what gets you moving — and count the week as data: what got in the way, and what is one change that stops it happening again? Then write that change into next week.",
  },
  {
    q: "Is a 10-minute workout even worth it?",
    a: "Yes, for two reasons. Physically, ten minutes of squats, push-ups, and bridges is real training, especially for a beginner. Mentally, it protects the habit: you showed up on the scheduled day, so the routine survives a bad day instead of breaking. The minimum version is not the plan — it is the backup that keeps the plan alive.",
  },
  {
    q: "Should I work out at the same time every day?",
    a: "If you can, yes. Attaching the workout to something that already happens — right after work, right after the kids are dropped off, right before your shower — removes the daily negotiation about when. If your schedule rotates, fix the days and the trigger instead of the clock time: 'after my shift, whatever time it ends' works fine.",
  },
];

export default function StickToWorkoutRoutinePage() {
  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: TITLE,
    description: DESCRIPTION,
    image: "https://www.stridefitapp.com/guides/consistency.webp",
    datePublished: "2026-12-11",
    author: { "@type": "Organization", name: "Stride" },
    publisher: { "@type": "Organization", name: "Stride" },
    mainEntityOfPage: `https://www.stridefitapp.com${SLUG}`,
  };
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  return (
    <div className="min-h-screen bg-cream font-body text-ink">
      <Navbar />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <main className="mx-auto max-w-3xl px-6 py-14">
        <p className="text-sm font-bold uppercase tracking-widest text-brand-600">
          Wellness · Consistency
        </p>
        <h1 className="mt-3 font-display text-5xl uppercase leading-[0.95] tracking-wide text-ink sm:text-6xl">
          How to stick to a workout routine: a consistency system
        </h1>
        <ArticleByline published="Dec 11, 2026" readMinutes={8} />

        <p className="mt-6 leading-relaxed text-muted">
          Most workout routines do not fail in the gym. They fail on a
          Tuesday, three weeks in, when work ran late, dinner was whatever
          was fastest, and the couch won. The workout itself was fine. What
          was missing was a system for the ordinary bad days — because
          ordinary bad days are most days.
        </p>
        <p className="mt-3 leading-relaxed text-muted">
          This is the system I give beginners who ask how to stick to a
          workout routine: fixed days, a workout small enough to survive a
          rough day, and a five-minute review once a week. Nothing in it
          requires motivation. That is the point.
        </p>

        <div className="mt-8 rounded-3xl bg-sand p-6">
          <h2 className="font-display text-3xl uppercase tracking-wide text-ink">
            The short version
          </h2>
          <ul className="mt-3 list-disc space-y-2 pl-5 leading-relaxed text-slate-700">
            <li>
              <strong className="text-ink">Fix the days, not the feelings.</strong>{" "}
              Pick two or three days and a rough time. A decision you make
              once beats a decision you remake every day.
            </li>
            <li>
              <strong className="text-ink">Give every workout a minimum version.</strong>{" "}
              Ten minutes still counts. The small version is what carries
              the routine through busy weeks.
            </li>
            <li>
              <strong className="text-ink">Never miss twice on purpose.</strong>{" "}
              One missed day is life. Two in a row is how routines quietly end.
            </li>
            <li>
              <strong className="text-ink">Review for five minutes on Sunday.</strong>{" "}
              Count what you did, notice what got in the way, set next week.
              That is the whole review.
            </li>
          </ul>
        </div>

        <section className="mt-10">
          <h2 className="font-display text-4xl uppercase tracking-wide text-ink">
            Why routines actually fall apart
          </h2>
          <p className="mt-3 leading-relaxed text-muted">
            Talk to people who quit in the first month and the reasons are
            rarely dramatic. The plan was built for a perfect week: six
            days, an hour each, no room for a sick kid, a late meeting, or a
            rainy Thursday in Florence when the garage is cold and nobody
            feels like it. The first real week that showed up broke the
            plan, and a broken plan feels like a personal failure, so it
            gets abandoned instead of adjusted.
          </p>
          <p className="mt-3 leading-relaxed text-muted">
            The other killer is the all-or-nothing rule most of us carry
            around without noticing: if I cannot do the full workout, it
            does not count. Under that rule, a 40-minute session squeezed to
            15 minutes is a failure, so it becomes zero minutes instead.
            Flip that rule and the math changes completely. A routine that
            survives at half size keeps its days, keeps its momentum, and is
            still standing when a normal week comes back.
          </p>
          <p className="mt-3 leading-relaxed text-muted">
            Habit research backs up the slow, forgiving approach. In a
            study published in the European Journal of Social Psychology,
            researchers tracking people building new habits found it took
            an average of about 66 days for the behaviour to feel
            automatic — and missing the behaviour occasionally did not
            meaningfully derail the process. Read that again: the science
            says an occasional miss is fine. It is the giving up after the
            miss that costs you.
          </p>
        </section>

        <section className="mt-10">
          <h2 className="font-display text-4xl uppercase tracking-wide text-ink">
            Step 1: Fix the days and attach them to something
          </h2>
          <p className="mt-3 leading-relaxed text-muted">
            Start with the schedule you already keep for{" "}
            <Link href="/how-many-days-a-week-should-you-work-out" className="font-semibold text-brand-700 hover:underline">
              how many days a week a beginner should work out
            </Link>
            : two or three strength days, on non-consecutive days if you
            can, plus walks when you feel like them. Then do the part most
            people skip — attach each session to something that already
            happens. Not &ldquo;sometime Tuesday.&rdquo; Tuesday right
            after work, before dinner. Saturday after breakfast. The trigger
            does the remembering, so you do not have to spend willpower on
            it every day.
          </p>
          <p className="mt-3 leading-relaxed text-muted">
            Then remove the small frictions the night before. Shoes by the
            door. Dumbbells out of the closet corner they hide in. If you
            train in the morning, clothes on the bathroom counter. It sounds
            too small to matter, but on a tired day the difference between
            doing it and skipping it is often exactly one annoying step.
          </p>
        </section>

        <section className="mt-10">
          <h2 className="font-display text-4xl uppercase tracking-wide text-ink">
            Step 2: Write the minimum version before you need it
          </h2>
          <p className="mt-3 leading-relaxed text-muted">
            For every session in your week, decide in advance what the bad-day
            version is. For a full-body strength day, mine is ten minutes:
            one set each of squats, push-ups, and glute bridges, done in the
            living room, in whatever I am wearing. For a run day, it is a
            ten-minute walk around the block. Write yours down next to the
            real session, like in the sample week below, so the decision is
            already made when the bad day arrives.
          </p>
          <div className="mt-4 overflow-x-auto">
            <table className="w-full min-w-[560px] border-collapse overflow-hidden rounded-2xl text-left text-sm">
              <thead>
                <tr className="bg-sand text-ink">
                  <th className="px-4 py-3 font-bold">Day</th>
                  <th className="px-4 py-3 font-bold">Planned session</th>
                  <th className="px-4 py-3 font-bold">Minimum version</th>
                </tr>
              </thead>
              <tbody>
                {week.map((w) => (
                  <tr key={w.day} className="border-t border-sand align-top">
                    <td className="px-4 py-3 font-semibold text-ink">{w.day}</td>
                    <td className="px-4 py-3 text-slate-700">{w.session}</td>
                    <td className="px-4 py-3 font-semibold text-brand-700">{w.fallback}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 leading-relaxed text-muted">
            That week is built from Stride&apos;s{" "}
            <Link href="/beginner-strength-plan" className="font-semibold text-brand-700 hover:underline">
              Beginner Strength plan
            </Link>{" "}
            plus walk-run sessions from the{" "}
            <Link href="/beginners-guide-to-running-walking" className="font-semibold text-brand-700 hover:underline">
              beginner&apos;s guide to running and walking
            </Link>
            . Three real sessions, two walks, two rest days — and every
            working day has a fallback, so a hard week bends the plan
            instead of breaking it.
          </p>
        </section>

        <section className="mt-10">
          <h2 className="font-display text-4xl uppercase tracking-wide text-ink">
            Step 3: Track the week, not the workout
          </h2>
          <p className="mt-3 leading-relaxed text-muted">
            Beginners tend to judge themselves session by session: was it
            hard enough, long enough, sweaty enough. That scoreboard is
            brutal and mostly useless. Judge the week instead. Did something
            happen on most of the planned days, full size or minimum? Then
            the system worked. Two full sessions and one minimum version is
            a good week. Three minimum versions in a week where everything
            went sideways is also a good week — the routine is still alive,
            which is the entire job during a stretch like that.
          </p>
          <p className="mt-3 leading-relaxed text-muted">
            The five-minute Sunday review is where this happens. Look at
            the week, count the days, and ask one question: what got in the
            way most? Then make one small fix. Thursday kept getting eaten
            by a late meeting — Thursday moves to before work, or becomes
            the walk day. That is it. One fix a week, and in two months the
            plan has quietly been rebuilt around your actual life instead of
            the life the plan imagined. The CDC&apos;s physical activity
            guidelines make the same point from the health side: the target
            is a weekly total — at least 150 minutes of moderate activity
            plus strengthening on two days — not a perfect daily score.
          </p>
        </section>

        <section className="mt-10">
          <h2 className="font-display text-4xl uppercase tracking-wide text-ink">
            Common mistakes that break the streak
          </h2>
          <ul className="mt-4 space-y-3">
            {mistakes.map((m) => (
              <li key={m.title} className="rounded-2xl bg-sand p-4 text-slate-700">
                <strong className="text-ink">{m.title}</strong> {m.fix}
              </li>
            ))}
          </ul>
          <p className="mt-3 leading-relaxed text-muted">
            If you are choosing the plan itself, start with{" "}
            <Link href="/strength-training-for-beginners" className="font-semibold text-brand-700 hover:underline">
              strength training for beginners
            </Link>{" "}
            or browse all of Stride&apos;s{" "}
            <Link href="/training-plans" className="font-semibold text-brand-700 hover:underline">
              free training plans
            </Link>{" "}
            and pick the one whose days fit your week. The best plan is the
            one your calendar can hold.
          </p>
        </section>

        <section className="mt-10">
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
            Start the plan, then just show up
          </h2>
          <p className="mx-auto mt-2 max-w-md text-cream/70">
            Create a free Stride account and start the Beginner Strength
            plan today. Pick your three days, log each session as you do
            it, and let the week — not any single workout — be the score.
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
          condition or have been inactive for a long time, talk to a
          qualified professional before starting a new exercise routine.
        </p>
      </main>
      <Footer />
    </div>
  );
}
