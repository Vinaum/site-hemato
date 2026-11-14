import { describe, expect, it } from "vitest";
import {
  getActiveNotice,
  isNoticeActive,
  parseNotice,
  todayInSaoPaulo,
  validateNotice,
  type Notice,
} from "./notice";

const base: Notice = { enabled: true, message: "Fechado para férias.", startsOn: "2026-12-20", endsOn: "2027-01-05" };

describe("isNoticeActive", () => {
  it.each<[string, Partial<Notice>, string, boolean]>([
    ["antes do início", {}, "2026-12-19", false],
    ["no dia do início", {}, "2026-12-20", true],
    ["no dia final (incluído)", {}, "2027-01-05", true],
    ["depois do fim", {}, "2027-01-06", false],
    ["desligado", { enabled: false }, "2026-12-25", false],
    ["sem datas", { startsOn: null, endsOn: null }, "2030-01-01", true],
  ])("%s", (_n, change, today, expected) => {
    expect(isNoticeActive({ ...base, ...change }, today)).toBe(expected);
  });
});

describe("validateNotice e parseNotice", () => {
  it("recusa data inexistente, fim antes do início e texto vazio quando ligado", () => {
    expect(validateNotice({ ...base, startsOn: "2026-02-30" }).startsOn).toBeTruthy();
    expect(validateNotice({ ...base, endsOn: "2026-12-01" }).endsOn).toBeTruthy();
    expect(validateNotice({ ...base, message: " " }).message).toBeTruthy();
    expect(validateNotice({ ...base, enabled: false, message: "" })).toEqual({});
  });

  it("parseNotice exige exatamente os quatro campos", () => {
    expect(parseNotice(base)).toEqual(base);
    expect(parseNotice({ ...base, extra: 1 })).toBeNull();
    expect(parseNotice({ enabled: true })).toBeNull();
  });
});

describe("todayInSaoPaulo e getActiveNotice", () => {
  it("usa o horário de Brasília (23h de 14/11 em SP ainda é dia 14)", () => {
    expect(todayInSaoPaulo(new Date("2026-11-15T02:00:00Z"))).toBe("2026-11-14");
  });

  it("lê o aviso do retrato do banco", () => {
    const raw = JSON.stringify({ notice: base });
    expect(getActiveNotice(raw, "2026-12-25")?.message).toBe(base.message);
    expect(getActiveNotice(raw, "2027-02-01")).toBeNull();
    expect(getActiveNotice("{}", "2026-12-25")).toBeNull();
  });
});
