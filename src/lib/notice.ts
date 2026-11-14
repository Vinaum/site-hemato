import { readSnapshot } from "@/lib/content";

/** Aviso temporário. Datas no formato AAAA-MM-DD; a data final está incluída. */
export type Notice = {
  enabled: boolean;
  message: string;
  startsOn: string | null;
  endsOn: string | null;
};

export type NoticeErrors = Partial<Record<keyof Notice, string>>;

export const EMPTY_NOTICE: Notice = { enabled: false, message: "", startsOn: null, endsOn: null };
export const NOTICE_MAX = 280;

const KEYS: (keyof Notice)[] = ["enabled", "message", "startsOn", "endsOn"];

function isValidDate(s: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(s)) return false;
  const d = new Date(`${s}T00:00:00Z`);
  return !Number.isNaN(d.getTime()) && d.toISOString().slice(0, 10) === s;
}

export function validateNotice(n: Notice): NoticeErrors {
  const errors: NoticeErrors = {};
  if (n.message.length > NOTICE_MAX) errors.message = `Use no máximo ${NOTICE_MAX} caracteres.`;
  else if (n.enabled && n.message.trim() === "") errors.message = "Escreva o texto do aviso.";
  if (n.startsOn !== null && !isValidDate(n.startsOn)) errors.startsOn = "Data inválida.";
  if (n.endsOn !== null && !isValidDate(n.endsOn)) errors.endsOn = "Data inválida.";
  if (!errors.startsOn && !errors.endsOn && n.startsOn && n.endsOn && n.endsOn < n.startsOn) {
    errors.endsOn = "A data final não pode ser anterior à inicial.";
  }
  return errors;
}

export function parseNotice(value: unknown): Notice | null {
  if (!value || typeof value !== "object" || Array.isArray(value)) return null;
  const o = value as Record<string, unknown>;
  const keys = Object.keys(o);
  if (keys.length !== KEYS.length || !KEYS.every((k) => keys.includes(k))) return null;
  if (typeof o.enabled !== "boolean" || typeof o.message !== "string") return null;
  if (!(o.startsOn === null || typeof o.startsOn === "string")) return null;
  if (!(o.endsOn === null || typeof o.endsOn === "string")) return null;
  const n = o as Notice;
  return Object.keys(validateNotice(n)).length === 0 ? n : null;
}

/** Data de hoje (AAAA-MM-DD) no horário de Brasília. */
export function todayInSaoPaulo(now: Date = new Date()): string {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "America/Sao_Paulo",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(now);
}

export function isNoticeActive(n: Notice, today: string): boolean {
  if (!n.enabled || n.message.trim() === "") return false;
  if (n.startsOn && today < n.startsOn) return false;
  if (n.endsOn && today > n.endsOn) return false;
  return true;
}

/** Aviso a exibir nesta publicação, ou null. */
export function getActiveNotice(
  raw: string | undefined = process.env.CONTENT_SNAPSHOT,
  today: string = todayInSaoPaulo(),
): Notice | null {
  const n = parseNotice(readSnapshot(raw).notice);
  return n && isNoticeActive(n, today) ? n : null;
}

/** "2026-12-20" -> "20/12/2026" */
export function formatDateBr(iso: string): string {
  return iso.split("-").reverse().join("/");
}
