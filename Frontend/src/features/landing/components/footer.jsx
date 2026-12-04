
const Footer = () => {
  return (
    <footer className="border-t border-gray-200 bg-white">

      <div className="mx-auto max-w-7xl px-6 py-10">

        {/* Main Footer */}
        <div className="flex flex-col items-center justify-between gap-6 md:flex-row">

          {/* Brand */}
          <div className="text-center md:text-left">

            <h2 className="text-xl font-bold text-gray-900">
              Learn<span className="text-blue-600">IQ</span>
            </h2>

            <p className="mt-2 max-w-sm text-sm text-gray-500">
              AI-powered learning that adapts to your progress,
              performance, and learning needs.
            </p>

          </div>


          {/* Navigation */}
          <div className="flex items-center gap-6 text-sm">

            <a
              href="/"
              className="text-gray-600 transition hover:text-gray-900"
            >
              Home
            </a>

            <a
              href="#how-it-works"
              className="text-gray-600 transition hover:text-gray-900"
            >
              How It Works
            </a>

            <a
              href="/login"
              className="text-gray-600 transition hover:text-gray-900"
            >
              Login
            </a>

            <a
              href="/register"
              className="text-gray-600 transition hover:text-gray-900"
            >
              Get Started
            </a>

          </div>

        </div>


        {/* Bottom */}
        <div className="mt-8 flex flex-col items-center justify-between gap-3 border-t border-gray-100 pt-6 text-sm text-gray-500 md:flex-row">

          <p>
            © 2026 LearnIQ. All rights reserved.
          </p>

          <p>
            Built for personalized learning.
          </p>

        </div>

      </div>

    </footer>
  );
};

export default Footer;