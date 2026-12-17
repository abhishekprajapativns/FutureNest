import { Link, NavLink } from "react-router-dom";

// The look of a Navbar link: bold and underlined when it is the current page
function linkStyle({ isActive }) {
  return isActive
    ? "font-bold text-teal-800 underline underline-offset-4"
    : "text-teal-700";
}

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
        {/* "end" makes Home active only on the home page itself */}
        <NavLink to="/" end className={linkStyle}>
          Home
        </NavLink>

        <NavLink to="/careers" className={linkStyle}>
          Careers
        </NavLink>

        {user ? (
          <>
            <NavLink to="/dashboard" className={linkStyle}>
              Dashboard
            </NavLink>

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
            <NavLink to="/login" className={linkStyle}>
              Log in
            </NavLink>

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
