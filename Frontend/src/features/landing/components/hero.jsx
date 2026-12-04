import { useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Brain,
  CalendarCheck,
  ClipboardCheck,
  Gauge,
  LayoutDashboard,
  Lightbulb,
  Repeat,
  Sparkles,
  Target,
  TrendingUp,
} from "lucide-react";

/* ------------------------------------------------------------------ */
/* Sample data. Replace with real numbers / API data later.            */
/* history = scores of weeks 1-5. Week 6 is the average of the topics. */
/* Meera and Rohan share a weak topic on purpose: same gap, different  */
/* plan, because the plan follows how each student learns.            */
/* ------------------------------------------------------------------ */
const students = [
  {
    name: "Aarav",
    pace: "Fast",
    style: "Practice problems first",
    load: "20 min a day",
    history: [56, 61, 66, 70, 73],
    topics: [
      { name: "Fractions", score: 92 },
      { name: "Ratios", score: 58 },
      { name: "Algebra basics", score: 81 },
    ],
    insight:
      "You solve quickly but rush ratio setups. Fraction revision is skipped and ratios move to harder problems.",
    plan: [
      "Mon: 8 mixed ratio problems, hardest first",
      "Wed: Fix the 2 mistakes from Monday",
      "Fri: Ratios retest, then start percentages",
    ],
  },
  {
    name: "Meera",
    pace: "Steady",
    style: "Diagrams and worked examples",
    load: "30 min a day",
    history: [34, 40, 47, 52, 55],
    topics: [
      { name: "Fractions", score: 41 },
      { name: "Ratios", score: 72 },
      { name: "Algebra basics", score: 66 },
    ],
    insight:
      "Pictures help you more than text. Fractions will be taught visually first, then with numbers.",
    plan: [
      "Mon: Fractions on a number line, visual lesson",
      "Wed: Two worked examples, then one on your own",
      "Sat: Short fractions quiz",
    ],
  },
  {
    name: "Rohan",
    pace: "Needs repetition",
    style: "Small steps, often",
    load: "15 min a day",
    history: [30, 36, 41, 46, 50],
    topics: [
      { name: "Fractions", score: 38 },
      { name: "Ratios", score: 63 },
      { name: "Algebra basics", score: 70 },
    ],
    insight:
      "Short sessions work better for you. Fractions come back in 10-minute pieces with daily recall questions.",
    plan: [
      "Mon: Fractions basics, part 1 of 4",
      "Tue–Fri: 5 recall questions every day",
      "Sat: Check-in quiz, easier level first",
    ],
  },
];

const steps = [
  { title: "Learn", description: "Study each topic at your own pace.", icon: BookOpen },
  { title: "Get assessed", description: "A weekly quiz shows what stuck.", icon: ClipboardCheck },
  { title: "AI reads your week", description: "Finds weak topics, pace and learning style.", icon: Brain },
  { title: "Get your plan", description: "Next week is built around you.", icon: Sparkles },
];

const GAP_LIMIT = 60;
const GOAL = 70;

const average = (list) => Math.round(list.reduce((a, b) => a + b, 0) / list.length);

const barColor = (score) =>
  score < GAP_LIMIT ? "bg-amber-500" : score >= 80 ? "bg-emerald-500" : "bg-blue-500";

