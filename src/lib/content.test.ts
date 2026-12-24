import { describe, expect, it } from "vitest";
import {
  CONTACT_KEYS,
  contactToForm,
  extractEmbedSrc,
  formToContact,
  isMyMapsEmbedUrl,
  MAX_OFFICES,
  parseContactInfo,
  readSnapshot,
  validateContact,
  withRemoteContact,
  type ContactInfo,
} from "./content";

const MAP = "https://www.google.com/maps/d/embed?mid=1AbC_dEf-123&ehbc=2E312F";

function omit(o: object, ...keys: string[]): Record<string, unknown> {
  return Object.fromEntries(Object.entries(o).filter(([k]) => !keys.includes(k)));
}

const valid: ContactInfo = {
  whatsapp: "5511933749848",
  whatsappMessage: "Olá! Gostaria de agendar uma consulta.",
  phone: null,
  phoneDisplay: null,
  email: null,
  instagram: null,
  hours: "Segunda a sexta, das 8h às 18h",
  mapEmbedUrl: null,
  offices: [
    { name: "Consultório A", address: "Rua A, 1 - São Paulo - SP" },
    { name: "Consultório B", address: "Rua B, 2 - Barueri - SP" },
  ],
};

describe("validateContact", () => {
  it("aceita dados válidos", () => {
    expect(validateContact(valid)).toEqual({});
    expect(validateContact({ ...valid, mapEmbedUrl: MAP })).toEqual({});
    expect(validateContact({ ...valid, offices: [] })).toEqual({});
  });

  it("recusa números fora do padrão", () => {
    expect(validateContact({ ...valid, whatsapp: "11933749848" }).whatsapp).toBeDefined();
    expect(validateContact({ ...valid, phone: "abc" }).phone).toBeDefined();
  });

  it("exige a mensagem do WhatsApp", () => {
    expect(validateContact({ ...valid, whatsappMessage: "  " }).whatsappMessage).toBeDefined();
  });

  it("só aceita mapa do Google My Maps", () => {
    expect(validateContact({ ...valid, mapEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18" }).mapEmbedUrl).toBeDefined();
    expect(validateContact({ ...valid, mapEmbedUrl: "https://evil.example/maps/d/embed?mid=1" }).mapEmbedUrl).toBeDefined();
    expect(validateContact({ ...valid, mapEmbedUrl: `${MAP}"><script>` }).mapEmbedUrl).toBeDefined();
  });

  it("valida cada consultório", () => {
    const e = validateContact({
      ...valid,
      offices: [{ name: " ", address: "x".repeat(201) }],
    });
    expect(e["offices.0.name"]).toBeDefined();
    expect(e["offices.0.address"]).toMatch(/200/);
  });

  it("aceita endereço com exatamente 200 caracteres", () => {
    expect(validateContact({ ...valid, offices: [{ name: "A", address: "x".repeat(200) }] })).toEqual({});
  });

  it("limita a quantidade de consultórios", () => {
    const offices = Array.from({ length: MAX_OFFICES + 1 }, (_, i) => ({ name: `C${i}`, address: `Rua ${i}` }));
    expect(validateContact({ ...valid, offices }).offices).toBeDefined();
  });
});

describe("isMyMapsEmbedUrl / extractEmbedSrc", () => {
  it("reconhece links do My Maps", () => {
    expect(isMyMapsEmbedUrl(MAP)).toBe(true);
    expect(isMyMapsEmbedUrl("https://www.google.com/maps/d/u/0/embed?mid=1abc")).toBe(true);
    expect(isMyMapsEmbedUrl("https://www.google.com/maps/d/embed?mid=1abc&ll=-23.5,-46.6&z=10")).toBe(true);
    expect(isMyMapsEmbedUrl(null)).toBe(false);
    expect(isMyMapsEmbedUrl("http://www.google.com/maps/d/embed?mid=1abc")).toBe(false);
  });

  it("extrai o link do código <iframe>", () => {
    const html = `<iframe src="https://www.google.com/maps/d/embed?mid=1AbC_dEf-123&amp;ehbc=2E312F" width="640" height="480"></iframe>`;
    expect(extractEmbedSrc(html)).toBe(MAP);
    expect(extractEmbedSrc(`  ${MAP}  `)).toBe(MAP);
  });
});

describe("parseContactInfo", () => {
  it("aceita o formato exato", () => {
    expect(parseContactInfo(valid)).toEqual(valid);
  });

  it("recusa o formato antigo (endereço único)", () => {
    expect(parseContactInfo({ ...omit(valid, "offices", "mapEmbedUrl"), address: "Rua A, 1" })).toBeNull();
  });

  it("recusa campos a mais, a menos ou com tipo errado", () => {
    expect(parseContactInfo({ ...valid, extra: "x" })).toBeNull();
    expect(parseContactInfo(omit(valid, "hours"))).toBeNull();
    expect(parseContactInfo({ ...valid, offices: "Rua A" })).toBeNull();
    expect(parseContactInfo({ ...valid, offices: [{ name: "A" }] })).toBeNull();
    expect(parseContactInfo({ ...valid, offices: [{ name: "A", address: "B", extra: 1 }] })).toBeNull();
    expect(parseContactInfo({ ...valid, whatsapp: 5511933749848 })).toBeNull();
    expect(parseContactInfo(null)).toBeNull();
    expect(parseContactInfo([])).toBeNull();
  });

  it("tem as chaves esperadas", () => {
    expect([...CONTACT_KEYS].sort()).toEqual(Object.keys(valid).sort());
  });
});

describe("formulário", () => {
  it("ida e volta preserva os dados", () => {
    expect(formToContact(contactToForm(valid))).toEqual(valid);
  });

  it("limpa espaços, números e descarta consultórios vazios", () => {
    const form = contactToForm(valid);
    form.whatsapp = "+55 (11) 93374-9848";
    form.hours = "   ";
    form.mapEmbedUrl = `<iframe src="${MAP.replace("&", "&amp;")}"></iframe>`;
    form.offices = [
      { name: "  Consultório A ", address: " Rua A, 1 " },
      { name: "", address: "  " },
    ];
    const c = formToContact(form);
    expect(c.whatsapp).toBe("5511933749848");
    expect(c.hours).toBeNull();
    expect(c.mapEmbedUrl).toBe(MAP);
    expect(c.offices).toEqual([{ name: "Consultório A", address: "Rua A, 1" }]);
  });
});

describe("withRemoteContact", () => {
  it("usa o banco quando válido", () => {
    const remote = { ...valid, hours: "Sábados" };
    const raw = JSON.stringify({ contact_info: remote });
    expect(withRemoteContact(valid, raw).hours).toBe("Sábados");
  });

  it("mantém o código quando o banco é inválido ou está ausente", () => {
    expect(withRemoteContact(valid, JSON.stringify({ contact_info: { address: "x" } }))).toBe(valid);
    expect(withRemoteContact(valid, undefined)).toBe(valid);
    expect(withRemoteContact(valid, "não é json")).toBe(valid);
  });

  it("readSnapshot tolera lixo", () => {
    expect(readSnapshot("[1,2]")).toEqual({});
    expect(readSnapshot("{\"a\":1}")).toEqual({ a: 1 });
  });
});
