import { practiceAreas, type PracticeArea } from "@/content/pages";
import Card from "@/components/ui/Card";

type IconName = NonNullable<PracticeArea["icon"]>;
const ORDER: IconName[] = ["sangue", "coagulacao", "onco"];

/** Ícones originais de traço fino. */
function AreaIcon({ name }: { name: IconName }) {
  const common = {
    width: 26,
    height: 26,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.6,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true,
  };
  if (name === "sangue") {
    return (
      <svg {...common}>
        <path d="M12 3s-6 6.6-6 11a6 6 0 0 0 12 0c0-4.4-6-11-6-11z" />
        <path d="M9.5 14.5a2.5 2.5 0 0 0 2.5 2.5" />
      </svg>
    );
  }
  if (name === "coagulacao") {
    return (
      <svg {...common}>
        <path d="M3 8c3-2 15-2 18 0" />
        <path d="M3 16c3 2 15 2 18 0" />
        <circle cx="12" cy="12" r="2.2" />
        <circle cx="8" cy="12.4" r="1.2" />
        <circle cx="15.9" cy="11.6" r="1.2" />
      </svg>
    );
  }
  return (
    <svg {...common}>
      <circle cx="9" cy="10" r="4.5" />
      <circle cx="9" cy="10" r="1.3" />
      <circle cx="16.5" cy="15.5" r="3" />
      <circle cx="16" cy="5.8" r="1.6" />
    </svg>
  );
}

function IconBadge({ area, index }: { area: PracticeArea; index: number }) {
  return (
    <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-sage text-primary">
      <AreaIcon name={area.icon ?? ORDER[index % ORDER.length]} />
    </span>
  );
}

/** "summary": cartões na página inicial. "full": cartões com etiquetas na página Atuação. */
export default function PracticeAreas({ variant = "summary" }: { variant?: "summary" | "full" }) {
  if (variant === "summary") {
    return (
      <ul className="grid gap-6 md:grid-cols-3">
        {practiceAreas.map((area, i) => (
          <li key={area.title} className="h-full">
            <Card>
              <IconBadge area={area} index={i} />
              <h3 className="mt-5 text-xl">{area.title}</h3>
              <ul className="mt-4 space-y-2">
                {area.items.map((item) => (
                  <li key={item} className="flex gap-2">
                    <span aria-hidden="true" className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-bronze" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </Card>
          </li>
        ))}
      </ul>
    );
  }

  return (
    <ul className="grid gap-6 md:grid-cols-3">
      {practiceAreas.map((area, i) => (
        <li key={area.title} className="h-full">
          <Card>
            <section aria-labelledby={`area-${i}`}>
              <IconBadge area={area} index={i} />
              <h2 id={`area-${i}`} className="mt-5 text-2xl">
                {area.title}
              </h2>
              <ul className="mt-5 flex flex-wrap gap-2">
                {area.items.map((item) => (
                  <li key={item} className="rounded-full bg-sage/70 px-3 py-1.5 text-sm text-primary-dark">
                    {item}
                  </li>
                ))}
              </ul>
            </section>
          </Card>
        </li>
      ))}
    </ul>
  );
}
