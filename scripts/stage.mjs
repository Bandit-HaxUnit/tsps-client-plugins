// Overlay a reviewed checkout onto the TSPS client. Hub icons stay on GitHub.
import "./check.mjs";
import { copyFileSync, cpSync, existsSync, readdirSync } from "node:fs";
import { join } from "node:path";
import assert from "node:assert/strict";

const client = process.argv[2];
assert.ok(client && existsSync(join(client, "runelite/client/plugins/Plugin.ts")), "Expected path to tsps/client");
const target = join(client, "game/plugins");
const tests = new Set();
for (const directory of readdirSync("plugins")) {
    const source = join("plugins", directory);
    for (const file of readdirSync(source)) {
        if (file === "tests") {
            for (const test of readdirSync(join(source, file))) {
                assert.ok(test.endsWith(".test.ts") && !tests.has(test), test);
                tests.add(test);
                copyFileSync(join(source, file, test), join(client, "tests", test));
            }
        } else if (!["icon.png", "ICON.md"].includes(file)) {
            cpSync(join(source, file), join(target, directory, file), { recursive: true });
        }
    }
}
cpSync("shared", target, { recursive: true });
copyFileSync("catalogue.json", join(target, "hub-catalogue.json"));
console.log("Staged " + tests.size + " tests");
