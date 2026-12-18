// Usage: node scripts/preview.mjs ../tsps/client
import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { resolve, join } from "node:path";
import { parseEnv } from "node:util";
const client = resolve(process.argv[2] || "../tsps/client");
const out = join(client, ".plugin-preview");
for (const script of ["package", "smoke"]) {
    execFileSync(process.execPath, ["scripts/" + script + ".mjs", client, out], { stdio: "inherit" });
}
const port = parseEnv(readFileSync(join(client, "../.env"), "utf8")).PORT;
console.log("Open the running development client at http://localhost:" + port + "/?plugin-preview");
