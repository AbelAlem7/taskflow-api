import { readFile, writeFile, rename } from "node:fs/promises";
export async function readJson(path, fallback) {
  try {
    const data = await readFile(path, "utf8");
    return JSON.parse(data);
  } catch (error) {
    if (error.code === "ENOENT") {
      return fallback;
    }
    throw new Error(`Failed toread: ${error.message}`);
  }
}
export async function writeJson(path, data) {
  const jsonData = JSON.stringify(data, null, 1);
  await writeFile(path + ".tmp", jsonData);
  await rename(path + ".tmp", path);
}
