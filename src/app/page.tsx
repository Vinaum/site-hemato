import { doctor } from "@/content/site";
import HeroDecoration from "@/components/sections/HeroDecoration";
import HeroCarousel from "@/components/sections/HeroCarousel";
import PracticeAreas from "@/components/sections/PracticeAreas";
import Hemoview from "@/components/sections/Hemoview";
import Institutions from "@/components/sections/Institutions";
import MapEmbed from "@/components/ui/MapEmbed";
import { mapReady } from "@/lib/maps";
import { home } from "@/content/pages";
import { publications } from "@/content/publications";
import { sortPublications } from "@/lib/publications";
import PublicationItem from "@/components/ui/PublicationItem";
import { getContactLinks } from "@/lib/contact";
import { pageMetadata } from "@/lib/seo";
import ButtonLink from "@/components/ui/ButtonLink";
import Card from "@/components/ui/Card";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";

export const metadata = pageMetadata({
  description:
    "Dr. Marco Aurélio Sartori, médico hematologista. Formado pela FMUSP, com residência no Hospital das Clínicas em Clínica Médica e em Hematologia e Hemoterapia.",
  path: "/",
});

export default function Home() {
  const links = getContactLinks();
  const latest = sortPublications(publications).slice(0, 3);

  return (
    <>
      <Section tone="sand" decoration={<HeroDecoration />}>
        <div className="grid items-center gap-12 md:grid-cols-12 md:gap-16">
          <div className="md:col-span-7">
            <p className="inline-flex items-center gap-2 rounded-full bg-surface/80 px-4 py-1.5 text-sm font-semibold tracking-wide text-primary shadow-card">
              <span aria-hidden="true" className="h-2 w-2 rounded-full bg-primary" />
              {home.kicker}
            </p>
            <h1 className="mt-5 text-[clamp(2.5rem,5vw,3.75rem)] leading-[1.05] tracking-tight">{doctor.name}</h1>
            <p className="mt-6 max-w-prose text-lg">{home.heroText}</p>

            <div className="mt-8 flex flex-wrap gap-3">
              {links.whatsappReady && links.whatsapp && (
                <ButtonLink href={links.whatsapp}>
                  Agendar pelo WhatsApp
                </ButtonLink>
              )}

              <ButtonLink href="/atuacao/" variant="secondary">
                Áreas de atuação
              </ButtonLink>
            </div>

            <ul className="mt-10 flex flex-col gap-3 text-sm sm:flex-row sm:flex-wrap sm:gap-x-6">
              {[`${doctor.crm} · RQE ${doctor.specialties[0].rqe}`, ...home.highlights].map((item) => (
                <li key={item} className="flex items-center gap-2">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                    strokeWidth="2.25" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"
                    className="shrink-0 text-primary">
                    <path d="M20 6 9 17l-5-5" />
                  </svg>
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-5">
            <HeroCarousel />
          </div>
        </div>
      </Section>

      <Section tone="sage" labelledBy="atuacao-titulo">
        <SectionHeading id="atuacao-titulo" title="Áreas de atuação" />
        <PracticeAreas variant="summary" />
        <div className="mt-10">
          <ButtonLink href="/atuacao/" variant="secondary">
            Ver áreas de atuação
          </ButtonLink>
        </div>
      </Section>

      <Section labelledBy="sobre-titulo">
        <SectionHeading id="sobre-titulo" title="Sobre" />
        <p className="max-w-prose text-lg">{home.aboutText}</p>

        <div className="mt-8">
          <ButtonLink href="/sobre/" variant="secondary">
            Conhecer a trajetória
          </ButtonLink>
        </div>
      </Section>

      <Institutions />

      {latest.length > 0 ? (
        <Section tone="sage" labelledBy="publicacoes-titulo">
          <SectionHeading
            id="publicacoes-titulo"
            title="Publicações científicas"
            intro="Trabalhos mais recentes, com links para as fontes originais."
          />
          <ul className="grid gap-6 md:grid-cols-3">
            {latest.map((p) => (
              <li key={`${p.year}-${p.title}`}>
                <Card>
                  <PublicationItem publication={p} variant="compact" />
                </Card>
              </li>
            ))}
          </ul>
          <div className="mt-10">
            <ButtonLink href="/publicacoes/" variant="secondary">
              Ver todas as publicações
            </ButtonLink>
          </div>
        </Section>
      ) : null}

      <Hemoview />

      <Section tone="surface" labelledBy="contato-titulo">
        <div className={mapReady ? "grid items-start gap-10 md:grid-cols-2" : ""}>
          <div>
            <SectionHeading
              id="contato-titulo"
              title="Agende sua consulta"
              intro="Conheça as informações sobre atendimento e agendamento."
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
          </div>
          <MapEmbed size="large" />
        </div>
      </Section>
    </>
  );
}