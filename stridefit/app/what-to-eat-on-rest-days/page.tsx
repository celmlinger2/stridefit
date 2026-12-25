import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ArticleByline from "@/components/ArticleByline";

const SLUG = "/what-to-eat-on-rest-days";
const TITLE = "What to Eat on Rest Days: A Beginner's Guide";
const DESCRIPTION =
  "What to eat on rest days for beginners: keep protein steady, do not slash calories, eat enough carbs, and use a simple plate you can repeat.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: SLUG },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: SLUG,
    type: "article",
    images: ["/guides/rest-days.webp"],
  },
};

const sampleDay = [
  {
    title: "Breakfast — eggs and Greek yogurt",
    detail:
      "Two eggs (about 12 grams of protein) plus a single-serve Greek yogurt (15 to 17 grams) gets you close to 30 grams before you have done anything hard. Add toast or fruit if you are hungry. This is the same breakfast a lot of beginners eat on training days, and that is the point — rest days do not need a separate menu.",
  },
  {
    title: "Lunch — a plate you already know",
    detail:
      "A palm-and-a-half of chicken, turkey, tuna, or beans, a fist of rice, potatoes, or bread, a fist or two of vegetables, and a thumb of fat like olive oil, cheese, or dressing. If lunch is a sandwich at your desk in Cincinnati or leftovers at the kitchen table in Florence, that still counts. Normal food, normal portions.",
  },
  {
    title: "Snack — only if you are actually hungry",
    detail:
      "A rest day is not a reason to force a snack, and it is not a reason to skip one either. Cottage cheese, a handful of nuts with fruit, a glass of milk, or a protein shake you already like are all fine. The test is simple: are you hungry, or are you just near the kitchen?",
  },
  {
    title: "Dinner — protein, carbs, and something green",
    detail:
      "Four ounces of chicken breast is about 31 grams of protein. Salmon, lean ground beef, pork, tofu, or a big bowl of lentil soup land in the same ballpark. Put carbs next to it — rice, pasta, potatoes, bread — even though you did not train today, because tomorrow's workout is fueled by what you eat tonight as much as by what you eat tomorrow morning.",
  },
];

const faqs = [
  {
    q: "Should I eat less on rest days?",
    a: "For most beginners, no — or only a little less without trying. You burn somewhat fewer calories on a day you do not train, but your body is also repairing muscle from the last workout, and that work needs food. A small natural dip because you are less hungry is fine. A planned big cut on every rest day usually just makes the next workout feel flat and makes the plan harder to stick to.",
  },
  {
    q: "How much protein should I eat on a rest day?",
    a: "The same amount as on a training day. Protein is not just a workout-day nutrient — muscle repair runs for a day or two after a session, right through your rest day. A practical beginner target is to get protein at every meal, roughly 25 to 40 grams at a time, spread across the day. Our protein guide works out a full daily number in grams per pound if you want one.",
  },
  {
    q: "Do I need carbs on a rest day if I did not work out?",
    a: "Yes. Carbs refill the glycogen your muscles store for the next session, and that refilling happens on the rest day, not in the five minutes before tomorrow's workout. You do not need to load up, but do not strip carbs out of rest-day meals either. Rice, potatoes, pasta, bread, oats, and fruit all do the job.",
  },
  {
    q: "What if I am hungrier on rest days than training days?",
    a: "That is common and it is not a failure. Hard exercise blunts appetite for a few hours for a lot of people, so hunger often shows up a day late. Eat a real meal, keep the protein in it, and do not try to win the calories back by skipping food the next day. Judge your eating by the week, not by one hungry afternoon.",
  },
  {
    q: "What should I drink on a rest day?",
    a: "Water, mostly, and more than you think. Beginners often drink plenty on workout days because the bottle is right there, then barely drink on rest days. Keep a bottle where you work, refill it at lunch, and have a glass with dinner. Coffee and tea count toward your fluid too. This article is general information, not medical advice — if you have a medical condition that affects diet or fluids, follow your clinician's guidance.",
  },
];

