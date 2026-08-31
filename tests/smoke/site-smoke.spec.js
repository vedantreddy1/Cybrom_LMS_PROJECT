// const { test, expect } = require("@playwright/test");
// const fs = require("fs");
// const path = require("path");

// test.setTimeout(10 * 60 * 1000);

// /*
// |--------------------------------------------------------------------------
// | Configuration
// |--------------------------------------------------------------------------
// */

// const BASE_URL = process.env.PRE_DEPLOY_URL || "http://localhost:3000";

// const IGNORE_CONSOLE = ["Download the React DevTools", "[HMR]", "favicon"];

// const IGNORE_REQUESTS = [
//   "_next/webpack-hmr",
//   "facebook.com",
//   "google.com",
//   "googleapis.com",
//   "googletagmanager.com",
// ];

// /*
// |--------------------------------------------------------------------------
// | Helpers
// |--------------------------------------------------------------------------
// */

// function shouldIgnoreConsole(message) {
//   return IGNORE_CONSOLE.some((text) => message.includes(text));
// }

// function shouldIgnoreRequest(url) {
//   return IGNORE_REQUESTS.some((text) => url.includes(text));
// }

// /*
// |--------------------------------------------------------------------------
// | Discover routes from Next.js app/
// |--------------------------------------------------------------------------
// */

// function discoverRoutes(directory, baseRoute = "") {
//   const routes = [];

//   if (!fs.existsSync(directory)) {
//     return routes;
//   }

//   const entries = fs.readdirSync(directory, {
//     withFileTypes: true,
//   });

//   for (const entry of entries) {
//     if (!entry.isDirectory()) {
//       continue;
//     }

//     const name = entry.name;

//     /*
//      * Ignore Next.js special directories
//      */

//     // if (name.startsWith("_") || name === "api" || name === "node_modules") {
//     //   continue;
//     // }
//     if (
//   name.startsWith("_") ||
//   name === "api" ||
//   name === "node_modules" ||
//   name === "admin"
// ) {
//   continue;
// }

//     /*
//      * Ignore route groups:
//      *
//      * (marketing)
//      * (auth)
//      * (dashboard)
//      */

//     const routeSegment = name.startsWith("(")
//       ? ""
//       : name.startsWith("[")
//         ? null
//         : name;

//     const nextDirectory = path.join(directory, name);

//     /*
//      * Dynamic routes like:
//      *
//      * [slug]
//      * [id]
//      * [...slug]
//      *
//      * cannot be tested without real parameters.
//      */

//     if (routeSegment === null) {
//       continue;
//     }

//     const nextRoute = routeSegment ? `${baseRoute}/${routeSegment}` : baseRoute;

//     /*
//      * Check whether this directory contains page.*
//      */

//     const files = fs.readdirSync(nextDirectory);

//     // const hasPage = files.some((file) => /^page\.(js|jsx|ts|tsx)$/.test(file));
//     const hasPage = files.some((file) => /^page\.(js|jsx|ts|tsx)$/.test(file));

//     if (hasPage) {
//       routes.push(nextRoute || "/");
//     }

//     /*
//      * Recursively scan children
//      */

//     routes.push(...discoverRoutes(nextDirectory, nextRoute));
//   }

//   /*
//    * Check page directly inside current directory
//    */

//   const files = fs.readdirSync(directory);

//   const hasPage = files.some((file) => /^page\.(js|jsx|ts|tsx)$/.test(file));

//   if (hasPage) {
//     routes.push(baseRoute || "/");
//   }

//   return routes;
// }

// /*
// |--------------------------------------------------------------------------
// | Build route list
// |--------------------------------------------------------------------------
// */

// const appDirectory = path.join(process.cwd(), "app");

// const discoveredRoutes = discoverRoutes(appDirectory);

// const routes = [...new Set(["/", ...discoveredRoutes])].sort();

// /*
// |--------------------------------------------------------------------------
// | Print discovered routes
// |--------------------------------------------------------------------------
// */

// console.log("\n==========================================");
// console.log("        NEXT.JS ROUTES DISCOVERED");
// console.log("==========================================");

// for (const route of routes) {
//   console.log(`  ${route}`);
// }

// console.log(`\nTotal routes discovered: ${routes.length}`);

// console.log("==========================================\n");

// /*
// |--------------------------------------------------------------------------
// | Test every discovered route
// |--------------------------------------------------------------------------
// */

// for (const route of routes) {
//   test(`scan ${route}`, async ({ page }) => {
//     const errors = [];
//     const failedRequests = [];

//     /*
//      * Browser runtime errors
//      */

//     page.on("pageerror", (error) => {
//       errors.push({
//         type: "runtime",
//         message: error.message,
//       });
//     });

//     /*
//      * Console errors
//      */

//     page.on("console", (message) => {
//       if (message.type() !== "error") {
//         return;
//       }

//       const text = message.text();

//       if (shouldIgnoreConsole(text)) {
//         return;
//       }

//       errors.push({
//         type: "console",
//         message: text,
//       });
//     });

