function normalizeEnvUrl(value?: string) {
  const trimmed = value?.trim();
  if (!trimmed || trimmed === "undefined" || trimmed === "null") {
    return undefined;
  }
  return trimmed;
}

export const baseUrl =
  normalizeEnvUrl(process.env.NEXT_PUBLIC_BASE_URL) ??
  normalizeEnvUrl(process.env.NEXT_PUBLIC_SITE_URL) ??
  // normalizeEnvUrl(process.env.NEXT_PUBLIC_LOCALHOST) ??
  normalizeEnvUrl(process.env.NEXT_PUBLIC_URL) 
  // ??"http://localhost:3000";

export function apiUrl(path: string) {
  return new URL(path, baseUrl).toString();
}