import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ArticleByline from "@/components/ArticleByline";
import PrintButton from "@/components/PrintButton";

export const metadata: Metadata = {
  title: "10-Week Beginner 10K Training Plan (For 5K Finishers)",
  description:
    "Finished a 5K? This 10-week beginner 10K plan builds your long run from 30 minutes to race distance — three sessions a week, walk breaks welcome.",
  alternates: {
    canonical: "/beginner-10k-training-plan",
  },
};

const weeks = [
  {
    title: "Week 1 — Settle back in",
    sessions: [
      "Tue: 20 min easy run",
      "Thu: 25 min easy run",
      "Sat (long): 30 min easy run",
    ],
  },
  {
    title: "Week 2 — Build the long run",
    sessions: [
      "Tue: 25 min easy run",
      "Thu: 25 min easy run",
      "Sat (long): 35 min easy run",
    ],
  },
  {
    title: "Week 3 — A little quicker once a week",
    sessions: [
      "Tue: 25 min easy with 4 × 1-min pickups (slightly quicker, still controlled)",
      "Thu: 25 min easy run",
      "Sat (long): 40 min easy run",
    ],
  },
  {
    title: "Week 4 — Consolidation week (slightly easier — this is on purpose)",
    sessions: [
      "Tue: 20 min easy run",
      "Thu: 25 min easy run",
      "Sat (long): 35 min easy run",
    ],
  },
  {
    title: "Week 5 — Past the 5K distance",
    sessions: [
      "Tue: 30 min easy with 4 × 1-min pickups",
      "Thu: 30 min easy run",
      "Sat (long): 45 min easy run",
    ],
  },
  {
    title: "Week 6 — Building real endurance",
    sessions: [
      "Tue: 30 min easy with 5 × 1-min pickups",
      "Thu: 30 min easy run",
      "Sat (long): 50 min easy run",
    ],
  },
  {
    title: "Week 7 — The long run grows up",
    sessions: [
      "Tue: 35 min easy run",
      "Thu: 30 min easy with 5 × 1-min pickups",
      "Sat (long): 55 min easy run",
    ],
  },
  {
    title: "Week 8 — Consolidation week (slightly easier — this is on purpose)",
    sessions: [
      "Tue: 30 min easy run",
      "Thu: 30 min easy run",
      "Sat (long): 45 min easy run",
    ],
  },
  {
    title: "Week 9 — Peak week",
    sessions: [
      "Tue: 35 min easy with 6 × 1-min pickups",
      "Thu: 30 min easy run",
      "Sat (long): 60 min easy run",
    ],
  },
  {
    title: "Week 10 — Race week (taper + race day)",
    sessions: [
      "Tue: 25 min easy run",
      "Thu: 15 min easy with 4 × 1-min pickups",
      "Sat: Race day — 10K!",
    ],
  },
];

const faqs = [
  {
    q: "How soon after my 5K can I start this plan?",
    a: "Give yourself 2–3 weeks of easy running first — three comfortable 20–30 minute runs a week, no plan, no pressure. If those feel good, you're ready for week 1 here.",
  },
  {
    q: "Can I still take walk breaks?",
    a: "Yes. Plenty of 10K finishers walk parts of the race. If a long run goes better with a minute of walking every 10 minutes, that's your long run — the plan builds endurance either way.",
  },
  {
    q: "What pace should my long run be?",
    a: "Slower than your 5K pace — genuinely conversational, where you could speak in full sentences. The long run builds endurance, not speed. If you're breathing hard, slow down; the fitness comes from the time on your feet.",
  },
  {
    q: "Do I need to run the full 10K distance in training?",
    a: "No. The longest training run here is 60 minutes, which for most beginners is a bit short of 10K — that's normal and deliberate. Race-day energy, a tapered week, and the endurance from weeks of long runs carry you the rest of the way.",
  },
  {
    q: "Can I repeat a week?",
    a: "Absolutely — repeating a week is always better than struggling through the next one. Ten weeks is the outline, not a deadline; finishing in twelve is a complete success.",
  },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "10-Week Beginner 10K Training Plan (For 5K Finishers)",
  description:
    "Finished a 5K? This 10-week beginner 10K plan builds your long run from 30 minutes to race distance — three sessions a week, walk breaks welcome.",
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
    "@id": "https://www.stridefitapp.com/beginner-10k-training-plan",
  },
};

