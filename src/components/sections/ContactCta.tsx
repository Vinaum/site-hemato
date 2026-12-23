import { getContactLinks } from "@/lib/contact";
import ButtonLink from "@/components/ui/ButtonLink";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";

/** Chamada para agendamento no fim das páginas internas. Some sem contatos cadastrados. */
export default function ContactCta() {
  const links = getContactLinks();
  if (!links.whatsapp && !links.phone) return null;

  return (
    <Section tone="surface" labelledBy="cta-titulo">
      <div className="flex flex-col gap-2 md:flex-row md:items-end md:justify-between md:gap-10">
        <SectionHeading
          id="cta-titulo"
          eyebrow="Agendamento"
          title="Agende sua consulta"
          intro="O agendamento é feito por WhatsApp ou telefone."
        />
        <div className="flex flex-wrap gap-3 md:mb-12">
          {links.whatsapp ? <ButtonLink href={links.whatsapp}>Agendar pelo WhatsApp</ButtonLink> : null}
          {links.phone ? (
            <ButtonLink href={links.phone} variant="secondary">
              Ligar
            </ButtonLink>
          ) : null}
        </div>
      </div>
    </Section>
  );
}
