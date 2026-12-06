import { showPlaceholders } from "@/content/site";

/** Shows what is still needed from the client in dev/preview; a calm "coming soon" in production. */
export function Placeholder({ need, soon }: { need: string; soon: string }) {
  return showPlaceholders() ? <span className="ph">needed: {need}</span> : <span className="soon">{soon}</span>;
}
