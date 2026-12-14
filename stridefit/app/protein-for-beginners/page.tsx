import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ArticleByline from "@/components/ArticleByline";

const SLUG = "/protein-for-beginners";
const TITLE = "Protein for Beginners: How Much Do You Actually Need?";
const DESCRIPTION =
  "How much protein do beginners actually need? A simple grams-per-pound guide, cheap everyday sources, and how to hit your target without living on shakes.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: SLUG },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: SLUG,
    type: "article",
    images: ["/guides/protein.webp"],
  },
};

const targets = [
  { weight: "130 lb", sedentary: "47 g", active: "85–105 g" },
  { weight: "150 lb", sedentary: "55 g", active: "100–120 g" },
  { weight: "170 lb", sedentary: "62 g", active: "110–135 g" },
  { weight: "190 lb", sedentary: "69 g", active: "125–150 g" },
  { weight: "210 lb", sedentary: "76 g", active: "135–165 g" },
];

const sources = [
  { food: "Greek yogurt, plain nonfat (¾ cup)", protein: "15–17 g", note: "Breakfast or snack; add berries instead of buying the sweetened cups" },
  { food: "Two large eggs", protein: "12 g", note: "About 35 cents an egg at most Cincinnati-area grocery stores" },
  { food: "Chicken breast (4 oz cooked)", protein: "31 g", note: "Buy family packs on sale and freeze what you won't use in two days" },
  { food: "Canned tuna (1 can, drained)", protein: "20–25 g", note: "Check the label — cans vary more than you'd expect" },
  { food: "Cottage cheese (½ cup)", protein: "12–14 g", note: "Works on toast, with fruit, or straight from the tub" },
  { food: "Ground turkey, 93% lean (4 oz cooked)", protein: "21–22 g", note: "Tacos, pasta sauce, and stuffed peppers all count" },
  { food: "Black beans (1 cup cooked)", protein: "15 g", note: "Cheapest protein on this list; pair with rice across the day" },
  { food: "Milk (1 cup)", protein: "8 g", note: "The glass with dinner counts too — it adds up" },
  { food: "Protein shake (1 scoop powder)", protein: "20–25 g", note: "Convenient, not magic. Food first, shake when the day gets away from you" },
];

const mistakes = [
  {
    title: "Saving all your protein for dinner.",
    fix: "Most beginners eat almost no protein at breakfast, a little at lunch, then a giant chicken breast at night. Your body uses protein across the day, and a huge single serving is harder to enjoy and harder to repeat. Spread it out: aim for a palm-sized portion — roughly 25–40 grams — at each meal, and the daily total mostly takes care of itself.",
  },
  {
    title: "Buying supplements before fixing meals.",
    fix: "Powder, bars, and protein water all cost more per gram than eggs, Greek yogurt, or beans, and none of them do anything the food doesn't. If your meals are already close to your target, a shake is a fine convenience. If they're nowhere near it, a $40 tub won't rescue the day — a rotisserie chicken will, for about eight bucks.",
  },
  {
    title: "Chasing the highest number you saw online.",
    fix: "Bodybuilding forums throw around 1 gram per pound of bodyweight or more. That's a target for people deep into serious training, not a requirement for someone in their first months. Eating far past what you need doesn't build extra muscle — the extra just becomes expensive calories, and a target you can't hit is a target you'll quit.",
  },
];

