import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { API_URL } from "../config";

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
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Run once when the page opens: ask the server for my saved results
  useEffect(() => {
    // If nobody is logged in, there is nothing to load
    if (!token) {
      setLoading(false);
      return;
    }

    fetch(`${API_URL}/api/results/me`, {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((res) => res.json())
      .then((data) => {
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
  }, [token]);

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
          className="mt-6 inline-block rounded-xl bg-teal-700 px-6 py-3 font-bold text-white hover:bg-teal-800"
        >
          Log in
        </Link>
      </main>
    );
  }

  // The newest result is first, because the server sorts them
  const latest = results[0];

  return (
    <main className="mx-auto max-w-4xl px-6 py-10">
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
          className="rounded-xl bg-orange-700 px-6 py-3 font-bold text-white"
        >
          Take the quiz
        </Link>
      </div>

      {loading && <p className="mt-8 text-gray-500">Loading...</p>}

      {error && <p className="mt-8 text-red-600">{error}</p>}

      {!loading && !error && (
        <>
          {/* Three small cards */}
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            <div className="rounded-2xl border border-orange-100 bg-white p-5">
              <p className="text-sm text-gray-500">Saved results</p>
              <p className="font-heading mt-1 text-3xl font-bold">
                {results.length}
              </p>
            </div>

            <div className="rounded-2xl border border-orange-100 bg-white p-5">
              <p className="text-sm text-gray-500">Strongest interest</p>
              <p className="font-heading mt-1 text-xl font-bold text-teal-700">
                {latest ? interestNames[latest.topTag] : "Not yet"}
              </p>
            </div>

            <div className="rounded-2xl border border-orange-100 bg-white p-5">
              <p className="text-sm text-gray-500">Your stage</p>
              <p className="font-heading mt-1 text-xl font-bold">
                {latest ? classNames[latest.classId] : "Not yet"}
              </p>
            </div>
          </div>

          {/* List of all saved results */}
          <h2 className="font-heading mt-10 mb-4 text-2xl font-bold text-slate-900">
            Your saved results
          </h2>

          {results.length === 0 && (
            <p className="text-gray-500">
              You have not saved any result yet. Take the quiz and press "Save
              my result".
            </p>
          )}

          <div className="grid gap-3">
            {results.map((r) => (
              <div
                key={r._id}
                className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-orange-100 bg-white p-5"
              >
                <div>
                  <p className="font-bold text-teal-700">
                    {interestNames[r.topTag]}
                  </p>
                  <p className="text-sm text-gray-600">
                    {classNames[r.classId]}
                  </p>
                </div>
                <p className="text-sm text-gray-500">
                  {new Date(r.createdAt).toLocaleDateString()}
                </p>
              </div>
            ))}
          </div>
        </>
      )}
    </main>
  );
}

export default Dashboard;
