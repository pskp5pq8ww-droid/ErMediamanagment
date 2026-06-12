// Robust build for Hostinger.
//
// Tries to build the Next.js site in /source and refresh /public. If the build
// environment can't install/build Next (e.g. an older npm), it falls back to the
// already-committed /public (the prebuilt static site) and still exits 0 — so the
// deploy never fails and there is always an output directory (/public) to serve.
const { execSync } = require("child_process");
const fs = require("fs");
const path = require("path");

const ROOT = __dirname.replace(/[\\/]scripts$/, "");
const SOURCE = path.join(ROOT, "source");
const OUT = path.join(SOURCE, "out");
const PUBLIC = path.join(ROOT, "public");

function run(cmd) {
  execSync(cmd, { cwd: SOURCE, stdio: "inherit" });
}

function hasInstalledNext() {
  return fs.existsSync(path.join(SOURCE, "node_modules", "next", "package.json"));
}

function hasPrebuilt() {
  return fs.existsSync(path.join(PUBLIC, "index.html"));
}

try {
  console.log("→ Building Next.js site from /source ...");
  if (hasInstalledNext()) {
    console.log("→ Using existing /source/node_modules install.");
  } else {
    run("npm install --no-audit --no-fund");
  }
  run("npm run build");

  if (!fs.existsSync(path.join(OUT, "index.html"))) {
    throw new Error("Next build did not produce source/out/index.html");
  }

  console.log("→ Copying build into /public ...");
  fs.rmSync(PUBLIC, { recursive: true, force: true });
  fs.cpSync(OUT, PUBLIC, { recursive: true });
  console.log("✓ Build complete — /public regenerated.");
} catch (err) {
  console.warn("! Could not build from /source:", err.message);
  if (hasPrebuilt()) {
    console.warn("✓ Using the committed prebuilt /public instead. Deploy can continue.");
    process.exit(0);
  }
  console.error("✗ No prebuilt /public found and build failed.");
  process.exit(1);
}
