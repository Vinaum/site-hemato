import { pageMetadata } from "@/lib/seo";
import ContactCta from "@/components/sections/ContactCta";
import HeroDecoration from "@/components/sections/HeroDecoration";
import PracticeAreas from "@/components/sections/PracticeAreas";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";

export const metadata = pageMetadata({
  title: "Áreas de atuação",
  description:
    "Áreas de atuação do Dr. Marco Aurélio Sartori em hematologia: anemias e alterações do sangue, coagulação e trombose, onco-hematologia, alterações laboratoriais, doenças hereditárias e acompanhamento especializado.",
  path: "/atuacao/",
});

export default function AtuacaoPage() {
  return (
    <>
      <Section tone="sand" decoration={<HeroDecoration />}>
        <SectionHeading
          as="h1"
          eyebrow="Especialidade"
          title="Áreas de atuação"
          intro="Condições do sangue acompanhadas pelo Dr. Marco Aurélio Sartori."
        />
      </Section>

      <Section>
        <PracticeAreas variant="full" />
      </Section>

      <ContactCta />
    </>
  );
}