export default function WhatToEatOnRestDaysPage() {
  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: TITLE,
    description: DESCRIPTION,
    image: "https://www.stridefitapp.com/guides/rest-days.webp",
    datePublished: "2026-12-25",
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
          Nutrition · Beginner Basics
        </p>
        <h1 className="mt-3 font-display text-5xl uppercase leading-[0.95] tracking-wide text-ink sm:text-6xl">
          What to eat on rest days
        </h1>
        <ArticleByline published="Dec 25, 2026" readMinutes={8} />

        <p className="mt-6 leading-relaxed text-muted">
          A rest day confuses a lot of beginners. You did not work out, so
          should you eat less? Skip the carbs? Skip the protein shake?
          Most of that worry is not needed. A rest day is when your body
          does a lot of the actual repair work from your last workout,
          and repair work needs food — especially protein, and enough
          total food to get the job done.
        </p>
        <p className="mt-3 leading-relaxed text-muted">
          The short answer is boring, and that is good news: eat mostly
          like you eat on a training day. Keep protein steady, keep carbs
          in your meals, drink water, and do not turn a rest day into a
          punishment day. Here is how that looks in practice.
        </p>

        <div className="mt-8 rounded-3xl bg-sand p-6">
          <h2 className="font-display text-3xl uppercase tracking-wide text-ink">
            On this page
          </h2>
          <ul className="mt-3 list-disc space-y-2 pl-5 leading-relaxed text-slate-700">
            <li>The short version — rest days in three rules</li>
            <li>Do you actually need less food on a rest day?</li>
            <li>Protein stays the same — here is why</li>
            <li>A simple rest-day sample day</li>
            <li>Water, sleep, and the day before a workout</li>
            <li>Three rest-day mistakes to skip</li>
            <li>Frequently asked questions</li>
          </ul>
        </div>

        <div className="mt-8 rounded-3xl bg-sand p-6">
          <h2 className="font-display text-3xl uppercase tracking-wide text-ink">
            The short version
          </h2>
          <ul className="mt-3 list-disc space-y-2 pl-5 leading-relaxed text-slate-700">
            <li>
              <strong className="text-ink">Keep protein the same as training days.</strong>{" "}
              Get it at every meal, roughly 25 to 40 grams at a time.
              Repair does not take the day off, so protein should not
              either.
            </li>
            <li>
              <strong className="text-ink">Do not slash calories on purpose.</strong>{" "}
              Eating a bit less because you are a bit less hungry is
              fine. Planning a big cut for every rest day is not.
            </li>
            <li>
              <strong className="text-ink">Keep carbs in the meals.</strong>{" "}
              Tomorrow&apos;s workout is fueled in part by what you eat
              today. A rest day with no carbs often turns into a flat
              workout the next morning.
            </li>
          </ul>
        </div>

        <section className="mt-10">
          <h2 className="font-display text-4xl uppercase tracking-wide text-ink">
            Do you need less food on a rest day?
          </h2>
          <p className="mt-3 leading-relaxed text-muted">
            A little less, maybe — but not in the way most people do it.
            A 30-minute beginner workout might burn 150 to 300 calories.
            That is a snack or a slightly bigger lunch, not half your
            food for the day. When beginners cut 800 or 1,000 calories
            every rest day because they &quot;did not earn it,&quot; two
            things tend to happen: the next workout feels weak, and by
            the third or fourth day they are hungry enough to blow up
            the whole plan at night.
          </p>
          <p className="mt-3 leading-relaxed text-muted">
            There is also the repair side. After a strength session,
            your muscles are rebuilding for roughly 24 to 48 hours. A
            Tuesday workout is still being repaired on Wednesday, your
            rest day. Food on Wednesday is not extra — it is part of
            Tuesday&apos;s workout, just delivered late. The{" "}
            <a href="https://acsm.org/athletes-kitchen-optimizing-immune-response/" target="_blank" rel="noopener noreferrer" className="font-semibold text-brand-700 hover:underline">
              American College of Sports Medicine
            </a>{" "}
            makes the same basic point in its nutrition guidance for
            active people: eat enough, get protein at each meal, and keep
            carbohydrate steady, because those habits support recovery
            from training — not just the workout you just finished.
          </p>
          <p className="mt-3 leading-relaxed text-muted">
            If your goal involves weight, work from a weekly average,
            not a daily scorecard. Our guide on{" "}
            <Link href="/calories-to-lose-weight" className="font-semibold text-brand-700 hover:underline">
              how many calories to eat to lose weight
            </Link>{" "}
            shows how to set a steady daily target and adjust from the
            trend. A steady target you hit on rest days and training
            days alike beats a roller coaster of big training-day meals
            and tiny rest-day ones.
          </p>
        </section>

        <section className="mt-10">
          <h2 className="font-display text-4xl uppercase tracking-wide text-ink">
            Protein stays the same
          </h2>
          <p className="mt-3 leading-relaxed text-muted">
            This is the rule people get wrong most often. Protein is not
            a pre-workout ritual. It is building material, and your body
            uses it all day, every day — most of all in the day or two
            after you train. Dropping protein on rest days because you
            did not lift that day is like delivering bricks only on the
            days the crew is not working.
          </p>
          <p className="mt-3 leading-relaxed text-muted">
            Keep it practical. Aim for protein at each meal and spread
            it out: roughly 25 to 40 grams at breakfast, lunch, and
            dinner gets most beginners to a solid total without any
            weighing or math at the table. Two eggs and a Greek yogurt
            at breakfast is about 27 to 29 grams. A chicken sandwich at
            lunch and a normal dinner portion of meat, fish, tofu, or
            beans do the rest. If you want a full daily number for your
            body weight, our{" "}
            <Link href="/protein-for-beginners" className="font-semibold text-brand-700 hover:underline">
              protein for beginners
            </Link>{" "}
            guide lays it out in grams per pound, with the cheapest
            foods that get you there. The{" "}
            <a href="https://medlineplus.gov/dietaryproteins.html" target="_blank" rel="noopener noreferrer" className="font-semibold text-brand-700 hover:underline">
              MedlinePlus page on dietary proteins
            </a>{" "}
            is a good plain reference for what protein does and where it
            comes from, if you want to read further.
          </p>
          <p className="mt-3 leading-relaxed text-muted">
            And if logging all of this sounds like a lot, it does not
            have to be exact. Our system for{" "}
            <Link href="/how-to-log-food-without-obsessing" className="font-semibold text-brand-700 hover:underline">
              logging food without obsessing
            </Link>{" "}
            uses ranges and hand portions — a palm of protein, a fist
            of carbs or vegetables, a thumb of fats — which is accurate
            enough for a rest day, or any day.
          </p>
        </section>

        <section className="mt-10">
          <h2 className="font-display text-4xl uppercase tracking-wide text-ink">
            A simple rest-day sample day
          </h2>
          <p className="mt-3 leading-relaxed text-muted">
            No special recipes. This is a normal day of eating for a
            beginner who trained yesterday and trains again tomorrow.
            Use it as a shape, not a script — swap in the foods you
            actually eat at home in Northern Kentucky or anywhere else.
          </p>
          <ul className="mt-4 space-y-3">
            {sampleDay.map((m) => (
              <li key={m.title} className="rounded-2xl bg-sand p-4 text-slate-700">
                <strong className="text-ink">{m.title}.</strong> {m.detail}
              </li>
            ))}
          </ul>
          <p className="mt-3 leading-relaxed text-muted">
            Notice what is not in that day: no separate rest-day
            products, no fasting window, no salad-only lunch. If your
            rest day falls on a holiday or a family dinner — and in late
            December, it probably does — eat the dinner. One meal does
            not change anything. The pattern across the week is what
            counts, and a plan you can live with on a normal Thursday is
            the one still working in February.
          </p>
        </section>

        <section className="mt-10">
          <h2 className="font-display text-4xl uppercase tracking-wide text-ink">
            Water, sleep, and tomorrow
          </h2>
          <p className="mt-3 leading-relaxed text-muted">
            Two rest-day basics get skipped because they are not food.
            First, water. Most beginners carry a bottle to every workout
            and then drink almost nothing on rest days. Keep the bottle
            on your desk, refill it at lunch, and have a glass with
            dinner. If your urine is dark yellow by afternoon, you are
            behind — that is a simple enough check for most people.
          </p>
          <p className="mt-3 leading-relaxed text-muted">
            Second, sleep and timing. A rest day is a good night to eat
            dinner at a normal time and get to bed on schedule, because
            the next session is usually a morning one. If tomorrow is a
            run, dinner tonight is part of your pre-run fuel — our guide
            on{" "}
            <Link href="/what-to-eat-before-and-after-a-run" className="font-semibold text-brand-700 hover:underline">
              what to eat before and after a run
            </Link>{" "}
            covers the morning side of that. And if you are not sure how
            many rest days you should even be taking,{" "}
            <Link href="/how-many-days-a-week-should-you-work-out" className="font-semibold text-brand-700 hover:underline">
              how many days a week a beginner should work out
            </Link>{" "}
            lays out workable two-, three-, and four-day weeks, rest
            days included.
          </p>
        </section>

        <section className="mt-10">
          <h2 className="font-display text-4xl uppercase tracking-wide text-ink">
            Three rest-day mistakes to skip
          </h2>
          <ul className="mt-4 space-y-3">
            <li className="rounded-2xl bg-sand p-4 text-slate-700">
              <strong className="text-ink">Treating food as something you earn.</strong>{" "}
              You did not earn dinner by working out, and you do not lose
              it by resting. That thinking turns every rest day into a
              negotiation and every plan into something you eventually
              quit.
            </li>
            <li className="rounded-2xl bg-sand p-4 text-slate-700">
              <strong className="text-ink">Cutting carbs to zero for the day.</strong>{" "}
              Low energy tomorrow is the usual result. Keep a normal
              portion of rice, potatoes, pasta, bread, or oats at lunch
              and dinner.
            </li>
            <li className="rounded-2xl bg-sand p-4 text-slate-700">
              <strong className="text-ink">Making up for a big day by eating almost nothing.</strong>{" "}
              Ate a lot yesterday? Go back to normal today. The fix for
              one big day is a normal day, not a punished one.
            </li>
          </ul>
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
            Log the rest day too
          </h2>
          <p className="mx-auto mt-2 max-w-md text-cream/70">
            Create a free Stride account and log your food on rest days
            the same way you log a workout. Two minutes, ranges not exact
            numbers, and your week actually makes sense when you look
            back at it.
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
          nutrition and fitness information only and is not a substitute for
          professional medical advice, diagnosis, or treatment. If you have
          a health condition, are managing diabetes, or have been inactive
          for a long time, talk to a qualified professional before changing
          how you eat or exercise.
        </p>
      </main>
      <Footer />
    </div>
  );
}