/* ------------------------------------------------------------------ */
/* Progress chart: weekly score with a goal line                       */
/* ------------------------------------------------------------------ */
const ProgressChart = ({ values }) => {
  const W = 320;
  const H = 140;
  const padX = 18;
  const padTop = 18;
  const padBottom = 8;
  const innerH = H - padTop - padBottom;

  const x = (i) => padX + (i * (W - padX * 2)) / (values.length - 1);
  const y = (v) => padTop + innerH - (v / 100) * innerH;

  const line = values.map((v, i) => `${i === 0 ? "M" : "L"}${x(i)},${y(v)}`).join(" ");
  const area = `${line} L${x(values.length - 1)},${y(0)} L${x(0)},${y(0)} Z`;
  const last = values.length - 1;

  return (
    <div>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="h-auto w-full"
        role="img"
        aria-label={`Weekly score rising from ${values[0]} to ${values[last]} over ${values.length} weeks`}
      >
        {/* goal line */}
        <line
          x1={padX}
          x2={W - padX}
          y1={y(GOAL)}
          y2={y(GOAL)}
          className="stroke-slate-300"
          strokeDasharray="4 4"
        />
        <text x={W - padX} y={y(GOAL) - 5} textAnchor="end" className="fill-slate-400" fontSize="9">
          Weekly goal {GOAL}
        </text>

        <path d={area} className="fill-blue-50" />
        <path
          d={line}
          className="stroke-blue-600"
          fill="none"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {values.map((v, i) => (
          <circle
            key={i}
            cx={x(i)}
            cy={y(v)}
            r={i === last ? 5 : 3}
            className={i === last ? "fill-blue-600 stroke-white" : "fill-white stroke-blue-600"}
            strokeWidth={i === last ? 2.5 : 2}
          />
        ))}

        <text
          x={x(last) - 8}
          y={y(values[last]) - 10}
          textAnchor="end"
          className="fill-slate-900"
          fontSize="11"
          fontWeight="600"
        >
          {values[last]}%
        </text>
      </svg>

      <div className="mt-1 flex justify-between px-1 text-[11px] text-slate-400">
        {values.map((_, i) => (
          <span key={i}>W{i + 1}</span>
        ))}
      </div>
    </div>
  );
};

/* ------------------------------------------------------------------ */
/* Dashboard preview                                                   */
/* ------------------------------------------------------------------ */
const NavItem = ({ icon: Icon, label, active }) => (
  <div
    className={`flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm ${
      active ? "bg-blue-50 font-semibold text-blue-700" : "text-slate-500"
    }`}
  >
    <Icon size={16} />
    {label}
  </div>
);

