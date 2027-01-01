import { Info } from "lucide-react";
function Footer() {
  return (
    <footer className="px-6 pb-8 text-sm text-gray-600 md:px-12">
      {/* The line is only as wide as the content */}
      <div className="mx-auto flex max-w-6xl flex-col gap-2 border-t border-slate-200 pt-6 md:flex-row md:justify-between">
        <p>
          <span className="font-bold text-slate-900">FutureNest</span> · The
          right career at the right time
        </p>
        <p className="flex items-center gap-2">
          <Info size={18} className="shrink-0 text-teal-700" />
          Please verify exam details on official websites.
        </p>
      </div>
    </footer>
  );
}

export default Footer;
