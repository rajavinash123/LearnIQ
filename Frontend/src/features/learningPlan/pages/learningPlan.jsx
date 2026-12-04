import { useEffect, useState } from "react";
import {
  CalendarDays,
  Check,
  Clock3,
  LoaderCircle,
  Sparkles,
  Target,
} from "lucide-react";
import PageHeader from "../../../components/PageHeader";
import {
  generateLearningPlan,
  getLearningPlan,
} from "../services/learningPlan.api";

export default function LearningPlan() {
  const [plan, setPlan] = useState(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    getLearningPlan().then((res) => setPlan(res.data)).catch(() => {});
  }, []);

  const run = async () => {
    setBusy(true);
    setError("");

    try {
      const res = await generateLearningPlan();
      setPlan(res.data);
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Generate weekly analysis first, then try again."
      );
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 px-4 py-6 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl space-y-8">

        {/* Header */}
        <PageHeader
          eyebrow="Adaptive learning roadmap"
          title="A plan that fits your week."
          description="LearnIQ turns your learning patterns into focused daily steps around your goals and available time."
          action={
            <button
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-600/20 transition-all duration-200 hover:-translate-y-0.5 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-70 disabled:hover:translate-y-0"
              onClick={run}
              disabled={busy}
            >
              {busy ? (
                <LoaderCircle
                  className="animate-spin"
                  size={17}
                />
              ) : (
                <Sparkles size={17} />
              )}

              {busy ? "Building..." : "Build my plan"}
            </button>
          }
        />

        {/* Error */}
        {error && (
          <div className="rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-700">
            {error}
          </div>
        )}

        {/* Generated Plan */}
        {plan ? (
          <div className="space-y-6">

            {/* Plan Overview */}
            <section className="relative overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
              <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-indigo-100/70 blur-3xl" />
              <div className="pointer-events-none absolute -bottom-24 -left-24 h-64 w-64 rounded-full bg-violet-100/50 blur-3xl" />

              <div className="relative p-6 sm:p-8 lg:p-10">
                <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">

                  {/* Left */}
                  <div className="max-w-3xl">
                    <div className="flex items-center gap-3">
                      <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-600 text-white shadow-lg shadow-indigo-600/20">
                        <CalendarDays size={24} />
                      </div>

                      <div>
                        <p className="text-xs font-bold uppercase tracking-[0.16em] text-indigo-600">
                          LearnIQ roadmap
                        </p>

                        <p className="mt-1 text-sm font-medium text-slate-500">
                          {plan.durationDays}-day personalized learning plan
                        </p>
                      </div>
                    </div>

                    <h2 className="mt-7 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
                      {plan.title}
                    </h2>

                    <p className="mt-4 max-w-2xl text-base leading-7 text-slate-600">
                      {plan.goal}
                    </p>
                  </div>

                  {/* AI Badge */}
                  <div className="inline-flex w-fit shrink-0 items-center gap-2 rounded-full border border-indigo-100 bg-indigo-50 px-4 py-2 text-xs font-semibold text-indigo-700">
                    <Sparkles size={14} />
                    AI personalized
                  </div>
                </div>

                {/* Meta */}
                <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">

                  <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
                    <div className="flex items-center gap-2 text-slate-400">
                      <Clock3 size={16} />
                      <span className="text-xs font-semibold uppercase tracking-wide">
                        Daily study
                      </span>
                    </div>

                    <p className="mt-2 text-lg font-bold text-slate-900">
                      {plan.dailyStudyTime} min
                      <span className="ml-1 text-sm font-medium text-slate-500">
                        / day
                      </span>
                    </p>
                  </div>

                  <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
                    <div className="flex items-center gap-2 text-slate-400">
                      <CalendarDays size={16} />
                      <span className="text-xs font-semibold uppercase tracking-wide">
                        Duration
                      </span>
                    </div>

                    <p className="mt-2 text-lg font-bold text-slate-900">
                      {plan.durationDays} days
                    </p>
                  </div>

                  <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 sm:col-span-2 lg:col-span-1">
                    <div className="flex items-center gap-2 text-slate-400">
                      <Target size={16} />
                      <span className="text-xs font-semibold uppercase tracking-wide">
                        Focus
                      </span>
                    </div>

                    <p className="mt-2 text-sm font-semibold leading-6 text-slate-700">
                      {plan.focusTopics?.join(" · ")}
                    </p>
                  </div>
                </div>
              </div>
            </section>

            {/* Daily Plan */}
            <section className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7">

              <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.16em] text-indigo-600">
                    Your roadmap
                  </p>

                  <h2 className="mt-1 text-2xl font-bold tracking-tight text-slate-900">
                    Daily learning plan
                  </h2>

                  <p className="mt-1 text-sm text-slate-500">
                    Follow each day step by step and keep your learning momentum.
                  </p>
                </div>

                <div className="flex items-center gap-2 text-xs font-medium text-slate-400">
                  <Check size={14} />
                  Focused daily progress
                </div>
              </div>

              <div className="relative mt-8 space-y-3">

                {plan.days?.map((day) => (
                  <div
                    className="group relative flex gap-4 rounded-2xl border border-slate-200 bg-slate-50 p-4 transition-all duration-200 hover:border-indigo-200 hover:bg-indigo-50/30 hover:shadow-sm sm:p-5"
                    key={day.day}
                  >

                    {/* Day number */}
                    <div className="relative z-10 flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-indigo-600 text-sm font-bold text-white shadow-sm shadow-indigo-600/20">
                      {day.day}
                    </div>

                    {/* Content */}
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                        <h3 className="text-base font-bold text-slate-900 sm:text-lg">
                          {day.topic}
                        </h3>

                        <span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-700">
                          <Check size={13} />
                          Planned
                        </span>
                      </div>

                      <p className="mt-2 text-sm leading-6 text-slate-600">
                        {day.tasks?.join(" ")}
                      </p>
                    </div>
                  </div>
                ))}

              </div>
            </section>

            {/* Bottom CTA */}
            <div className="rounded-2xl border border-indigo-100 bg-indigo-50/70 p-5 sm:p-6">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-start gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-indigo-600 shadow-sm">
                    <Sparkles size={18} />
                  </div>

                  <div>
                    <h3 className="text-sm font-bold text-slate-900">
                      Keep your learning consistent
                    </h3>

                    <p className="mt-1 text-sm leading-6 text-slate-600">
                      Complete the planned tasks and let LearnIQ use your progress
                      to guide your next learning steps.
                    </p>
                  </div>
                </div>

                <button
                  className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-indigo-700"
                  onClick={run}
                  disabled={busy}
                >
                  {busy ? (
                    <LoaderCircle
                      size={16}
                      className="animate-spin"
                    />
                  ) : (
                    <Sparkles size={16} />
                  )}

                  Refresh plan
                </button>
              </div>
            </div>
          </div>
        ) : (

          /* Empty State */
          <div className="relative overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
            <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-indigo-100/70 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-24 -left-24 h-64 w-64 rounded-full bg-violet-100/50 blur-3xl" />

            <div className="relative px-6 py-16 text-center sm:px-10 sm:py-20">

              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-600 shadow-sm ring-1 ring-indigo-100">
                <CalendarDays size={30} />
              </div>

              <div className="mx-auto mt-6 max-w-xl">
                <div className="inline-flex items-center gap-2 rounded-full border border-indigo-100 bg-indigo-50 px-3 py-1.5 text-xs font-semibold text-indigo-600">
                  <Sparkles size={13} />
                  AI learning roadmap
                </div>

                <h2 className="mt-5 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                  Build your personalized learning plan.
                </h2>

                <p className="mt-3 text-sm leading-7 text-slate-500 sm:text-base">
                  Generate your weekly analysis first. Then LearnIQ can
                  turn your learning patterns, weak areas, and goals into
                  a focused day-by-day plan.
                </p>

                <button
                  className="mt-7 inline-flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-indigo-600/20 transition-all duration-200 hover:-translate-y-0.5 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
                  onClick={run}
                >
                  <Sparkles size={17} />
                  Build my learning plan
                </button>
              </div>

              {/* Small feature indicators */}
              <div className="mx-auto mt-10 grid max-w-2xl gap-3 sm:grid-cols-3">

                <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
                  <Target
                    size={18}
                    className="mx-auto text-indigo-600"
                  />
                  <p className="mt-2 text-xs font-semibold text-slate-700">
                    Goal focused
                  </p>
                </div>

                <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
                  <CalendarDays
                    size={18}
                    className="mx-auto text-indigo-600"
                  />
                  <p className="mt-2 text-xs font-semibold text-slate-700">
                    Day by day
                  </p>
                </div>

                <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
                  <Sparkles
                    size={18}
                    className="mx-auto text-indigo-600"
                  />
                  <p className="mt-2 text-xs font-semibold text-slate-700">
                    AI personalized
                  </p>
                </div>

              </div>
            </div>
          </div>
        )}

        {/* Footer */}
        <div className="flex items-center justify-center gap-2 pb-4 text-xs text-slate-400">
          <Sparkles size={13} />
          <span>
            LearnIQ turns your learning patterns into your next best steps.
          </span>
        </div>
      </div>
    </div>
  );
}