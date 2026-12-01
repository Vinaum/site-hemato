import type { ReactNode } from "react";
import Container from "./Container";

const tones = {
  default: "",
  sage: "bg-sage",
  surface: "bg-surface",
  sand: "bg-sand",
} as const;

/**
 * Seção padrão: direto sobre o fundo creme.
 * Seções coloridas: painel com cantos arredondados e margem lateral.
 * "decoration": enfeites de fundo do painel (ficam atrás do conteúdo).
 */
export default function Section({
  children,
  tone = "default",
  labelledBy,
  decoration,
}: {
  children: ReactNode;
  tone?: keyof typeof tones;
  labelledBy?: string;
  decoration?: ReactNode;
}) {
  if (tone === "default") {
    return (
      <section aria-labelledby={labelledBy} className="py-16 md:py-24">
        <Container className="reveal">{children}</Container>
      </section>
    );
  }

  return (
    <section aria-labelledby={labelledBy} className="px-3 py-3 md:px-6 md:py-4">
      <div
        className={`relative isolate overflow-hidden rounded-[2rem] py-14 md:rounded-[2.5rem] md:py-20 ${tones[tone]}`}
      >
        {decoration}
        <Container className="reveal relative">{children}</Container>
      </div>
    </section>
  );
}
