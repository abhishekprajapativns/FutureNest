import { Link } from "react-router-dom";

function Navbar() {
  // Read the saved user from the browser (null if nobody is logged in)
  const savedUser = localStorage.getItem("user");
  const user = savedUser ? JSON.parse(savedUser) : null;

  function handleLogout() {
    // Forget the token and user, then reload the home page
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    window.location.href = "/";
  }

  return (
    <nav className="flex flex-wrap items-center justify-between gap-3 border-b border-orange-100 px-4 py-3 md:px-12 md:py-4">
      {/* Logo: click to go home */}

      <Link to="/" className="font-heading text-2xl font-bold text-teal-700">
        FutureNest
      </Link>

      {/* Links (they wrap to a second line on small phones) */}
      <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm font-medium md:gap-6">
        <Link to="/" className="text-teal-700">
          Home
        </Link>

        <Link to="/careers" className="text-teal-700">
          Careers
        </Link>

        {user ? (
          <>
            <Link to="/dashboard" className="text-teal-700">
              Dashboard
            </Link>

            {/* The name is hidden on small phones to save space */}
            <span className="hidden text-slate-700 sm:inline">
              Hi, {user.name}
            </span>
            <button
              onClick={handleLogout}
              className="rounded-xl bg-teal-700 px-4 py-2 text-white hover:bg-teal-800"
            >
              Log out
            </button>
          </>
        ) : (
          <>
            <Link to="/login" className="text-teal-700">
              Log in
            </Link>

            <Link
              to="/signup"
              className="rounded-xl bg-teal-700 px-4 py-2 text-white hover:bg-teal-800"
            >
              Sign up
            </Link>
          </>
        )}
      </div>
    </nav>
  );
}

export default Navbar;
