import { cp, mkdir, stat } from "node:fs/promises";
import path from "node:path";

const rootDir = process.cwd();
const standaloneDir = path.join(rootDir, ".next", "standalone");
const standaloneNextDir = path.join(standaloneDir, ".next");

async function copyIfExists(source, destination) {
  try {
    await stat(source);
  } catch {
    return;
  }

  await mkdir(path.dirname(destination), { recursive: true });
  await cp(source, destination, { recursive: true, force: true });
}

await mkdir(standaloneDir, { recursive: true });
await mkdir(standaloneNextDir, { recursive: true });

await copyIfExists(path.join(rootDir, "public"), path.join(standaloneDir, "public"));
await copyIfExists(path.join(rootDir, ".next", "static"), path.join(standaloneNextDir, "static"));

console.log("Standalone assets prepared in .next/standalone");