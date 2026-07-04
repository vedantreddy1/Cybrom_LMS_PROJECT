export const runtime = "nodejs";
export const dynamic = "force-static";

export async function GET() {
  const baseUrl =
    process.env.NODE_ENV === "development"
      ? "https://cybrom.com"
      : "https://cybrom.com";

  const rules = `User-agent: *
Allow: /
Disallow: /admin
Disallow: /api
Disallow: /authentication
Disallow: /cgi-bin
Disallow: /tag/
Disallow: /program/
Disallow: /job/
Disallow: /support/

User-agent: Googlebot
Allow: /special

Sitemap: ${baseUrl}/sitemap.xml
`;

  return new Response(rules, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
    },
  });
}