const DashboardPreview = () => {
  const [active, setActive] = useState(0);
  const [done, setDone] = useState({});

  const s = students[active];
  const values = [...s.history, average(s.topics.map((t) => t.score))];
  const current = values[values.length - 1];
  const delta = current - values[values.length - 2];
  const weakTopics = s.topics.filter((t) => t.score < GAP_LIMIT);
  const doneCount = s.plan.filter((_, i) => done[`${s.name}-${i}`]).length;

  const toggle = (i) => {
    const key = `${s.name}-${i}`;
    setDone((d) => ({ ...d, [key]: !d[key] }));
  };

  return (
    <div className="relative mx-auto mt-12 max-w-6xl">
      {/* floating callouts (large screens only) */}
      <div className="absolute -right-3 top-20 z-10 hidden items-center gap-2 rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm shadow-lg lg:flex">
        <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-emerald-50 text-emerald-600">
          <CalendarCheck size={15} />
        </span>
        <span className="text-left">
          <span className="block font-semibold text-slate-900">Plan ready for next week</span>
          <span className="block text-xs text-slate-500">Built from {s.name}'s results</span>
        </span>
      </div>

      <div className="absolute -left-3 bottom-28 z-10 hidden items-center gap-2 rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm shadow-lg lg:flex">
        <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-amber-50 text-amber-600">
          <Target size={15} />
        </span>
        <span className="text-left">
          <span className="block font-semibold text-slate-900">
            {weakTopics.length ? `Weak area: ${weakTopics[0].name}` : "No weak areas"}
          </span>
          <span className="block text-xs text-slate-500">Found by this week's quiz</span>
        </span>
      </div>

      {/* app window */}
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white text-left shadow-2xl shadow-slate-900/10">
        {/* window bar */}
        <div className="flex items-center gap-2 border-b border-slate-100 bg-slate-50 px-4 py-3">
          <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
          <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
          <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
          <span className="ml-3 rounded-md bg-white px-3 py-1 text-xs text-slate-400 ring-1 ring-slate-200">
            app.learniq.ai / dashboard
          </span>
        </div>

        <div className="flex">
          {/* sidebar */}
          <aside className="hidden w-52 shrink-0 border-r border-slate-100 p-4 md:block">
            <div className="flex items-center gap-2 px-2 pb-5 text-base font-bold text-slate-900">
              <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-blue-600 text-white">
                <Brain size={16} />
              </span>
              LearnIQ
            </div>
            <nav className="space-y-1">
              <NavItem icon={LayoutDashboard} label="Overview" active />
              <NavItem icon={CalendarCheck} label="Weekly plan" />
              <NavItem icon={ClipboardCheck} label="Quizzes" />
              <NavItem icon={TrendingUp} label="Progress" />
            </nav>
          </aside>

          {/* main */}
          <div className="min-w-0 flex-1 space-y-5 p-4 sm:p-6">
            {/* header + student switch */}
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="text-lg font-semibold text-slate-900">Learning overview</p>
                <p className="text-sm text-slate-500">A focused view of {s.name}'s progress</p>
              </div>
              <div className="flex gap-1 rounded-xl bg-slate-100 p-1">
                {students.map((st, i) => (
                  <button
                    key={st.name}
                    type="button"
                    onClick={() => setActive(i)}
                    aria-pressed={active === i}
                    className={`rounded-lg px-3 py-1.5 text-sm font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 motion-reduce:transition-none ${
                      active === i
                        ? "bg-white text-slate-900 shadow-sm"
                        : "text-slate-500 hover:text-slate-800"
                    }`}
                  >
                    {st.name}
                  </button>
                ))}
              </div>
            </div>

            {/* stats */}
            <div className="grid gap-3 sm:grid-cols-3">
              <div className="rounded-xl border border-slate-200 p-3.5">
                <p className="flex items-center gap-1.5 text-xs text-slate-500">
                  <TrendingUp size={14} /> Weekly score
                </p>
                <p className="mt-1 flex items-baseline gap-2">
                  <span className="text-2xl font-bold text-slate-900">{current}%</span>
                  <span className="inline-flex items-center text-sm font-semibold text-emerald-600">
                    <ArrowUpRight size={15} />
                    {delta} pts
                  </span>
                </p>
              </div>
              <div className="rounded-xl border border-slate-200 p-3.5">
                <p className="flex items-center gap-1.5 text-xs text-slate-500">
                  <Gauge size={14} /> Learning pace
                </p>
                <p className="mt-1 text-base font-semibold text-slate-900">{s.pace}</p>
              </div>
              <div className="rounded-xl border border-slate-200 p-3.5">
                <p className="flex items-center gap-1.5 text-xs text-slate-500">
                  <Lightbulb size={14} /> Learns best with
                </p>
                <p className="mt-1 text-base font-semibold text-slate-900">{s.style}</p>
              </div>
            </div>

            {/* chart + topics */}
            <div className="grid gap-4 lg:grid-cols-5">
              <div className="rounded-xl border border-slate-200 p-4 lg:col-span-3">
                <p className="text-sm font-semibold text-slate-900">Progress over 6 weeks</p>
                <div className="mt-3">
                  <ProgressChart values={values} />
                </div>
              </div>

              <div className="rounded-xl border border-slate-200 p-4 lg:col-span-2">
                <p className="text-sm font-semibold text-slate-900">Topic mastery</p>
                <ul className="mt-3 space-y-3.5">
                  {s.topics.map((t) => (
                    <li key={t.name}>
                      <div className="flex items-center justify-between text-sm">
                        <span className="flex items-center gap-2 text-slate-700">
                          {t.name}
                          {t.score < GAP_LIMIT && (
                            <span className="rounded-full bg-amber-50 px-2 py-0.5 text-xs font-medium text-amber-700">
                              Weak
                            </span>
                          )}
                        </span>
                        <span className="tabular-nums text-slate-500">{t.score}%</span>
                      </div>
                      <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-slate-100">
                        <div
                          className={`h-full rounded-full transition-all duration-500 ease-out motion-reduce:transition-none ${barColor(
                            t.score
                          )}`}
                          style={{ width: `${t.score}%` }}
                        />
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* insight + plan */}
            <div className="grid gap-4 lg:grid-cols-2">
              <div className="rounded-xl bg-blue-600 p-4 text-white">
                <p className="flex items-center gap-2 text-sm font-semibold">
                  <Brain size={16} /> What the AI found
                </p>
                <p className="mt-2 text-sm leading-6 text-blue-50">{s.insight}</p>
              </div>

              <div className="rounded-xl border border-slate-200 p-4">
                <div className="flex items-center justify-between">
                  <p className="text-sm font-semibold text-slate-900">Next week's plan</p>
                  <span className="text-xs text-slate-500">
                    {s.load} · {doneCount} of {s.plan.length} done
                  </span>
                </div>
                <ul className="mt-3 space-y-2">
                  {s.plan.map((item, i) => (
                    <li key={item}>
                      <label className="flex cursor-pointer items-start gap-2.5 text-sm text-slate-700">
                        <input
                          type="checkbox"
                          checked={!!done[`${s.name}-${i}`]}
                          onChange={() => toggle(i)}
                          className="mt-0.5 h-4 w-4 shrink-0 accent-blue-600"
                        />
                        <span
                          className={
                            done[`${s.name}-${i}`] ? "text-slate-400 line-through" : ""
                          }
                        >
                          {item}
                        </span>
                      </label>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

/* ------------------------------------------------------------------ */
/* Hero                                                                */
/* ------------------------------------------------------------------ */
const Hero = () => {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-white via-slate-50 to-indigo-50/50 px-6 pb-20 pt-14 sm:pt-20 lg:pb-28 lg:pt-24">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-indigo-300 to-transparent" />
      <div className="pointer-events-none absolute left-1/2 top-16 h-80 w-[min(80vw,900px)] -translate-x-1/2 rounded-[50%] border border-indigo-100/70 bg-white/50 blur-3xl" />

      <div className="relative mx-auto max-w-6xl text-center">
        <div className="inline-flex items-center gap-2 rounded-full border border-indigo-100 bg-white/90 px-3.5 py-1.5 text-sm font-medium text-slate-700 shadow-sm shadow-indigo-100/70 backdrop-blur">
          <span className="flex h-5 w-5 items-center justify-center rounded-full bg-indigo-600 text-white">
            <Sparkles size={12} />
          </span>
          A clearer next step for every study session
        </div>

        <h1 className="mx-auto mt-7 max-w-4xl text-4xl font-bold tracking-[-0.03em] text-slate-950 sm:text-5xl lg:text-7xl lg:leading-[1.04]">
          Stop guessing what to learn next.
          <span className="mt-2 block text-indigo-600">Start with a plan that learns with you.</span>
        </h1>

        <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-slate-600 sm:text-lg">
          LearnIQ turns your activity and quiz results into focused recommendations,
          adaptive weekly plans, and progress you can actually see.
        </p>

        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <a
            href="/register"
            className="group inline-flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-6 py-3.5 font-semibold text-white shadow-xl shadow-indigo-600/25 transition-all hover:-translate-y-0.5 hover:bg-indigo-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600 focus-visible:ring-offset-2 motion-reduce:transition-none"
          >
            Build my learning plan
            <ArrowRight
              size={18}
              className="transition-transform duration-200 group-hover:translate-x-1 motion-reduce:transition-none"
            />
          </a>
          <a
            href="#how-it-works"
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-6 py-3.5 font-semibold text-slate-700 transition-colors hover:bg-slate-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600 focus-visible:ring-offset-2 motion-reduce:transition-none"
          >
            See how it works
            <ArrowUpRight size={17} />
          </a>
        </div>

        <div className="mx-auto mt-8 grid max-w-2xl grid-cols-3 divide-x divide-slate-200 rounded-2xl border border-slate-200/80 bg-white/75 px-3 py-4 text-left shadow-sm backdrop-blur sm:px-6">
          <div className="px-3 sm:px-5"><strong className="block text-lg text-slate-900">1 place</strong><span className="text-xs text-slate-500">for your learning loop</span></div>
          <div className="px-3 sm:px-5"><strong className="block text-lg text-slate-900">Weekly</strong><span className="text-xs text-slate-500">AI-guided check-ins</span></div>
          <div className="px-3 sm:px-5"><strong className="block text-lg text-slate-900">Your pace</strong><span className="text-xs text-slate-500">never a generic course</span></div>
        </div>

        <div className="mt-14 flex items-center justify-center gap-3 text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">
          <span className="h-px w-8 bg-slate-300" />
          A live look inside your workspace
          <span className="h-px w-8 bg-slate-300" />
        </div>
        <DashboardPreview />

        {/* How it works: a weekly loop */}
        <div id="how-it-works" className="mx-auto mt-20 max-w-5xl scroll-mt-8">
          <p className="flex items-center justify-center gap-2 text-sm font-medium text-slate-500">
            <Repeat size={16} /> This loop runs every week
          </p>

          <ol className="mt-6 grid overflow-hidden rounded-2xl border border-slate-200 bg-white text-left sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((step, i) => {
              const Icon = step.icon;
              return (
                <li
                  key={step.title}
                  className="flex gap-3.5 border-b border-slate-200 p-5 last:border-b-0 sm:[&:nth-child(odd)]:border-r lg:border-b-0 lg:border-r lg:last:border-r-0"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                    <Icon size={20} />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-slate-900">
                      <span className="mr-1.5 text-slate-400">{i + 1}.</span>
                      {step.title}
                    </p>
                    <p className="mt-1 text-sm leading-6 text-slate-600">
                      {step.description}
                    </p>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>

        {/* AI Recommendations Section */}
        <div className="mx-auto mt-16 max-w-2xl rounded-2xl bg-blue-600 p-6 text-left text-white shadow-xl">
          <div className="flex items-center gap-2">
            <Sparkles size={18} />
            <p className="font-semibold text-blue-100">AI recommends</p>
          </div>

          <h3 className="mt-3 text-2xl font-bold">Focus on Fractions today</h3>

          <p className="mt-2 text-sm leading-6 text-blue-100">
            You struggled with equivalent fractions in this week's quiz. Your ratios
            are improving, so we'll spend today's study time strengthening fractions
            instead.
          </p>

          <div className="mt-5 rounded-xl bg-white/10 p-4">
            <p className="text-sm font-semibold text-white">Today's plan · 20 min</p>

            <div className="mt-3 space-y-3">
              <div className="flex gap-3">
                <span className="font-semibold text-blue-200">1</span>
                <div>
                  <p className="text-sm font-medium">Learn</p>
                  <p className="text-xs text-blue-100">
                    Fractions on a number line · 8 min
                  </p>
                </div>
              </div>

              <div className="flex gap-3">
                <span className="font-semibold text-blue-200">2</span>
                <div>
                  <p className="text-sm font-medium">Practice</p>
                  <p className="text-xs text-blue-100">
                    5 targeted questions · 8 min
                  </p>
                </div>
              </div>

              <div className="flex gap-3">
                <span className="font-semibold text-blue-200">3</span>
                <div>
                  <p className="text-sm font-medium">Review</p>
                  <p className="text-xs text-blue-100">Fix today's mistakes · 4 min</p>
                </div>
              </div>
            </div>
          </div>

          <button
            type="button"
            className="mt-5 inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-semibold text-blue-700 hover:bg-blue-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            Start today's plan
            <ArrowRight size={16} />
          </button>
        </div>
      </div>
    </section>
  );
};

export default Hero;