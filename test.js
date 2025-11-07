import fs from "node:fs/promises";

const readPjson = async () => {
  const pjsonPath = new URL("./package.json", import.meta.url);
  return JSON.parse(await fs.readFile(pjsonPath, "utf8"));
};

readPjson().then(console.log);
