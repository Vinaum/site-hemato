import { describe, expect, it } from "vitest";
import { about, honors, institutions, practiceAreas } from "./pages";

describe("vínculos institucionais", () => {
  it("têm nome, sigla e link https", () => {
    for (const inst of institutions) {
      expect(inst.name.trim(), inst.url).not.toBe("");
      expect(inst.short.trim(), inst.url).not.toBe("");
      expect(inst.url).toMatch(/^https:\/\/[^\s]+$/);
      expect(inst.name).not.toContain("PREENCHER");
    }
  });

  it("não se repetem", () => {
    const urls = institutions.map((i) => i.url);
    expect(new Set(urls).size).toBe(urls.length);
  });
});

describe("áreas de atuação", () => {
  it("são seis, cada uma com título, descrição e ícone próprio", () => {
    expect(practiceAreas).toHaveLength(6);
    for (const area of practiceAreas) {
      expect(area.title.trim()).not.toBe("");
      expect(area.description.trim(), area.title).not.toBe("");
    }
    expect(new Set(practiceAreas.map((a) => a.icon)).size).toBe(practiceAreas.length);
  });

  it("não se repetem", () => {
    const titles = practiceAreas.map((a) => a.title);
    expect(new Set(titles).size).toBe(titles.length);
  });

  it("não lista Hemoterapia nem Clínica Médica como área", () => {
    const text = practiceAreas.flatMap((a) => [a.title, a.description]).join(" ");
    expect(text).not.toMatch(/Hemoterapia|Clínica Médica/);
  });
});

describe("formação", () => {
  it("cada item tem título e instituição; ano, quando houver, com 4 dígitos", () => {
    for (const t of about.training) {
      expect(t.title.trim()).not.toBe("");
      expect(t.institution.trim()).not.toBe("");
      if (t.year !== undefined) expect(t.year).toMatch(/^\d{4}$/);
    }
  });
});

describe("homenagens", () => {
  it("cada foto tem duas larguras, texto alternativo e legenda", () => {
    for (const h of honors) {
      expect(h.base).toMatch(/^\/images\/homenagens\/[a-z0-9-]+$/);
      expect(h.widths.length).toBeGreaterThan(0);
      expect(h.alt.trim()).not.toBe("");
      expect(h.title.trim()).not.toBe("");
      expect(h.caption.trim()).not.toBe("");
      expect(h.width).toBeGreaterThan(0);
      expect(h.height).toBeGreaterThan(0);
    }
  });
});
