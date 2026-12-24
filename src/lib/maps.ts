import { contact } from "@/content/site";
import { isMyMapsEmbedUrl } from "@/lib/content";

/** Link "Como chegar" do Google Maps para um endereço (não precisa de chave). */
export function directionsUrl(address: string): string {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address.trim())}`;
}

/** O mapa só aparece com um link válido do Google My Maps. */
export const mapReady = isMyMapsEmbedUrl(contact.mapEmbedUrl);
