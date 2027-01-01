import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { API_URL, checkLogin } from "../config";
import {
  CircleCheck,
  Compass,
  LayoutGrid,
  Settings,
  TrendingUp,
} from "lucide-react";

// Friendly names, shown to the student
const interestNames = {
  tech: "Technology",
  creative: "Creativity and Design",
  people: "Helping People",
  business: "Business and Finance",
};

const classNames = {
  10: "After 10th",
  12: "After 12th",
  graduation: "After Graduation",
};

function Dashboard() {
  // The login token and user saved in the browser
  const token = localStorage.getItem("token");
  const savedUser = localStorage.getItem("user");
  const user = savedUser ? JSON.parse(savedUser) : null;

  const [results, setResults] = useState([]);
  const [careers, setCareers] = useState([]);
  const [savedIds, setSavedIds] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Run once when the page opens: ask the server for my saved results
  useEffect(() => {
    // If nobody is logged in, there is nothing to load
    if (!token) {
      setLoading(false);
      return;
    }

    const headers = { Authorization: `Bearer ${token}` };

    fetch(`${API_URL}/api/results/me`, { headers })
      .then((res) => {
        // If the login expired, this sends the student to the login page

        if (!checkLogin(res)) return null;
        return res.json();
      })
      .then((data) => {
        if (!data) return;

        if (data.message) {
          // The server sent an error message (for example: login expired)
          setError(data.message);
        } else {
          setResults(data);
        }
        setLoading(false);
      })
      .catch(() => {
        setError("Could not load your results. Please try again later.");
        setLoading(false);
      });

    fetch(`${API_URL}/api/saved`, { headers })
      .then((res) => res.json())
      .then((ids) => {
        if (Array.isArray(ids)) {
          setSavedIds(ids);
        }
      })
      .catch(() => {});
  }, [token]);

  //Ask the server for all careers (we pick the matching ones below)

  useEffect(() => {
    fetch(`${API_URL}/api/careers`)
      .then((res) => res.json())
      .then((data) => setCareers(data))
      .catch(() => {});
  }, []);

  // Not logged in: ask the student to log in
  if (!token) {
    return (
      <main className="mx-auto max-w-2xl px-6 py-16 text-center">
        <h1 className="font-heading text-3xl font-bold text-slate-900">
          Please log in
        </h1>
        <p className="mt-3 text-gray-600">Log in to see your saved results.</p>
        <Link
          to="/login"
          className="mt-6 inline-block rounded-xl bg-blue-600 px-6 py-3 font-bold text-white hover:bg-blue-700"
        >
          Log in
        </Link>
      </main>
    );
  }

  // The newest result is first, because the server sorts them
  const latest = results[0];

  // Careers that match the latest result (same interest and same class)
  const matched = latest
    ? careers.filter(
        (c) => c.tag === latest.topTag && c.classes.includes(latest.classId),
      )
    : [];
  const topCareer = matched[0];

  // The careers the student has saved
  const savedCareers = careers.filter((c) => savedIds.includes(c.id));

  return (
    <main className="mx-auto max-w-6xl px-6 py-8 md:grid md:grid-cols-[200px_1fr] md:gap-8">
      {/* Left side: menu */}
      <nav className="mb-6 flex flex-wrap gap-2 md:mb-0 md:flex-col md:flex-nowrap md:self-start">
        <Link
          to="/dashboard"
          className="flex items-center gap-3 rounded-xl bg-blue-100 px-4 py-3 font-bold text-blue-700"
        >
          <LayoutGrid size={18} />
          Dashboard
        </Link>
        <Link
          to="/"
          className="flex items-center gap-3 rounded-xl px-4 py-3 text-gray-700 hover:bg-blue-50"
        >
          <TrendingUp size={18} />
          Career Test
        </Link>

        <Link
          to="/careers"
          className="flex items-center gap-3 rounded-xl px-4 py-3 text-gray-700 hover:bg-blue-50"
        >
          <Compass size={18} />
          Explore Careers
        </Link>

        <Link
          to="/settings"
          className="flex items-center gap-3 rounded-xl px-4 py-3 text-gray-700 hover:bg-blue-50"
        >
          <Settings size={18} />
          Settings
        </Link>
      </nav>

      {/* Right side: the page */}
      <div>
        {/* Top row: welcome and quiz button */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="font-heading text-3xl font-bold text-slate-900">
              Welcome back{user ? `, ${user.name}` : ""}
            </h1>
            <p className="mt-1 text-gray-600">
              Here is your career journey so far.
            </p>
          </div>
          <Link
            to="/"
            className="flex items-center gap-2 rounded-xl bg-blue-700 px-6 py-3 font-bold text-white hover:bg-blue-800"
          >
            <CircleCheck size={18} />
            Take the quiz
          </Link>
        </div>

        {loading && <p className="mt-8 text-gray-500">Loading...</p>}

        {error && <p className="mt-8 text-red-600">{error}</p>}

        {!loading && !error && (
          <>
            {/* Three small cards */}
            <div className="mt-8 grid gap-4 md:grid-cols-3">
              <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                <p className="text-sm text-gray-500">Saved results</p>
                <p className="font-heading mt-1 text-4xl font-bold">
                  {results.length}
                </p>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                <p className="text-sm text-gray-500">Saved careers</p>
                <p className="font-heading mt-1 text-4xl font-bold">
                  {savedCareers.length}
                </p>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                <p className="text-sm text-gray-500">Your stage</p>
                <p className="font-heading mt-2 text-xl font-bold">
                  {latest ? classNames[latest.classId] : "Not yet"}
                </p>
              </div>
            </div>

            {/* Roadmap */}
            <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <h2 className="font-heading text-xl font-bold text-slate-900">
                Your Personalized Roadmap
              </h2>

              <div className="mt-4 grid gap-3 md:grid-cols-4">
                <div className="rounded-2xl bg-teal-50 p-4">
                  <p className="font-bold text-teal-800">Interest</p>
                  <p>{latest ? interestNames[latest.topTag] : "Coming next"}</p>
                </div>

                <div className="rounded-2xl bg-teal-50 p-4">
                  <p className="font-bold text-teal-800">Stage</p>
                  <p>{latest ? classNames[latest.classId] : "Coming next"}</p>
                </div>

                <div className="rounded-2xl bg-blue-50 p-4">
                  <p className="font-bold text-blue-800">Exam</p>
                  <p>
                    {topCareer && topCareer.exams
                      ? topCareer.exams
                      : "Coming next"}
                  </p>
                </div>

                <div className="rounded-2xl bg-slate-100 p-4">
                  <p className="font-bold">College</p>
                  <p>Coming next</p>
                </div>
              </div>

              <div
                className={`mt-3 rounded-2xl p-4 ${
                  topCareer ? "bg-teal-50" : "bg-slate-100"
                }`}
              >
                <p className="font-bold text-teal-800">Career</p>
                <p>{topCareer ? topCareer.name : "Coming next"}</p>
              </div>
            </div>

            {/* Saved careers */}
            <h2 className="font-heading mt-10 mb-4 text-2xl font-bold text-slate-900">
              Saved careers
            </h2>

            {savedCareers.length === 0 ? (
              <p className="text-gray-500">
                You have not saved any career yet. Open a career and press "Save
                this career".
              </p>
            ) : (
              <div className="grid gap-4 md:grid-cols-3">
                {savedCareers.map((career) => (
                  <Link
                    to={`/career/${career.id}`}
                    key={career._id}
                    className="rounded-2xl border border-slate-200 bg-white p-5 hover:border-blue-600"
                  >
                    <p className="font-bold text-slate-900">{career.name}</p>
                    <p className="mt-2 text-sm text-gray-600">
                      {career.description}
                    </p>
                  </Link>
                ))}
              </div>
            )}

            {/* Recommended careers */}
            {matched.length > 0 && (
              <>
                <h2 className="font-heading mt-10 mb-4 text-2xl font-bold text-slate-900">
                  Recommended careers
                </h2>

                <div className="grid gap-4 md:grid-cols-3">
                  {matched.slice(0, 3).map((career) => (
                    <Link
                      to={`/career/${career.id}`}
                      key={career._id}
                      className="rounded-2xl border border-slate-200 bg-white p-5 hover:border-blue-600"
                    >
                      <p className="font-bold text-slate-900">{career.name}</p>
                      <p className="mt-2 text-sm text-gray-600">
                        {career.description}
                      </p>
                    </Link>
                  ))}
                </div>
              </>
            )}

            {results.length === 0 && (
              <p className="mt-8 text-gray-500">
                You have not saved any result yet. Take the quiz and press "Save
                my result".
              </p>
            )}
          </>
        )}
      </div>
    </main>
  );
}

export default Dashboard;
