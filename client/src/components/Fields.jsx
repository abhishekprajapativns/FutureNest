import { Link } from "react-router-dom";
import fields from "../data/fields";
import {
  Calculator,
  DraftingCompass,
  Landmark,
  Laptop,
  Paintbrush,
  Pencil,
  Scale,
  Shield,
  Stethoscope,
} from "lucide-react";

// The icon of each field
const icons = {
  Engineering: DraftingCompass,
  Medical: Stethoscope,
  Commerce: Calculator,
  "Arts & Humanities": Paintbrush,
  Law: Scale,
  Design: Pencil,
  Defence: Shield,
  "Government Jobs": Landmark,
  "Computer & IT": Laptop,
};

function Fields() {
  return (
    <section className="bg-white">
      <div className="mx-auto max-w-6xl px-6 py-12 md:px-12">
        <h2 className="font-heading text-center text-3xl font-bold text-slate-900 md:text-4xl">
          Discover your ideal career path
        </h2>
        <p className="mt-2 text-center text-gray-600">
          Explore a wide range of career options across every field.
        </p>

        {/* One card for each field */}
        <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-4">
          {fields.map((field) => {
            // Get the icon for this field
            const Icon = icons[field.name];

            // "And Many More" shows all careers, the others show one field
            let link = "/careers";
            if (!field.all) {
              link = "/careers?field=" + encodeURIComponent(field.name);
            }

            return (
              <Link
                key={field.name}
                to={link}
                className="flex items-center justify-center gap-3 rounded-xl border border-blue-200 bg-blue-50 p-4 font-semibold text-slate-800 hover:border-blue-600"
              >
                {/* Show the icon only if there is one */}
                {Icon && <Icon size={28} />}
                {field.name}
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default Fields;
