
import { useEffect, useState } from "react";
import {
  ArrowUpRight,
  BarChart3,
  CheckCircle2,
  Lightbulb,
  RefreshCw,
  Sparkles,
  Target,
  TrendingUp,
} from "lucide-react";

import PageHeader from "../../../components/PageHeader";
import {
  generateWeeklyAnalysis,
  getWeeklyAnalysis,
} from "../services/weeklyAnalysis.api";

export default function WeeklyAnalysis() {
  const [data, setData] = useState(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    getWeeklyAnalysis()
      .then((res) => setData(res.data))
      .catch(() => {});
  }, []);

  const run = async () => {
    setBusy(true);
    setError("");

    try {
      const res = await generateWeeklyAnalysis();
      setData(res.data);
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Analysis could not be generated."
      );
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 px-4 py-6 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl space-y-8">

        {/* =========================================================
            PAGE HEADER
        ========================================================= */}
        <PageHeader
          eyebrow="Your learning intelligence"
          title="Understand your week."
          description="LearnIQ turns your activity and quiz results into a clear next move."
          action={
            <button
              type="button"
              onClick={run}
              disabled={busy}
              className="group inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white shadow-lg shadow-indigo-600/20 transition-all duration-200 hover:-translate-y-0.5 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-70 disabled:hover:translate-y-0"
            >
              {busy ? (
                <RefreshCw
                  size={17}
                  className="animate-spin"
                />
              ) : (
                <Sparkles
                  size={17}
                  className="transition-transform duration-200 group-hover:rotate-12"
                />
              )}

              {busy ? "Analyzing..." : "Generate analysis"}
            </button>
          }
        />

        {/* =========================================================
            ERROR
        ========================================================= */}
        {error && (
          <div className="flex items-start gap-3 rounded-2xl border border-red-200 bg-red-50 px-4 py-3.5 text-sm text-red-700">
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-white font-bold text-red-600 shadow-sm">
              !
            </span>

            <p className="pt-1">{error}</p>
          </div>
        )}

        {/* =========================================================
            GENERATED ANALYSIS
        ========================================================= */}
        {data ? (
          <div className="space-y-6">

            {/* =====================================================
                AI SUMMARY
            ===================================================== */}
            <section className="relative overflow-hidden rounded-2xl border border-indigo-200 bg-gradient-to-br from-indigo-50 via-white to-violet-50 p-6 text-slate-900 shadow-sm sm:p-8">

              {/* Decorative background */}
              <div className="pointer-events-none absolute -right-20 -top-20 h-56 w-56 rounded-full bg-indigo-200/30 blur-3xl" />
              <div className="pointer-events-none absolute -bottom-20 -left-10 h-48 w-48 rounded-full bg-violet-200/30 blur-3xl" />

              <div className="relative">
                <div className="mb-5 flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-600 text-white shadow-md shadow-indigo-600/20">
                    <Sparkles size={19} />
                  </span>

                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-indigo-600">
                      Weekly synthesis
                    </p>

                    <p className="text-sm font-medium text-slate-500">
                      Powered by your learning activity
                    </p>
                  </div>
                </div>

                <h2 className="max-w-4xl text-2xl font-bold leading-tight tracking-tight text-slate-900 sm:text-3xl">
                  {data.summary}
                </h2>

                <p className="mt-4 max-w-3xl text-sm leading-6 text-slate-600">
                  LearnIQ analyzed your recent activity and quiz
                  performance to identify what is working and what
                  you should focus on next.
                </p>
              </div>
            </section>

            {/* =====================================================
                STRENGTHS + WEAKNESSES
            ===================================================== */}
            <div className="grid gap-5 lg:grid-cols-2">

              {/* ---------------------------------------------------
                  STRENGTHS
              --------------------------------------------------- */}
              <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-shadow hover:shadow-md sm:p-6">

                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
                    <TrendingUp size={19} />
                  </div>

                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
                      What you're doing well
                    </p>

                    <h3 className="mt-0.5 text-lg font-bold text-slate-900">
                      Strengths
                    </h3>
                  </div>
                </div>

                <div className="mt-5 space-y-3">
                  {data.strengths?.map((item) => (
                    <div
                      key={item}
                      className="flex items-start gap-3 rounded-xl border border-emerald-100 bg-emerald-50 p-3.5 transition-colors hover:bg-emerald-100/70"
                    >
                      <CheckCircle2
                        size={18}
                        className="mt-0.5 shrink-0 text-emerald-600"
                      />

                      <p className="text-sm leading-6 text-slate-700">
                        {item}
                      </p>
                    </div>
                  ))}
                </div>
              </section>

              {/* ---------------------------------------------------
                  WEAKNESSES
              --------------------------------------------------- */}
              <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-shadow hover:shadow-md sm:p-6">

                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-50 text-amber-600">
                    <Target size={19} />
                  </div>

                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
                      Where you can improve
                    </p>

                    <h3 className="mt-0.5 text-lg font-bold text-slate-900">
                      Next opportunities
                    </h3>
                  </div>
                </div>

                <div className="mt-5 space-y-3">
                  {data.weaknesses?.map((item) => (
                    <div
                      key={item}
                      className="flex items-start gap-3 rounded-xl border border-amber-100 bg-amber-50 p-3.5 transition-colors hover:bg-amber-100/70"
                    >
                      <Lightbulb
                        size={18}
                        className="mt-0.5 shrink-0 text-amber-600"
                      />

                      <p className="text-sm leading-6 text-slate-700">
                        {item}
                      </p>
                    </div>
                  ))}
                </div>
              </section>
            </div>

            {/* =====================================================
                FOCUS TOPICS + RECOMMENDATIONS
            ===================================================== */}
            <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-shadow hover:shadow-md sm:p-6">

              {/* Header */}
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">

                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
                    <BarChart3 size={19} />
                  </div>

                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
                      Personalized direction
                    </p>

                    <h2 className="mt-0.5 text-lg font-bold text-slate-900">
                      Your focus topics
                    </h2>
                  </div>
                </div>

                <span className="inline-flex w-fit items-center rounded-full border border-indigo-100 bg-indigo-50 px-3 py-1.5 text-xs font-semibold text-indigo-600">
                  <Sparkles size={13} className="mr-1.5" />
                  AI recommended
                </span>
              </div>

              {/* Focus topics */}
              {data.focusTopics?.length > 0 && (
                <div className="mt-6">
                  <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-slate-400">
                    Topics to focus on
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {data.focusTopics.map((item) => (
                      <span
                        key={item}
                        className="rounded-full border border-indigo-100 bg-indigo-50 px-3.5 py-2 text-sm font-medium text-indigo-700 transition-colors hover:border-indigo-200 hover:bg-indigo-100"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Divider */}
              <div className="my-6 border-t border-slate-100" />

              {/* Recommendations */}
              <div>
                <div className="mb-4 flex items-center justify-between">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                      Your next steps
                    </p>

                    <h3 className="mt-1 text-base font-bold text-slate-900">
                      What to do next
                    </h3>
                  </div>
                </div>

                <div className="grid gap-3 md:grid-cols-2">
                  {data.recommendations?.map((item, index) => (
                    <div
                      key={item}
                      className="group flex items-start gap-3 rounded-xl border border-slate-200 bg-slate-50 p-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-indigo-200 hover:bg-indigo-50/50 hover:shadow-sm"
                    >
                      {/* Number */}
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white text-xs font-bold text-indigo-600 shadow-sm ring-1 ring-slate-200 transition-colors group-hover:bg-indigo-600 group-hover:text-white group-hover:ring-indigo-600">
                        {index + 1}
                      </span>

                      {/* Recommendation */}
                      <p className="flex-1 text-sm leading-6 text-slate-700">
                        {item}
                      </p>

                      {/* Arrow */}
                      <ArrowUpRight
                        size={17}
                        className="mt-1 shrink-0 text-slate-400 transition-colors group-hover:text-indigo-600"
                      />
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* =====================================================
                REGENERATE
            ===================================================== */}
            <div className="flex justify-center pb-4">
              <button
                type="button"
                onClick={run}
                disabled={busy}
                className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-600 shadow-sm transition-all hover:border-indigo-200 hover:bg-indigo-50 hover:text-indigo-600 disabled:cursor-not-allowed disabled:opacity-60"
              >
                <RefreshCw
                  size={16}
                  className={busy ? "animate-spin" : ""}
                />

                {busy
                  ? "Regenerating..."
                  : "Regenerate analysis"}
              </button>
            </div>
          </div>
        ) : (

          /* =======================================================
             EMPTY STATE
          ======================================================= */
          <div className="relative overflow-hidden rounded-3xl border border-slate-200 bg-white px-6 py-16 text-center shadow-sm sm:px-10">

            {/* Background decoration */}
            <div className="pointer-events-none absolute left-1/2 top-0 h-48 w-80 -translate-x-1/2 rounded-full bg-indigo-100/60 blur-3xl" />

            <div className="relative mx-auto max-w-xl">

              {/* Icon */}
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-500 to-violet-600 text-white shadow-xl shadow-indigo-500/20">
                <Sparkles size={28} />
              </div>

              {/* Eyebrow */}
              <p className="mt-6 text-xs font-bold uppercase tracking-[0.18em] text-indigo-600">
                AI Learning Intelligence
              </p>

              {/* Heading */}
              <h2 className="mt-3 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                Turn your learning activity into a clear next step.
              </h2>

              {/* Description */}
              <p className="mx-auto mt-4 max-w-lg text-sm leading-6 text-slate-500">
                Generate your weekly analysis to discover your
                strengths, identify learning gaps, and get
                personalized recommendations for what to focus on
                next.
              </p>

              {/* CTA */}
              <button
                type="button"
                onClick={run}
                disabled={busy}
                className="mt-7 inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 font-semibold text-white shadow-lg shadow-indigo-600/20 transition-all duration-200 hover:-translate-y-0.5 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-70"
              >
                {busy ? (
                  <RefreshCw
                    size={17}
                    className="animate-spin"
                  />
                ) : (
                  <Sparkles size={17} />
                )}

                {busy
                  ? "Analyzing..."
                  : "Generate my analysis"}
              </button>

              {/* Helper */}
              <p className="mt-4 text-xs text-slate-400">
                More learning activity = more personalized insights
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}