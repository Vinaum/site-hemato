import type { ReactNode } from "react";

export default function Card({ children }: { children: ReactNode }) {
  return <div className="h-full rounded-2xl bg-surface p-7 shadow-card">{children}</div>;
}
