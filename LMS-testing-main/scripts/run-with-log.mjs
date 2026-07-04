import { spawn } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

function pad2(n) {
  return String(n).padStart(2, "0");
}

function formatTimestamp(d = new Date()) {
  // YYYY-MM-DD_HH-mm-ss (safe for Windows filenames)
  const yyyy = d.getFullYear();
  const mm = pad2(d.getMonth() + 1);
  const dd = pad2(d.getDate());
  const hh = pad2(d.getHours());
  const mi = pad2(d.getMinutes());
  const ss = pad2(d.getSeconds());
  return `${yyyy}-${mm}-${dd}_${hh}-${mi}-${ss}`;
}

function ensureDir(dir) {
  fs.mkdirSync(dir, { recursive: true });
}

const args = process.argv.slice(2);
if (args.length === 0) {
  console.error("Usage: node scripts/run-with-log.mjs <cmd> [args...]");
  process.exit(2);
}

const cmd = args[0];
const cmdArgs = args.slice(1);

const logsDir = path.join(process.cwd(), "logs");
ensureDir(logsDir);

const ts = formatTimestamp();
const logFile = path.join(logsDir, `run-${ts}.log`);
const stream = fs.createWriteStream(logFile, { flags: "a" });

stream.write(`[${new Date().toISOString()}] CMD: ${cmd} ${cmdArgs.join(" ")}\n\n`);

const child = spawn(cmd, cmdArgs, {
  stdio: ["inherit", "pipe", "pipe"],
  shell: true, // allows "npm" to resolve on Windows
  env: process.env,
});

function tee(chunk) {
  const text = chunk.toString();
  stream.write(text);
  return text;
}

child.stdout.on("data", (d) => process.stdout.write(tee(d)));
child.stderr.on("data", (d) => process.stderr.write(tee(d)));

child.on("close", (code, signal) => {
  stream.write(`\n[${new Date().toISOString()}] EXIT: code=${code} signal=${signal ?? ""}\n`);
  stream.end();
  // eslint-disable-next-line no-console
  process.exit(code ?? 1);
});


