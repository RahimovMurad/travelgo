import type { ButtonHTMLAttributes } from "react";

type Variant = "primary" | "secondary" | "danger" | "outline";
type Size = "sm" | "md" | "lg";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
}

const variants: Record<Variant, string> = {
  primary: "bg-brand text-white hover:bg-brand-dark",
  secondary: "bg-slate-800 text-white hover:bg-slate-700",
  danger: "bg-red-600 text-white hover:bg-red-700",
  outline: "border border-line bg-transparent text-foreground hover:bg-slate-100/70",
};
const sizes: Record<Size, string> = {
  sm: "px-3 py-2 text-xs",
  md: "px-5 py-3 text-sm",
  lg: "px-7 py-4 text-base",
};

export default function Button({ children, variant = "primary", size = "md", className = "", type = "button", ...props }: ButtonProps) {
  return <button {...props} type={type} className={`inline-flex items-center justify-center rounded-xl font-semibold transition duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand disabled:cursor-not-allowed disabled:opacity-50 ${variants[variant]} ${sizes[size]} ${className}`}>{children}</button>;
}
