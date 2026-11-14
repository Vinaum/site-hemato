import Container from "@/components/ui/Container";
import { getActiveNotice } from "@/lib/notice";

/** Faixa de aviso abaixo do menu. Conferida a cada publicação. */
export default function NoticeBanner() {
  const notice = getActiveNotice();
  if (!notice) return null;

  return (
    <aside aria-label="Aviso" data-testid="notice-banner" className="border-b border-bronze/30 bg-bronze-light text-primary-dark">
      <Container className="flex items-start gap-3 py-3">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor"
          strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="mt-1 shrink-0">
          <circle cx="12" cy="12" r="10" />
          <path d="M12 8v5M12 16h.01" />
        </svg>
        <p className="whitespace-pre-line font-medium">{notice.message}</p>
      </Container>
    </aside>
  );
}
