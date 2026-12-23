import { doctor } from "@/content/site";
import { about } from "@/content/pages";
import { pageMetadata } from "@/lib/seo";
import Card from "@/components/ui/Card";
import ContactCta from "@/components/sections/ContactCta";
import HeroDecoration from "@/components/sections/HeroDecoration";
import ProfilePhoto from "@/components/ui/ProfilePhoto";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";

export const metadata = pageMetadata({
  title: "Sobre",
  description:
    "Formação e trajetória do Dr. Marco Aurélio Sartori: graduação e residências na FMUSP, título de especialista pela ABHH e atuação como preceptor.",
  path: "/sobre/",
});

export default function SobrePage() {
  return (
    <>
      <Section tone="sand" decoration={<HeroDecoration />}>
        <div className="grid items-center gap-12 md:grid-cols-12 md:gap-16">
          <div className="md:col-span-7">
            <SectionHeading as="h1" eyebrow="Quem é" title={`Sobre ${doctor.name}`} />
            <div className="max-w-prose space-y-5 text-lg">
              <p>{about.intro}</p>
              <p>{about.certification}</p>
            </div>
          </div>
          <div className="mx-auto w-full max-w-md md:col-span-5 md:max-w-none">
            <ProfilePhoto
              sizes="(min-width: 768px) 440px, 100vw"
              className="rounded-3xl rounded-tl-[6rem] md:rounded-tl-[8rem]"
            />
          </div>
        </div>
      </Section>

      <Section tone="sage" labelledBy="formacao-titulo">
        <SectionHeading id="formacao-titulo" title="Formação" />
        <ol className="relative max-w-3xl space-y-10 border-l-2 border-primary/25 pl-8 md:pl-10">
          {about.training.map((t) => (
            <li key={t.title} className="relative">
              <span
                aria-hidden="true"
                className="absolute top-1.5 -left-[37px] h-3 w-3 rounded-full bg-primary ring-4 ring-sage md:-left-[45px]"
              />
              <p className="inline-block rounded-full bg-surface px-3 py-1 text-sm font-semibold text-primary">
                Conclusão em {t.year}
              </p>
              <h3 className="mt-3 text-xl md:text-2xl">{t.title}</h3>
              <p className="mt-1">{t.institution}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section labelledBy="docencia-titulo">
        <SectionHeading id="docencia-titulo" title="Atuação acadêmica" />
        <ul className="grid gap-6 md:grid-cols-3">
          {about.teaching.map((item) => (
            <li key={item} className="h-full">
              <Card>
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-sage text-primary">
                  <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                    strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M3 9l9-5 9 5-9 5-9-5z" />
                    <path d="M7 11.5V16c0 1.4 2.2 3 5 3s5-1.6 5-3v-4.5" />
                  </svg>
                </span>
                <p className="mt-5 text-lg">{item}</p>
              </Card>
            </li>
          ))}
        </ul>
      </Section>

      <ContactCta />
    </>
  );
}
