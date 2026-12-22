import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ArticleByline from "@/components/ArticleByline";

const SLUG = "/how-to-warm-up-before-a-run";
const TITLE = "How to Warm Up Before a Run (and Cool Down After)";
const DESCRIPTION =
  "A simple 5-minute warm-up for beginner runners: brisk walking, four dynamic moves, and an easy cool-down walk — no stretching routine or equipment needed.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: SLUG },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: SLUG,
    type: "article",
    images: ["/guides/warm-up.webp"],
  },
};

const warmupMoves = [
  {
    title: "Brisk walk — 3 to 5 minutes",
    detail:
      "This is the warm-up. Start at an easy stroll for the first minute, then build to a pace where you are breathing a little harder and could still hold a conversation. By minute four or five your legs should feel warm and loose. Walking raises your body temperature, gets blood moving to your calves, quads, and hips, and lets your joints ease into the work instead of taking the first run interval cold. On a cold morning — and a December morning on the riverfront in Cincinnati counts — take the full five minutes. In July, three is usually enough.",
  },
  {
    title: "Leg swings — 10 each side",
    detail:
      "Stand next to a bench, a fence, or a parked car for balance. Swing one leg forward and back like a pendulum, starting small and letting the swing grow a little with each rep. Ten swings, then switch sides. This moves your hips through the range they will use when you run, without holding anything in a stretched position. If there is nothing to hold onto, do these at home against a wall before you leave — or skip them and add a minute to the walk. The walk matters more than any single move here.",
  },
  {
    title: "Walking lunges — 6 each side",
    detail:
      "Take a long step forward, bend both knees until your front thigh is close to parallel with the ground, then step the back foot through into the next lunge. Keep your torso tall and your steps controlled — this is a warm-up, not a workout, so shallow lunges are fine if deep ones feel wobbly. Twelve total steps covers it. You are waking up your glutes and quads and rehearsing balance on one leg at a time, which is basically what running is.",
  },
  {
    title: "Ankle bounces and calf raises — 15 of each",
    detail:
      "With your feet hip-width apart, bounce lightly on the balls of your feet for fifteen reps, barely leaving the ground. Then do fifteen slow calf raises: up onto your toes, pause a second, lower back down. Your calves and Achilles take the first hit on every stride, and they are the spot beginners complain about most in the first few weeks. Thirty seconds of bounces and raises is cheap insurance before you ask them to work.",
  },
  {
    title: "Easy first interval — 2 to 3 minutes",
    detail:
      "Whatever your plan says, make the first run interval easier than the rest. If you are doing walk-run intervals, run the first one at a pace where you could talk in full sentences, not just short ones. Think of it as the second half of the warm-up. Most beginners who say a run felt awful start to feel fine around minute ten — that is their warm-up finishing mid-run. Starting easy moves that moment to before the run really starts.",
  },
];

const faqs = [
  {
    q: "How long should a beginner warm up before a run?",
    a: "Five minutes is enough for most beginner runs: three to five minutes of brisk walking, plus a minute or two of simple dynamic moves like leg swings and walking lunges if you want them. On cold mornings, or before a harder session or a race, take closer to ten minutes and finish with a couple of very easy run minutes.",
  },
  {
    q: "Should I stretch before a run?",
    a: "Skip the long static stretches before you run — holding a cold muscle in a stretched position for 30 seconds does not prepare it to run, and it can temporarily make the muscle weaker. Save static stretching for after the run, when your muscles are warm, if it feels good. Before the run, use movement instead: walking, leg swings, lunges, and calf raises.",
  },
  {
    q: "What is a good cool-down after a run?",
    a: "Walk for three to five minutes, easing from a brisk pace down to a stroll, and let your breathing settle before you stop moving completely. After that, a few gentle static stretches for calves, quads, and hamstrings — 20 to 30 seconds each, no bouncing — are fine if they feel good. The walk is the part that matters most; the stretching is optional.",
  },
  {
    q: "Do I need to warm up before a walk-run session?",
    a: "Yes, but it is built in if you start right. Begin every walk-run session with four to five minutes of plain walking before the first run interval — that is exactly how Stride's beginner 5K plan sessions open. The warm-up walk and the session are the same outing; you do not need a separate routine before you leave the house.",
  },
  {
    q: "What happens if I skip the warm-up?",
    a: "One skipped warm-up will not ruin you, but the first few minutes of your run will feel harder than they should, and cold, stiff calves and Achilles are a common source of early beginner aches. The warm-up costs five minutes you were going to spend walking anyway in a walk-run session. It is the cheapest performance upgrade a beginner can make. This article is general information, not medical advice — if you have pain that keeps coming back, get it checked.",
  },
];

