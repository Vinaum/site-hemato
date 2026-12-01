/**
 * Etiqueta curta acima do título, por seção (chave = id do título).
 * Para mudar ou remover uma etiqueta, edite esta lista.
 */
const EYEBROWS: Record<string, string> = {
  "atuacao-titulo": "Especialidade",
  "sobre-titulo": "Quem é",
  "formacao-titulo": "Trajetória",
  "docencia-titulo": "Ensino",
  "vinculos-titulo": "Onde atua",
  "publicacoes-titulo": "Produção científica",
  "contato-titulo": "Agendamento",
  "atendimento-titulo": "Como funciona",
};

export default function SectionHeading({
  id,
  title,
  intro,
  eyebrow,
  as: Tag = "h2",
}: {
  id?: string;
  title: string;
  intro?: string;
  eyebrow?: string;
  as?: "h1" | "h2";
}) {
  const label = eyebrow ?? (id ? EYEBROWS[id] : undefined);
  const size =
    Tag === "h1"
      ? "text-4xl leading-[1.08] tracking-tight md:text-5xl"
      : "text-3xl leading-[1.1] tracking-tight md:text-[2.75rem]";

  return (
    <div className="mb-10 max-w-2xl md:mb-12">
      {label ? (
        <p className="mb-3 flex items-center gap-3 text-sm font-semibold tracking-[0.18em] text-primary uppercase">
          <span aria-hidden="true" className="h-px w-8 bg-bronze" />
          {label}
        </p>
      ) : null}
      <Tag id={id} className={size}>
        {title}
      </Tag>
      {intro ? <p className="mt-4 text-lg">{intro}</p> : null}
    </div>
  );
}
