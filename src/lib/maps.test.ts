import { describe, expect, it } from "vitest";
import { directionsUrl } from "./maps";

describe("directionsUrl", () => {
  it("gera o link do Google Maps com o endereço codificado", () => {
    const url = directionsUrl(" R. dos Marianos, 443 - Centro, Osasco - SP, 06016-050 ");
    expect(url.startsWith("https://www.google.com/maps/search/?api=1&query=")).toBe(true);
    expect(decodeURIComponent(url.split("query=")[1])).toBe("R. dos Marianos, 443 - Centro, Osasco - SP, 06016-050");
  });

  it("codifica caracteres especiais", () => {
    expect(directionsUrl("Av. Paulista, 2064 - 21º andar")).not.toMatch(/[ º]/);
  });
});
