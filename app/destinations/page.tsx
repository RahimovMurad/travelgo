
import DestinationCard from "@/components/DestinationCard/DestinationCard";
import { destinations } from "@/lib/destinations";

type QueryValue = string | string[] | undefined;

function getValue(value: QueryValue): string {
  return Array.isArray(value) ? value[0] ?? "" : value ?? "";
}

interface Props {
  searchParams: Promise<{
    search?: QueryValue;
    region?: QueryValue;
    sort?: QueryValue;
  }>;
}

export default async function DestinationsPage({ searchParams }: Props) {
  const query = await searchParams;

  const search = getValue(query.search);
  const region = getValue(query.region);
  const sort = getValue(query.sort);

  
  const filtered = destinations.filter((item) => {
    const text = `${item.city} ${item.country}`.toLowerCase();

    return (
      text.includes(search.toLowerCase()) &&
      (!region || item.region === region)
    );
  });

 
  if (sort === "price-asc") {
    filtered.sort((a, b) => a.price - b.price);
  }

  if (sort === "price-desc") {
    filtered.sort((a, b) => b.price - a.price);
  }

  if (sort === "rating") {
    filtered.sort((a, b) => b.rating - a.rating);
  }

  return (
    <section>

      
      <div className="rounded-3xl bg-teal-50 px-6 py-10 sm:px-10">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-teal-600">
          Explore the world
        </p>

        <h1 className="mt-3 text-4xl font-black text-slate-900">
          Find your next destination
        </h1>

        <p className="mt-3 max-w-xl text-slate-600">
          Discover inspiring places and choose the trip that feels right for you.
        </p>
      </div>

      
      <form
        action="/destinations"
        method="GET"
        className="my-8 grid gap-3 rounded-2xl border border-slate-200 bg-white p-4 sm:grid-cols-[1fr_180px_190px_auto]"
      >
        <input
          name="search"
          defaultValue={search}
          placeholder="Search city or country..."
          className="min-w-0 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none transition focus:border-teal-600 focus:ring-2 focus:ring-teal-100"
        />

        <select
          name="region"
          defaultValue={region}
          className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none focus:border-teal-600"
        >
          <option value="">All regions</option>
          <option value="Asia">Asia</option>
          <option value="Europe">Europe</option>
          <option value="America">America</option>
        </select>

        <select
          name="sort"
          defaultValue={sort}
          className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none focus:border-teal-600"
        >
          <option value="">Sort: Recommended</option>
          <option value="price-asc">Price: Low to high</option>
          <option value="price-desc">Price: High to low</option>
          <option value="rating">Top rated</option>
        </select>

        <button
          type="submit"
          className="rounded-xl bg-teal-600 px-6 py-3 text-sm font-bold text-white transition hover:bg-teal-700 focus:outline-none focus:ring-2 focus:ring-teal-400 focus:ring-offset-2"
        >
          Apply
        </button>
      </form>

      
      <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
        <p className="text-sm text-slate-500">
          <b className="text-slate-900">{filtered.length}</b>{" "}
          destinations found
        </p>

        <p className="text-xs text-slate-500">
          Prices are per person
        </p>
      </div>

      
      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-slate-200 bg-white p-12 text-center">
          <p className="text-4xl"></p>

          <h2 className="mt-4 text-xl font-bold text-slate-900">
            No destinations found
          </h2>

          <p className="mt-2 text-sm text-slate-500">
            Try another search or filter.
          </p>
        </div>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((destination) => (
            <DestinationCard
              key={destination.id}
              destination={destination}
            />
          ))}
        </div>
      )}

    </section>
  );
}
