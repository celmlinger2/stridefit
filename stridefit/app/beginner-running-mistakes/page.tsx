import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ArticleByline from "@/components/ArticleByline";

const SLUG = "/beginner-running-mistakes";
const TITLE = "9 Beginner Running Mistakes (and How to Fix Them)";
const DESCRIPTION =
  "Nine beginner running mistakes that cause most early stalls — starting too fast, skipping walk breaks, doing too much too soon — and the simple fix for each.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: SLUG },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: SLUG,
    type: "article",
    images: ["/guides/running-mistakes.webp"],
  },
};

const mistakes = [
  {
    title: "1. Starting every run too fast",
    fix: "This is the big one. Most beginners leave the driveway at a pace they can hold for about two minutes, then spend the rest of the run slowing down and feeling worse. It is not a fitness problem, it is a pacing problem. Fix: run the first five minutes slower than feels necessary — embarrassingly slow is about right. You should be able to talk in short sentences the whole run. If you cannot get words out, slow down, even if that means walking. A pace you can hold beats a pace that looks good for the first half mile.",
  },
  {
    title: "2. Treating walk breaks as failure",
    fix: "Plenty of new runners think a run only counts if they never walk. Then they run until they are gasping, walk anyway, and feel like they failed. Walk breaks are a training tool, not a white flag. The walk-run method — run a minute, walk ninety seconds, repeat — is how our beginner 5K plan starts, and it works because you finish each session with something left. Fix: plan the walk breaks before you start. Run 1 minute, walk 90 seconds, for 20 minutes. As the weeks pass, stretch the run parts and shrink the walks. Nobody at the finish line asks whether you walked part of mile two.",
  },
  {
    title: "3. Doing too much in week one",
    fix: "Day one feels great, so day two goes longer, and by the weekend your shins and knees are filing a formal complaint. Your lungs adapt faster than your legs do — your breathing improves in a week or two, but tendons, joints, and bones need longer to get used to the pounding. Fix: three runs a week, on non-consecutive days, and add no more than about 10 percent to your total weekly time from one week to the next. If week one was three 20-minute sessions, week two is three 22-minute sessions, not three 35-minute ones. Boring progression is the kind that keeps you running in month three.",
  },
  {
    title: "4. Running every run at the same effort",
    fix: "Beginners tend to run everything at one speed: medium-hard. Too hard to be easy, too easy to build much speed, and tiring enough that the next run suffers. Fix: make most runs genuinely easy — the talk-in-short-sentences pace from mistake one — and let the plan, not your mood, decide when a harder day shows up. In the first two months, you may not need a hard day at all. Easy miles are where beginners actually get fitter.",
  },
  {
    title: "5. Skipping the warm-up and cool-down",
    fix: "Going from the couch to a run in ninety seconds is a shock your calves and Achilles will tell you about later. Fix: walk briskly for four to five minutes before your first run interval, and walk the last four to five minutes home instead of stopping dead at your door. That is the whole warm-up. No stretching routine, no drills — just walking, which raises your temperature and lets your joints ease into the work. The full version is in our guide to warming up before a run, but the walking version alone fixes most of it.",
  },
  {
    title: "6. Wearing whatever shoes are in the closet",
    fix: "Old cross-trainers, flat skate shoes, or the running shoes from 2019 with the foam worn flat will all let you finish a run. They will also make your feet and shins pay for it over a few weeks. You do not need the most expensive shoe in the store — you need a running shoe that fits, with room in the toe box and cushion that is not dead. Fix: if your current shoes have more than about 300 to 500 miles on them, or the midsole feels hard and flat, replace them before you build mileage. Our guide to choosing running shoes as a beginner walks through the fit checks.",
  },
  {
    title: "7. Comparing your pace to everyone else's",
    fix: "A friend posts a 9-minute mile, a stranger online runs a 5K in 22 minutes, and suddenly your 13-minute walk-run feels pointless. It is not. Those runners were beginners once, and the ones still running years later are mostly the ones who did not blow up in month one chasing somebody else's numbers. Fix: judge your running against your own log from two weeks ago. Are the run intervals longer? Is the same route a little easier? That is the scoreboard that matters, and it is the one you can actually win.",
  },
  {
    title: "8. Running through pain that changes your stride",
    fix: "Some discomfort is normal at the start — tired legs, mild next-day soreness, a stitch in your side. Pain that makes you limp, change how your foot lands, or dread the next run is different. Fix: stop for the day. Walk home. Take two or three days off, then test an easy ten minutes. If the same pain comes back in the same spot, get it looked at before you keep going. A week off now is cheaper than six weeks off later, which is how most beginner injuries actually happen — not one bad run, but three weeks of running on a warning sign.",
  },
  {
    title: "9. Having no plan and no log",
    fix: "Running whenever you feel like it, for however long feels right, works until the first busy week — then two missed runs become two missed weeks. Fix: put three sessions on the calendar for set days, and log each one, even the bad ones, especially the bad ones. A log turns a rough run into data instead of a verdict. Stride's 8-week beginner 5K plan is built exactly this way: three walk-run sessions a week, written down in advance, so on a tired Tuesday you are following the plan instead of negotiating with yourself.",
  },
];

