
export default function Loading() {
  return (
    <div className="animate-pulse space-y-8">

      
      <div className="h-64 rounded-3xl bg-slate-200" />

      
      <div className="h-8 w-64 rounded bg-slate-200" />

      
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {[1, 2, 3, 4, 5, 6].map((item) => (
          <div
            key={item}
            className="rounded-2xl border border-slate-200 bg-white p-4"
          >
            <div className="h-44 rounded-xl bg-slate-200" />

            <div className="mt-4 h-5 w-2/3 rounded bg-slate-200" />

            <div className="mt-3 h-4 w-1/3 rounded bg-slate-200" />
          </div>
        ))}
      </div>

    </div>
  );
}
