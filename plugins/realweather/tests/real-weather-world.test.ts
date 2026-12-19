import assert from "node:assert/strict";
import { test } from "node:test";
import { defaultWeatherOptions, type WeatherOptions } from "../game/plugins/realweather/WeatherConfig";
import { applyWorldWeather, readWorldWeather, SHARED_KEYS } from "../game/plugins/realweather/WorldWeather";

const defaults = defaultWeatherOptions();
const mine: WeatherOptions = {
    ...defaults, season: "Winter", weatherChangeMinutes: defaults.weatherChangeMinutes + 7, timeMode: "Local time",
    previewWeather: "Storm", quality: "Low", weatherAudio: false, reducedEffects: true,
};

test("a world that leaves the weather alone changes nothing", () => {
    assert.equal(readWorldWeather(undefined), undefined);
    assert.equal(readWorldWeather({ shared: false, preset: "Blizzard" }), undefined);
    assert.equal(applyWorldWeather(mine, undefined), mine);
});

test("a shared world sets the forecast and keeps how the weather looks", () => {
    const options = applyWorldWeather(mine, readWorldWeather({ shared: true, preset: "Automatic" }));
    for (const key of SHARED_KEYS) assert.equal(options[key], defaults[key], key);
    assert.equal(options.previewWeather, "Automatic");
    assert.equal(options.quality, "Low");
    assert.equal(options.weatherAudio, false);
    assert.equal(options.reducedEffects, true);
});

test("two players with different settings get the same forecast settings", () => {
    const world = readWorldWeather({ shared: true, preset: "Automatic" });
    const a = applyWorldWeather(mine, world), b = applyWorldWeather({ ...defaults, season: "Summer", weatherVolatility: "True random" }, world);
    for (const key of [...SHARED_KEYS, "previewWeather"] as const) assert.equal(a[key], b[key], key);
});

test("a world weather is shown whatever the player's pattern toggles say", () => {
    const options = applyWorldWeather({ ...mine, extremeWeather: false }, readWorldWeather({ shared: true, preset: "Blizzard" }));
    assert.equal(options.previewWeather, "Blizzard");
    assert.equal(options.extremeWeather, true);
});

test("an unknown preset falls back to the forecast", () => {
    assert.equal(readWorldWeather({ shared: true, preset: "Frogs" })?.preset, "Automatic");
});
