import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ArticleByline from "@/components/ArticleByline";

const SLUG = "/dumbbell-workout-for-beginners";
const TITLE = "Dumbbell Workout for Beginners: A Simple At-Home Routine";
const DESCRIPTION =
  "A dumbbell workout for beginners you can do at home: five basic moves, one pair of dumbbells, three days a week, and a simple way to progress.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: SLUG },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: SLUG,
    type: "article",
    images: ["/guides/dumbbell.webp"],
  },
};

const workout = [
  { move: "Goblet Squat", sets: "3 × 10–12", rest: "60–90 sec", works: "Legs and glutes" },
  { move: "Dumbbell Floor Press", sets: "3 × 10–12", rest: "60–90 sec", works: "Chest, shoulders, arms" },
  { move: "One-Arm Bent-Over Row", sets: "3 × 10–12 each side", rest: "60 sec", works: "Back and biceps" },
  { move: "Romanian Deadlift", sets: "3 × 10–12", rest: "60–90 sec", works: "Hamstrings and glutes" },
  { move: "Glute Bridge", sets: "3 × 12–15", rest: "60 sec", works: "Glutes and core" },
];

const cues = [
  {
    title: "Goblet squat",
    fix: "Hold one dumbbell vertically against your chest, both hands under the top end. Feet about shoulder width. Sit your hips back and down like you are aiming for a chair behind you, keep your chest tall, and stand back up by pushing the floor away. Your heels stay down the whole time. If your heels lift, the weight is probably too heavy or you are tipping forward — slow down and sit back more.",
  },
  {
    title: "Dumbbell floor press",
    fix: "Lie on your back on the floor, knees bent, a dumbbell in each hand at chest height. Press them straight up until your arms are straight, then lower until your upper arms rest lightly on the floor. The floor is the point: it stops the weights at a safe depth, so there is no guessing about how low to go, and no bench to buy.",
  },
  {
    title: "One-arm bent-over row",
    fix: "Put your left knee and left hand on a sturdy chair or couch edge, right foot on the floor, back flat. Hold the dumbbell in your right hand, arm hanging straight down. Pull it up to your ribs, elbow close to your body, then lower it slowly. If your back rounds or you are swinging the weight up, it is too heavy. Do all the reps on one side, then switch.",
  },
  {
    title: "Romanian deadlift",
    fix: "Stand tall holding a dumbbell in each hand in front of your thighs. With a slight bend in your knees, push your hips back — like closing a car door with your backside — and let the weights slide down the front of your legs. Stop when your hamstrings feel a strong stretch, usually around knee to shin height, keeping your back flat. Stand up by squeezing your glutes. This is a hip move, not a squat and not a back exercise.",
  },
  {
    title: "Glute bridge",
    fix: "Lie on your back, knees bent, feet flat, a dumbbell resting across your hips if you want the extra load (hold it steady with both hands). Push through your heels and lift your hips until your body is a straight line from knees to shoulders. Squeeze your glutes hard for a second at the top, then lower slowly. If you feel it mostly in your lower back, tuck your ribs down and lift a little less high.",
  },
];

const mistakes = [
  {
    title: "Buying the heaviest dumbbells first.",
    fix: "A pair of 25s sounds efficient until every upper-body move is too heavy and every leg move is too light. Adjustable dumbbells solve this in one purchase, which is why they are the first thing I tell home beginners to look at. If you are starting with fixed pairs, a lighter pair (8s or 10s) plus one heavier single for squats and deadlifts covers this whole workout.",
  },
  {
    title: "Going too heavy because the first reps felt easy.",
    fix: "Rep three always feels easy. Judge the weight by the last two reps of the last set: those should be hard, with your form still clean. If you could have done five more, go up next time. If your form fell apart, go down. One honest set tells you more than a guess does.",
  },
  {
    title: "Rushing the lowering part.",
    fix: "Lowering the weight slowly is half the exercise. Count two seconds down on every rep. It makes a light dumbbell feel heavier, which matters at home where you may only have one or two weights — and it is where a lot of the strength actually gets built.",
  },
  {
    title: "Doing a different workout every time.",
    fix: "Random workouts feel fun for a week and then stall, because nothing ever gets practised or progressed. Run this same workout for at least four weeks. You will get better at the moves, the weights will start moving up, and that progress is the thing that keeps people training.",
  },
];

