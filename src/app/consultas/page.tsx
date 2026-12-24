import { pageMetadata } from "@/lib/seo";
import HeroDecoration from "@/components/sections/HeroDecoration";
import { contact } from "@/content/site";
import { consultations } from "@/content/pages";
import { getContactLinks } from "@/lib/contact";
import { directionsUrl, mapReady } from "@/lib/maps";
import ButtonLink from "@/components/ui/ButtonLink";
import Card from "@/components/ui/Card";
import MapEmbed from "@/components/ui/MapEmbed";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";

export const metadata = pageMetadata({
  title: "Consultas",
  description: "Informações sobre atendimento, modalidades de consulta e orientações para agendamento com o Dr. Marco Aurélio Sartori, hematologista.",
  path: "/consultas/",
});

export default function ConsultasPage() {
  const links = getContactLinks();
  const offices = contact.offices;

  return (
    <>
      <Section tone="sand" decoration={<HeroDecoration />}>
        <SectionHeading eyebrow="Atendimento"
          as="h1"
          title="Consultas"
          intro="Em breve, serão divulgadas informações sobre os canais de agendamento."
        />
        <div className="flex flex-wrap gap-3">
          {links.whatsappReady && links.whatsapp && (
            <ButtonLink href={links.whatsapp}>
              Agendar pelo WhatsApp
            </ButtonLink>
          )}

          {links.phoneReady && links.phone && (
            <ButtonLink href={links.phone} variant="secondary">
              Ligar
            </ButtonLink>
          )}

          {!links.whatsappReady && !links.phoneReady && (
            <p className="text-ink">
              Os canais de agendamento serão disponibilizados em breve.
            </p>
          )}
        </div>
      </Section>

      <Section tone="sage" labelledBy="atendimento-titulo">
        <SectionHeading id="atendimento-titulo" title="Atendimento" />
        <div className="grid gap-6 md:grid-cols-2">
          <Card>
            <h3 className="text-xl">Modalidades</h3>
            <p className="mt-3">{consultations.modalities}</p>
          </Card>
          <Card>
            <h3 className="text-xl">Orientações</h3>
            <p className="mt-3">{consultations.guidance}</p>
          </Card>
        </div>
      </Section>

      {offices.length > 0 ? (
        <Section labelledBy="consultorios-titulo">
          <SectionHeading
            id="consultorios-titulo"
            eyebrow="Endereços"
            title={offices.length > 1 ? "Consultórios" : "Consultório"}
            intro={contact.hours ? `Horário de atendimento: ${contact.hours}.` : undefined}
          />
          <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {offices.map((o) => (
              <li key={`${o.name}-${o.address}`}>
                <Card>
                  <h3 className="text-xl">{o.name}</h3>
                  <address className="mt-3 not-italic">{o.address}</address>
                  <a
                    href={directionsUrl(o.address)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-block font-medium text-primary underline underline-offset-4 hover:text-primary-dark"
                  >
                    Como chegar
                    <span className="sr-only"> a {o.name} (abre em uma nova aba)</span>
                  </a>
                </Card>
              </li>
            ))}
          </ul>
          {mapReady ? <MapEmbed className="mt-10" /> : null}
        </Section>
      ) : null}
    </>
  );
}