const faqs = [
  {
    q: "Do I need protein powder to build muscle?",
    a: "No. Powder is just food in a convenient form — about 20–25 grams of protein per scoop, the same as a serving of Greek yogurt plus a glass of milk. It's useful on rushed days, but plenty of people build strength eating ordinary meals. If you hate shakes, skip them entirely and add an egg or a yogurt instead.",
  },
  {
    q: "What if I'm trying to lose weight?",
    a: "Protein matters more, not less, when you're eating fewer calories: it helps you stay full between meals and helps you keep muscle while the weight comes off. Aim for the top of the active range above, and pair it with a modest calorie deficit rather than a crash diet. Stride's calorie guide walks through finding that deficit number.",
  },
  {
    q: "Can you eat too much protein?",
    a: "For generally healthy adults, intakes in the ranges in this guide are widely considered safe. If you have kidney disease or another condition your doctor monitors, ask them before raising your protein — that's a real exception, not fine print. For everyone else, the practical risk of a high target isn't harm, it's that the goal gets so hard to hit you stop trying.",
  },
  {
    q: "Does protein timing matter — do I need a shake right after my workout?",
    a: "Not really, not at beginner level. The old '30-minute window' has not held up as a make-or-break rule. What predicts results is your total across the day and across the week. Eat a normal protein-containing meal sometime in the few hours after training and you're covered.",
  },
  {
    q: "I'm vegetarian. Can I hit these numbers?",
    a: "Yes, it just takes one extra bit of planning. Greek yogurt, eggs, cottage cheese, and milk do heavy lifting if you eat dairy and eggs. Fully plant-based? Build meals around beans, lentils, tofu, tempeh, and edamame, and expect portions to be a little bigger — a cup of lentils has about 18 grams, so two bean-based meals plus a soy or pea-protein snack gets most people there.",
  },
];

