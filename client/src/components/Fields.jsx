import { Link } from "react-router-dom";
import fields from "../data/fields";

function Fields() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-12 md:px-12">
      <h2 className="font-heading text-center text-3xl font-bold text-slate-900 md:text-4xl">
        Discover your ideal career path
      </h2>
      <p className="mt-2 text-center text-gray-600">
        Explore a wide range of career options across every field.
      </p>

      {/* One card for each field */}
      <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-4">
        {fields.map((field) => (
          <Link
            key={field.name}
            // "And Many More" shows all careers, the others show one field
            to={
              field.all
                ? "/careers"
                : `/careers?field=${encodeURIComponent(field.name)}`
            }
            className="rounded-xl border border-orange-100 bg-white px-4 py-5 text-center font-medium text-slate-800 hover:border-teal-700"
          >
            {field.name}
          </Link>
        ))}
      </div>
    </section>
  );
}

export default Fields;
