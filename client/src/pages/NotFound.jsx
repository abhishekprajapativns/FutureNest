import { Link } from "react-router-dom";

function NotFound() {
  return (
    <main className="mx-auto max-w-2xl px-6 py-20 text-center">
      <p className="font-heading text-6xl font-bold text-teal-700">404</p>
      <h1 className="font-heading mt-4 text-3xl font-bold text-slate-900">
        Page not found
      </h1>
      <p className="mt-3 text-gray-600">
        The page you are looking for does not exist or was moved.
      </p>

      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link
          to="/"
          className="rounded-xl bg-orange-700 px-6 py-3 font-bold text-white"
        >
          Go to home
        </Link>
        <Link
          to="/careers"
          className="rounded-xl border-2 border-teal-700 px-6 py-3 font-bold text-teal-700"
        >
          Explore careers
        </Link>
      </div>
    </main>
  );
}

export default NotFound;
