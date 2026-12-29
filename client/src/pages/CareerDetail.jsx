import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { API_URL } from "../config";

function CareerDetail() {
  // Get the career id from the link
  const { careerId } = useParams();

  const [career, setCareer] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // For the "Save this career" button
  const [isSaved, setIsSaved] = useState(false);
  const [saving, setSaving] = useState(false);

  // The login token (null if nobody is logged in)
  const token = localStorage.getItem("token");

  // Run when the page opens: ask the server for this one career
  useEffect(() => {
    fetch(`${API_URL}/api/careers/${careerId}`)
      .then((res) => res.json())
      .then((data) => {
        if (data.message) {
          setError("Career not found.");
        } else {
          setCareer(data);
        }
        setLoading(false);
      })
      .catch(() => {
        setError("Could not load this career. Please try again later.");
        setLoading(false);
      });
  }, [careerId]);

  // If logged in, check whether this career is already saved
  useEffect(() => {
    if (!token) return;

    fetch(`${API_URL}/api/saved`, {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((res) => res.json())
      .then((ids) => {
        if (Array.isArray(ids)) {
          setIsSaved(ids.includes(Number(careerId)));
        }
      })
      .catch(() => {});
  }, [careerId, token]);

  // Save the career, or remove it if it is already saved
  async function toggleSave() {
    setSaving(true);

    try {
      if (isSaved) {
        await fetch(`${API_URL}/api/saved/${careerId}`, {
          method: "DELETE",
          headers: { Authorization: `Bearer ${token}` },
        });
        setIsSaved(false);
      } else {
        await fetch(`${API_URL}/api/saved`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({ careerId: Number(careerId) }),
        });
        setIsSaved(true);
      }
    } catch (err) {
      // If something fails, the button simply stays as it was
    }

    setSaving(false);
  }

  if (loading) {
    return <p className="p-6 text-center text-gray-500">Loading...</p>;
  }

  if (error) {
    return <p className="p-6 text-center text-red-500">{error}</p>;
  }

  return (
    <main className="mx-auto max-w-2xl px-6 py-10">
      <h1 className="font-heading text-4xl font-bold text-slate-900">
        {career.name}
      </h1>
      <p className="mt-3 text-lg text-gray-700">{career.description}</p>

      {/* Save button (only for logged in students) */}
      <div className="mt-4">
        {token ? (
          <button
            onClick={toggleSave}
            disabled={saving}
            className={`rounded-xl border-2 border-blue-600 px-5 py-2 font-bold disabled:opacity-50 ${
              isSaved ? "bg-blue-600 text-white" : "bg-white text-blue-700"
            }`}
          >
            {isSaved ? "Saved (click to remove)" : "Save this career"}
          </button>
        ) : (
          <p className="text-sm text-gray-600">
            <Link to="/login" className="font-bold text-blue-700">
              Log in
            </Link>{" "}
            to save this career.
          </p>
        )}
      </div>

      {/* How to start card */}
      <div className="mt-8 rounded-2xl border border-blue-200 bg-white p-6">
        <h2 className="font-heading text-xl font-bold text-slate-900">
          How to start
        </h2>
        <p className="mt-2 text-gray-700">{career.path}</p>
      </div>

      {/* These three show only if the career has this data */}
      {career.eligibility && (
        <div className="mt-4 rounded-2xl border border-blue-200 bg-white p-6">
          <h2 className="font-heading text-xl font-bold text-slate-900">
            Eligibility
          </h2>
          <p className="mt-2 text-gray-700">{career.eligibility}</p>
        </div>
      )}

      {career.exams && (
        <div className="mt-4 rounded-2xl border border-blue-200 bg-white p-6">
          <h2 className="font-heading text-xl font-bold text-slate-900">
            Exams
          </h2>
          <p className="mt-2 text-gray-700">{career.exams}</p>
        </div>
      )}

      {career.salary && (
        <div className="mt-4 rounded-2xl border border-blue-200 bg-white p-6">
          <h2 className="font-heading text-xl font-bold text-slate-900">
            Salary
          </h2>
          <p className="mt-2 text-gray-700">{career.salary}</p>
        </div>
      )}
      <Link
        to="/"
        className="mt-8 inline-block rounded-xl bg-blue-600 px-6 py-3 font-bold text-white hover:bg-blue-700"
      >
        Back to home
      </Link>
    </main>
  );
}

export default CareerDetail;
