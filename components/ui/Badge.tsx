import type { ReactNode } from "react";
type Variant = "default" | "success" | "warning";
export default function Badge({ children, variant = "default" }: { children: ReactNode; variant?: Variant }) {
  const styles: Record<Variant, string> = {
    default: "bg-teal-50 text-teal-800",
    success: "bg-emerald-50 text-emerald-700",
    warning: "bg-amber-50 text-amber-800",
  };
  return <span className={`inline-flex rounded-full px-3 py-1 text-xs font-bold ${styles[variant]}`}>{children}</span>;
}
