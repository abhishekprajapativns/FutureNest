import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { API_URL } from "../config";

// Friendly names for each tag
const interestNames = {
  tech: "Technology",
  creative: "Creative",
  people: "Helping People",
  business: "Business",
};

// The filter buttons: "all" shows every career
const filters = [
  { id: "all", label: "All" },
  { id: "10", label: "After 10th" },
  { id: "12", label: "After 12th" },
  { id: "graduation", label: "After Graduation" },
];

function Careers() {
  const [careers, setCareers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Which filter is selected right now
  const [filter, setFilter] = useState("all");

  // Run once when the page opens: ask the server for all careers
  useEffect(() => {
    fetch(`${API_URL}/api/careers`)
      .then((res) => res.json())
      .then((data) => {
        setCareers(data);
        setLoading(false);
      })
      .catch(() => {
        setError("Could not load careers. Please try again later.");
        setLoading(false);
      });
  }, []);

  // Keep only the careers that match the selected filter
  const shown =
    filter === "all"
      ? careers
      : careers.filter((career) => career.classes.includes(filter));

  return (
    <main className="mx-auto max-w-5xl px-6 py-10">
      <h1 className="font-heading text-3xl font-bold text-slate-900">
        Explore careers
      </h1>
      <p className="mt-2 text-gray-600">
        Pick your stage to see careers that fit you.
      </p>

      {/* Filter buttons */}
      <div className="mt-6 flex flex-wrap gap-3">
        {filters.map((f) => (
          <button
            key={f.id}
            onClick={() => setFilter(f.id)}
            className={`rounded-xl border-2 border-teal-700 px-4 py-2 font-medium ${
              filter === f.id
                ? "bg-teal-700 text-white"
                : "bg-white text-teal-700"
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>

      {loading && <p className="mt-8 text-gray-500">Loading careers...</p>}

      {error && <p className="mt-8 text-red-600">{error}</p>}

      {/* One card for each career */}
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {shown.map((career) => (
          <Link
            to={`/career/${career.id}`}
            key={career._id}
            className="rounded-2xl border border-orange-100 bg-white p-5 hover:border-teal-700"
          >
            <span className="rounded-full bg-teal-100 px-3 py-1 text-xs font-bold text-teal-800">
              {interestNames[career.tag]}
            </span>
            <h2 className="mt-3 text-lg font-bold text-slate-900">
              {career.name}
            </h2>
            <p className="mt-1 text-sm text-gray-600">{career.description}</p>
          </Link>
        ))}
      </div>
    </main>
  );
}

export default Careers;
