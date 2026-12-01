import Link from "next/link";
import type { ReactNode } from "react";

type Variant = "primary" | "secondary";

const base =
  "group inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 py-3 text-base font-medium transition duration-200 motion-safe:hover:-translate-y-0.5";

const variants: Record<Variant, string> = {
  primary: "bg-primary text-surface shadow-card hover:bg-primary-dark hover:shadow-card-hover",
  secondary: "border border-primary text-primary hover:bg-sage",
};

function Arrow() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="shrink-0 transition-transform duration-200 motion-safe:group-hover:translate-x-0.5"
    >
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

export default function ButtonLink({
  href,
  variant = "primary",
  className = "",
  children,
}: {
  href: string;
  variant?: Variant;
  className?: string;
  children: ReactNode;
}) {
  const classes = `${base} ${variants[variant]} ${className}`;
  const content = (
    <>
      {children}
      {variant === "primary" ? <Arrow /> : null}
    </>
  );

  // Rotas internas usam <Link> (aplica o basePath). Links externos e tel: usam <a>.
  if (href.startsWith("/")) {
    return (
      <Link href={href} className={classes}>
        {content}
      </Link>
    );
  }

  const isWeb = href.startsWith("http");
  return (
    <a
      href={href}
      className={classes}
      {...(isWeb ? { target: "_blank", rel: "noopener noreferrer" } : {})}
    >
      {content}
      {isWeb ? <span className="sr-only"> (abre em uma nova aba)</span> : null}
    </a>
  );
}
