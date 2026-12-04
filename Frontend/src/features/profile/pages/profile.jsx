import { useEffect, useState } from "react";
import { Save, UserRound } from "lucide-react";
import PageHeader from "../../../components/PageHeader";
import { getProfile, updateProfile } from "../services/profile.api";

export default function Profile() {
  const [form, setForm] = useState({
    name: "",
    skillLevel: "beginner",
    interests: [],
    goal: "",
    language: "English",
    dailyStudyTime: 30,
  });
  const [message, setMessage] = useState("");
  useEffect(() => {
    getProfile()
      .then((r) => {
        const u = r.data;
        setForm({
          name: u.name || "",
          skillLevel: u.learningProfile?.skillLevel || "beginner",
          interests: u.learningProfile?.interests || [],
          goal: u.learningProfile?.goal || "",
          language: u.learningProfile?.language || "English",
          dailyStudyTime: u.learningProfile?.dailyStudyTime || 30,
        });
      })
      .catch(() => {});
  }, []);
  const submit = async (e) => {
    e.preventDefault();
    await updateProfile({
      ...form,
      interests:
        typeof form.interests === "string"
          ? form.interests
              .split(",")
              .map((x) => x.trim())
              .filter(Boolean)
          : form.interests,
    });
    setMessage("Profile saved.");
  };
  return (
    <>
      <PageHeader
        eyebrow="Your profile"
        title="Tune your learning context."
        description="Tell LearnIQ what you are working toward so every recommendation feels more personal."
      />
      <section className="panel profile-panel">
        <div className="profile-banner">
          <div className="large-avatar">
            <UserRound size={28} />
          </div>
          <div>
            <h2>Learning preferences</h2>
            <p>These details shape your AI-generated guidance.</p>
          </div>
        </div>
        <form className="form-grid" onSubmit={submit}>
          <label>
            Name
            <input
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
            />
          </label>
          <label>
            Skill level
            <select
              value={form.skillLevel}
              onChange={(e) => setForm({ ...form, skillLevel: e.target.value })}
            >
              <option>beginner</option>
              <option>intermediate</option>
              <option>advanced</option>
            </select>
          </label>
          <label className="wide">
            Learning goal
            <textarea
              value={form.goal}
              onChange={(e) => setForm({ ...form, goal: e.target.value })}
              placeholder="What are you trying to achieve?"
            />
          </label>
          <label>
            Interests
            <input
              value={
                Array.isArray(form.interests)
                  ? form.interests.join(", ")
                  : form.interests
              }
              onChange={(e) => setForm({ ...form, interests: e.target.value })}
              placeholder="React, SQL, design"
            />
          </label>
          <label>
            Daily study time
            <input
              type="number"
              min="5"
              value={form.dailyStudyTime}
              onChange={(e) =>
                setForm({ ...form, dailyStudyTime: Number(e.target.value) })
              }
            />
          </label>
          <button className="button button-primary wide" type="submit">
            <Save size={17} />
            Save preferences
          </button>
          {message && <p className="form-message wide">{message}</p>}
        </form>
      </section>
    </>
  );
}