//     /*
//      * Failed network requests
//      */

//     page.on("requestfailed", (request) => {
//       const url = request.url();

//       if (shouldIgnoreRequest(url)) {
//         return;
//       }

//       failedRequests.push({
//         url,
//         error: request.failure()?.errorText || "Unknown request failure",
//       });
//     });

//     console.log(`\n🔍 Checking: ${route}`);

//     /*
//      * Navigate
//      */

//     const response = await page.goto(route, {
//       waitUntil: "domcontentloaded",
//       timeout: 30_000,
//     });

//     /*
//      * Navigation response
//      */

//     expect(response, `No response received for ${route}`).not.toBeNull();

//     const status = response.status();

//     console.log(`   HTTP ${status}`);

//     expect(status, `${route} returned HTTP ${status}`).toBeLessThan(400);

//     /*
//      * Give Next.js / React time to finish hydration
//      */

//     await page.waitForTimeout(1000);

//     /*
//      * Check broken images
//      */

//    const brokenImages = await page.locator("img").evaluateAll((images) =>
//      images
//        .filter((img) => img.complete && img.naturalWidth === 0)
//        .map((img) => ({
//          src: img.currentSrc || img.src,
//          alt: img.alt,
//        })),
//    );

//     for (const image of brokenImages) {
//       errors.push({
//         type: "image",
//         message: `Broken image: ${image.src}`,
//       });
//     }

//     /*
//      * Report runtime / console / image errors
//      */

//     if (errors.length > 0) {
//       console.log("\n   ❌ ERRORS:");

//       for (const error of errors) {
//         console.log(`      [${error.type}] ${error.message}`);
//       }
//     }

//     /*
//      * Report failed requests
//      */

//     if (failedRequests.length > 0) {
//       console.log("\n   ❌ FAILED REQUESTS:");

//       for (const request of failedRequests) {
//         console.log(`      ${request.url}`);

//         console.log(`      → ${request.error}`);
//       }
//     }

//     /*
//      * Fail the test if problems exist
//      */

//     expect(
//       errors,
//       `${route} produced ${errors.length} browser/runtime errors`,
//     ).toHaveLength(0);

//     expect(
//       failedRequests,
//       `${route} produced ${failedRequests.length} failed requests`,
//     ).toHaveLength(0);

//     console.log(`   ✅ ${route}`);
//   });
// }

const { test, expect } = require("@playwright/test");
const fs = require("fs");
const path = require("path");

test.setTimeout(10 * 60 * 1000);

/*
|--------------------------------------------------------------------------
| Configuration
|--------------------------------------------------------------------------
*/

const BASE_URL = process.env.PRE_DEPLOY_URL || "http://localhost:3000";

const IGNORE_CONSOLE = ["Download the React DevTools", "[HMR]", "favicon"];

const IGNORE_REQUESTS = [
  "_next/webpack-hmr",
  "facebook.com",
  "google.com",
  "googleapis.com",
  "googletagmanager.com",
];

/*
|--------------------------------------------------------------------------
| Helpers
|--------------------------------------------------------------------------
*/

function shouldIgnoreConsole(message) {
  return IGNORE_CONSOLE.some((text) => message.includes(text));
}

function shouldIgnoreRequest(url) {
  return IGNORE_REQUESTS.some((text) => url.includes(text));
}

/**
 * Next.js can legitimately abort React Server Component requests
 * during navigation/prefetching.
 *
 * We ignore ONLY:
 *   net::ERR_ABORTED
 *   + request contains _rsc=
 *
 * We do NOT ignore arbitrary aborted requests.
 */
function shouldIgnoreFailedRequest(request) {
  const url = request.url();
  const failure = request.failure()?.errorText || "";

  if (failure === "net::ERR_ABORTED" && url.includes("_rsc=")) {
    return true;
  }

  return shouldIgnoreRequest(url);
}

/*
|--------------------------------------------------------------------------
| Discover routes from Next.js app/
|--------------------------------------------------------------------------
*/

function discoverRoutes(directory, baseRoute = "") {
  const routes = [];

  if (!fs.existsSync(directory)) {
    return routes;
  }

  const entries = fs.readdirSync(directory, {
    withFileTypes: true,
  });

  for (const entry of entries) {
    if (!entry.isDirectory()) {
      continue;
    }

    const name = entry.name;

    /*
     * Ignore Next.js special directories
     */

    if (
      name.startsWith("_") ||
      name === "api" ||
      name === "node_modules" ||
      name === "admin"
    ) {
      continue;
    }

    /*
     * Ignore route groups:
     *
     * (marketing)
     * (auth)
     * (dashboard)
     */

    const routeSegment = name.startsWith("(")
      ? ""
      : name.startsWith("[")
        ? null
        : name;

    const nextDirectory = path.join(directory, name);

    /*
     * Dynamic routes such as:
     *
     * [slug]
     * [id]
     * [...slug]
     *
     * cannot be tested without real parameters.
     */

    if (routeSegment === null) {
      continue;
    }

    const nextRoute = routeSegment ? `${baseRoute}/${routeSegment}` : baseRoute;

    /*
     * Check whether this directory contains page.tsx/jsx/js/ts.
     */

    const files = fs.readdirSync(nextDirectory);

    const hasPage = files.some((file) => /^page\.(js|jsx|ts|tsx)$/.test(file));

    if (hasPage) {
      routes.push(nextRoute || "/");
    }

    /*
     * Recursively scan children.
     */

    routes.push(...discoverRoutes(nextDirectory, nextRoute));
  }

  /*
   * Check page directly inside current directory.
   */

  const files = fs.readdirSync(directory);

  const hasPage = files.some((file) => /^page\.(js|jsx|ts|tsx)$/.test(file));

  if (hasPage) {
    routes.push(baseRoute || "/");
  }

  return routes;
}

