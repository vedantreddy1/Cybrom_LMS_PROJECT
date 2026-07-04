/** Fetch JSON without throwing — safe for `next build` when the app server is not running */
export async function safeFetchJson<T>(
  url: string,
  fallback: T,
  init?: RequestInit
): Promise<T> {
  try {
    const res = await fetch(url, init);
    if (!res.ok) return fallback;
    return (await res.json()) as T;
  } catch {
    return fallback;
  }
}