export default function ProteinForBeginnersPage() {
  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: TITLE,
    description: DESCRIPTION,
    image: "https://www.stridefitapp.com/guides/protein.webp",
    datePublished: "2026-12-09",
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
          Nutrition · Protein basics
        </p>
        <h1 className="mt-3 font-display text-5xl uppercase leading-[0.95] tracking-wide text-ink sm:text-6xl">
          Protein for beginners: how much do you actually need?
        </h1>
        <ArticleByline published="Dec 9, 2026" readMinutes={8} />

        <p className="mt-6 leading-relaxed text-muted">
          Ask ten people how much protein you need and you&apos;ll get ten
          answers, most of them bigger than the last. One gram per pound. Two
          grams per kilo. A shake within thirty minutes or the workout
          doesn&apos;t count. It&apos;s enough to make a beginner close the
          tab and eat whatever was already in the fridge.
        </p>
        <p className="mt-3 leading-relaxed text-muted">
          Here&apos;s the calmer version. There is a floor almost everyone
          should clear, a practical range for people who are training, and a
          point past which more stops helping. This guide gives you all
          three, in plain grams, with the everyday foods that actually get
          you there.
        </p>

        <div className="mt-8 rounded-3xl bg-sand p-6">
          <h2 className="font-display text-3xl uppercase tracking-wide text-ink">
            The short version
          </h2>
          <ul className="mt-3 list-disc space-y-2 pl-5 leading-relaxed text-slate-700">
            <li>
              <strong className="text-ink">The floor is about 0.36 grams per pound of bodyweight a day</strong>{" "}
              — the general recommended minimum for adults. For a 170-pound
              person, that&apos;s roughly 62 grams.
            </li>
            <li>
              <strong className="text-ink">If you&apos;re training, aim for 0.65–0.8 grams per pound.</strong>{" "}
              That same 170-pound beginner lands around 110–135 grams a day —
              enough to support building strength and muscle.
            </li>
            <li>
              <strong className="text-ink">Spread it across meals.</strong>{" "}
              Roughly 25–40 grams at breakfast, lunch, and dinner beats one
              giant serving at night.
            </li>
            <li>
              <strong className="text-ink">Food first, supplements last.</strong>{" "}
              Eggs, Greek yogurt, chicken, beans, and milk cover most people
              for a few dollars a day. A shake is a backup, not a requirement.
            </li>
          </ul>
        </div>

        <section className="mt-10">
          <h2 className="font-display text-4xl uppercase tracking-wide text-ink">
            Where these numbers come from
          </h2>
          <p className="mt-3 leading-relaxed text-muted">
            The floor — 0.8 grams per kilogram of bodyweight, about 0.36
            grams per pound — is the recommended dietary allowance used in
            the U.S. Dietary Guidelines. It&apos;s the minimum to avoid
            deficiency in a mostly sedentary adult, not a target for someone
            lifting weights or running. Research on active people, including
            the International Society of Sports Nutrition&apos;s position
            stand, puts the useful range for building and keeping muscle at
            roughly 1.4–2.0 grams per kilogram — about 0.65–0.9 grams per
            pound. Beginners do well at the lower half of that range: your
            training is new, your appetite for chicken breast has limits,
            and consistency with a reachable number beats a heroic number
            you abandon by Thursday.
          </p>
          <p className="mt-3 leading-relaxed text-muted">
            One adjustment worth knowing: if you carry a lot of extra weight,
            calculating from your current weight can overshoot. Use a
            realistic goal weight in the table instead — the target will be
            lower, more achievable, and still plenty.
          </p>
          <div className="mt-4 overflow-x-auto">
            <table className="w-full min-w-[520px] border-collapse overflow-hidden rounded-2xl text-left text-sm">
              <thead>
                <tr className="bg-sand text-ink">
                  <th className="px-4 py-3 font-bold">Bodyweight</th>
                  <th className="px-4 py-3 font-bold">Minimum (sedentary)</th>
                  <th className="px-4 py-3 font-bold">Training range</th>
                </tr>
              </thead>
              <tbody>
                {targets.map((t) => (
                  <tr key={t.weight} className="border-t border-sand align-top">
                    <td className="px-4 py-3 font-semibold text-ink">{t.weight}</td>
                    <td className="px-4 py-3 text-slate-700">{t.sedentary}</td>
                    <td className="px-4 py-3 font-semibold text-brand-700">{t.active}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 leading-relaxed text-muted">
            If you&apos;d rather not do the math at all, Stride&apos;s{" "}
            <Link href="/calculators/macros" className="font-semibold text-brand-700 hover:underline">
              free macro calculator
            </Link>{" "}
            sets a protein target from your weight and goal, and the guide to{" "}
            <Link href="/how-to-track-macros" className="font-semibold text-brand-700 hover:underline">
              how to track macros
            </Link>{" "}
            shows how protein fits alongside carbs and fat.
          </p>
        </section>

        <section className="mt-10">
          <h2 className="font-display text-4xl uppercase tracking-wide text-ink">
            What 120 grams actually looks like
          </h2>
          <p className="mt-3 leading-relaxed text-muted">
            A number like 120 grams means nothing until it&apos;s sitting on
            plates. Here&apos;s an ordinary day — no powders, nothing you
            can&apos;t buy at a regular grocery store in Florence or anywhere
            else:
          </p>
          <ul className="mt-3 list-disc space-y-2 pl-5 leading-relaxed text-slate-700">
            <li><strong className="text-ink">Breakfast (~30 g):</strong> two scrambled eggs (12 g), a Greek yogurt cup (15 g), coffee with milk (2–3 g).</li>
            <li><strong className="text-ink">Lunch (~38 g):</strong> a turkey and cheese sandwich on whole grain — about 4 oz of turkey (22 g), a slice of cheese (6 g), and the bread itself adds roughly 8 g across two slices.</li>
            <li><strong className="text-ink">Snack (~13 g):</strong> half a cup of cottage cheese, or a small handful of peanuts plus a cheese stick.</li>
            <li><strong className="text-ink">Dinner (~40 g):</strong> 4 oz of chicken breast (31 g) with a cup of rice and vegetables (about 6–8 g combined).</li>
          </ul>
          <p className="mt-3 leading-relaxed text-muted">
            That&apos;s roughly 120 grams from food most people already eat —
            the change is mostly portion awareness, not a new diet. Notice
            the quiet contributors: bread, rice, milk, cheese. Protein hides
            in ordinary food, which is why logging for even one week surprises
            people. They&apos;re usually closer than they thought, and the gap
            is often just breakfast.
          </p>
        </section>

        <section className="mt-10">
          <h2 className="font-display text-4xl uppercase tracking-wide text-ink">
            The cheapest ways to add protein
          </h2>
          <p className="mt-3 leading-relaxed text-muted">
            Ranked by what you get for the money, not by what&apos;s trending.
            Per gram of protein, eggs, milk, dried beans and lentils, and
            store-brand Greek yogurt beat almost everything in the supplement
            aisle — usually by a lot. Keep two or three of these in the house
            and you always have a way to rescue a low day:
          </p>
          <div className="mt-4 overflow-x-auto">
            <table className="w-full min-w-[560px] border-collapse overflow-hidden rounded-2xl text-left text-sm">
              <thead>
                <tr className="bg-sand text-ink">
                  <th className="px-4 py-3 font-bold">Food</th>
                  <th className="px-4 py-3 font-bold">Protein</th>
                  <th className="px-4 py-3 font-bold">Notes</th>
                </tr>
              </thead>
              <tbody>
                {sources.map((s) => (
                  <tr key={s.food} className="border-t border-sand align-top">
                    <td className="px-4 py-3 font-semibold text-ink">{s.food}</td>
                    <td className="px-4 py-3 font-semibold text-brand-700">{s.protein}</td>
                    <td className="px-4 py-3 text-slate-700">{s.note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 leading-relaxed text-muted">
            A practical trick from coaching kids and cooking for a family:
            build dinner around the protein first, then fill the plate.
            Whatever&apos;s left over becomes tomorrow&apos;s lunch, which
            quietly fixes the weakest meal of most people&apos;s day.
          </p>
        </section>

        <section className="mt-10">
          <h2 className="font-display text-4xl uppercase tracking-wide text-ink">
            How to know if you&apos;re getting enough
          </h2>
          <p className="mt-3 leading-relaxed text-muted">
            You don&apos;t need to weigh food forever. Log honestly for five
            to seven days — just to learn, not to be perfect — and look at
            the average, not any single day. If your average is within about
            10 grams of your target, you&apos;re done; eat normally and stop
            thinking about it. If you&apos;re 40 grams under, don&apos;t
            overhaul everything: add one protein food to the meal that&apos;s
            lowest, usually breakfast, and re-check in a week. The guide to{" "}
            <Link href="/how-to-log-food-without-obsessing" className="font-semibold text-brand-700 hover:underline">
              logging food without obsessing
            </Link>{" "}
            covers doing this with ranges and hand portions instead of a food
            scale, and runners can pair this with{" "}
            <Link href="/what-to-eat-before-and-after-a-run" className="font-semibold text-brand-700 hover:underline">
              what to eat before and after a run
            </Link>{" "}
            for training-day timing.
          </p>
          <p className="mt-3 leading-relaxed text-muted">
            Signs you&apos;re probably in the right zone after a few weeks:
            you&apos;re recovering between sessions instead of staying sore
            and flat, your lifts or run paces are inching up, and you&apos;re
            not ravenous an hour after meals. None of those is a lab test —
            they&apos;re just the everyday signals that the basics are
            covered, which is all a beginner needs.
          </p>
        </section>

        <section className="mt-10">
          <h2 className="font-display text-4xl uppercase tracking-wide text-ink">
            Common beginner mistakes
          </h2>
          <ul className="mt-4 space-y-3">
            {mistakes.map((m) => (
              <li key={m.title} className="rounded-2xl bg-sand p-4 text-slate-700">
                <strong className="text-ink">{m.title}</strong> {m.fix}
              </li>
            ))}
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
            See your number, then log a day
          </h2>
          <p className="mx-auto mt-2 max-w-md text-cream/70">
            Create a free Stride account, set your protein target in the food
            tracker, and log one normal day. Most beginners find they&apos;re
            closer than they thought — and know exactly which meal to fix.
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
          nutrition information only and is not a substitute for professional
          medical advice, diagnosis, or treatment. If you have a health
          condition — including kidney disease — or questions about your
          individual needs, talk to a qualified professional or registered
          dietitian.
        </p>
      </main>
      <Footer />
    </div>
  );
}
