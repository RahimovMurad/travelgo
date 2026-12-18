
import Link from "next/link";

export default function FavoritesPage() {
  return (
    <section className="mx-auto max-w-3xl py-16 text-center">

      
      <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-rose-50 text-4xl text-rose-500">
        ❤️
      </div>

      
      <p className="mt-6 text-xs font-bold uppercase tracking-[0.2em] text-teal-600">
        Your saved places
      </p>

      <h1 className="mt-3 text-4xl font-black text-slate-900">
        My favorites
      </h1>

      <p className="mx-auto mt-4 max-w-lg leading-7 text-slate-600">
        Keep the destinations you love close. Use the heart button on a
        destination card to mark a place while exploring.
      </p>

      <p className="mt-3 text-xs text-slate-500">
        Favorites are a visual demo and are not saved between pages or
        browser sessions in this teacher-based version.
      </p>

      
      <Link
        href="/destinations"
        className="mt-8 inline-flex rounded-xl bg-teal-600 px-6 py-3.5 text-sm font-bold text-white transition hover:bg-teal-700 focus:outline-none focus:ring-2 focus:ring-teal-400 focus:ring-offset-2"
      >
        Explore destinations →
      </Link>

    </section>
  );
}
