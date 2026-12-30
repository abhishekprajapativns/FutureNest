import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { API_URL } from "../config";
import { Lock, Mail, User } from "lucide-react";

// Same look for all three input boxes (pl-11 leaves space for the icon)
const inputStyle =
  "w-full rounded-xl border border-blue-200 bg-white py-2 pl-11 pr-4";
const iconStyle =
  "absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400";

function Signup() {
  // What the student types in each box
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // A message if something goes wrong, and a flag while we wait
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  async function handleSubmit(e) {
    // Stop the page from reloading
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      // Send the form data to our server
      const res = await fetch(`${API_URL}/api/auth/signup`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, password }),
      });
      const data = await res.json();

      if (!res.ok) {
        // The server said no (for example: email already used)
        setError(data.message);
      } else {
        // Account created, go to the login page
        navigate("/login");
      }
    } catch (err) {
      setError("Could not reach the server. Please try again later.");
    }

    setLoading(false);
  }

  return (
    <main className="grid min-h-[70vh] md:grid-cols-2">
      {/* Left side: blue panel (hidden on small phones) */}

      <div className="hidden rounded-3xl bg-linear-to-r from-blue-600 to-teal-500 px-12 text-center text-white md:flex md:flex-col md:justify-center">
        <p className="font-heading text-3xl font-bold">FutureNest</p>
        <h1 className="font-heading mt-8 text-4xl font-bold leading-tight">
          Your career roadmap, saved in one place
        </h1>
        <p className="mt-6 text-lg text-teal-50">
          Create a free account to take the career test and save your results.
        </p>
      </div>

      {/* Right side: the form */}
      <div className="flex items-center justify-center px-6 py-6">
        <div className="w-full max-w-md">
          <h2 className="font-heading text-4xl font-bold text-slate-900">
            Create your account
          </h2>
          <p className="mt-3 text-gray-600">
            Already have an account?{" "}
            <Link to="/login" className="font-bold text-blue-700">
              Log in
            </Link>
          </p>

          <form onSubmit={handleSubmit} className="mt-4 grid gap-3">
            <div>
              <label htmlFor="name" className="mb-1 block text-sm font-medium">
                Full name
              </label>

              <div className="relative">
                <User className={iconStyle} />

                <input
                  id="name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name"
                  className={inputStyle}
                />
              </div>
            </div>

            <div>
              <label htmlFor="email" className="mb-1 block text-sm font-medium">
                Email
              </label>

              <div className="relative">
                <Mail className={iconStyle} />
                <input
                  id="email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className={inputStyle}
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="password"
                className="mb-1 block text-sm font-medium"
              >
                Password
              </label>
              <div className="relative">
                <Lock className={iconStyle} />
                <input
                  id="password"
                  type="password"
                  required
                  minLength={8}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="At least 8 characters"
                  className={inputStyle}
                />
              </div>
            </div>

            {/* Error message from the server */}
            {error && <p className="text-sm text-red-600">{error}</p>}

            <button
              type="submit"
              disabled={loading}
              className="rounded-xl bg-blue-600 py-2 font-bold text-white hover:bg-blue-700 disabled:bg-gray-400"
            >
              {loading ? "Creating account..." : "Sign up"}
            </button>

            {/* Google login will be added later */}
            <div className="text-center">
              <img
                src="/google.svg"
                alt="Sign in with Google"
                className="mx-auto h-10 w-auto"
              />
              <p className="mt-1 text-xs text-gray-500">Coming soon</p>
            </div>
          </form>
        </div>
      </div>
    </main>
  );
}

export default Signup;
