import { useState, useEffect } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { API_URL } from "../config";
import fields from "../data/fields";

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

  // The field from the link, like /careers?field=Medical
  const [searchParams] = useSearchParams();
  const fieldName = searchParams.get("field");
  const selectedField = fields.find((f) => f.name === fieldName);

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
  const shown = careers.filter((career) => {
    const classOk = filter === "all" || career.classes.includes(filter);
    const fieldOk = !selectedField || selectedField.ids.includes(career.id);
    return classOk && fieldOk;
  });

  return (
    <main className="mx-auto max-w-5xl px-6 py-10">
      <h1 className="font-heading text-3xl font-bold text-slate-900">
        {selectedField ? selectedField.name : "Explore careers"}
      </h1>
      <p className="mt-2 text-gray-600">
        Pick your stage to see careers that fit you.
      </p>

      {/* Show a link back to all careers when a field is chosen */}
      {selectedField && (
        <Link
          to="/careers"
          className="mt-2 inline-block text-sm font-bold text-blue-700"
        >
          Show all careers
        </Link>
      )}

      {/* Filter buttons */}
      <div className="mt-6 flex flex-wrap gap-3">
        {filters.map((f) => (
          <button
            key={f.id}
            onClick={() => setFilter(f.id)}
            className={`rounded-xl border-2 px-5 py-2 font-medium ${
              filter === f.id
                ? "border-blue-400 bg-blue-100 text-blue-800"
                : "border-blue-200 bg-white text-blue-700"
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>

      {loading && <p className="mt-8 text-gray-500">Loading careers...</p>}

      {error && <p className="mt-8 text-red-600">{error}</p>}

      {/* Messages when nothing matches */}
      {!loading && !error && shown.length === 0 && (
        <p className="mt-8 text-gray-500">
          {selectedField && selectedField.ids.length === 0
            ? "Careers for this field are coming soon."
            : "No careers found for this choice."}
        </p>
      )}

      {/* One card for each career */}
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {shown.map((career) => (
          <Link
            to={`/career/${career.id}`}
            key={career._id}
            className="rounded-2xl border border-blue-200 bg-white p-5 hover:border-blue-600"
          >
            <span className="rounded-full bg-blue-100 px-3 py-1 text-xs font-bold text-blue-800">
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
