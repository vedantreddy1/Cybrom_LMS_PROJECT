/** Cloudinary upload_stream returns this shape when JSON-serialized by NextResponse.json */
export function getUploadedAssetUrl(payload: unknown): string | null {
  if (payload == null || typeof payload !== "object") return null;
  const o = payload as Record<string, unknown>;
  const secure = o.secure_url;
  const plain = o.url;
  if (typeof secure === "string" && secure.trim().length > 0) return secure.trim();
  if (typeof plain === "string" && plain.trim().length > 0) return plain.trim();
  return null;
}
