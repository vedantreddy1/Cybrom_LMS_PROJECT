const { execSync, spawn } = require("child_process");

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
  } catch (error) {
    console.log(`\n❌ ${name} FAILED`);

    return false;
  }
}

function startProductionServer() {
  console.log("\n🚀 Starting production server...\n");

  const isWindows = process.platform === "win32";

  const command = isWindows ? "npm.cmd" : "npm";

  const server = spawn(command, ["run", "start"], {
    stdio: "inherit",
    shell: true,
    env: {
      ...process.env,
      PORT: "3000",
    },
  });

  return server;
}

async function waitForServer(url, retries = 30) {
  for (let i = 0; i < retries; i++) {
    try {
      const response = await fetch(url);

      if (response.ok || response.status < 500) {
        return true;
      }
    } catch {
      // Server is not ready yet.
    }

    await new Promise((resolve) => setTimeout(resolve, 1000));
  }

  return false;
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
    process.exit(1);
  }

  // ----------------------------------------
  // 2. TypeScript
  // ----------------------------------------

  if (!run("npx tsc --noEmit", "TypeScript")) {
    process.exit(1);
  }

  // ----------------------------------------
  // 3. Production Build
  // ----------------------------------------

  if (!run("npm run build", "Next.js Production Build")) {
    process.exit(1);
  }

  // ----------------------------------------
  // 4. Start production server
  // ----------------------------------------

  const server = startProductionServer();

  const ready = await waitForServer("http://localhost:3000");

  if (!ready) {
    console.log("\n❌ Production server failed to start.\n");

    server.kill();

    process.exit(1);
  }

  console.log("\n✅ Production server is running.\n");

  // ----------------------------------------
  // 5. Browser scan
  // ----------------------------------------

  const browserPassed = run("npx playwright test", "Browser / Runtime Scan");

  // ----------------------------------------
  // 6. Stop server
  // ----------------------------------------

  try {
    server.kill();
  } catch {}

  // ----------------------------------------
  // Final result
  // ----------------------------------------

  console.log("\n");
  console.log("==========================================");

  if (!browserPassed) {
    console.log("❌ PRE-DEPLOY CHECK FAILED");
    console.log("🛑 DO NOT PUSH TO PRODUCTION");
    console.log("==========================================\n");

    process.exit(1);
  }

  console.log("✅ ALL PRE-DEPLOY CHECKS PASSED");
  console.log("🚀 PROJECT IS READY TO PUSH");
  console.log("==========================================\n");

  process.exit(0);
}

main();
