
import type { ReactNode } from "react";
import Link from "next/link";

export default function DestinationsLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <div className="min-w-0">

      
      <div className="mb-5 flex flex-wrap items-center gap-2 text-xs text-slate-500">
        <Link
          href="/"
          className="transition hover:text-teal-600"
        >
          Home
        </Link>

        <span>/</span>

        <span className="font-semibold text-slate-900">
          Destinations
        </span>
      </div>

      
      {children}

    </div>
  );
}