const faqs = [
  {
    q: "What size dumbbells should a beginner start with?",
    a: "It depends on the move, which is the honest answer. Most beginners can goblet squat and deadlift 15–25 lb on day one, but press and row closer to 8–15 lb. That is exactly why adjustable dumbbells are the practical first buy. With fixed weights, start lighter than you think: you can always add reps and slow the lowering down to make a light weight work harder.",
  },
  {
    q: "How many days a week should I do this dumbbell workout?",
    a: "Three non-consecutive days — Monday, Wednesday, Friday is the classic layout — with at least one rest day between sessions, because you are training the same muscles each time. Two days a week still works if that is what your schedule holds. Stride's guide to how many days a week a beginner should work out walks through the 2-day and 3-day versions.",
  },
  {
    q: "Can I build strength with just dumbbells at home?",
    a: "Yes. Your muscles respond to hard work and progression, not to where the weight came from. A dumbbell routine you can progress — more reps, then more weight — covers the major movement patterns: squat, hinge, push, pull. Federal activity guidelines call for muscle-strengthening work on at least two days a week, and this workout clears that bar from your living room.",
  },
  {
    q: "How do I know when to move up in weight?",
    a: "Use the top of the rep range. When you can do 12 clean reps on every set of a move, two workouts in a row, go up by the smallest jump you have — usually 2.5 to 5 lb — and drop back to 10 reps. Small jumps, taken regularly, add up fast: 5 lb a month is 60 lb in a year.",
  },
  {
    q: "Should I be sore after a dumbbell workout?",
    a: "Some soreness in the first week or two is normal, especially in your legs after squats and deadlifts. It fades as your body adapts to the moves. Sharp pain, joint pain, or soreness that changes how you walk for days is not normal — that is a sign to stop, check your form, and lighten the weight. If it keeps happening, get it looked at before you keep training through it.",
  },
];

