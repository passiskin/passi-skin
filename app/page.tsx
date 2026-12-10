// Passi Skin landing page (passiskin.com)
import Script from "next/script";
import TallyButton from "./TallyButton";

// ---------------------------------------------------------------
// EDIT THESE FIRST. Everything else on the page uses them.
// ---------------------------------------------------------------

// Paste your Tally form link here once you've made it, e.g. "https://tally.so/r/abc123".
// Until then, the "free plan" buttons send people to Instagram instead.
const TALLY_FORM_URL = "https://tally.so/r/QoA2yA";

// Your Passi Gmail address. Until you fill it in, the email link is hidden.
const CONTACT_EMAIL = "passiskin@gmail.com";

const INSTAGRAM_URL = "https://www.instagram.com/passi.skin/";
const TIKTOK_URL = "https://www.tiktok.com/@passiskin";
// Pinterest usernames can't contain dots, so copy your real profile link and paste it here.
const PINTEREST_URL = "https://www.pinterest.com/passiskin";

// How many free spots are in the test round.
const FREE_SPOTS = 10;

// ---------------------------------------------------------------

const formReady = TALLY_FORM_URL.startsWith("https://");
const emailReady = CONTACT_EMAIL.includes("@");
const ctaHref = formReady ? TALLY_FORM_URL : INSTAGRAM_URL;

const problems = [
  {
    title: "Which goes first?",
    text: "Serum before moisturizer? Oil before or after? Most of us guess, and the order changes how well things work.",
  },
  {
    title: "What not to mix",
    text: "Retinol with acids, vitamin C with certain actives. Some pairs irritate, and some simply cancel each other out.",
  },
  {
    title: "The forgotten shelf",
    text: "Half-used bottles you bought with good intentions. You already own enough. You just need a plan to use it.",
  },
];

const steps = [
  {
    number: "01",
    title: "Tell us what you own",
    text: "List your products, or just snap a photo of your shelf. Add your skin type and what you'd like to work on.",
  },
  {
    number: "02",
    title: "We sort it out",
    text: "We check every ingredient, put things in the right order, flag pairs that clash and spot products doing the same job twice.",
  },
  {
    number: "03",
    title: "Get your routine",
    text: "You receive a simple AM and PM routine plus a weekly rotation, so every product gets used and nothing goes to waste.",
  },
];

// The sample routine shown in the hero card.
// "note" = how that step changes by day, weather or skin.
type RoutineStep = { name: string; note?: string };

const amSteps: RoutineStep[] = [
  { name: "Gentle cleanser", note: "Water rinse on dry mornings" },
  { name: "Hydrating toner" },
  { name: "Vitamin C serum", note: "Niacinamide on sensitive days" },
  { name: "Hyaluronic serum" },
  { name: "Eye cream" },
  { name: "Moisturizer", note: "Gel if humid, cream if cold" },
  { name: "SPF 50" },
];

const pmSteps: RoutineStep[] = [
  { name: "Cleansing balm", note: "Makeup days only" },
  { name: "Gentle cleanser" },
  { name: "Essence" },
  { name: "Tonight's treatment", note: "Rotates, see below" },
  { name: "Peptide serum" },
  { name: "Eye cream" },
  { name: "Night cream" },
  { name: "Face oil", note: "Cold, dry nights" },
];

// "Tonight's treatment" for each day of the week.
const week = [
  { day: "M", label: "Retinol" },
  { day: "T", label: "Recover" },
  { day: "W", label: "Exfoliate" },
  { day: "T", label: "Retinol" },
  { day: "F", label: "Recover" },
  { day: "S", label: "Mask" },
  { day: "S", label: "Recover" },
];

// How the routine adapts.
const adjustments = [
  "Humid: lighter layers",
  "Cold & dry: add oil",
  "Irritated: skip actives",
];

const includes = [
  "Your AM and PM order, step by step",
  "Products not to layer, and why",
  "Duplicate ingredients you can skip",
  "A weekly rotation for everything you own",
];

function CtaButton({ className = "" }: { className?: string }) {
  return (
    <TallyButton
      href={ctaHref}
      className={`inline-flex items-center justify-center rounded-full bg-rose px-7 py-3.5 text-base font-medium text-cream shadow-sm transition hover:bg-rose-dark focus:outline-none focus-visible:ring-2 focus-visible:ring-rose focus-visible:ring-offset-2 focus-visible:ring-offset-cream ${className}`}
    >
      {formReady ? "Get my free routine plan" : "Message us for a free plan"}
    </TallyButton>
  );
}

