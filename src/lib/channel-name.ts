// Names shown to TVs and in the admin guide. The provider name stays unchanged for matching.
import { channelCountry, splitPrefix } from "./epg/match";

export function cleanChannelName(name: string): string {
  const original = name.trim();
  const { prefix, rest } = splitPrefix(original);
  let shown = prefix && channelCountry({ name: original, categoryName: null }) ? rest.trim() : original;
  // Keep picture-quality and regional variants distinct when a provider offers several versions.
  shown = shown.replace(/\s*\[(?:BK|BACKUP)\]$/i, " Backup").trim();
  return shown || original;
}
