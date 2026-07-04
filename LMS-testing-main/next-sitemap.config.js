/** @type {import('next-sitemap').IConfig} */
module.exports = {
  siteUrl: "https://cybrom.com",
  generateRobotsTxt: true,
  sourceDir: ".next16",
  exclude: [
    "/admin/*",
    "/api/*",
    "/authentication/*",
    "/404",
    "/500",
  ],
  robotsTxtOptions: {
    policies: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/admin", "/api", "/authentication"],
      },
    ],
  },
};