const faqs = [
  {
    q: "What is the most common beginner running mistake?",
    a: "Starting too fast. Most new runners run the first few minutes at a pace they cannot hold, then slow down, feel discouraged, and assume they are bad at running. Slow the start down until you can talk in short sentences, use walk breaks on purpose, and the same fitness suddenly goes a lot further.",
  },
  {
    q: "Is it okay for beginners to walk during a run?",
    a: "Yes — planned walk breaks are one of the best tools a beginner has. The walk-run method (for example, run 1 minute, walk 90 seconds, repeated for 20 minutes) lets you build time on your feet without blowing up, and it is how most beginner 5K plans, including Stride's, are structured.",
  },
  {
    q: "How much should a beginner increase running each week?",
    a: "A common, sensible ceiling is about 10 percent more total time per week, on three non-consecutive days. Three 20-minute sessions become three 22-minute sessions, not three 35-minute ones. Your breathing adapts faster than your joints and tendons, so the slow build is what keeps you healthy.",
  },
  {
    q: "How fast should a beginner run?",
    a: "At a pace where you can speak in short sentences. For most true beginners that is slower than they expect — sometimes 12 to 14 minutes per mile with walk breaks mixed in — and that is fine. Pace improves on its own over the first couple of months of consistent easy running.",
  },
  {
    q: "When should a beginner runner see a doctor about pain?",
    a: "If pain changes how you run, keeps coming back in the same spot after a few rest days, or is sharp rather than a dull tired ache, stop and get it checked. This article is general information, not medical advice — a clinician who can examine you beats any rule of thumb on the internet.",
  },
];

