
import { useEffect, useState } from "react";
import {
  ArrowUpRight,
  BarChart3,
  CalendarDays,
  CheckCircle2,
  Clock3,
  Flame,
  Lightbulb,
  Plus,
  Target,
  Trophy,
  UserRound,
} from "lucide-react";
import { Link } from "react-router-dom";
import PageHeader from "../../../components/PageHeader";
import { getDashboard } from "../services/dashboard.api";

const fallback = {
  user: null,
  stats: {},
  recentActivities: [],
  recentAssessments: [],
  learningPlan: null,
  weeklyAnalysis: null,
  activityHeatmap: [],
};

const heatLevel = (count) =>
  count === 0
    ? "level-0"
    : count === 1
      ? "level-1"
      : count === 2
        ? "level-2"
        : count <= 4
          ? "level-3"
          : "level-4";

const formatDate = (date) =>
  date
    ? new Date(date).toLocaleDateString(undefined, {
        month: "short",
        day: "numeric",
      })
    : "-";

function ActivityHeatmap({ days }) {
  const weeks = [];

  for (let index = 0; index < days.length; index += 7) {
    weeks.push(days.slice(index, index + 7));
  }

  return (
    <div className="mt-7 overflow-x-auto pb-2">
      <div className="min-w-[720px]">

        <div className="mb-3 ml-[48px] flex justify-between pr-1 text-[11px] font-medium text-slate-400">
          <span>Apr</span>
          <span>May</span>
          <span>Jun</span>
          <span>Jul</span>
          <span>Aug</span>
          <span>Sep</span>
        </div>

        <div className="flex">

          <div className="flex w-12 shrink-0 flex-col justify-between py-[1px] text-[10px] font-medium text-slate-400">
            <span>Mon</span>
            <span>Wed</span>
            <span>Fri</span>
          </div>

          <div className="flex gap-[4px]">
            {weeks.map((week, weekIndex) => (
              <div
                className="flex w-[14px] flex-col gap-[4px]"
                key={weekIndex}
              >
                {week.map((day) => (
                  <span
                    className={`heat-cell h-[14px] w-[14px] cursor-pointer rounded-[3px] transition-all duration-150 hover:scale-125 hover:ring-2 hover:ring-indigo-300 hover:ring-offset-1 ${heatLevel(
                      day.count
                    )}`}
                    key={day.date}
                    title={`${day.date}: ${day.count} activit${
                      day.count === 1 ? "y" : "ies"
                    }, ${day.minutes} minutes`}
                  />
                ))}
              </div>
            ))}
          </div>
        </div>

        <div className="mt-5 flex items-center justify-end gap-1.5 text-[10px] font-medium text-slate-400">
          <span className="mr-1">Less</span>

          <i className="heat-cell level-0 h-[14px] w-[14px] rounded-[3px]" />
          <i className="heat-cell level-1 h-[14px] w-[14px] rounded-[3px]" />
          <i className="heat-cell level-2 h-[14px] w-[14px] rounded-[3px]" />
          <i className="heat-cell level-3 h-[14px] w-[14px] rounded-[3px]" />
          <i className="heat-cell level-4 h-[14px] w-[14px] rounded-[3px]" />

          <span className="ml-1">More</span>
        </div>
      </div>
    </div>
  );
}

function StatCard({
  icon: Icon,
  label,
  value,
  note,
  tone = "blue",
}) {
  return (
    <div className="group rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-indigo-200 hover:shadow-md">
      <div className="flex items-start justify-between">
        <div
          className={`stat-icon stat-icon-${tone} flex h-10 w-10 items-center justify-center rounded-xl`}
        >
          <Icon size={18} />
        </div>

        <ArrowUpRight
          size={15}
          className="text-slate-200 transition-colors group-hover:text-indigo-300"
        />
      </div>

      <span className="mt-5 block text-xs font-semibold uppercase tracking-wide text-slate-400">
        {label}
      </span>

      <strong className="mt-1 block text-2xl font-bold tracking-tight text-slate-900">
        {value}
      </strong>

      <small className="mt-1 block text-xs text-slate-500">
        {note}
      </small>
    </div>
  );
}

