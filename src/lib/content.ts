/**
 * Conteúdo editável vindo do Supabase.
 * Na publicação, o next.config.ts lê a tabela site_content e embute o resultado em
 * process.env.CONTENT_SNAPSHOT. Aqui ele é validado e aplicado sobre os valores do código.
 * As regras espelham a função site_content_is_valid() do banco.
 */

/** Campos de texto simples (no painel, um campo cada). */
export const TEXT_KEYS = [
  "whatsapp", "whatsappMessage", "phone", "phoneDisplay",
  "email", "instagram", "hours", "mapEmbedUrl",
] as const;

/** Todas as chaves do bloco contact_info, na ordem do banco. */
export const CONTACT_KEYS = [...TEXT_KEYS, "offices"] as const;

export type ContactKey = (typeof TEXT_KEYS)[number];

export type Office = { name: string; address: string };

export type ContactInfo = {
  whatsapp: string | null;
  whatsappMessage: string;
  phone: string | null;
  phoneDisplay: string | null;
  email: string | null;
  instagram: string | null;
  hours: string | null;
  /** Link de incorporação do Google My Maps (um mapa com todos os consultórios). */
  mapEmbedUrl: string | null;
  offices: Office[];
};

/** Valores do formulário do painel: sempre texto ("" = vazio). */
export type ContactForm = Record<ContactKey, string> & { offices: Office[] };
/** Erros por campo. Consultórios usam "offices.0.name", "offices.0.address"... */
export type ContactErrors = Partial<Record<string, string>>;

export const MAX_OFFICES = 5;
export const OFFICE_LIMITS = { name: 80, address: 200 } as const;

const BR_NUMBER = /^55\d{10,11}$/;
const EMAIL = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;
const INSTAGRAM = /^https:\/\/(www\.)?instagram\.com\/[A-Za-z0-9._]+\/?$/;
const MY_MAPS_EMBED =
  /^https:\/\/www\.google\.com\/maps\/d\/(u\/\d\/)?embed\?mid=[A-Za-z0-9_-]+(&[A-Za-z0-9_.,=%-]+)*$/;

const LIMITS: Partial<Record<ContactKey, number>> = {
  whatsappMessage: 300,
  phoneDisplay: 40,
  email: 120,
  hours: 200,
  mapEmbedUrl: 500,
};

/** Link de incorporação do Google My Maps (https://www.google.com/maps/d/embed?mid=...). */
export function isMyMapsEmbedUrl(v: string | null | undefined): v is string {
  return typeof v === "string" && v.length <= 500 && MY_MAPS_EMBED.test(v);
}

/** Aceita só o link ou o código <iframe> inteiro copiado do My Maps; devolve o link. */
export function extractEmbedSrc(input: string): string {
  const t = input.trim();
  const m = t.match(/src\s*=\s*["']([^"']+)["']/i);
  return (m ? m[1] : t).replace(/&amp;/g, "&").trim();
}

/** Mensagens de erro por campo; objeto vazio = tudo certo. */
export function validateContact(c: ContactInfo): ContactErrors {
  const errors: ContactErrors = {};
  if (c.whatsapp !== null && !BR_NUMBER.test(c.whatsapp)) {
    errors.whatsapp = "Use só números: 55 + DDD + número. Ex.: 5511987654321";
  }
  if (c.whatsappMessage.trim().length === 0) {
    errors.whatsappMessage = "Escreva a mensagem que o paciente verá pronta no WhatsApp.";
  }
  if (c.phone !== null && !BR_NUMBER.test(c.phone)) {
    errors.phone = "Use só números: 55 + DDD + número. Ex.: 551133334444";
  }
  if (c.email !== null && !EMAIL.test(c.email)) {
    errors.email = "E-mail inválido.";
  }
  if (c.instagram !== null && !INSTAGRAM.test(c.instagram)) {
    errors.instagram = "Use o endereço completo do perfil. Ex.: https://www.instagram.com/usuario/";
  }
  if (c.mapEmbedUrl !== null && !isMyMapsEmbedUrl(c.mapEmbedUrl)) {
    errors.mapEmbedUrl =
      "Cole o código ou o link de incorporação do Google My Maps (começa com https://www.google.com/maps/d/embed).";
  }
  for (const [key, max] of Object.entries(LIMITS) as [ContactKey, number][]) {
    const v = c[key];
    if (v !== null && v.length > max && !errors[key]) {
      errors[key] = `Use no máximo ${max} caracteres.`;
    }
  }

  if (c.offices.length > MAX_OFFICES) {
    errors.offices = `Cadastre no máximo ${MAX_OFFICES} consultórios.`;
  }
  c.offices.forEach((o, i) => {
    if (o.name.trim().length === 0) errors[`offices.${i}.name`] = "Informe o nome do consultório.";
    else if (o.name.length > OFFICE_LIMITS.name) errors[`offices.${i}.name`] = `Use no máximo ${OFFICE_LIMITS.name} caracteres.`;
    if (o.address.trim().length === 0) errors[`offices.${i}.address`] = "Informe o endereço.";
    else if (o.address.length > OFFICE_LIMITS.address) errors[`offices.${i}.address`] = `Use no máximo ${OFFICE_LIMITS.address} caracteres.`;
  });
  return errors;
}