export default function Beginner10kPlanPage() {
  return (
    <div className="min-h-screen bg-cream">
      <Navbar />
      <main className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <p className="eyebrow">Running · 10K Training Plan</p>
        <h1 className="mt-2 font-display text-5xl uppercase leading-[0.95] tracking-wide text-ink sm:text-6xl">
          10-Week Beginner 10K Training Plan
        </h1>
        <ArticleByline published="Dec 3, 2026" readMinutes={9} />
        <p className="mt-4 text-lg leading-relaxed text-muted">
          You finished a 5K. The natural question is whether you could do
          twice that — and the honest answer is yes, with the same approach
          that got you here: three sessions a week, small steps, and a long
          run that grows a little at a time.
        </p>
        <p className="mt-4 leading-relaxed text-muted">
          This plan picks up where our{" "}
          <Link
            href="/beginner-5k-training-plan"
            className="font-semibold text-brand-600 hover:underline"
          >
            8-week beginner 5K plan
          </Link>{" "}
          leaves off. It assumes you can run about 30 minutes comfortably —
          which is exactly where that plan ends. (Not there yet? Start with
          the 5K plan first. It works.)
        </p>

        {/* Table of contents */}
        <nav aria-label="On this page" className="no-print mt-8 rounded-2xl bg-sand p-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="font-display text-xl uppercase tracking-wide text-ink">On this page</p>
            <PrintButton />
          </div>
          <ul className="mt-3 grid gap-1.5 text-sm sm:grid-cols-2">
            <li><a href="#how-it-works" className="font-semibold text-brand-700 hover:underline">How the plan works</a></li>
            <li><a href="#schedule" className="font-semibold text-brand-700 hover:underline">The 10-week schedule</a></li>
            {weeks.map((w, i) => (
              <li key={w.title}>
                <a href={`#week-${i + 1}`} className="text-muted hover:text-brand-700 hover:underline">
                  Week {i + 1} — {w.title.split("—")[1]?.trim()}
                </a>
              </li>
            ))}
            <li><a href="#race-week" className="font-semibold text-brand-700 hover:underline">Race week and race day</a></li>
            <li><a href="#fueling" className="font-semibold text-brand-700 hover:underline">Fueling for longer runs</a></li>
            <li><a href="#whats-next" className="font-semibold text-brand-700 hover:underline">After the 10K: what&apos;s next</a></li>
            <li><a href="#faq" className="font-semibold text-brand-700 hover:underline">Frequently asked questions</a></li>
          </ul>
        </nav>

        <section id="how-it-works" className="mt-10 scroll-mt-24">
          <h2 className="font-display text-4xl uppercase tracking-wide text-ink">
            How the plan works
          </h2>
          <ul className="mt-4 space-y-3">
            <li className="rounded-2xl bg-sand p-4 text-slate-700">
              <strong className="text-ink">Three sessions a week.</strong>{" "}
              Same rhythm as the 5K plan — most people keep Tuesday,
              Thursday, and Saturday. Two shorter weekday runs and one long
              run on the weekend. Consistency beats perfection, here as
              everywhere.
            </li>
            <li className="rounded-2xl bg-sand p-4 text-slate-700">
              <strong className="text-ink">The long run is the plan.</strong>{" "}
              It grows from 30 minutes to 60 across ten weeks, with two
              deliberately easier weeks (4 and 8) where it steps back. Those
              step-back weeks are where your body absorbs the training —
              they&apos;re not lost weeks.
            </li>
            <li className="rounded-2xl bg-sand p-4 text-slate-700">
              <strong className="text-ink">
                &ldquo;Easy&rdquo; still means conversational.
              </strong>{" "}
              Every run in this plan is at an easy pace except the short
              pickups — one-minute stretches at a slightly quicker, still
              controlled effort that show up once a week from week 3. If you
              can&apos;t speak in short sentences on an easy run,
              you&apos;re going too fast.
            </li>
            <li className="rounded-2xl bg-sand p-4 text-slate-700">
              <strong className="text-ink">The 10% rule still applies.</strong>{" "}
              Weekly running time never jumps by more than about 10% in this
              plan — which is why you shouldn&apos;t add extra miles when a
              week feels easy. Doubling your race distance is a big enough
              project without improvising.
            </li>
            <li className="rounded-2xl bg-sand p-4 text-slate-700">
              <strong className="text-ink">Strength work still counts.</strong>{" "}
              Twice a week of simple strength training protects you from the
              injuries that derail longer plans. Our{" "}
              <Link
                href="/beginner-strength-plan"
                className="font-semibold text-brand-700 hover:underline"
              >
                Beginner Strength Plan
              </Link>{" "}
              fits on your non-running days — or keep it to 10 minutes of
              squats, glute bridges, and calf raises after an easy run.
            </li>
          </ul>
        </section>

        <section id="schedule" className="mt-10 scroll-mt-24">
          <h2 className="font-display text-4xl uppercase tracking-wide text-ink">
            The 10-week schedule
          </h2>
          <p className="mt-3 leading-relaxed text-muted">
            Every session starts with 5 minutes of brisk walking and ends
            with 5 minutes of easy walking — only the run in the middle is
            listed. Tap a week to expand it.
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
            If life happens and you miss a session, just do the next one —
            never stack two runs into one day to &ldquo;catch up.&rdquo; If
            you miss a whole week, repeat the last week you completed
            comfortably, then continue.
          </p>
        </section>

        <section id="race-week" className="mt-10 scroll-mt-24">
          <h2 className="font-display text-4xl uppercase tracking-wide text-ink">
            Race week and race day
          </h2>
          <ul className="mt-4 space-y-3">
            <li className="rounded-2xl bg-sand p-4 text-slate-700">
              <strong className="text-ink">The taper is the training.</strong>{" "}
              Week 10 looks easy because it&apos;s supposed to. Your fitness
              is already built; this week is about arriving fresh. Don&apos;t
              add extra miles to &ldquo;test yourself.&rdquo;
            </li>
            <li className="rounded-2xl bg-sand p-4 text-slate-700">
              <strong className="text-ink">Pacing a 10K.</strong>{" "}
              The first half should feel almost too easy. Run the opening
              kilometers at your long-run effort, settle in through the
              middle, and only spend what&apos;s left in the final 2K. Our{" "}
              <Link
                href="/how-to-pace-a-10k"
                className="font-semibold text-brand-700 hover:underline"
              >
                guide to pacing a 10K
              </Link>{" "}
              walks through it in detail.
            </li>
            <li className="rounded-2xl bg-sand p-4 text-slate-700">
              <strong className="text-ink">Race morning:</strong> eat the
              same light breakfast you&apos;ve eaten before long runs,
              arrive 30–45 minutes early, and warm up with your usual
              5-minute walk plus a few minutes of easy jogging.
            </li>
            <li className="rounded-2xl bg-sand p-4 text-slate-700">
              <strong className="text-ink">Walk breaks are a strategy, not a surrender.</strong>{" "}
              A planned minute of walking at each water station can leave you
              stronger for the last third of the race. Plenty of 10K
              finishers do exactly this.
            </li>
          </ul>
          <p className="mt-4 leading-relaxed text-muted">
            <strong className="text-ink">After you finish:</strong> keep
            walking for 5–10 minutes, drink water, and eat something within
            an hour or two. Then write down your time and how it felt — same
            as after your 5K. The pair of notes is worth keeping.
          </p>
        </section>

        <section id="fueling" className="mt-10 scroll-mt-24">
          <h2 className="font-display text-4xl uppercase tracking-wide text-ink">
            Fueling for longer runs
          </h2>
          <p className="mt-3 leading-relaxed text-muted">
            Runs up to an hour don&apos;t need a complicated fueling plan,
            but the details start to matter more than they did at 5K:
          </p>
          <ul className="mt-3 list-disc space-y-2 pl-6 text-muted">
            <li>
              <strong className="text-slate-800">Before long runs:</strong> a
              real snack 60–90 minutes ahead — toast, oatmeal, a banana.
              Practice your race-morning breakfast on long-run days so race
              day has no surprises.
            </li>
            <li>
              <strong className="text-slate-800">During:</strong> for runs
              under an hour, water is enough for most people. On the longest
              runs, carry water and sip rather than waiting until
              you&apos;re thirsty.
            </li>
            <li>
              <strong className="text-slate-800">After:</strong> a normal
              balanced meal within a couple of hours, with some protein.
              Nothing special required.
            </li>
          </ul>
          <p className="mt-3 leading-relaxed text-muted">
            Our guide to{" "}
            <Link
              href="/what-to-eat-before-and-after-a-run"
              className="font-semibold text-brand-600 hover:underline"
            >
              what to eat before and after a run
            </Link>{" "}
            covers timing and the foods that tend to cause stomach trouble.
          </p>
        </section>

        <section id="whats-next" className="mt-10 scroll-mt-24">
          <h2 className="font-display text-4xl uppercase tracking-wide text-ink">
            After the 10K: what&apos;s next
          </h2>
          <p className="mt-3 leading-relaxed text-muted">
            First, enjoy it — you earned it. Then pick a direction:
          </p>
          <ul className="mt-3 list-disc space-y-2 pl-6 text-muted">
            <li>
              <strong className="text-slate-800">A faster 10K.</strong>{" "}
              Repeat this plan and let the pickups grow — or simply run it
              again and watch the same long runs feel easier.
            </li>
            <li>
              <strong className="text-slate-800">Enter another one.</strong>{" "}
              A new finish line keeps the habit alive — browse{" "}
              <Link
                href="/events"
                className="font-semibold text-brand-700 hover:underline"
              >
                upcoming races near Cincinnati &amp; Northern Kentucky
              </Link>{" "}
              and put the next date on your calendar.
            </li>
            <li>
              <strong className="text-slate-800">Get stronger.</strong>{" "}
              A dedicated block of strength training between race plans pays
              off in the next one. See the{" "}
              <Link
                href="/training-plans"
                className="font-semibold text-brand-700 hover:underline"
              >
                training plans hub
              </Link>{" "}
              for every plan, running and strength.
            </li>
            <li>
              <strong className="text-slate-800">Just keep running.</strong>{" "}
              Three runs a week with one long one is a complete, sustainable
              routine that needs no goal at all.
            </li>
          </ul>
          <p className="mt-3 leading-relaxed text-muted">
            Whatever you choose, keep logging it. Stride&apos;s run tracking
            turns ten weeks of entries into proof of how far you&apos;ve
            come — and proof is what keeps you going when motivation dips.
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
            Then log every run in Stride — ten weeks of entries becomes proof
            of how far you&apos;ve come. Free forever.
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