export default function DumbbellWorkoutForBeginnersPage() {
  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: TITLE,
    description: DESCRIPTION,
    image: "https://www.stridefitapp.com/guides/dumbbell.webp",
    datePublished: "2026-12-15",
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
          Workouts · Strength
        </p>
        <h1 className="mt-3 font-display text-5xl uppercase leading-[0.95] tracking-wide text-ink sm:text-6xl">
          Dumbbell workout for beginners: a simple at-home routine
        </h1>
        <ArticleByline published="Dec 15, 2026" readMinutes={8} />

        <p className="mt-6 leading-relaxed text-muted">
          You do not need a gym to start strength training. You need one
          pair of dumbbells, about six feet of floor, and a workout simple
          enough that you will actually repeat it. This is that workout:
          five basic moves that cover your whole body, three days a week,
          about 35 minutes a session.
        </p>
        <p className="mt-3 leading-relaxed text-muted">
          It is the routine I hand beginners who just bought their first
          dumbbells and are standing in the garage wondering what to do
          with them. Nothing here needs a bench, a rack, or a spotter.
        </p>

        <div className="mt-8 rounded-3xl bg-sand p-6">
          <h2 className="font-display text-3xl uppercase tracking-wide text-ink">
            The short version
          </h2>
          <ul className="mt-3 list-disc space-y-2 pl-5 leading-relaxed text-slate-700">
            <li>
              <strong className="text-ink">Five moves, three sets each.</strong>{" "}
              Goblet squat, floor press, one-arm row, Romanian deadlift,
              glute bridge. That is the whole workout.
            </li>
            <li>
              <strong className="text-ink">Three days a week, never back to back.</strong>{" "}
              Monday, Wednesday, Friday works. So does any layout with a
              rest day between sessions.
            </li>
            <li>
              <strong className="text-ink">Start lighter than you think.</strong>{" "}
              Clean form with a light weight beats sloppy reps with a heavy
              one, every time.
            </li>
            <li>
              <strong className="text-ink">Progress in small steps.</strong>{" "}
              Hit 12 clean reps on every set twice in a row, then go up
              2.5 to 5 lb and drop back to 10 reps.
            </li>
          </ul>
        </div>

        <section className="mt-10">
          <h2 className="font-display text-4xl uppercase tracking-wide text-ink">
            What you need (and what you don&apos;t)
          </h2>
          <p className="mt-3 leading-relaxed text-muted">
            One pair of dumbbells is enough to start. Adjustable dumbbells
            are the best first buy for home training, because the right
            weight for a squat is not the right weight for a press — most
            beginners can squat and deadlift 15–25 lb on day one but press
            closer to 8–15 lb. An adjustable pair that runs from about 5
            to 25 lb per hand covers a beginner for months. If you already
            own one fixed pair, use it and adjust the reps: lighter weights
            get more reps and a slower lowering phase, heavier weights get
            fewer reps.
          </p>
          <p className="mt-3 leading-relaxed text-muted">
            That is the whole equipment list. No bench — the floor press
            uses the floor on purpose. No mat, unless your floor is hard
            and your knees complain during rows. A sturdy chair or the edge
            of a couch works for the row. I do this workout in a garage in
            Northern Kentucky with the dumbbells in one corner and enough
            room to lie down. If you have that much space, you have a gym.
          </p>
          <p className="mt-3 leading-relaxed text-muted">
            Warm up for five minutes before the first set: march in place
            or walk around the block once, do 10 bodyweight squats, 10
            arm circles each way, and one light set of the first move with
            half your working weight or no weight at all. Cold muscles and
            cold joints do not need a heavy first set.
          </p>
        </section>

        <section className="mt-10">
          <h2 className="font-display text-4xl uppercase tracking-wide text-ink">
            The workout
          </h2>
          <p className="mt-3 leading-relaxed text-muted">
            Do the five moves in order, resting between sets. The full
            session takes about 35 minutes. It is built from the same
            moves as Stride&apos;s{" "}
            <Link href="/beginner-strength-plan" className="font-semibold text-brand-700 hover:underline">
              Beginner Strength plan
            </Link>
            , trimmed to the dumbbell-only version.
          </p>
          <div className="mt-4 overflow-x-auto">
            <table className="w-full min-w-[560px] border-collapse overflow-hidden rounded-2xl text-left text-sm">
              <thead>
                <tr className="bg-sand text-ink">
                  <th className="px-4 py-3 font-bold">Move</th>
                  <th className="px-4 py-3 font-bold">Sets × reps</th>
                  <th className="px-4 py-3 font-bold">Rest</th>
                  <th className="px-4 py-3 font-bold">Works</th>
                </tr>
              </thead>
              <tbody>
                {workout.map((w) => (
                  <tr key={w.move} className="border-t border-sand align-top">
                    <td className="px-4 py-3 font-semibold text-ink">{w.move}</td>
                    <td className="px-4 py-3 text-slate-700">{w.sets}</td>
                    <td className="px-4 py-3 text-slate-700">{w.rest}</td>
                    <td className="px-4 py-3 font-semibold text-brand-700">{w.works}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 leading-relaxed text-muted">
            Every rep gets a two-second lowering phase. When the last two
            reps of the last set feel hard but your form holds, the weight
            is right. If you are new to all of this, the first week can be
            two sets per move instead of three — week one is for learning
            the moves, not for proving anything.
          </p>
        </section>

        <section className="mt-10">
          <h2 className="font-display text-4xl uppercase tracking-wide text-ink">
            How to do each move
          </h2>
          <ul className="mt-4 space-y-3">
            {cues.map((c) => (
              <li key={c.title} className="rounded-2xl bg-sand p-4 text-slate-700">
                <strong className="text-ink">{c.title}.</strong> {c.fix}
              </li>
            ))}
          </ul>
          <p className="mt-3 leading-relaxed text-muted">
            Form questions are normal at the start. Stride&apos;s{" "}
            <Link href="/strength-training-for-beginners" className="font-semibold text-brand-700 hover:underline">
              strength training for beginners guide
            </Link>{" "}
            covers the same movement patterns with more detail on stance,
            breathing, and the mistakes that cause most beginner aches.
          </p>
        </section>

        <section className="mt-10">
          <h2 className="font-display text-4xl uppercase tracking-wide text-ink">
            Your first four weeks
          </h2>
          <p className="mt-3 leading-relaxed text-muted">
            Week 1: two sets per move, light weights, learn the shapes.
            Week 2: three sets, same weights, add a rep or two where you
            can. Week 3: three sets, push toward the top of the rep range
            on every move. Week 4: any move where you hit 12 clean reps on
            every set goes up by the smallest weight jump you have, back
            to 10 reps. Then repeat the cycle. That slow loop — reps up,
            weight up, reps back down — is how beginners actually get
            stronger, and it works for months without changing the workout
            itself.
          </p>
          <p className="mt-3 leading-relaxed text-muted">
            On the days between sessions, walk. A 20- to 30-minute walk on
            off days helps with soreness and builds the habit of doing
            something most days, which matters more than any single
            workout. The CDC&apos;s{" "}
            <a href="https://www.cdc.gov/physical-activity-basics/guidelines/adults.html" target="_blank" rel="noopener noreferrer" className="font-semibold text-brand-700 hover:underline">
              physical activity guidelines for adults
            </a>{" "}
            call for at least 150 minutes of moderate aerobic activity a
            week plus muscle-strengthening work on two or more days — this
            routine three days a week plus walks on the off days gets a
            beginner most of the way there.
          </p>
          <p className="mt-3 leading-relaxed text-muted">
            The harder part for most people is not the workout, it is the
            third week, when the newness wears off. That is a scheduling
            problem, not a strength problem — the fix is in our guide on{" "}
            <Link href="/how-to-stick-to-a-workout-routine" className="font-semibold text-brand-700 hover:underline">
              how to stick to a workout routine
            </Link>
            : fixed days, a 10-minute minimum version for bad days, and
            never missing twice in a row.
          </p>
        </section>

        <section className="mt-10">
          <h2 className="font-display text-4xl uppercase tracking-wide text-ink">
            Mistakes that slow beginners down
          </h2>
          <ul className="mt-4 space-y-3">
            {mistakes.map((m) => (
              <li key={m.title} className="rounded-2xl bg-sand p-4 text-slate-700">
                <strong className="text-ink">{m.title}</strong> {m.fix}
              </li>
            ))}
          </ul>
          <p className="mt-3 leading-relaxed text-muted">
            If you have no dumbbells yet, start with Stride&apos;s{" "}
            <Link href="/beginner-bodyweight-workout" className="font-semibold text-brand-700 hover:underline">
              beginner bodyweight workout
            </Link>{" "}
            and switch to this routine when the weights arrive. The habit
            matters more than the equipment.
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
            Log this workout in Stride
          </h2>
          <p className="mx-auto mt-2 max-w-md text-cream/70">
            Create a free Stride account and start the Beginner Strength
            plan. The five moves above are in the workout library with
            demo videos for each one, and you can log your sets, reps, and
            weights as you go.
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
