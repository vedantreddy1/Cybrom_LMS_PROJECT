// const { execSync, spawn } = require("child_process");

// function run(command, name) {
//   console.log("\n");
//   console.log("==========================================");
//   console.log(`🔍 ${name}`);
//   console.log("==========================================\n");

//   try {
//     execSync(command, {
//       stdio: "inherit",
//       shell: true,
//     });

//     console.log(`\n✅ ${name} PASSED`);

//     return true;
//   } catch (error) {
//     console.log(`\n❌ ${name} FAILED`);

//     return false;
//   }
// }

// function startProductionServer() {
//   console.log("\n🚀 Starting production server...\n");

//   const isWindows = process.platform === "win32";

//   const command = isWindows ? "npm.cmd" : "npm";

//   const server = spawn(command, ["run", "start"], {
//     stdio: "inherit",
//     shell: true,
//     env: {
//       ...process.env,
//       PORT: "3000",
//     },
//   });

//   return server;
// }

// async function waitForServer(url, retries = 30) {
//   for (let i = 0; i < retries; i++) {
//     try {
//       const response = await fetch(url);

//       if (response.ok || response.status < 500) {
//         return true;
//       }
//     } catch {
//       // Server is not ready yet.
//     }

//     await new Promise((resolve) => setTimeout(resolve, 1000));
//   }

//   return false;
// }

// async function main() {
//   console.log("\n");
//   console.log("==========================================");
//   console.log("       🚀 CYBROM PRE-DEPLOY CHECK");
//   console.log("==========================================");

//   // ----------------------------------------
//   // 1. ESLint
//   // ----------------------------------------

//   if (!run("npm run lint", "ESLint")) {
//     process.exit(1);
//   }

//   // ----------------------------------------
//   // 2. TypeScript
//   // ----------------------------------------

//   if (!run("npx tsc --noEmit", "TypeScript")) {
//     process.exit(1);
//   }

//   // ----------------------------------------
//   // 3. Production Build
//   // ----------------------------------------

//   if (!run("npm run build", "Next.js Production Build")) {
//     process.exit(1);
//   }

//   // ----------------------------------------
//   // 4. Start production server
//   // ----------------------------------------

//   const server = startProductionServer();

//   const ready = await waitForServer("http://localhost:3000");

//   if (!ready) {
//     console.log("\n❌ Production server failed to start.\n");

//     server.kill();

//     process.exit(1);
//   }

//   console.log("\n✅ Production server is running.\n");

//   // ----------------------------------------
//   // 5. Browser scan
//   // ----------------------------------------

//   const browserPassed = run("npx playwright test", "Browser / Runtime Scan");

//   // ----------------------------------------
//   // 6. Stop server
//   // ----------------------------------------

//   try {
//     server.kill();
//   } catch {}

//   // ----------------------------------------
//   // Final result
//   // ----------------------------------------

//   console.log("\n");
//   console.log("==========================================");

//   if (!browserPassed) {
//     console.log("❌ PRE-DEPLOY CHECK FAILED");
//     console.log("🛑 DO NOT PUSH TO PRODUCTION");
//     console.log("==========================================\n");

//     process.exit(1);
//   }

//   console.log("✅ ALL PRE-DEPLOY CHECKS PASSED");
//   console.log("🚀 PROJECT IS READY TO PUSH");
//   console.log("==========================================\n");

//   process.exit(0);
// }

// main();

const { execSync, spawn } = require("child_process");

const PORT = process.env.PORT || "3000";
const BASE_URL = process.env.PRE_DEPLOY_URL || `http://localhost:${PORT}`;

let server = null;

function run(command, name) {
  console.log("\n");
  console.log("==========================================");
  console.log(`🔍 ${name}`);
  console.log("==========================================\n");

  try {
    execSync(command, {
      stdio: "inherit",
      shell: true,
    });

    console.log(`\n✅ ${name} PASSED`);
    return true;
  } catch {
    console.log(`\n❌ ${name} FAILED`);
    return false;
  }
}

