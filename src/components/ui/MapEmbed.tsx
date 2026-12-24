import { contact } from "@/content/site";
import { isMyMapsEmbedUrl } from "@/lib/content";

type Props = { size?: "small" | "large"; className?: string };

/** Mapa único do Google My Maps, com um pin por consultório. */
export default function MapEmbed({ size = "large", className = "" }: Props) {
  if (!isMyMapsEmbedUrl(contact.mapEmbedUrl)) return null;
  const height = size === "small" ? "h-48" : "h-80 md:h-[28rem]";
  return (
    <div data-testid={`map-${size}`} className={`overflow-hidden rounded-2xl border border-line bg-surface shadow-card ${className}`}>
      <iframe
        src={contact.mapEmbedUrl}
        title="Mapa com a localização dos consultórios"
        className={`block w-full ${height}`}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        allowFullScreen
      />
    </div>
  );
}