/*
|--------------------------------------------------------------------------
| Build route list
|--------------------------------------------------------------------------
*/

const appDirectory = path.join(process.cwd(), "app");

const discoveredRoutes = discoverRoutes(appDirectory);

const routes = [...new Set(["/", ...discoveredRoutes])].sort();

/*
|--------------------------------------------------------------------------
| Print discovered routes
|--------------------------------------------------------------------------
*/

console.log("\n==========================================");
console.log("        NEXT.JS ROUTES DISCOVERED");
console.log("==========================================");

for (const route of routes) {
  console.log(`  ${route}`);
}

console.log(`\nTotal routes discovered: ${routes.length}`);

console.log("==========================================\n");

/*
|--------------------------------------------------------------------------
| Test every discovered route
|--------------------------------------------------------------------------
*/

for (const route of routes) {
  test(`scan ${route}`, async ({ page }) => {
    const errors = [];
    const failedRequests = [];

    /*
     * Browser runtime errors
     */

    page.on("pageerror", (error) => {
      errors.push({
        type: "runtime",
        message: error.message,
      });
    });

    /*
     * Console errors
     */

    page.on("console", (message) => {
      if (message.type() !== "error") {
        return;
      }

      const text = message.text();

      if (shouldIgnoreConsole(text)) {
        return;
      }

      errors.push({
        type: "console",
        message: text,
      });
    });

    /*
     * Report genuine HTTP 404 resources.
     *
     * We don't fail here directly.
     * We log the exact resource so we can fix the real problem.
     */

    page.on("response", (response) => {
      if (response.status() === 404) {
        console.log(`\n⚠️ 404 RESOURCE: ${response.url()}`);
      }
    });

    /*
     * Failed network requests
     */

    page.on("requestfailed", (request) => {
      const url = request.url();

      if (shouldIgnoreFailedRequest(request)) {
        return;
      }

      failedRequests.push({
        url,
        error: request.failure()?.errorText || "Unknown request failure",
      });
    });

    console.log(`\n🔍 Checking: ${route}`);

    /*
     * Navigate
     */

    const response = await page.goto(route, {
      waitUntil: "domcontentloaded",
      timeout: 30_000,
    });

    /*
     * Navigation response
     */

    expect(response, `No response received for ${route}`).not.toBeNull();

    const status = response.status();

    console.log(`   HTTP ${status}`);

    expect(status, `${route} returned HTTP ${status}`).toBeLessThan(400);

    /*
     * Give Next.js / React time to finish hydration.
     */

    await page.waitForTimeout(1000);

    /*
     * Check broken images.
     *
     * Only consider an image broken when:
     *
     * - browser finished loading it
     * - naturalWidth is 0
     *
     * This avoids falsely treating still-loading images
     * as broken.
     */

    const brokenImages = await page.locator("img").evaluateAll((images) =>
      images
        .filter((img) => img.complete && img.naturalWidth === 0)
        .map((img) => ({
          src: img.currentSrc || img.src,
          alt: img.alt,
        })),
    );

    for (const image of brokenImages) {
      errors.push({
        type: "image",
        message: `Broken image: ${image.src}`,
      });
    }

    /*
     * Report runtime / console / image errors
     */

    if (errors.length > 0) {
      console.log("\n   ❌ ERRORS:");

      for (const error of errors) {
        console.log(`      [${error.type}] ${error.message}`);
      }
    }

    /*
     * Report failed requests
     */

    if (failedRequests.length > 0) {
      console.log("\n   ❌ FAILED REQUESTS:");

      for (const request of failedRequests) {
        console.log(`      ${request.url}`);
        console.log(`      → ${request.error}`);
      }
    }

    /*
     * Fail the test if browser/runtime/image problems exist.
     */

    expect(
      errors,
      `${route} produced ${errors.length} browser/runtime errors`,
    ).toHaveLength(0);

    /*
     * Fail on genuine failed network requests.
     *
     * Next.js RSC ERR_ABORTED requests were already
     * filtered above.
     */

    expect(
      failedRequests,
      `${route} produced ${failedRequests.length} failed requests`,
    ).toHaveLength(0);

    console.log(`   ✅ ${route}`);
  });
}