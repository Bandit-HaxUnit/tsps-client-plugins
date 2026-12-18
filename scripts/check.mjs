import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";

const catalogue = JSON.parse(readFileSync("catalogue.json", "utf8"));
assert.equal(catalogue.format, 1);
assert.ok(Array.isArray(catalogue.plugins) && catalogue.plugins.length);
const ids = new Set();
const keys = new Set();
const directories = new Set();
for (const plugin of catalogue.plugins) {
    for (const key of ["id", "name", "author", "category", "description", "version", "directory", "configKey"]) {
        assert.ok(typeof plugin[key] === "string" && plugin[key].trim(), "Missing " + key);
    }
    assert.match(plugin.id, /^[a-z][a-z0-9-]{0,63}$/);
    assert.match(plugin.directory, /^[a-z][a-z0-9-]*$/);
    assert.match(plugin.version, /^\d+\.\d+\.\d+$/);
    for (const [seen, value] of [[ids, plugin.id], [keys, plugin.configKey], [directories, plugin.directory]]) {
        assert.ok(!seen.has(value), "Duplicate " + value);
        seen.add(value);
    }
    const files = readdirSync("client/game/plugins/" + plugin.directory);
    assert.ok(files.includes("LICENSE") && files.includes("README.md"), plugin.id);
    assert.ok(files.some(file => /Plugin\.tsx?$/.test(file)), plugin.id);
}
assert.deepEqual(new Set(readdirSync("client/game/plugins")), directories);
for (const directory of readdirSync("client/public")) {
    assert.ok(directories.has(directory), "Unknown asset directory " + directory);
}
console.log("Checked " + ids.size + " client plugin(s)");
