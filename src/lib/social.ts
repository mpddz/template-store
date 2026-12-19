const SOCIAL_BASE = {
  instagram: "https://instagram.com/",
  tiktok: "https://tiktok.com/@",
  facebook: "https://facebook.com/",
  youtube: "https://youtube.com/@",
} as const;

export type SocialNetwork = keyof typeof SOCIAL_BASE;

/**
 * Accepts a bare username ("@store") or a full URL ("https://...").
 * Usernames are expanded to the network profile URL.
 */
export function socialUrl(
  network: SocialNetwork,
  value?: string | null,
): string | null {
  const raw = value?.trim();
  if (!raw) return null;
  if (/^https?:\/\//i.test(raw)) return raw;
  return SOCIAL_BASE[network] + raw.replace(/^@/, "");
}