function StepList({ label, items }: { label: string; items: RoutineStep[] }) {
  return (
    <div>
      <p className="text-xs font-medium uppercase tracking-[0.2em] text-rose">
        {label}
      </p>
      <ol className="mt-3 space-y-2">
        {items.map((s, i) => (
          <li key={s.name} className="flex items-start gap-2 text-sm text-ink">
            <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-blush text-[11px] text-rose-dark">
              {i + 1}
            </span>
            <span className="leading-snug">
              {s.name}
              {s.note && (
                <span className="block text-[11px] italic leading-tight text-rose">
                  {s.note}
                </span>
              )}
            </span>
          </li>
        ))}
      </ol>
    </div>
  );
}

// The sample routine card shown next to the headline.
function RoutineCard() {
  return (
    <div className="relative isolate mx-auto w-full max-w-md">
      {/* soft glow behind the card */}
      <div
        aria-hidden
        className="absolute -inset-4 -z-10 rounded-[2.5rem] bg-gradient-to-br from-blush via-sand to-cream blur-2xl"
      />
      <div className="rounded-[2rem] border border-blush bg-white/80 p-5 shadow-[0_20px_60px_-25px_rgba(58,43,39,0.35)] backdrop-blur sm:p-6">
        <div className="flex items-center justify-between">
          <p className="font-serif text-2xl text-ink">Your routine</p>
          <span className="rounded-full bg-sand px-3 py-1 text-xs text-muted">
            Sample · 17 products
          </span>
        </div>

        <div className="mt-5 grid grid-cols-2 gap-4">
          <StepList label="Morning" items={amSteps} />
          <StepList label="Evening" items={pmSteps} />
        </div>

        <div className="mt-5">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-muted">
            Tonight&apos;s treatment
          </p>
          <div className="mt-2 grid grid-cols-7 gap-1">
            {week.map((d, i) => (
              <div
                key={i}
                className={`rounded-xl py-2 text-center ${
                  d.label === "Recover" ? "bg-sand" : "bg-blush"
                } ${i === 0 ? "ring-1 ring-rose" : ""}`}
              >
                <p className="text-xs font-medium text-ink">{d.day}</p>
                <p className="mt-0.5 text-[9px] leading-tight text-muted">
                  {d.label}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {adjustments.map((a) => (
            <span
              key={a}
              className="rounded-full bg-sage/20 px-3 py-1 text-[11px] text-ink"
            >
              {a}
            </span>
          ))}
        </div>

        <div className="mt-3 rounded-2xl bg-rose/10 px-4 py-3 text-sm text-ink">
          <span className="font-medium text-rose-dark">Don&apos;t layer:</span>{" "}
          retinol and exfoliating acids. They get their own nights.
        </div>
      </div>
    </div>
  );
}

export default function Home() {
  return (
    <div className="min-h-screen bg-cream text-ink">
      {/* Loads Tally's pop-up code so the buttons can open the form on this page */}
      {formReady && (
        <Script src="https://tally.so/widgets/embed.js" strategy="lazyOnload" />
      )}
      {/* Top bar */}
      <header className="mx-auto flex max-w-6xl items-center justify-between px-6 py-6">
        <a href="#" className="font-serif text-2xl tracking-wide text-ink">
          Passi <span className="italic text-rose">Skin</span>
        </a>
        <a
          href="#free-plan"
          className="rounded-full border border-ink/15 px-4 py-2 text-sm text-ink transition hover:border-rose hover:text-rose"
        >
          Free plan
        </a>
      </header>

      <main>
        {/* Hero */}
        <section className="mx-auto grid max-w-6xl items-center gap-14 px-6 pb-20 pt-8 md:grid-cols-2 md:pt-16">
          <div className="text-center md:text-left">
            <p className="text-sm uppercase tracking-[0.25em] text-rose">
              Your skincare, in steps
            </p>
            <h1 className="mt-5 font-serif text-5xl leading-[1.05] text-ink sm:text-6xl">
              You already own a great routine.
              <span className="block italic text-rose">
                Let&apos;s put it in order.
              </span>
            </h1>
            <p className="mx-auto mt-6 max-w-md text-lg leading-relaxed text-muted md:mx-0">
              Tell us the products on your shelf. Passi gives you the right
              morning and evening order, flags what shouldn&apos;t be layered,
              and plans your week so everything gets used.
            </p>
            <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row sm:justify-center md:justify-start">
              <CtaButton />
              <a
                href="#how-it-works"
                className="px-4 py-3 text-sm text-muted underline-offset-4 hover:text-ink hover:underline"
              >
                How it works
              </a>
            </div>
            <p className="mt-4 text-sm text-muted">
              Free for our first {FREE_SPOTS} testers. No new products to buy.
            </p>
          </div>
          <RoutineCard />
        </section>

        {/* Problem */}
        <section className="bg-sand/60 py-20">
          <div className="mx-auto max-w-6xl px-6">
            <h2 className="mx-auto max-w-2xl text-center font-serif text-4xl leading-tight text-ink sm:text-5xl">
              A full shelf, and still not sure what to do with it?
            </h2>
            <div className="mt-12 grid gap-6 md:grid-cols-3">
              {problems.map((p) => (
                <div
                  key={p.title}
                  className="rounded-3xl bg-cream p-7 shadow-[0_10px_30px_-20px_rgba(58,43,39,0.3)]"
                >
                  <h3 className="font-serif text-2xl text-rose-dark">
                    {p.title}
                  </h3>
                  <p className="mt-3 leading-relaxed text-muted">{p.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* How it works */}
        <section id="how-it-works" className="scroll-mt-8 py-20">
          <div className="mx-auto max-w-6xl px-6">
            <p className="text-center text-sm uppercase tracking-[0.25em] text-rose">
              How it works
            </p>
            <h2 className="mt-3 text-center font-serif text-4xl text-ink sm:text-5xl">
              Three steps. That&apos;s the whole idea.
            </h2>
            <ol className="mt-14 grid gap-10 md:grid-cols-3 md:gap-8">
              {steps.map((s) => (
                <li key={s.number} className="text-center md:text-left">
                  <span className="font-serif text-5xl italic text-rose/40">
                    {s.number}
                  </span>
                  <h3 className="mt-3 font-serif text-2xl text-ink">
                    {s.title}
                  </h3>
                  <p className="mt-2 leading-relaxed text-muted">{s.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Free plan CTA */}
        <section id="free-plan" className="scroll-mt-8 px-6 pb-24">
          <div className="mx-auto max-w-4xl rounded-[2.5rem] bg-gradient-to-br from-blush to-sand px-8 py-14 text-center sm:px-16">
            <p className="text-sm uppercase tracking-[0.25em] text-rose-dark">
              Early tester spots
            </p>
            <h2 className="mt-3 font-serif text-4xl leading-tight text-ink sm:text-5xl">
              Get your routine plan, made by hand, free.
            </h2>
            <p className="mx-auto mt-5 max-w-xl leading-relaxed text-ink/75">
              We&apos;re building Passi with real shelves. Our first{" "}
              {FREE_SPOTS} testers get a personal routine plan, written for
              their products and their skin, in exchange for honest feedback.
            </p>
            <ul className="mx-auto mt-8 inline-flex flex-col gap-2 text-left text-ink">
              {includes.map((item) => (
                <li key={item} className="flex items-center gap-3">
                  <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-rose" />
                  {item}
                </li>
              ))}
            </ul>
            <div>
              <CtaButton className="mt-10" />
            </div>
            <p className="mt-4 text-xs text-muted">
              {formReady ? "Takes about 3 minutes. " : ""}Passi gives general
              skincare guidance, not medical advice.
            </p>
          </div>
        </section>
        {/* Why Passi */}
        <section className="px-6 pb-24">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm uppercase tracking-[0.25em] text-rose">
              Our story
            </p>
            <h2 className="mt-3 font-serif text-4xl text-ink sm:text-5xl">
              Why <span className="italic text-rose">&lsquo;Passi&rsquo;</span>?
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-muted">
              <span className="italic">Passi</span> means &lsquo;steps&rsquo; in
              Italian, a nod to my heritage and to how great skin is built: one
              step at a time.
            </p>
            <p className="mt-4 text-lg leading-relaxed text-muted">
              I started Passi because my own shelf was full of products I
              didn&apos;t know how to use together. Passi helps you use what you
              already own, in the right order.
            </p>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-ink/10">
        <div className="mx-auto flex max-w-6xl flex-col items-center gap-6 px-6 py-10 md:flex-row md:justify-between">
          <div className="text-center md:text-left">
            <p className="font-serif text-xl text-ink">
              Passi <span className="italic text-rose">Skin</span>
            </p>
            <p className="mt-1 text-sm text-muted">
              Your skincare, in steps.
            </p>
          </div>
          <nav className="flex flex-wrap items-center justify-center gap-6 text-sm text-muted">
            <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" className="hover:text-rose">
              Instagram
            </a>
            <a href={TIKTOK_URL} target="_blank" rel="noopener noreferrer" className="hover:text-rose">
              TikTok
            </a>
            <a href={PINTEREST_URL} target="_blank" rel="noopener noreferrer" className="hover:text-rose">
              Pinterest
            </a>
            {emailReady && (
              <a href={`mailto:${CONTACT_EMAIL}`} className="hover:text-rose">
                Email us
              </a>
            )}
          </nav>
          <p className="text-xs text-muted">© 2026 Passi Skin</p>
        </div>
      </footer>
    </div>
  );
}
