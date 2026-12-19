# Real Weather

Regional weather, changing daylight, wet terrain, snow cover and interactive ground mist.

## Shared world weather

A world can share its weather (TSPS `docs/real-weather.md`, the server's Real Weather plugin and its
"Shared weather" setting). On such a world the plugin takes the settings that shape the forecast and
the clock from its defaults instead of yours: season, change interval, forecast mode, the pattern
toggles, regional logic, the time mode and the day/night cycle length. Everyone in a region then
sees the same weather and time of day. The world can also set one weather for everyone ("World
weather", or an event).

How the weather looks stays yours: quality, fog, sounds, reduced effects, the sky effects. The
status line reads "Following this world's forecast" or "Weather set by this world". Switching the
plugin off still switches the weather off.
