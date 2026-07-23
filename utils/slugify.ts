export function slugify(str: string): string {
  return str
    .toLowerCase()
    .replace(/[^a-z0-9 -]/g, '') // Remove invalid chars
    .replace(/\s+/g, '-')        // Collapse whitespace and replace by -
    .replace(/-+/g, '-');        // Collapse dashes
}
