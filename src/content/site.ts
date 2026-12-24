import { publications } from "./publications";
import { withRemoteContact, type ContactInfo } from "@/lib/content";

/**
 * Dados centrais do site. Tudo que ainda não foi fornecido é placeholder.
 * Um teste de pré-publicação deve falhar se "[PREENCHER" restar no HTML final.
 */
export const ph = (label: string) => `[PREENCHER: ${label}]`;

export const doctor = {
  name: "Dr. Marco Aurélio Sartori",
  // Exibido no rodapé como: MÉDICO · CRM-SP 191256 (Resolução CFM 2.336/2023)
  crm: "CRM-SP 191256",
  // Grafia conforme informada pelo médico; conferir com o registro no CRM-SP.
  specialties: [
    { title: "Hematologista e Hemoterapeuta", rqe: "130211" },
    { title: "Clínico Geral", rqe: "130210" },
  ],
};

/** Valores padrão; os do Supabase (painel) os substituem na publicação. */
const contactDefaults: ContactInfo = {
  whatsapp: "5511933749848",
  whatsappMessage:
    "Olá, Dr. Marco Aurélio! Vim pelo site e gostaria de agendar uma consulta. Poderia me informar os horários disponíveis?",
  phone: null,
  phoneDisplay: null,
  email: null,
  // Endereço completo do perfil, ex.: https://www.instagram.com/usuario/
  instagram: null,
  hours: "Segunda a sexta, das 8h às 18h",
  // Google My Maps > menu ⋮ > Incorporar no meu site (só o src do iframe). null = sem mapa.
  mapEmbedUrl: null,
  offices: [
    {
      name: "Livance Av. Paulista",
      address: "Av. Paulista, 2064 - 21º andar - Bela Vista, São Paulo - SP, 01310-200",
    },
    {
      name: "Oncologia D'Or Alphaville",
      address: "Alameda Araguaia, 2550 - 7º andar - Alphaville Industrial, Barueri - SP, 06455-000",
    },
    {
      name: "Oncologia D'Or Osasco",
      address: "R. dos Marianos, 443 - Centro, Osasco - SP, 06016-050",
    },
  ],
};

export const contact = withRemoteContact(contactDefaults);


const baseNav = [
  { href: "/", label: "Início" },
  { href: "/sobre/", label: "Sobre" },
  { href: "/atuacao/", label: "Atuação" },
  { href: "/consultas/", label: "Consultas" },
];

// "Publicações" só entra no menu quando houver ao menos uma publicação confirmada.
export const navItems: { href: string; label: string }[] =
  publications.length > 0
    ? [...baseNav.slice(0, 3), { href: "/publicacoes/", label: "Publicações" }, ...baseNav.slice(3)]
    : baseNav;
