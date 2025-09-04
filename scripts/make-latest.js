import { readdirSync, copyFileSync, unlinkSync } from "fs";
import { join } from "path";

const distDir = join(process.cwd(), "dist");
const files = readdirSync(distDir);

// Find all hashed widget files
const widgetFiles = files.filter(f =>
  f.startsWith("chatbot-widget.") && f.endsWith(".js") && f !== "chatbot-widget.js"
);

if (widgetFiles.length === 0) {
  console.error("❌ No chatbot-widget.[hash].js found in dist");
  process.exit(1);
}

// Sort by modified time (latest first)
widgetFiles.sort((a, b) => {
  const aTime = fs.statSync(join(distDir, a)).mtimeMs;
  const bTime = fs.statSync(join(distDir, b)).mtimeMs;
  return bTime - aTime;
});

const latest = widgetFiles[0];
const latestPath = join(distDir, latest);
const stablePath = join(distDir, "chatbot-widget.js");

// Copy latest to stable
copyFileSync(latestPath, stablePath);
console.log(`✅ Created stable: ${stablePath} → ${latest}`);

// Delete old ones (keep only latest)
for (let i = 1; i < widgetFiles.length; i++) {
  const oldPath = join(distDir, widgetFiles[i]);
  unlinkSync(oldPath);
  console.log(`🗑️ Deleted old build: ${widgetFiles[i]}`);
}
