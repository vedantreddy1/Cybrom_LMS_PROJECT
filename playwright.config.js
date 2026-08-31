// // // // const { defineConfig } = require("@playwright/test");

// // // // module.exports = defineConfig({
// // // //   testDir: "./tests/smoke",

// // // //   timeout: 60_000,

// // // //   workers: 1,

// // // //   reporter: "list",

// // // //   use: {
// // // //     baseURL: process.env.PRE_DEPLOY_URL || "http://localhost:3000",

// // // //     browserName: "chromium",

// // // //     headless: true,

// // // //     ignoreHTTPSErrors: true,

// // // //     screenshot: "only-on-failure",

// // // //     trace: "retain-on-failure",
// // // //   },
// // // // });
// // // const { defineConfig } = require("@playwright/test");

// // // module.exports = defineConfig({
// // //   testDir: "./tests/smoke",

// // //   timeout: 60_000,

// // //   workers: 1,

// // //   reporter: "list",

// // //   use: {
// // //     baseURL: "http://127.0.0.1:3000",

// // //     browserName: "chromium",

// // //     headless: true,

// // //     ignoreHTTPSErrors: true,

// // //     screenshot: "only-on-failure",

// // //     trace: "retain-on-failure",
// // //   },
// // // });
// // const { test, expect } = require("@playwright/test");

// // test.setTimeout(60_000);

// // const routes = [
// //   "/",

// //   // Add your known routes here initially.
// //   // We will automate route discovery after this works.
// // ];

// // for (const route of routes) {
// //   test(`scan ${route}`, async ({ page }) => {
// //     const errors = [];
// //     const failedRequests = [];

// //     page.on("pageerror", (error) => {
// //       errors.push({
// //         type: "runtime",
// //         message: error.message,
// //       });
// //     });

// //     page.on("console", (message) => {
// //       if (message.type() === "error") {
// //         const text = message.text();

// //         // Ignore known third-party/CSP noise for now.
// //         if (
// //           !text.includes("Content Security Policy") &&
// //           !text.includes("facebook") &&
// //           !text.includes("google")
// //         ) {
// //           errors.push({
// //             type: "console",
// //             message: text,
// //           });
// //         }
// //       }
// //     });

// //     page.on("requestfailed", (request) => {
// //       const url = request.url();

// //       // Ignore external third-party resources.
// //       if (
// //         url.includes("facebook.com") ||
// //         url.includes("google.com") ||
// //         url.includes("googleapis.com") ||
// //         url.includes("googletagmanager.com") ||
// //         url.includes("cloudinary.com")
// //       ) {
// //         return;
// //       }

// //       failedRequests.push({
// //         url,
// //         error: request.failure()?.errorText || "Unknown",
// //       });
// //     });

// //     console.log(`\n🔍 Checking: ${route}`);

// //     const response = await page.goto(route, {
// //       waitUntil: "domcontentloaded",
// //       timeout: 30_000,
// //     });

// //     expect(response, `No response received for ${route}`).not.toBeNull();

// //     const status = response.status();

// //     console.log(`   HTTP ${status}`);

// //     expect(status, `${route} returned HTTP ${status}`).toBeLessThan(400);

// //     // Give React/Next.js a moment to finish rendering.
// //     await page.waitForTimeout(1500);

// //     // Check runtime errors.
// //     expect(
// //       errors,
// //       `${route} produced runtime/console errors:\n${errors
// //         .map((e) => `[${e.type}] ${e.message}`)
// //         .join("\n")}`,
// //     ).toHaveLength(0);

// //     // Check failed requests.
// //     expect(
// //       failedRequests,
// //       `${route} produced failed requests:\n${failedRequests
// //         .map((r) => `${r.url} → ${r.error}`)
// //         .join("\n")}`,
// //     ).toHaveLength(0);

// //     console.log(`   ✅ ${route}`);
// //   });
// // }

// const { defineConfig } = require("@playwright/test");

// module.exports = defineConfig({
//   testDir: "./tests/smoke",

//   timeout: 10 * 60 * 1000,

//   workers: 1,

//   reporter: "list",

//   use: {
//     baseURL: process.env.PRE_DEPLOY_URL || "http://localhost:3000",

//     browserName: "chromium",

//     headless: true,

//     ignoreHTTPSErrors: true,

//     screenshot: "only-on-failure",

//     trace: "retain-on-failure",
//   },
// });

const { defineConfig } = require("@playwright/test");

module.exports = defineConfig({
  testDir: "./tests/smoke",

  timeout: 10 * 60 * 1000,

  workers: 1,

  reporter: "list",

  use: {
    baseURL: process.env.PRE_DEPLOY_URL || "http://localhost:3000",

    browserName: "chromium",

    headless: true,

    ignoreHTTPSErrors: true,

    screenshot: "only-on-failure",

    trace: "retain-on-failure",
  },

  webServer: {
    command: "npm run dev",
    url: "http://localhost:3000",
    reuseExistingServer: true,
    timeout: 120 * 1000,
  },
});