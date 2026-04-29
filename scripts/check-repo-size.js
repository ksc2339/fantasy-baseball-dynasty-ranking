const fs = require("fs");
const path = require("path");

const MAX_SIZE_BYTES = 50 * 1024 * 1024;
const IGNORED_DIRS = new Set([".git", "node_modules", ".next", "coverage", ".vercel"]);

function walk(directory, oversizedFiles = []) {
  const entries = fs.readdirSync(directory, { withFileTypes: true });

  for (const entry of entries) {
    const fullPath = path.join(directory, entry.name);
    if (entry.isDirectory()) {
      if (!IGNORED_DIRS.has(entry.name)) {
        walk(fullPath, oversizedFiles);
      }
      continue;
    }

    const stats = fs.statSync(fullPath);
    if (stats.size > MAX_SIZE_BYTES) {
      oversizedFiles.push({
        path: path.relative(process.cwd(), fullPath),
        sizeMb: (stats.size / (1024 * 1024)).toFixed(2),
      });
    }
  }

  return oversizedFiles;
}

const result = walk(process.cwd());

if (result.length > 0) {
  console.error("Found files larger than 50MB:");
  for (const file of result) {
    console.error(`- ${file.path} (${file.sizeMb} MB)`);
  }
  process.exit(1);
}

console.log("Repository size check passed (no files > 50MB).");
