import { useState } from "react";
import { Link } from "react-router-dom";
import { API_URL } from "../config";
import { Lock, Mail, User } from "lucide-react";

function Settings() {
  // The login token and user saved in the browser
  const token = localStorage.getItem("token");
  const savedUser = localStorage.getItem("user");
  const user = savedUser ? JSON.parse(savedUser) : null;

  // The name box starts with the current name
  const [name, setName] = useState(user ? user.name : "");

  // Messages and waiting flags for the two actions
  const [nameError, setNameError] = useState("");
  const [savingName, setSavingName] = useState(false);

  const [deleteMessage, setDeleteMessage] = useState("");
  const [deleteError, setDeleteError] = useState("");
  const [deleting, setDeleting] = useState(false);

  // Not logged in: ask the student to log in
  if (!token || !user) {
    return (
      <main className="mx-auto max-w-2xl px-6 py-16 text-center">
        <h1 className="font-heading text-3xl font-bold text-slate-900">
          Please log in
        </h1>
        <p className="mt-3 text-gray-600">Log in to open your settings.</p>
        <Link
          to="/login"
          className="mt-6 inline-block rounded-xl bg-blue-600 px-6 py-3 font-bold text-white hover:bg-blue-700"
        >
          Log in
        </Link>
      </main>
    );
  }

  // Send the new name to the server
  async function saveName(e) {
    // Stop the page from reloading
    e.preventDefault();
    setNameError("");
    setSavingName(true);

    try {
      const res = await fetch(`${API_URL}/api/auth/profile`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ name }),
      });
      const data = await res.json();

      if (!res.ok) {
        setNameError(data.message);
        setSavingName(false);
        return;
      }

      // Save the new user in the browser, then open the Dashboard.
      // This reloads the page, so the Navbar shows the new name.
      localStorage.setItem("user", JSON.stringify(data.user));
      window.location.href = "/dashboard";
    } catch (err) {
      setNameError("Could not reach the server. Please try again later.");
      setSavingName(false);
    }
  }

  // Delete all saved quiz results of this student
  async function deleteResults() {
    // Ask once before deleting, because it cannot be undone
    const sure = window.confirm(
      "Delete all your saved quiz results? This cannot be undone.",
    );
    if (!sure) return;

    setDeleteMessage("");
    setDeleteError("");
    setDeleting(true);

    try {
      const res = await fetch(`${API_URL}/api/results/me`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();

      if (!res.ok) {
        setDeleteError(data.message);
      } else {
        setDeleteMessage("All your saved results were deleted.");
      }
    } catch (err) {
      setDeleteError("Could not reach the server. Please try again later.");
    }

    setDeleting(false);
  }

  return (
    <main className="mx-auto max-w-xl px-6 py-10">
      <h1 className="font-heading text-3xl font-bold text-slate-900">
        Settings
      </h1>
      <p className="mt-1 text-gray-600">Manage your account.</p>

      {/* Change the name */}
      <form
        onSubmit={saveName}
        className="mt-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
      >
        <h2 className="font-heading text-xl font-bold text-slate-900">
          Your details
        </h2>

        <label htmlFor="name" className="mt-4 mb-1 block text-sm font-medium">
          Full name
        </label>
        <div className="flex items-center gap-3 rounded-xl border border-slate-200 px-4 py-2 focus-within:border-blue-600">
          <User size={18} className="text-gray-400" />
          <input
            id="name"
            type="text"
            required
            maxLength={50}
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full outline-none"
          />
        </div>

        {/* Email cannot be changed, so it has a lock */}
        <p className="mt-4 mb-1 text-sm font-medium">Email</p>
        <div className="flex items-center gap-3 rounded-xl border border-slate-200 bg-slate-50 px-4 py-2">
          <Mail size={18} className="text-gray-400" />
          <span className="flex-1">{user.email}</span>
          <Lock size={18} className="text-gray-400" />
        </div>

        {nameError && <p className="mt-3 text-sm text-red-600">{nameError}</p>}

        <button
          type="submit"
          disabled={savingName}
          className="mt-4 rounded-xl bg-blue-600 px-6 py-2 font-bold text-white hover:bg-blue-700 disabled:bg-gray-400"
        >
          {savingName ? "Saving..." : "Save name"}
        </button>
      </form>

      {/* Delete the saved results */}
      <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <h2 className="font-heading text-xl font-bold text-slate-900">
          Saved quiz results
        </h2>
        <p className="mt-2 text-gray-600">
          Delete every quiz result you have saved. Your saved careers will stay.
        </p>
        <p className="text-sm text-gray-400">This action cannot be undone.</p>

        {deleteMessage && (
          <p className="mt-3 text-sm font-bold text-teal-700">
            {deleteMessage}
          </p>
        )}
        {deleteError && (
          <p className="mt-3 text-sm text-red-600">{deleteError}</p>
        )}

        <button
          onClick={deleteResults}
          disabled={deleting}
          className="mt-4 cursor-pointer rounded-xl border border-red-600 px-6 py-2 font-bold text-red-600 transition-colors hover:bg-red-600 hover:text-white disabled:cursor-not-allowed disabled:opacity-50"
        >
          {deleting ? "Deleting..." : "Delete all my results"}
        </button>
      </div>
    </main>
  );
}

export default Settings;