export default function BeginnerRunningMistakesPage() {
  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: TITLE,
    description: DESCRIPTION,
    image: "https://www.stridefitapp.com/guides/running-mistakes.webp",
    datePublished: "2026-12-18",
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
          Running · Beginner Basics
        </p>
        <h1 className="mt-3 font-display text-5xl uppercase leading-[0.95] tracking-wide text-ink sm:text-6xl">
          9 beginner running mistakes (and how to fix them)
        </h1>
        <ArticleByline published="Dec 18, 2026" readMinutes={8} />

        <p className="mt-6 leading-relaxed text-muted">
          Almost every beginner makes the same handful of mistakes, and
          almost none of them are about talent or fitness. They are pacing
          mistakes, planning mistakes, and shoe mistakes — which is good
          news, because those are all fixable in a week or two.
        </p>
        <p className="mt-3 leading-relaxed text-muted">
          Here are the nine I see most often, in roughly the order new
          runners meet them, with the specific fix for each one. If you
          only fix the first two, you are ahead of most people in their
          first month.
        </p>

        <div className="mt-8 rounded-3xl bg-sand p-6">
          <h2 className="font-display text-3xl uppercase tracking-wide text-ink">
            On this page
          </h2>
          <ul className="mt-3 list-disc space-y-2 pl-5 leading-relaxed text-slate-700">
            <li>The short version — the three fixes that matter most</li>
            <li>The 9 mistakes, and the fix for each one</li>
            <li>What a sensible first month actually looks like</li>
            <li>Frequently asked questions</li>
          </ul>
        </div>

        <div className="mt-8 rounded-3xl bg-sand p-6">
          <h2 className="font-display text-3xl uppercase tracking-wide text-ink">
            The short version
          </h2>
          <ul className="mt-3 list-disc space-y-2 pl-5 leading-relaxed text-slate-700">
            <li>
              <strong className="text-ink">Start slower than feels right.</strong>{" "}
              If you cannot talk in short sentences, you are going too fast,
              whatever the watch says.
            </li>
            <li>
              <strong className="text-ink">Walk breaks are part of the plan.</strong>{" "}
              Run a minute, walk ninety seconds. Finishing with something
              left is how you come back Thursday.
            </li>
            <li>
              <strong className="text-ink">Add about 10 percent a week, no more.</strong>{" "}
              Three runs a week on non-consecutive days, growing slowly.
              Your lungs adapt faster than your legs do.
            </li>
          </ul>
        </div>

        <section className="mt-10">
          <h2 className="font-display text-4xl uppercase tracking-wide text-ink">
            The 9 mistakes
          </h2>
          <ul className="mt-4 space-y-3">
            {mistakes.map((m) => (
              <li key={m.title} className="rounded-2xl bg-sand p-4 text-slate-700">
                <strong className="text-ink">{m.title}.</strong> {m.fix}
              </li>
            ))}
          </ul>
          <p className="mt-3 leading-relaxed text-muted">
            If the walk-run structure is new to you, our{" "}
            <Link href="/beginners-guide-to-running-walking" className="font-semibold text-brand-700 hover:underline">
              beginner&apos;s guide to running and walking
            </Link>{" "}
            lays out the first week session by session, and the{" "}
            <Link href="/beginner-5k-training-plan" className="font-semibold text-brand-700 hover:underline">
              8-week beginner 5K training plan
            </Link>{" "}
            takes you from there to a full 5K.
          </p>
        </section>

        <section className="mt-10">
          <h2 className="font-display text-4xl uppercase tracking-wide text-ink">
            What a sensible first month looks like
          </h2>
          <p className="mt-3 leading-relaxed text-muted">
            Week 1: three sessions of 20 minutes, run 1 minute / walk 90
            seconds, on Monday, Wednesday, and Saturday, say. Week 2: same
            three days, 22 minutes each, run intervals up to 90 seconds.
            Week 3: 24 to 25 minutes, run 2 minutes / walk 90 seconds.
            Week 4: about 27 minutes, run 3 minutes / walk 90 seconds. No
            heroics, no doubling anything. By the end of the month you are
            running in 3-minute chunks and your total time is up by a
            third — and most beginners who start this way are still
            running in month three, which is the whole point.
          </p>
          <p className="mt-3 leading-relaxed text-muted">
            Around Cincinnati and Northern Kentucky there is another trap
            worth naming: the hills. Routes along the river in Covington
            and Newport or up through Devou Park are beautiful, and they
            will wreck a beginner&apos;s pace plan in the first mile. Walk
            the steep parts in your first month. Walking a hill is the
            walk-run method doing its job, not a failed run.
          </p>
          <p className="mt-3 leading-relaxed text-muted">
            The federal{" "}
            <a href="https://www.cdc.gov/physical-activity-basics/guidelines/adults.html" target="_blank" rel="noopener noreferrer" className="font-semibold text-brand-700 hover:underline">
              CDC physical activity guidelines for adults
            </a>{" "}
            call for at least 150 minutes of moderate aerobic activity a
            week. Three short walk-runs plus a couple of walks on off days
            gets a beginner a good share of the way there within the first
            month — and the NHS{" "}
            <a href="https://www.nhs.uk/live-well/exercise/get-running-with-couch-to-5k/" target="_blank" rel="noopener noreferrer" className="font-semibold text-brand-700 hover:underline">
              Couch to 5K program
            </a>{" "}
            is built on the same three-sessions-a-week walk-run structure,
            which tells you how mainstream this approach is. Fuel matters
            too: our guide on{" "}
            <Link href="/what-to-eat-before-and-after-a-run" className="font-semibold text-brand-700 hover:underline">
              what to eat before and after a run
            </Link>{" "}
            covers the simple timing rules so a bad stomach does not become
            mistake number ten.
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
            Start the beginner 5K plan in Stride
          </h2>
          <p className="mx-auto mt-2 max-w-md text-cream/70">
            Create a free Stride account and start the 8-week beginner 5K
            plan. The walk-run sessions are laid out week by week, and each
            run you log builds the record you compare against — not anyone
            else&apos;s.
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
