
import { useEffect, useState } from "react";
import {
  ArrowRight,
  BrainCircuit,
  CheckCircle2,
  Clock3,
  FileQuestion,
  LoaderCircle,
  Sparkles,
  Target,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

import PageHeader from "../../../components/PageHeader";
import {
  createAssessment,
  getAssessments,
} from "../services/assessment.api";
import { startQuizAttempt } from "../../quiz/services/quiz.api";

export default function Assessment() {
  const [items, setItems] = useState([]);

  const [form, setForm] = useState({
    topic: "",
    totalQuestions: 5,
    type: "quiz",
  });

  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  const navigate = useNavigate();

  useEffect(() => {
    getAssessments()
      .then((r) => setItems(r.data || []))
      .catch(() => {});
  }, []);

  const submit = async (e) => {
    e.preventDefault();

    setBusy(true);
    setError("");

    try {
      const res = await createAssessment(form);

      setItems([res.data, ...items]);

      setForm({
        ...form,
        topic: "",
      });
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Assessment generation is temporarily busy. Please try again."
      );
    } finally {
      setBusy(false);
    }
  };

  const begin = async (id) => {
    setError("");

    try {
      const res = await startQuizAttempt(id);

      navigate(`/app/quiz/${res.data._id}`);
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Could not start quiz."
      );
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 px-4 py-6 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl space-y-8">

        {/* =========================================================
            PAGE HEADER
        ========================================================= */}
        <PageHeader
          eyebrow="AI assessment studio"
          title="Turn curiosity into a challenge."
          description="Choose a topic and let LearnIQ create a focused assessment around it."
        />

        {/* =========================================================
            MAIN ASSESSMENT BUILDER
        ========================================================= */}
        <section className="relative overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">

          {/* Decorative background */}
          <div className="pointer-events-none absolute -right-32 -top-32 h-80 w-80 rounded-full bg-indigo-100/70 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-32 -left-32 h-80 w-80 rounded-full bg-violet-100/50 blur-3xl" />

          <div className="relative grid lg:grid-cols-[0.9fr_1.1fr]">

            {/* =====================================================
                LEFT BRAND / VISUAL
            ===================================================== */}
            <div className="relative flex min-h-[420px] flex-col justify-between overflow-hidden bg-gradient-to-br from-indigo-600 via-indigo-600 to-violet-700 p-7 text-white sm:p-10">

              {/* Glow */}
              <div className="pointer-events-none absolute -right-20 top-10 h-60 w-60 rounded-full bg-white/10 blur-3xl" />

              {/* LearnIQ Logo */}
              <div className="relative flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white text-indigo-600 shadow-lg">
                  <BrainCircuit size={23} />
                </div>

                <div>
                  <p className="text-lg font-bold tracking-tight">
                    LearnIQ
                  </p>

                  <p className="text-xs font-medium text-indigo-100">
                    AI Personalized Learning
                  </p>
                </div>
              </div>

              {/* Center visual */}
              <div className="relative py-10">

                <div className="relative mx-auto flex h-44 w-44 items-center justify-center">

                  {/* Rings */}
                  <div className="absolute inset-0 rounded-full border border-white/10" />
                  <div className="absolute inset-5 rounded-full border border-white/10" />
                  <div className="absolute inset-10 rounded-full border border-white/10" />

                  {/* Glow */}
                  <div className="absolute inset-8 rounded-full bg-white/10 blur-xl" />

                  {/* Icon */}
                  <div className="relative flex h-24 w-24 items-center justify-center rounded-3xl bg-white text-indigo-600 shadow-2xl">
                    <BrainCircuit size={45} />
                  </div>

                  {/* Floating icon */}
                  <div className="absolute -right-2 top-8 flex h-10 w-10 items-center justify-center rounded-xl bg-white/15 backdrop-blur-md ring-1 ring-white/20">
                    <Sparkles size={18} />
                  </div>

                  <div className="absolute -bottom-1 left-0 flex h-10 w-10 items-center justify-center rounded-xl bg-white/15 backdrop-blur-md ring-1 ring-white/20">
                    <Target size={18} />
                  </div>
                </div>

                <div className="mt-8 text-center">
                  <p className="text-xs font-bold uppercase tracking-[0.2em] text-indigo-200">
                    Adaptive practice
                  </p>

                  <h2 className="mt-3 text-2xl font-bold tracking-tight sm:text-3xl">
                    Learn by testing
                    <br />
                    what you know.
                  </h2>

                  <p className="mx-auto mt-3 max-w-sm text-sm leading-6 text-indigo-100">
                    Create focused assessments to discover what you
                    understand and where you need more practice.
                  </p>
                </div>
              </div>

              {/* Bottom feature */}
              <div className="relative grid grid-cols-3 gap-2">
                <div className="rounded-xl bg-white/10 p-3 text-center backdrop-blur-sm">
                  <FileQuestion
                    size={17}
                    className="mx-auto"
                  />
                  <p className="mt-1.5 text-xs text-indigo-100">
                    Custom questions
                  </p>
                </div>

                <div className="rounded-xl bg-white/10 p-3 text-center backdrop-blur-sm">
                  <Target
                    size={17}
                    className="mx-auto"
                  />
                  <p className="mt-1.5 text-xs text-indigo-100">
                    Focused topics
                  </p>
                </div>

                <div className="rounded-xl bg-white/10 p-3 text-center backdrop-blur-sm">
                  <Sparkles
                    size={17}
                    className="mx-auto"
                  />
                  <p className="mt-1.5 text-xs text-indigo-100">
                    AI generated
                  </p>
                </div>
              </div>
            </div>

            {/* =====================================================
                FORM
            ===================================================== */}
            <div className="relative p-6 sm:p-8 lg:p-10">

              {/* Form heading */}
              <div>
                <div className="inline-flex items-center gap-2 rounded-full border border-indigo-100 bg-indigo-50 px-3 py-1.5 text-xs font-semibold text-indigo-600">
                  <Sparkles size={13} />
                  AI Assessment Builder
                </div>

                <h2 className="mt-5 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                  What would you like to practice?
                </h2>

                <p className="mt-2 max-w-lg text-sm leading-6 text-slate-500">
                  Enter a topic and LearnIQ will generate questions
                  tailored to your selected assessment format.
                </p>
              </div>

              <form
                className="mt-8 space-y-6"
                onSubmit={submit}
              >

                {/* Topic */}
                <div>
                  <label
                    htmlFor="topic"
                    className="mb-2 block text-sm font-semibold text-slate-800"
                  >
                    Topic
                  </label>

                  <input
                    id="topic"
                    required
                    value={form.topic}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        topic: e.target.value,
                      })
                    }
                    placeholder="e.g. React hooks, SQL joins, JavaScript closures"
                    className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition-all placeholder:text-slate-400 hover:border-slate-300 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10"
                  />

                  <p className="mt-2 text-xs text-slate-400">
                    Be specific for more focused questions.
                  </p>
                </div>

                {/* Questions + Format */}
                <div className="grid gap-5 sm:grid-cols-2">

                  <div>
                    <label
                      htmlFor="questions"
                      className="mb-2 block text-sm font-semibold text-slate-800"
                    >
                      Number of questions
                    </label>

                    <div className="relative">
                      <FileQuestion
                        size={16}
                        className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                      />

                      <select
                        id="questions"
                        value={form.totalQuestions}
                        onChange={(e) =>
                          setForm({
                            ...form,
                            totalQuestions: Number(
                              e.target.value
                            ),
                          })
                        }
                        className="w-full appearance-none rounded-xl border border-slate-200 bg-white py-3 pl-10 pr-4 text-sm font-medium text-slate-700 outline-none transition-all focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10"
                      >
                        {[5, 10, 15, 20].map((n) => (
                          <option
                            key={n}
                            value={n}
                          >
                            {n} questions
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="format"
                      className="mb-2 block text-sm font-semibold text-slate-800"
                    >
                      Assessment format
                    </label>

                    <div className="relative">
                      <Target
                        size={16}
                        className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                      />

                      <select
                        id="format"
                        value={form.type}
                        onChange={(e) =>
                          setForm({
                            ...form,
                            type: e.target.value,
                          })
                        }
                        className="w-full appearance-none rounded-xl border border-slate-200 bg-white py-3 pl-10 pr-4 text-sm font-medium text-slate-700 outline-none transition-all focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10"
                      >
                        <option value="quiz">
                          Quick quiz
                        </option>

                        <option value="skill-check">
                          Skill check
                        </option>

                        <option value="practice-test">
                          Practice test
                        </option>
                      </select>
                    </div>
                  </div>
                </div>

                {/* Info */}
                <div className="flex items-start gap-3 rounded-xl border border-indigo-100 bg-indigo-50/60 p-4">
                  <Sparkles
                    size={17}
                    className="mt-0.5 shrink-0 text-indigo-600"
                  />

                  <p className="text-xs leading-5 text-slate-600">
                    Your assessment will be generated by AI and
                    saved to your LearnIQ learning workspace.
                  </p>
                </div>

                {/* Error */}
                {error && (
                  <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                    {error}
                  </div>
                )}

                {/* Submit */}
                <button
                  type="submit"
                  disabled={busy}
                  className="group inline-flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-600 px-5 py-3.5 text-sm font-semibold text-white shadow-lg shadow-indigo-600/20 transition-all duration-200 hover:-translate-y-0.5 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-70 disabled:hover:translate-y-0"
                >
                  {busy ? (
                    <>
                      <LoaderCircle
                        size={18}
                        className="animate-spin"
                      />
                      Generating assessment...
                    </>
                  ) : (
                    <>
                      <Sparkles
                        size={18}
                        className="transition-transform group-hover:rotate-12"
                      />
                      Generate assessment
                      <ArrowRight
                        size={17}
                        className="transition-transform group-hover:translate-x-1"
                      />
                    </>
                  )}
                </button>
              </form>
            </div>
          </div>
        </section>

        {/* =========================================================
            SAVED ASSESSMENTS
        ========================================================= */}
        <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">

          {/* Section header */}
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">

            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
                <FileQuestion size={19} />
              </div>

              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
                  Your library
                </p>

                <h2 className="mt-0.5 text-lg font-bold text-slate-900">
                  Saved assessments
                </h2>
              </div>
            </div>

            {items.length > 0 && (
              <span className="w-fit rounded-full bg-slate-100 px-3 py-1.5 text-xs font-semibold text-slate-600">
                {items.length}{" "}
                {items.length === 1
                  ? "assessment"
                  : "assessments"}
              </span>
            )}
          </div>

          {/* Assessment list */}
          {items.length ? (
            <div className="mt-6 space-y-3">
              {items.map((item) => (
                <div
                  className="group flex flex-col gap-4 rounded-2xl border border-slate-200 bg-slate-50 p-4 transition-all duration-200 hover:border-indigo-200 hover:bg-indigo-50/30 hover:shadow-sm sm:flex-row sm:items-center sm:justify-between"
                  key={item._id}
                >
                  <div className="flex min-w-0 items-center gap-3">

                    {/* Icon */}
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-indigo-600 shadow-sm ring-1 ring-slate-200">
                      <CheckCircle2 size={19} />
                    </div>

                    {/* Details */}
                    <div className="min-w-0">
                      <h3 className="truncate text-sm font-bold text-slate-900 sm:text-base">
                        {item.topic}
                      </h3>

                      <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-500">

                        <span className="flex items-center gap-1">
                          <FileQuestion size={13} />
                          {item.totalQuestions} questions
                        </span>

                        <span className="hidden text-slate-300 sm:block">
                          •
                        </span>

                        <span className="flex items-center gap-1 capitalize">
                          <Clock3 size={13} />
                          {item.status}
                        </span>

                        {item.status === "completed" && (
                          <span className="font-semibold text-emerald-600">
                            {item.correctAnswers || 0} correct · {item.wrongAnswers || 0} wrong
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Start */}
                  <div className="flex shrink-0 items-center gap-3">
                    {item.status === "completed" && (
                      <strong className="rounded-xl bg-emerald-100 px-3 py-2 text-lg font-bold text-emerald-700">
                        {item.score || 0}%
                      </strong>
                    )}

                    <button
                      type="button"
                      className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 shadow-sm transition-all hover:border-indigo-200 hover:bg-indigo-600 hover:text-white"
                      onClick={() => begin(item._id)}
                    >
                      {item.status === "completed" ? "Retake quiz" : "Start quiz"}
                      <ArrowRight
                        size={15}
                        className="transition-transform group-hover:translate-x-0.5"
                      />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          ) : (

            /* =====================================================
               EMPTY STATE
            ===================================================== */
            <div className="mt-6 rounded-2xl border border-dashed border-slate-300 bg-slate-50 px-6 py-12 text-center">

              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-indigo-600 shadow-sm ring-1 ring-slate-200">
                <BrainCircuit size={25} />
              </div>

              <h3 className="mt-5 text-lg font-bold text-slate-900">
                No assessments yet
              </h3>

              <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-slate-500">
                Create your first AI assessment above. Your
                generated quizzes will appear here so you can
                practice them anytime.
              </p>
            </div>
          )}
        </section>

        {/* =========================================================
            SMALL FOOTER NOTE
        ========================================================= */}
        <div className="flex items-center justify-center gap-2 pb-4 text-xs text-slate-400">
          <Sparkles size={13} />
          <span>
            LearnIQ turns your learning gaps into focused practice.
          </span>
        </div>
      </div>
    </div>
  );
}