export default function Dashboard() {
  const [data, setData] = useState(fallback);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getDashboard()
      .then((response) =>
        setData({
          ...fallback,
          ...(response.data || {}),
        })
      )
      .catch(() => setData(fallback))
      .finally(() => setLoading(false));
  }, []);

  const stats = data.stats || {};
  const profile = data.user?.learningProfile || {};
  const plan = data.learningPlan;
  const analysis = data.weeklyAnalysis;
  const firstName =
    data.user?.name?.split(" ")[0] || "Learner";

  return (
    <div className="dashboard-page min-h-screen bg-slate-50 px-4 py-6 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">

        {/* Header */}
        <PageHeader
          eyebrow="LernIQ workspace"
          title={`Good morning, ${firstName}.`}
          description="Your learning activity, AI guidance, and next steps in one clear view."
          action={
            <Link
              className="button button-primary inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md"
              to="/app/activity"
            >
              <Plus size={17} />
              Log activity
            </Link>
          }
        />

        {/* Learning Profile */}
        <section className="mt-6 overflow-hidden rounded-2xl border border-indigo-100 bg-white shadow-sm">
          <div className="relative flex flex-col gap-5 p-5 sm:p-6 lg:flex-row lg:items-center lg:justify-between">

            <div className="absolute inset-y-0 left-0 w-1 bg-indigo-600" />

            <div className="pl-2">
              <span className="eyebrow text-xs font-bold uppercase tracking-[0.16em] text-indigo-600">
                Your learning profile
              </span>

              <h2 className="mt-2 max-w-2xl text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">
                {profile.goal ||
                  "Build consistent learning momentum."}
              </h2>

              <p className="mt-2 text-sm text-slate-500">
                <span className="font-medium text-slate-700">
                  {profile.skillLevel || "Beginner"}
                </span>{" "}
                level
                <span className="mx-2 text-slate-300">
                  •
                </span>
                {profile.dailyStudyTime || 0} minutes planned daily
              </p>
            </div>

            <div className="welcome-actions flex flex-wrap gap-2">
              <Link
                className="button button-quiet inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm font-semibold text-slate-700 transition-all hover:border-indigo-200 hover:bg-indigo-50 hover:text-indigo-700"
                to="/app/profile"
              >
                <UserRound size={16} />
                Profile
              </Link>

              <Link
                className="button button-quiet inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm font-semibold text-slate-700 transition-all hover:border-indigo-200 hover:bg-indigo-50 hover:text-indigo-700"
                to="/app/analysis"
              >
                <BarChart3 size={16} />
                Weekly analysis
              </Link>
            </div>
          </div>
        </section>

        {/* Stats */}
        <div className="stat-grid mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <StatCard
            icon={Clock3}
            label="Study time"
            value={`${stats.totalStudyMinutes || 0} min`}
            note={`${stats.totalActivities || 0} activities logged`}
          />

          <StatCard
            icon={Target}
            label="Assessments"
            value={stats.totalAssessments || 0}
            note={`${stats.completedAssessments || 0} completed`}
            tone="violet"
          />

          <StatCard
            icon={Trophy}
            label="Quiz average"
            value={`${stats.averageScore || 0}%`}
            note={`${stats.completedQuizAttempts || 0} completed quizzes`}
            tone="gold"
          />

          <StatCard
            icon={Flame}
            label="Learning streak"
            value={`${stats.currentStreak || 0} days`}
            note={`${stats.longestStreak || 0} days best`}
            tone="green"
          />
        </div>

        {/* Main */}
        <div className="dashboard-main-grid mt-6 grid gap-6 lg:grid-cols-[1.4fr_0.8fr]">

          {/* Learning Plan */}
          <section className="panel dashboard-plan overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
            <div className="p-5 sm:p-6">

              <div className="panel-heading flex items-start justify-between gap-4">
                <div>
                  <span className="eyebrow text-xs font-bold uppercase tracking-[0.16em] text-indigo-600">
                    Active roadmap
                  </span>

                  <h2 className="mt-1.5 text-xl font-bold tracking-tight text-slate-900">
                    {plan?.title ||
                      "No active learning plan"}
                  </h2>
                </div>

                <Link
                  className="text-link inline-flex shrink-0 items-center gap-1 text-xs font-bold text-indigo-600 hover:text-indigo-700"
                  to="/app/plan"
                >
                  {plan ? "Open plan" : "Build plan"}
                  <ArrowUpRight size={14} />
                </Link>
              </div>

              {plan ? (
                <>
                  <p className="panel-caption mt-3 max-w-2xl text-sm leading-6 text-slate-500">
                    {plan.goal}
                  </p>

                  <div className="plan-summary-grid mt-6 grid grid-cols-3 gap-3">
                    <div className="rounded-xl border border-slate-100 bg-slate-50 p-3">
                      <CalendarDays
                        size={17}
                        className="text-indigo-600"
                      />

                      <strong className="mt-3 block text-base font-bold text-slate-900">
                        {plan.durationDays}
                      </strong>

                      <span className="text-xs text-slate-400">
                        days duration
                      </span>
                    </div>

                    <div className="rounded-xl border border-slate-100 bg-slate-50 p-3">
                      <Clock3
                        size={17}
                        className="text-indigo-600"
                      />

                      <strong className="mt-3 block text-base font-bold text-slate-900">
                        {plan.dailyStudyTime}
                      </strong>

                      <span className="text-xs text-slate-400">
                        min each day
                      </span>
                    </div>

                    <div className="rounded-xl border border-slate-100 bg-slate-50 p-3">
                      <Target
                        size={17}
                        className="text-indigo-600"
                      />

                      <strong className="mt-3 block text-base font-bold text-slate-900">
                        {plan.days?.length || 0}
                      </strong>

                      <span className="text-xs text-slate-400">
                        steps planned
                      </span>
                    </div>
                  </div>

                  <div className="tag-list mt-5 flex flex-wrap gap-2">
                    {plan.focusTopics?.map(
                      (topic) => (
                        <span
                          className="tag rounded-full border border-indigo-100 bg-indigo-50 px-3 py-1.5 text-xs font-semibold text-indigo-700"
                          key={topic}
                        >
                          {topic}
                        </span>
                      )
                    )}
                  </div>

                  <div className="dashboard-next-step mt-6 rounded-2xl border border-indigo-100 bg-indigo-50/60 p-4 sm:p-5">
                    <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                      <div className="min-w-0">
                        <span className="eyebrow text-[10px] font-bold uppercase tracking-[0.16em] text-indigo-600">
                          Next step
                        </span>

                        <strong className="mt-1 block text-base font-bold text-slate-900">
                          {plan.days?.[0]?.topic ||
                            "Review your roadmap"}
                        </strong>

                        <p className="mt-1 line-clamp-2 text-sm leading-5 text-slate-500">
                          {plan.days?.[0]?.tasks?.[0] ||
                            "Open your plan to see today's focus."}
                        </p>
                      </div>

                      <Link
                        className="button button-primary inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white transition-all hover:bg-indigo-700"
                        to="/app/plan"
                      >
                        View plan
                        <ArrowUpRight size={15} />
                      </Link>
                    </div>
                  </div>
                </>
              ) : (
                <div className="empty-state mt-6 rounded-xl border border-dashed border-slate-200 bg-slate-50 p-6 text-center text-sm text-slate-500">
                  Generate a weekly analysis, then build your personalized plan.
                </div>
              )}
            </div>
          </section>

          {/* Weekly Analysis */}
          <section className="panel dashboard-analysis overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
            <div className="p-5 sm:p-6">

              <div className="panel-heading flex items-start justify-between">
                <div>
                  <span className="eyebrow text-xs font-bold uppercase tracking-[0.16em] text-indigo-600">
                    AI readout
                  </span>

                  <h2 className="mt-1.5 text-xl font-bold tracking-tight text-slate-900">
                    Weekly analysis
                  </h2>
                </div>

                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-amber-50 text-amber-600">
                  <Lightbulb size={18} />
                </div>
              </div>

              {analysis ? (
                <>
                  <p className="analysis-lead mt-5 text-sm leading-6 text-slate-600">
                    {analysis.summary}
                  </p>

                  <div className="analysis-stats mt-5 grid grid-cols-2 gap-3">
                    <div className="rounded-xl border border-slate-100 bg-slate-50 p-3.5">
                      <strong className="block text-xl font-bold text-slate-900">
                        {analysis.totalStudyMinutes || 0}
                      </strong>

                      <span className="text-xs text-slate-500">
                        study minutes
                      </span>
                    </div>

                    <div className="rounded-xl border border-slate-100 bg-slate-50 p-3.5">
                      <strong className="block text-xl font-bold text-slate-900">
                        {analysis.averageScore || 0}%
                      </strong>

                      <span className="text-xs text-slate-500">
                        average score
                      </span>
                    </div>
                  </div>

                  <div className="analysis-list mt-5 space-y-3">
                    {analysis.recommendations
                      ?.slice(0, 3)
                      .map((item) => (
                        <div
                          className="flex gap-2.5 text-sm leading-5 text-slate-600"
                          key={item}
                        >
                          <CheckCircle2
                            size={15}
                            className="mt-0.5 shrink-0 text-emerald-500"
                          />

                          <span>{item}</span>
                        </div>
                      ))}
                  </div>

                  <Link
                    className="text-link mt-5 inline-flex items-center gap-1 text-xs font-bold text-indigo-600 hover:text-indigo-700"
                    to="/app/analysis"
                  >
                    Read full analysis
                    <ArrowUpRight size={14} />
                  </Link>
                </>
              ) : (
                <div className="empty-state mt-6 rounded-xl border border-dashed border-slate-200 bg-slate-50 p-6 text-center">
                  <p className="text-sm leading-6 text-slate-500">
                    Generate your first weekly analysis to get personalized guidance.
                  </p>

                  <Link
                    className="text-link mt-4 inline-flex items-center gap-1 text-xs font-bold text-indigo-600"
                    to="/app/analysis"
                  >
                    Generate analysis
                    <ArrowUpRight size={14} />
                  </Link>
                </div>
              )}
            </div>
          </section>
        </div>

        {/* Heatmap */}
        <section className="panel heatmap-panel mt-6 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div className="p-5 sm:p-6">

            <div className="panel-heading flex items-start justify-between gap-4">
              <div>
                <span className="eyebrow text-xs font-bold uppercase tracking-[0.16em] text-indigo-600">
                  Consistency
                </span>

                <h2 className="mt-1.5 text-xl font-bold tracking-tight text-slate-900">
                  Your learning year
                </h2>
              </div>

              <span className="trend-badge inline-flex shrink-0 items-center gap-1.5 rounded-full bg-orange-50 px-3 py-1.5 text-xs font-bold text-orange-600">
                <Flame size={13} />
                {stats.currentStreak || 0} day streak
              </span>
            </div>

            <p className="panel-caption mt-2 max-w-2xl text-sm leading-6 text-slate-500">
              Every square is a day you showed up. Hover over a day to see sessions and minutes.
            </p>

            {data.activityHeatmap?.length ? (
              <ActivityHeatmap
                days={data.activityHeatmap}
              />
            ) : (
              <div className="empty-state mt-6 rounded-xl border border-dashed border-slate-200 bg-slate-50 p-8 text-center text-sm text-slate-500">
                Log activities to grow your learning map.
              </div>
            )}
          </div>
        </section>

        {/* Lower Grid */}
        <div className="content-grid lower-grid mt-6 grid gap-6 lg:grid-cols-2">

          {/* Recent Activity */}
          <section className="panel overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
            <div className="border-b border-slate-100 p-5 sm:p-6">
              <div className="panel-heading flex items-center justify-between gap-3">
                <div>
                  <span className="eyebrow text-xs font-bold uppercase tracking-[0.16em] text-indigo-600">
                    Recent activity
                  </span>

                  <h2 className="mt-1.5 text-xl font-bold tracking-tight text-slate-900">
                    Your latest work
                  </h2>
                </div>

                <Link
                  className="text-link inline-flex items-center gap-1 text-xs font-bold text-indigo-600 hover:text-indigo-700"
                  to="/app/activity"
                >
                  View all
                  <ArrowUpRight size={14} />
                </Link>
              </div>
            </div>

            <div className="p-4 sm:p-5">
              {loading ? (
                <div className="empty-state py-10 text-center text-sm text-slate-500">
                  Loading your activity...
                </div>
              ) : data.recentActivities?.length ? (
                <div className="space-y-2">
                  {data.recentActivities.map(
                    (item) => (
                      <div
                        className="list-row flex items-center gap-3 rounded-xl px-3 py-3 transition-colors hover:bg-slate-50"
                        key={item._id}
                      >
                        <div className="row-icon flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
                          <Clock3 size={16} />
                        </div>

                        <div className="min-w-0 flex-1">
                          <strong className="block truncate text-sm font-semibold text-slate-800">
                            {item.title}
                          </strong>

                          <span className="mt-0.5 block text-xs text-slate-400">
                            {item.type} · {item.duration} minutes
                          </span>
                        </div>

                        <time className="shrink-0 text-xs font-medium text-slate-400">
                          {formatDate(
                            item.date || item.createdAt
                          )}
                        </time>
                      </div>
                    )
                  )}
                </div>
              ) : (
                <div className="empty-state py-10 text-center text-sm text-slate-500">
                  No activity logged yet.
                </div>
              )}
            </div>
          </section>

          {/* Recent Assessments */}
          <section className="panel overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
            <div className="border-b border-slate-100 p-5 sm:p-6">
              <div className="panel-heading flex items-center justify-between gap-3">
                <div>
                  <span className="eyebrow text-xs font-bold uppercase tracking-[0.16em] text-indigo-600">
                    Assessment history
                  </span>

                  <h2 className="mt-1.5 text-xl font-bold tracking-tight text-slate-900">
                    Recent quizzes
                  </h2>
                </div>

                <Link
                  className="text-link inline-flex items-center gap-1 text-xs font-bold text-indigo-600 hover:text-indigo-700"
                  to="/app/assessment"
                >
                  Explore
                  <ArrowUpRight size={14} />
                </Link>
              </div>
            </div>

            <div className="p-4 sm:p-5">
              {data.recentAssessments?.length ? (
                <div className="space-y-2">
                  {data.recentAssessments.map(
                    (item) => (
                      <div
                        className="list-row flex items-center gap-3 rounded-xl px-3 py-3 transition-colors hover:bg-slate-50"
                        key={item.id}
                      >
                        <div className="row-icon violet flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-violet-50 text-violet-600">
                          <Target size={16} />
                        </div>

                        <div className="min-w-0 flex-1">
                          <strong className="block truncate text-sm font-semibold text-slate-800">
                            {item.topic}
                          </strong>

                          <span className="mt-0.5 block text-xs capitalize text-slate-400">
                            {item.totalQuestions} questions ·{" "}
                            {item.status}
                          </span>
                        </div>

                        <strong className="shrink-0 rounded-lg bg-emerald-50 px-2.5 py-1 text-xs font-bold text-emerald-700">
                          {item.status === "completed"
                            ? `${item.score || 0}%`
                            : "Open"}
                        </strong>
                      </div>
                    )
                  )}
                </div>
              ) : (
                <div className="empty-state py-10 text-center text-sm text-slate-500">
                  No assessments yet.
                </div>
              )}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
