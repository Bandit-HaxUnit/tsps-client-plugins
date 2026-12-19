import { defaultWeatherOptions, isWeatherPreset, type WeatherOptions, type WeatherPreset } from "./WeatherConfig";

/**
 * What a world asks of Real Weather: the client's `OsrsClient.worldWeather`, from the dataset the
 * server's Real Weather plugin sends (tsps server/plugins/world/RealWeather.plugin.js).
 */
export interface WorldWeather {
    /** "Automatic" follows the regional forecast; anything else is the weather everywhere. */
    readonly preset: WeatherPreset;
}

/**
 * The settings that decide which weather a region has and what time it is. On a shared world these
 * come from the defaults, so the forecast (already keyed by region and wall clock) comes out the
 * same on every client. Everything else is how the weather looks, and stays the player's.
 */
export const SHARED_KEYS = [
    "previewTime", "timeMode", "dayNightCycleMinutes", "season", "weatherChangeMinutes", "weatherVolatility",
    "sunShowers", "hailstorms", "fantasyWeather", "extremeWeather", "regionalLogic",
] as const satisfies readonly (keyof WeatherOptions)[];

/** The client's value as a WorldWeather, or undefined on a world that leaves the weather alone. */
export function readWorldWeather(value: unknown): WorldWeather | undefined {
    const row = value as { shared?: unknown; preset?: unknown } | null | undefined;
    if (row?.shared !== true) return undefined;
    return { preset: isWeatherPreset(row.preset) ? row.preset : "Automatic" };
}

/** The player's options with the world's forecast: the settings in SHARED_KEYS and the preset. */
export function applyWorldWeather(player: WeatherOptions, world: WorldWeather | undefined): WeatherOptions {
    if (!world) return player;
    const defaults = defaultWeatherOptions();
    const options: Record<string, unknown> = { ...player };
    for (const key of SHARED_KEYS) options[key] = defaults[key];
    options.previewWeather = world.preset;
    if (world.preset !== "Automatic") {
        // A world's weather shows whatever the player's pattern toggles would have filtered out.
        options.sunShowers = options.hailstorms = options.fantasyWeather = options.extremeWeather = true;
    }
    return options as unknown as WeatherOptions;
}
