
export default function SearchBar() {
  return (
    <form
      action="/destinations"
      method="GET"
      className="grid gap-3 rounded-2xl bg-white p-3 shadow-xl shadow-slate-900/10 sm:grid-cols-[1fr_1fr_auto] sm:items-center"
    >
      
      <label className="flex items-center gap-3 rounded-xl px-3 py-2">
        <span className="text-xl text-slate-500">⌕</span>

        <span className="min-w-0 flex-1">
          <span className="block text-xs font-bold text-slate-800">
            Where to?
          </span>

          <input
            type="text"
            name="search"
            placeholder="Search destinations"
            className="w-full min-w-0 bg-transparent text-sm text-slate-600 outline-none placeholder:text-slate-400"
          />
        </span>
      </label>

      
      <label className="flex items-center gap-3 rounded-xl border-t border-slate-100 px-3 py-2 sm:border-l sm:border-t-0">
        <span className="text-xl text-slate-500">⌖</span>

        <span className="min-w-0 flex-1">
          <span className="block text-xs font-bold text-slate-800">
            Travel style
          </span>

          <select
            name="region"
            className="w-full bg-transparent text-sm text-slate-500 outline-none"
          >
            <option value="">All regions</option>
            <option value="Asia">Asia</option>
            <option value="Europe">Europe</option>
            <option value="America">America</option>
          </select>
        </span>
      </label>

      
      <button
        type="submit"
        className="rounded-xl bg-teal-600 px-7 py-4 text-sm font-bold text-white transition hover:bg-teal-700 focus:outline-none focus:ring-2 focus:ring-teal-300"
      >
        Explore trips
      </button>
    </form>
  );
}
