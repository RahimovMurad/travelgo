
export default function Rating({
  value,
  count,
}: {
  value: number;
  count?: string;
}) {
  return (
    <span className="inline-flex items-center gap-1 text-sm font-semibold text-slate-900">
      <span className="text-amber-500"></span>

      {value.toFixed(1)}

      {count && (
        <span className="font-normal text-slate-500">
          ({count})
        </span>
      )}
    </span>
  );
}
