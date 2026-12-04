
const Navbar = () => {
  return (
    <nav className="sticky top-0 z-50 w-full bg-white/90 backdrop-blur-md">

      <div className="mx-auto mt-3 flex max-w-7xl items-center justify-between rounded-2xl border border-gray-200 bg-white px-6 py-4 shadow-sm">

        {/* Logo */}
        <a
          href="/"
          className="text-2xl font-bold tracking-tight text-blue-600"
        >
          LearnIQ
        </a>


        {/* Navigation Links */}
        <div className="flex items-center gap-6">

          <a
            href="/"
            className="text-gray-700 transition hover:text-blue-600"
          >
            Home
          </a>

          <a
            href="/login"
            className="text-gray-700 transition hover:text-blue-600"
          >
            Login
          </a>

          <a
            href="/register"
            className="rounded-xl bg-blue-600 px-5 py-2.5 font-medium text-white shadow-sm transition hover:bg-blue-700 hover:shadow-md"
          >
            Get Started
          </a>

        </div>

      </div>

    </nav>
  );
};

export default Navbar;