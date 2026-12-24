import { practiceAreas, type PracticeArea } from "@/content/pages";

type IconName = PracticeArea["icon"];

/** Ícones originais de traço fino. */
function AreaIcon({ name }: { name: IconName }) {
  const common = {
    width: 24,
    height: 24,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.6,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true,
  };
  switch (name) {
    case "sangue":
      return (
        <svg {...common}>
          <path d="M12 3s-6 6.6-6 11a6 6 0 0 0 12 0c0-4.4-6-11-6-11z" />
          <path d="M9.5 14.5a2.5 2.5 0 0 0 2.5 2.5" />
        </svg>
      );
    case "coagulacao":
      return (
        <svg {...common}>
          <path d="M3 8c3-2 15-2 18 0" />
          <path d="M3 16c3 2 15 2 18 0" />
          <circle cx="12" cy="12" r="2.2" />
          <circle cx="8" cy="12.4" r="1.2" />
          <circle cx="15.9" cy="11.6" r="1.2" />
        </svg>
      );
    case "onco":
      return (
        <svg {...common}>
          <circle cx="9" cy="10" r="4.5" />
          <circle cx="9" cy="10" r="1.3" />
          <circle cx="16.5" cy="15.5" r="3" />
          <circle cx="16" cy="5.8" r="1.6" />
        </svg>
      );
    case "laboratorio":
      return (
        <svg {...common}>
          <path d="M7 3h10" />
          <path d="M15 3v13a3 3 0 0 1-6 0V3" />
          <path d="M9 11h6" />
        </svg>
      );
    case "hereditarias":
      return (
        <svg {...common}>
          <path d="M8 3c0 6 8 6 8 9s-8 3-8 9" />
          <path d="M16 3c0 6-8 6-8 9s8 3 8 9" />
          <path d="M9.6 6.5h4.8" />
          <path d="M9.6 17.5h4.8" />
        </svg>
      );
    case "acompanhamento":
      return (
        <svg {...common}>
          <path d="M12 20s-7.5-4.6-7.5-10.2A4.2 4.2 0 0 1 12 7.3a4.2 4.2 0 0 1 7.5 2.5C19.5 15.4 12 20 12 20z" />
          <path d="M7.5 12.5h2.6l1.4-2.4 2 4 1.4-1.6h1.6" />
        </svg>
      );
  }
}

/**
 * Seis cartões: ícone, título e uma linha de descrição.
 * "summary" (inicial): títulos h3. "full" (página Atuação): títulos h2.
 */
export default function PracticeAreas({ variant = "summary" }: { variant?: "summary" | "full" }) {
  const Title = variant === "full" ? "h2" : "h3";
  return (
    <ul className="grid gap-4 md:grid-cols-2 md:gap-5">
      {practiceAreas.map((area) => (
        <li
          key={area.title}
          className="flex h-full flex-col rounded-2xl border border-line/70 bg-surface p-6 shadow-card transition-shadow hover:shadow-card-hover"
        >
          <span className="text-primary">
            <AreaIcon name={area.icon} />
          </span>
          <Title className="mt-4 font-sans text-lg font-semibold text-primary-dark">{area.title}</Title>
          <p className="mt-1.5 text-ink">{area.description}</p>
        </li>
      ))}
    </ul>
  );
}
