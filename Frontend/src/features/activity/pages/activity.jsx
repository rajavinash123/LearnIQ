import { useEffect, useState } from "react";
import {
  CalendarDays,
  CheckCircle2,
  Clock3,
  Edit3,
  FileText,
  Plus,
  Trash2,
  X,
} from "lucide-react";
import PageHeader from "../../../components/PageHeader";
import {
  createActivity,
  deleteActivity,
  getActivities,
  updateActivity,
} from "../services/activity.api";

const emptyForm = {
  type: "study",
  title: "",
  description: "",
  duration: 30,
  date: "",
};

export default function Activity() {
  const [items, setItems] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  const load = async () => {
    setLoading(true);
    try {
      const response = await getActivities();
      setItems(response.data || []);
    } catch (requestError) {
      setError(
        requestError.response?.data?.message ||
          "Could not load activities."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    // Load the user's activity history when the page opens.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    load();
  }, []);

  const change = (event) =>
    setForm({
      ...form,
      [event.target.name]: event.target.value,
    });

  const edit = (item) => {
    setEditingId(item._id);
    setForm({
      type: item.type,
      title: item.title,
      description: item.description || "",
      duration: item.duration,
      date: item.date ? item.date.slice(0, 10) : "",
    });

    document.getElementById("activity-title")?.focus();
  };

  const cancel = () => {
    setEditingId(null);
    setForm(emptyForm);
  };

  const submit = async (event) => {
    event.preventDefault();
    setMessage("");
    setError("");

    try {
      const payload = {
        ...form,
        duration: Number(form.duration),
        date: form.date || undefined,
      };

      const response = editingId
        ? await updateActivity(editingId, payload)
        : await createActivity(payload);

      if (editingId) {
        setItems(
          items.map((item) =>
            item._id === editingId ? response.data : item
          )
        );
      } else {
        setItems([response.data, ...items]);
      }

      setMessage(
        editingId ? "Activity updated." : "Activity saved."
      );

      cancel();
    } catch (requestError) {
      setError(
        requestError.response?.data?.message ||
          "Could not save activity."
      );
    }
  };

  const remove = async (id) => {
    try {
      await deleteActivity(id);

      setItems(items.filter((item) => item._id !== id));
      setMessage("Activity deleted.");
    } catch (requestError) {
      setError(
        requestError.response?.data?.message ||
          "Could not delete activity."
      );
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 px-4 py-6 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl space-y-8">

        {/* Page Header */}
        <PageHeader
          eyebrow="Learning activity"
          title="Make your progress visible."
          description="Capture the sessions that turn your learning goals into consistent progress."
          action={
            <button
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-600/20 transition-all duration-200 hover:-translate-y-0.5 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
              onClick={() =>
                document.getElementById("activity-title")?.focus()
              }
            >
              <Plus size={17} />
              New entry
            </button>
          }
        />

        {/* Main Grid */}
        <div className="grid gap-6 xl:grid-cols-[0.95fr_1.05fr]">

          {/* Activity Form */}
          <section className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">

            {/* Form Top */}
            <div className="relative overflow-hidden border-b border-slate-100 bg-gradient-to-br from-indigo-50 via-white to-violet-50 px-6 py-7 sm:px-8">
              <div className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full bg-indigo-100/70 blur-3xl" />

              <div className="relative flex items-start justify-between gap-4">
                <div className="flex items-start gap-3">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-indigo-600 text-white shadow-lg shadow-indigo-600/20">
                    {editingId ? (
                      <Edit3 size={20} />
                    ) : (
                      <Plus size={20} />
                    )}
                  </div>

                  <div>
                    <p className="text-xs font-bold uppercase tracking-[0.16em] text-indigo-600">
                      {editingId
                        ? "Edit learning session"
                        : "New learning session"}
                    </p>

                    <h2 className="mt-1 text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">
                      {editingId
                        ? "Update your learning"
                        : "What did you learn?"}
                    </h2>

                    <p className="mt-1 text-sm leading-6 text-slate-500">
                      {editingId
                        ? "Make changes to your saved learning activity."
                        : "Record what you studied, practiced, or built."}
                    </p>
                  </div>
                </div>

                {editingId && (
                  <button
                    type="button"
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-500 transition-colors hover:border-red-200 hover:bg-red-50 hover:text-red-600"
                    onClick={cancel}
                    aria-label="Cancel editing"
                  >
                    <X size={17} />
                  </button>
                )}
              </div>
            </div>

            {/* Form */}
            <form
              onSubmit={submit}
              className="grid gap-5 p-6 sm:grid-cols-2 sm:p-8"
            >
              {/* Title */}
              <label className="sm:col-span-2">
                <span className="mb-2 block text-sm font-semibold text-slate-800">
                  Activity title
                </span>

                <input
                  id="activity-title"
                  name="title"
                  required
                  value={form.title}
                  onChange={change}
                  placeholder="e.g. Practiced array methods"
                  className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition-all placeholder:text-slate-400 hover:border-slate-300 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10"
                />
              </label>

              {/* Type */}
              <label>
                <span className="mb-2 block text-sm font-semibold text-slate-800">
                  Activity type
                </span>

                <select
                  name="type"
                  value={form.type}
                  onChange={change}
                  className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-medium text-slate-700 outline-none transition-all hover:border-slate-300 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10"
                >
                  <option value="study">Study</option>
                  <option value="practice">Practice</option>
                  <option value="quiz">Quiz</option>
                  <option value="coding">Coding</option>
                  <option value="reading">Reading</option>
                  <option value="project">Project</option>
                </select>
              </label>

              {/* Duration */}
              <label>
                <span className="mb-2 block text-sm font-semibold text-slate-800">
                  Duration
                </span>

                <div className="relative">
                  <Clock3
                    size={16}
                    className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                  />

                  <input
                    name="duration"
                    type="number"
                    min="1"
                    required
                    value={form.duration}
                    onChange={change}
                    className="w-full rounded-xl border border-slate-200 bg-white py-3 pl-10 pr-14 text-sm font-medium text-slate-700 outline-none transition-all hover:border-slate-300 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10"
                  />

                  <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-xs font-medium text-slate-400">
                    min
                  </span>
                </div>
              </label>

              {/* Description */}
              <label className="sm:col-span-2">
                <span className="mb-2 block text-sm font-semibold text-slate-800">
                  Description
                  <span className="ml-1 font-normal text-slate-400">
                    (optional)
                  </span>
                </span>

                <textarea
                  name="description"
                  value={form.description}
                  onChange={change}
                  rows={4}
                  placeholder="Add a quick note about what you learned or practiced..."
                  className="w-full resize-none rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm leading-6 text-slate-900 outline-none transition-all placeholder:text-slate-400 hover:border-slate-300 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10"
                />
              </label>

              {/* Date */}
              <label className="sm:col-span-2">
                <span className="mb-2 block text-sm font-semibold text-slate-800">
                  Learning date
                </span>

                <div className="relative">
                  <CalendarDays
                    size={16}
                    className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                  />

                  <input
                    name="date"
                    type="date"
                    value={form.date}
                    onChange={change}
                    className="w-full rounded-xl border border-slate-200 bg-white py-3 pl-10 pr-4 text-sm font-medium text-slate-700 outline-none transition-all hover:border-slate-300 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10"
                  />
                </div>
              </label>

              {/* Submit */}
              <button
                className="sm:col-span-2 inline-flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-5 py-3.5 text-sm font-semibold text-white shadow-lg shadow-indigo-600/20 transition-all duration-200 hover:-translate-y-0.5 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
                type="submit"
              >
                {editingId ? (
                  <>
                    <Edit3 size={17} />
                    Update activity
                  </>
                ) : (
                  <>
                    <Plus size={17} />
                    Save learning session
                  </>
                )}
              </button>

              {/* Success */}
              {message && (
                <div className="sm:col-span-2 flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-700">
                  <CheckCircle2 size={17} />
                  {message}
                </div>
              )}

              {/* Error */}
              {error && (
                <div className="sm:col-span-2 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-700">
                  {error}
                </div>
              )}
            </form>
          </section>

          {/* Activity History */}
          <section className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">

            {/* History Header */}
            <div className="border-b border-slate-100 px-6 py-6 sm:px-7">
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
                    <CalendarDays size={20} />
                  </div>

                  <div>
                    <p className="text-xs font-bold uppercase tracking-[0.16em] text-indigo-600">
                      Learning history
                    </p>

                    <h2 className="mt-1 text-xl font-bold text-slate-900">
                      Recent sessions
                    </h2>
                  </div>
                </div>

                {items.length > 0 && (
                  <span className="rounded-full bg-slate-100 px-3 py-1.5 text-xs font-semibold text-slate-600">
                    {items.length}{" "}
                    {items.length === 1 ? "entry" : "entries"}
                  </span>
                )}
              </div>
            </div>

            {/* History Content */}
            <div className="p-4 sm:p-6">
              {loading ? (
                <div className="flex min-h-[320px] flex-col items-center justify-center text-center">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-600">
                    <Clock3
                      size={25}
                      className="animate-pulse"
                    />
                  </div>

                  <h3 className="mt-5 text-base font-bold text-slate-900">
                    Loading your learning log
                  </h3>

                  <p className="mt-1 text-sm text-slate-500">
                    Fetching your recent learning activity...
                  </p>
                </div>
              ) : items.length ? (
                <div className="space-y-3">
                  {items.map((item) => (
                    <div
                      className="group rounded-2xl border border-slate-200 bg-slate-50 p-4 transition-all duration-200 hover:border-indigo-200 hover:bg-indigo-50/30 hover:shadow-sm"
                      key={item._id}
                    >
                      <div className="flex items-start gap-3">

                        {/* Icon */}
                        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-indigo-600 shadow-sm ring-1 ring-slate-200">
                          <Clock3 size={17} />
                        </div>

                        {/* Content */}
                        <div className="min-w-0 flex-1">
                          <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
                            <strong className="truncate text-sm font-bold text-slate-900 sm:text-base">
                              {item.title}
                            </strong>

                            <span className="w-fit rounded-full bg-indigo-50 px-2.5 py-1 text-[11px] font-semibold capitalize text-indigo-700">
                              {item.type}
                            </span>
                          </div>

                          <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-500">
                            <span className="flex items-center gap-1">
                              <Clock3 size={12} />
                              {item.duration} min
                            </span>

                            <span className="text-slate-300">
                              •
                            </span>

                            <span className="flex items-center gap-1">
                              <CalendarDays size={12} />
                              {new Date(
                                item.date || item.createdAt
                              ).toLocaleDateString()}
                            </span>
                          </div>

                          {item.description && (
                            <div className="mt-3 flex items-start gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2.5">
                              <FileText
                                size={14}
                                className="mt-0.5 shrink-0 text-slate-400"
                              />

                              <p className="line-clamp-2 text-xs leading-5 text-slate-600">
                                {item.description}
                              </p>
                            </div>
                          )}
                        </div>

                        {/* Actions */}
                        <div className="flex shrink-0 items-center gap-1">
                          <button
                            type="button"
                            className="flex h-9 w-9 items-center justify-center rounded-lg text-slate-400 transition-colors hover:bg-indigo-100 hover:text-indigo-600"
                            onClick={() => edit(item)}
                            aria-label="Edit activity"
                          >
                            <Edit3 size={15} />
                          </button>

                          <button
                            type="button"
                            className="flex h-9 w-9 items-center justify-center rounded-lg text-slate-400 transition-colors hover:bg-red-100 hover:text-red-600"
                            onClick={() => remove(item._id)}
                            aria-label="Delete activity"
                          >
                            <Trash2 size={16} />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="flex min-h-[320px] flex-col items-center justify-center rounded-2xl border border-dashed border-slate-300 bg-slate-50 px-6 text-center">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-indigo-600 shadow-sm ring-1 ring-slate-200">
                    <CalendarDays size={26} />
                  </div>

                  <h3 className="mt-5 text-lg font-bold text-slate-900">
                    Your learning log is empty
                  </h3>

                  <p className="mt-2 max-w-sm text-sm leading-6 text-slate-500">
                    Start recording your study sessions, coding
                    practice, quizzes, and projects to make your
                    progress visible.
                  </p>

                  <button
                    type="button"
                    className="mt-5 inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-indigo-700"
                    onClick={() =>
                      document
                        .getElementById("activity-title")
                        ?.focus()
                    }
                  >
                    <Plus size={16} />
                    Add first activity
                  </button>
                </div>
              )}
            </div>
          </section>
        </div>

        {/* Bottom Insight */}
        <div className="flex items-center justify-center gap-2 pb-4 text-xs text-slate-400">
          <CheckCircle2 size={13} />
          <span>
            Every session helps LearnIQ understand your learning progress.
          </span>
        </div>
      </div>
    </div>
  );
}