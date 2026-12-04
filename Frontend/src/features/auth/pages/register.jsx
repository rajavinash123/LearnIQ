import { useState } from "react";
import { useNavigate } from "react-router-dom";
import useAuth from "../hooks/useAuth";

const Register = () => {
  // =========================
  // FORM STATES
  // =========================

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("student");


  // =========================
  // AUTH CONTEXT
  // =========================

  const { handlerRegister } = useAuth();
  const navigate = useNavigate();
  const [error, setError] = useState("");


  // =========================
  // FORM SUBMIT
  // =========================

  const SubmitHandler = async (e) => {
    e.preventDefault();

    const data = {
      name,
      email,
      password,
      role,
    };

    try {
      const response = await handlerRegister(data);

      if (response) navigate("/app");

    } catch (error) {
      setError(error.response?.data?.message || "Registration failed. Please try again.");
    }
  };


  // =========================
  // UI
  // =========================

  return (
    <div className="min-h-screen bg-gray-50 px-6 py-12">

      <div className="mx-auto grid max-w-6xl overflow-hidden rounded-3xl border border-gray-200 bg-white shadow-sm md:grid-cols-2">

        {/* =================================
            LEFT SIDE — LEARNIQ INTRO
        ================================= */}

        <div className="hidden bg-blue-600 p-10 text-white md:flex md:flex-col md:justify-between">

          <div>

            {/* Logo */}
            <a
              href="/"
              className="text-2xl font-bold"
            >
              Learn<span className="text-blue-200">IQ</span>
            </a>


            {/* Heading */}
            <div className="mt-20">

              <p className="mb-4 text-sm font-medium uppercase tracking-wider text-blue-200">
                AI-Powered Learning
              </p>

              <h2 className="text-4xl font-bold leading-tight">
                Your learning path
                <br />
                evolves with you.
              </h2>

              <p className="mt-6 max-w-md text-blue-100">
                LearnIQ analyzes your learning activity and quiz
                performance to create a personalized strategy for
                your next learning cycle.
              </p>

            </div>

          </div>


          {/* Bottom Feature */}
          <div className="rounded-2xl border border-blue-400/40 bg-blue-500/40 p-5">

            <p className="text-sm text-blue-100">
              Your journey
            </p>

            <p className="mt-2 font-medium">
              Learn → Practice → Analyze → Adapt
            </p>

          </div>

        </div>


        {/* =================================
            RIGHT SIDE — REGISTER FORM
        ================================= */}

        <div className="p-8 sm:p-10 md:p-12">

          {/* Mobile Logo */}
          <a
            href="/"
            className="text-2xl font-bold text-blue-600 md:hidden"
          >
            LearnIQ
          </a>


          {/* Heading */}
          <div className="mt-8 md:mt-0">

            <h1 className="text-3xl font-bold tracking-tight text-gray-900">
              Create your account
            </h1>

            <p className="mt-2 text-sm text-gray-500">
              Start building your personalized learning journey.
            </p>

          </div>


          {/* Form */}
          <form
            onSubmit={SubmitHandler}
            className="mt-8 space-y-5"
          >
            {error && <p className="error-message">{error}</p>}

            {/* NAME */}
            <div>

              <label className="mb-2 block text-sm font-medium text-gray-700">
                Full Name
              </label>

              <input
                type="text"
                placeholder="Enter your name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                className="w-full rounded-xl border border-gray-300 px-4 py-3 text-gray-900 outline-none transition placeholder:text-gray-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
              />

            </div>


            {/* EMAIL */}
            <div>

              <label className="mb-2 block text-sm font-medium text-gray-700">
                Email
              </label>

              <input
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full rounded-xl border border-gray-300 px-4 py-3 text-gray-900 outline-none transition placeholder:text-gray-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
              />

            </div>


            {/* PASSWORD */}
            <div>

              <label className="mb-2 block text-sm font-medium text-gray-700">
                Password
              </label>

              <input
                type="password"
                placeholder="Create a password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="w-full rounded-xl border border-gray-300 px-4 py-3 text-gray-900 outline-none transition placeholder:text-gray-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
              />

            </div>


            {/* ROLE */}
            <div>

              <label className="mb-2 block text-sm font-medium text-gray-700">
                Account Type
              </label>

              <select
                value={role}
                onChange={(e) => setRole(e.target.value)}
                className="w-full rounded-xl border border-gray-300 bg-white px-4 py-3 text-gray-900 outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
              >

                <option value="student">
                  Student
                </option>

                <option value="admin">
                  Admin
                </option>

                <option value="user">
                  User
                </option>

              </select>

            </div>


            {/* REGISTER BUTTON */}
            <button
              type="submit"
              className="w-full rounded-xl bg-blue-600 px-5 py-3.5 font-semibold text-white shadow-sm transition hover:bg-blue-700 hover:shadow-md active:scale-[0.99]"
            >
              Create Account
            </button>

          </form>


          {/* Login Link */}
          <p className="mt-6 text-center text-sm text-gray-500">

            Already have an account?{" "}

            <a
              href="/login"
              className="font-semibold text-blue-600 hover:text-blue-700"
            >
              Login
            </a>

          </p>

        </div>

      </div>

    </div>
  );
};

export default Register;