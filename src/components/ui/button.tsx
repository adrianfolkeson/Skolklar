import Link from "next/link";
import { cn } from "@/lib/cn";

type Variant = "primary" | "accent" | "outline";
type Size = "md" | "lg";

const base =
  "inline-flex items-center justify-center gap-2 rounded-[6px] font-medium transition-colors focus-visible:outline-2 disabled:opacity-50 disabled:pointer-events-none";

const variants: Record<Variant, string> = {
  // CTA — accent (honey/brass) reserved for buy actions per Design system.
  accent:
    "bg-accent text-accent-ink hover:bg-accent-hover",
  // Brand primary — secondary actions, dark surfaces.
  primary: "bg-primary text-white hover:bg-primary-hover",
  outline:
    "border border-line bg-surface text-ink hover:border-primary hover:text-primary",
};

const sizes: Record<Size, string> = {
  md: "h-10 px-4 text-sm",
  lg: "h-12 px-6 text-base",
};

type CommonProps = {
  variant?: Variant;
  size?: Size;
  className?: string;
  children: React.ReactNode;
};

export function Button({
  variant = "accent",
  size = "md",
  className,
  ...props
}: CommonProps & React.ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      className={cn(base, variants[variant], sizes[size], className)}
      {...props}
    />
  );
}

export function ButtonLink({
  variant = "accent",
  size = "md",
  className,
  href,
  children,
}: CommonProps & { href: string }) {
  return (
    <Link
      href={href}
      className={cn(base, variants[variant], sizes[size], className)}
    >
      {children}
    </Link>
  );
}