export default function WarmUpBeforeRunPage() {
  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: TITLE,
    description: DESCRIPTION,
    image: "https://www.stridefitapp.com/guides/warm-up.webp",
    datePublished: "2026-12-22",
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
          How to warm up before a run (and cool down after)
        </h1>
        <ArticleByline published="Dec 22, 2026" readMinutes={8} />

        <p className="mt-6 leading-relaxed text-muted">
          Most beginners either skip the warm-up completely or picture
          something complicated — a stretching routine on the driveway
          while the neighbors watch. Neither is right. A good warm-up for
          a beginner runner is five minutes long, most of it is just
          walking, and it is the difference between a run that feels rough
          for the first mile and one that feels fine from the start.
        </p>
        <p className="mt-3 leading-relaxed text-muted">
          Here is the whole system: a five-minute warm-up built around a
          brisk walk, four simple moves you can add when you have time,
          and a cool-down that takes three to five minutes at the end.
          No equipment, no floor work, nothing you need a video to learn.
        </p>

        <div className="mt-8 rounded-3xl bg-sand p-6">
          <h2 className="font-display text-3xl uppercase tracking-wide text-ink">
            On this page
          </h2>
          <ul className="mt-3 list-disc space-y-2 pl-5 leading-relaxed text-slate-700">
            <li>The short version — if you only do one thing</li>
            <li>The 5-minute warm-up, move by move</li>
            <li>The cool-down: 5 minutes at the end</li>
            <li>Warm-ups for harder days and race day</li>
            <li>Three warm-up mistakes to skip</li>
            <li>Frequently asked questions</li>
          </ul>
        </div>

        <div className="mt-8 rounded-3xl bg-sand p-6">
          <h2 className="font-display text-3xl uppercase tracking-wide text-ink">
            The short version
          </h2>
          <ul className="mt-3 list-disc space-y-2 pl-5 leading-relaxed text-slate-700">
            <li>
              <strong className="text-ink">Walk briskly for 3 to 5 minutes first.</strong>{" "}
              That walk is a real warm-up, not a delay. Every session in
              our beginner plans starts this way.
            </li>
            <li>
              <strong className="text-ink">Move, don&apos;t stretch, before the run.</strong>{" "}
              Leg swings, walking lunges, and calf raises beat holding
              static stretches on cold muscles.
            </li>
            <li>
              <strong className="text-ink">Cool down with a walk, not a stop.</strong>{" "}
              Walk the last 3 to 5 minutes home instead of ending the run
              at your front door and sitting down.
            </li>
          </ul>
        </div>

        <section className="mt-10">
          <h2 className="font-display text-4xl uppercase tracking-wide text-ink">
            The 5-minute warm-up, move by move
          </h2>
          <p className="mt-3 leading-relaxed text-muted">
            Do these in order. The walk alone is a complete warm-up for an
            easy beginner run — the moves after it are the upgrade, not
            the requirement. If you are short on time, cut the moves, not
            the walk.
          </p>
          <ul className="mt-4 space-y-3">
            {warmupMoves.map((m) => (
              <li key={m.title} className="rounded-2xl bg-sand p-4 text-slate-700">
                <strong className="text-ink">{m.title}.</strong> {m.detail}
              </li>
            ))}
          </ul>
          <p className="mt-3 leading-relaxed text-muted">
            Skipping the warm-up was number five on our list of{" "}
            <Link href="/beginner-running-mistakes" className="font-semibold text-brand-700 hover:underline">
              beginner running mistakes
            </Link>{" "}
            — this routine is the full fix. And if you are following the{" "}
            <Link href="/beginner-5k-training-plan" className="font-semibold text-brand-700 hover:underline">
              8-week beginner 5K training plan
            </Link>
            , you are already doing the most important part: every session
            in that plan opens with a walking warm-up before the first run
            interval.
          </p>
        </section>

        <section className="mt-10">
          <h2 className="font-display text-4xl uppercase tracking-wide text-ink">
            The cool-down: 5 minutes at the end
          </h2>
          <p className="mt-3 leading-relaxed text-muted">
            The cool-down is simpler than the warm-up. When your last run
            interval ends, keep walking. Start at the brisk pace you warmed
            up with and ease down to a normal stroll over three to five
            minutes, until your breathing is back to where you could hold a
            full conversation without thinking about it. Stopping dead the
            second a run ends — sitting in the car, standing in a hot
            shower — is when beginners get lightheaded or find their legs
            stiffening up on the drive home. The walk down is what lets
            your heart rate come down gradually.
          </p>
          <p className="mt-3 leading-relaxed text-muted">
            Once you are home and your muscles are warm, gentle static
            stretching is fine if you like it: calves against a wall, a
            standing quad stretch holding a chair, a figure-four for your
            hips, 20 to 30 seconds each, no bouncing, nothing that hurts.
            Treat it as optional maintenance, not a requirement. What you
            do in the next hour matters more than the stretching: water,
            and a real meal or snack with protein and carbs within a
            couple of hours. Our guide on{" "}
            <Link href="/what-to-eat-before-and-after-a-run" className="font-semibold text-brand-700 hover:underline">
              what to eat before and after a run
            </Link>{" "}
            covers the simple version of that.
          </p>
          <p className="mt-3 leading-relaxed text-muted">
            The{" "}
            <a href="https://www.mayoclinic.org/healthy-lifestyle/fitness/in-depth/exercise/art-20045506" target="_blank" rel="noopener noreferrer" className="font-semibold text-brand-700 hover:underline">
              Mayo Clinic&apos;s exercise guidance
            </a>{" "}
            makes the same basic point this whole article is built on:
            warm up with a few minutes of the same activity at a slower
            pace, and cool down the same way, because easing in and out
            lets your body adjust gradually instead of all at once. The{" "}
            <a href="https://www.nhs.uk/live-well/exercise/get-running-with-couch-to-5k/" target="_blank" rel="noopener noreferrer" className="font-semibold text-brand-700 hover:underline">
              NHS Couch to 5K program
            </a>{" "}
            builds a five-minute brisk walk into the start and end of
            every single session, which is about as mainstream as a
            warm-up routine gets.
          </p>
        </section>

        <section className="mt-10">
          <h2 className="font-display text-4xl uppercase tracking-wide text-ink">
            Harder days and race day
          </h2>
          <p className="mt-3 leading-relaxed text-muted">
            For an easy run, the five-minute version above is the whole
            job. Two situations call for a little more. Before a harder
            session — intervals, a tempo effort, anything where the plan
            asks you to run fast — extend the walk to five full minutes,
            add all four moves, then run easy for two to three minutes
            before the first fast rep. Cold muscles handle easy pace fine;
            fast pace is where a short warm-up shows.
          </p>
          <p className="mt-3 leading-relaxed text-muted">
            On race day, timing is the tricky part, not the routine. At a
            local 5K around Cincinnati or Northern Kentucky, you might
            warm up and then stand in a start corral for fifteen minutes
            cooling back down. So warm up later than feels natural: finish
            your walking and easy jogging about ten minutes before the
            start, keep your layers on until the last few minutes, and
            walk around instead of standing still while you wait. Then
            treat the first half mile of the race itself as the end of the
            warm-up — start controlled, and let the pace come to you. Our{" "}
            <Link href="/beginners-guide-to-running-walking" className="font-semibold text-brand-700 hover:underline">
              beginner&apos;s guide to running and walking
            </Link>{" "}
            covers the walk-run structure that gets you to that start line
            in the first place.
          </p>
        </section>

        <section className="mt-10">
          <h2 className="font-display text-4xl uppercase tracking-wide text-ink">
            Three warm-up mistakes to skip
          </h2>
          <ul className="mt-4 space-y-3">
            <li className="rounded-2xl bg-sand p-4 text-slate-700">
              <strong className="text-ink">Long static stretching first.</strong>{" "}
              Toe touches and a 30-second quad pull on cold legs do not
              prepare you to run. Save holds for after the run; use
              movement before it.
            </li>
            <li className="rounded-2xl bg-sand p-4 text-slate-700">
              <strong className="text-ink">A warm-up that becomes a workout.</strong>{" "}
              If your warm-up leaves you tired, it was too much. Lunges
              should be shallow, bounces light, and the walk brisk, not
              breathless. You should finish the warm-up feeling ready, not
              spent.
            </li>
            <li className="rounded-2xl bg-sand p-4 text-slate-700">
              <strong className="text-ink">Warming up, then sitting around.</strong>{" "}
              A warm-up fades in about fifteen minutes. If you warm up and
              then scroll your phone in the car for twenty minutes, you
              are cold again. Warm up last, then go.
            </li>
          </ul>
          <p className="mt-3 leading-relaxed text-muted">
            One last thing, because it comes up every winter: cold weather
            does not change the routine, it just stretches it. Give the
            walk the full five minutes, keep a hat and gloves on for the
            first part of the run, and expect the first interval to feel
            harder than usual. That is the temperature, not your fitness
            going backwards.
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
            Put the warm-up on autopilot
          </h2>
          <p className="mx-auto mt-2 max-w-md text-cream/70">
            Create a free Stride account and start the 8-week beginner 5K
            plan. Every session already opens with a warm-up walk and ends
            with a cool-down, so you just follow the plan and log the run.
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
