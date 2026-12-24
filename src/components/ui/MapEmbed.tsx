import { contact } from "@/content/site";
import { isMyMapsEmbedUrl } from "@/lib/content";

type Props = { size?: "small" | "large"; className?: string };

/**
 * Altura, em pixels, da barra de título do Google My Maps (nome do mapa e conta
 * de quem o criou). O mapa é deslocado para cima e essa faixa fica escondida.
 */
const HEADER_PX = 60;

/** Mapa único do Google My Maps, com um pin por consultório. */
export default function MapEmbed({ size = "large", className = "" }: Props) {
  if (!isMyMapsEmbedUrl(contact.mapEmbedUrl)) return null;
  const height = size === "small" ? "h-48" : "h-80 md:h-[28rem]";
  return (
    <div
      data-testid={`map-${size}`}
      className={`overflow-hidden rounded-2xl border border-line bg-surface shadow-card ${height} ${className}`}
    >
      <iframe
        src={contact.mapEmbedUrl}
        title="Mapa com a localização dos consultórios"
        className="block w-full"
        style={{ marginTop: -HEADER_PX, height: `calc(100% + ${HEADER_PX}px)` }}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        allowFullScreen
      />
    </div>
  );
}