// function startProductionServer() {
//   console.log("\n🚀 Starting production server...\n");

//   const npmCommand = process.platform === "win32" ? "npm.cmd" : "npm";

//   server = spawn(npmCommand, ["run", "start"], {
//     stdio: "inherit",
//     shell: false,
//     env: {
//       ...process.env,
//       PORT,
//     },
//   });

//   server.on("error", (error) => {
//     console.error("\n❌ Failed to start production server:");
//     console.error(error);
//   });

//   return server;
// }
function startProductionServer() {
  console.log("\n🚀 Starting production server...\n");

  const npmCommand = process.platform === "win32" ? "npm.cmd" : "npm";

  server = spawn(npmCommand, ["run", "start"], {
    stdio: "inherit",
    shell: true,
    env: {
      ...process.env,
      PORT,
    },
  });

  server.on("error", (error) => {
    console.error("\n❌ Failed to start production server:");
    console.error(error);
  });

  return server;
}
async function waitForServer(url, retries = 60) {
  console.log(`⏳ Waiting for server: ${url}`);

  for (let attempt = 1; attempt <= retries; attempt++) {
    try {
      const response = await fetch(url);

      if (response.status < 500) {
        console.log(`✅ Server responded with HTTP ${response.status}`);
        return true;
      }
    } catch {
      // Server is still starting.
    }

    process.stdout.write(".");
    await new Promise((resolve) => setTimeout(resolve, 1000));
  }

  console.log("\n");
  return false;
}

function stopProductionServer() {
  if (!server) {
    return;
  }

  console.log("\n🛑 Stopping production server...");

  try {
    if (process.platform === "win32") {
      execSync(`taskkill /pid ${server.pid} /T /F`, {
        stdio: "ignore",
        shell: true,
      });
    } else {
      server.kill("SIGTERM");
    }
  } catch {
    // Process may already have exited.
  }

  server = null;
}

async function main() {
  console.log("\n");
  console.log("==========================================");
  console.log("       🚀 CYBROM PRE-DEPLOY CHECK");
  console.log("==========================================");

  // ----------------------------------------
  // 1. ESLint
  // ----------------------------------------

  if (!run("npm run lint", "ESLint")) {
    process.exitCode = 1;
    return;
  }

  // ----------------------------------------
  // 2. TypeScript
  // ----------------------------------------

  if (!run("npx tsc --noEmit", "TypeScript")) {
    process.exitCode = 1;
    return;
  }

  // ----------------------------------------
  // 3. Production Build
  // ----------------------------------------

  if (!run("npm run build", "Next.js Production Build")) {
    process.exitCode = 1;
    return;
  }

  // ----------------------------------------
  // 4. Start production server
  // ----------------------------------------

  startProductionServer();

  const ready = await waitForServer(BASE_URL);

  if (!ready) {
    console.log("\n❌ Production server failed to start.");
    process.exitCode = 1;
    return;
  }

  console.log("\n✅ Production server is running.\n");

  // ----------------------------------------
  // 5. Browser / Runtime Scan
  // ----------------------------------------

  const browserPassed = run("npx playwright test", "Browser / Runtime Scan");

  // ----------------------------------------
  // 6. Final result
  // ----------------------------------------

  if (!browserPassed) {
    console.log("\n");
    console.log("==========================================");
    console.log("❌ PRE-DEPLOY CHECK FAILED");
    console.log("🛑 DO NOT PUSH TO PRODUCTION");
    console.log("==========================================\n");

    process.exitCode = 1;
    return;
  }

  console.log("\n");
  console.log("==========================================");
  console.log("✅ ALL PRE-DEPLOY CHECKS PASSED");
  console.log("🚀 PROJECT IS READY TO PUSH");
  console.log("==========================================\n");

  process.exitCode = 0;
}

main()
  .catch((error) => {
    console.error("\n❌ Unexpected pre-deploy error:");
    console.error(error);
    process.exitCode = 1;
  })
  .finally(() => {
    stopProductionServer();
  });