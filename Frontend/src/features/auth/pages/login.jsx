import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";

const Login = () => {
  // =========================
  // FORM STATE
  // =========================

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // =========================
  // AUTH
  // =========================

  const { handlerLogin } = useAuth();
  const navigate = useNavigate();
  const [error, setError] = useState("");

  // =========================
  // LOGIN HANDLER
  // =========================

  const loginHandler = async (e) => {
    e.preventDefault();

    const data = {
      email,
      password,
    };

    try {
      const response = await handlerLogin(data);
      if (response) navigate("/app");
    } catch (err) {
      setError(err.response?.data?.message || "Login failed. Check your details.");
    }
  };

  // =========================
  // UI
  // =========================

  return (
    <div className="min-h-screen bg-gray-50 px-6 py-12">

      <div className="mx-auto grid max-w-6xl overflow-hidden rounded-3xl border border-gray-200 bg-white shadow-sm md:grid-cols-2">

        {/* =========================
            LEFT SIDE
        ========================= */}

        <div className="hidden bg-blue-600 p-10 text-white md:flex md:flex-col md:justify-between">

          <div>

            {/* Logo */}
            <a
              href="/"
              className="text-2xl font-bold tracking-tight"
            >
              Learn<span className="text-blue-200">IQ</span>
            </a>

            {/* Content */}
            <div className="mt-24">

              <p className="text-sm font-medium uppercase tracking-widest text-blue-200">
                AI-Powered Learning
              </p>

              <h2 className="mt-4 text-4xl font-bold leading-tight">
                Continue your
                <br />
                learning journey.
              </h2>

              <p className="mt-6 max-w-md text-base leading-7 text-blue-100">
                LearnIQ analyzes your learning activity and quiz
                performance to continuously adapt your learning path.
              </p>

            </div>

          </div>

          {/* Learning Flow */}

          <div className="rounded-2xl border border-blue-400/40 bg-blue-500/40 p-5">

            <p className="text-sm text-blue-200">
              Your learning cycle
            </p>

            <div className="mt-3 flex flex-wrap items-center gap-2 text-sm font-medium">
              <span>Learn</span>
              <span className="text-blue-200">→</span>
              <span>Practice</span>
              <span className="text-blue-200">→</span>
              <span>Analyze</span>
              <span className="text-blue-200">→</span>
              <span>Adapt</span>
            </div>

          </div>

        </div>


        {/* =========================
            RIGHT SIDE
        ========================= */}

        <div className="p-8 sm:p-10 md:p-14">

          {/* Mobile Logo */}

          <a
            href="/"
            className="text-2xl font-bold text-blue-600 md:hidden"
          >
            LearnIQ
          </a>


          {/* Heading */}

          <div className="mt-10 md:mt-0">

            <h1 className="text-3xl font-bold tracking-tight text-gray-900">
              Welcome back
            </h1>

            <p className="mt-2 text-sm leading-6 text-gray-500">
              Login to continue your personalized learning journey.
            </p>

          </div>


          {/* Form */}

          <form
            onSubmit={loginHandler}
            className="mt-8 space-y-5"
          >
            {error && <p className="error-message">{error}</p>}

            {/* Email */}

            <div>

              <label className="mb-2 block text-sm font-medium text-gray-700">
                Email address
              </label>

              <input
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full rounded-xl border border-gray-300 bg-white px-4 py-3 text-gray-900 outline-none transition placeholder:text-gray-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
              />

            </div>


            {/* Password */}

            <div>

              <div className="mb-2 flex items-center justify-between">

                <label className="block text-sm font-medium text-gray-700">
                  Password
                </label>

                <a
                  href="/forgot-password"
                  className="text-sm font-medium text-blue-600 hover:text-blue-700"
                >
                  Forgot password?
                </a>

              </div>

              <input
                type="password"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="w-full rounded-xl border border-gray-300 bg-white px-4 py-3 text-gray-900 outline-none transition placeholder:text-gray-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
              />

            </div>


            {/* Login Button */}

            <button
              type="submit"
              className="w-full rounded-xl bg-blue-600 px-5 py-3.5 font-semibold text-white shadow-sm transition hover:bg-blue-700 hover:shadow-md active:scale-[0.99]"
            >
              Login to LearnIQ
            </button>

          </form>


          {/* Register */}

          <p className="mt-7 text-center text-sm text-gray-500">

            Don't have an account?{" "}

            <a
              href="/register"
              className="font-semibold text-blue-600 hover:text-blue-700"
            >
              Create account
            </a>

          </p>


          {/* Bottom info */}

          <div className="mt-10 border-t border-gray-100 pt-6">

            <p className="text-center text-xs leading-5 text-gray-400">
              Your learning progress, assessments and personalized
              strategies are managed securely through your account.
            </p>

          </div>

        </div>

      </div>

    </div>
  );
};

export default Login;