function isPlainObject(v: unknown): v is Record<string, unknown> {
  return !!v && typeof v === "object" && !Array.isArray(v);
}

/** Devolve o bloco de contatos se estiver exatamente no formato esperado; senão, null. */
export function parseContactInfo(value: unknown): ContactInfo | null {
  if (!isPlainObject(value)) return null;
  const keys = Object.keys(value);
  if (keys.length !== CONTACT_KEYS.length || !CONTACT_KEYS.every((k) => keys.includes(k))) return null;
  if (!TEXT_KEYS.every((k) => value[k] === null || typeof value[k] === "string")) return null;
  if (typeof value.whatsappMessage !== "string") return null;
  if (!Array.isArray(value.offices)) return null;

  const offices: Office[] = [];
  for (const item of value.offices) {
    if (!isPlainObject(item) || Object.keys(item).length !== 2) return null;
    if (typeof item.name !== "string" || typeof item.address !== "string") return null;
    offices.push({ name: item.name, address: item.address });
  }

  const text = value as Record<ContactKey, string | null>;
  const c: ContactInfo = {
    whatsapp: text.whatsapp,
    whatsappMessage: value.whatsappMessage,
    phone: text.phone,
    phoneDisplay: text.phoneDisplay,
    email: text.email,
    instagram: text.instagram,
    hours: text.hours,
    mapEmbedUrl: text.mapEmbedUrl,
    offices,
  };
  return Object.keys(validateContact(c)).length === 0 ? c : null;
}

/** Contatos -> campos do formulário. */
export function contactToForm(c: ContactInfo): ContactForm {
  const text = Object.fromEntries(TEXT_KEYS.map((k) => [k, c[k] ?? ""])) as Record<ContactKey, string>;
  return { ...text, offices: c.offices.map((o) => ({ ...o })) };
}

/** Campos do formulário -> contatos (texto vazio vira null, exceto a mensagem). */
export function formToContact(f: ContactForm): ContactInfo {
  const opt = (v: string) => (v.trim() === "" ? null : v.trim());
  return {
    whatsapp: opt(f.whatsapp.replace(/\D/g, "")),
    whatsappMessage: f.whatsappMessage.trim(),
    phone: opt(f.phone.replace(/\D/g, "")),
    phoneDisplay: opt(f.phoneDisplay),
    email: opt(f.email),
    instagram: opt(f.instagram),
    hours: opt(f.hours),
    mapEmbedUrl: opt(extractEmbedSrc(f.mapEmbedUrl)),
    // blocos totalmente vazios são descartados
    offices: f.offices
      .map((o) => ({ name: o.name.trim(), address: o.address.trim() }))
      .filter((o) => o.name !== "" || o.address !== ""),
  };
}

/** Lê o retrato do banco embutido na publicação. Qualquer problema vira objeto vazio. */
export function readSnapshot(raw: string | undefined): Record<string, unknown> {
  try {
    const parsed: unknown = JSON.parse(raw ?? "{}");
    return isPlainObject(parsed) ? parsed : {};
  } catch {
    return {};
  }
}

/** Valores do código, substituídos pelos do Supabase quando válidos. */
export function withRemoteContact<T extends ContactInfo>(
  defaults: T,
  raw: string | undefined = process.env.CONTENT_SNAPSHOT,
): T {
  const remote = parseContactInfo(readSnapshot(raw).contact_info);
  return remote ? { ...defaults, ...remote } : defaults;
}
