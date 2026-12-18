
import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-xl py-24 text-center">

      
      <p className="text-7xl"></p>

      
      <p className="mt-6 text-sm font-bold tracking-[0.2em] text-teal-600">
        404 ERROR
      </p>

      <h1 className="mt-3 text-4xl font-black text-slate-900">
        Destination not found
      </h1>

      <p className="mt-4 text-slate-600">
        The page you are looking for may have moved or does not exist.
      </p>

      
      <Link
        href="/destinations"
        className="mt-8 inline-flex rounded-xl bg-teal-600 px-6 py-3 font-bold text-white transition hover:bg-teal-700 focus:outline-none focus:ring-2 focus:ring-teal-400 focus:ring-offset-2"
      >
        Explore destinations →
      </Link>

    </div>
  );
}
