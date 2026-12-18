# Contributing a client plugin

1. Create a folder under `plugins/`. [Optimal Quest Guide](plugins/optimalquestguide) is an example. Keep runtime files and styles at the root, images and data in `assets/`, and test files in `tests/`. Include a README, licences and credits. Document external services and data sent.
2. Add a catalogue entry with a unique ID, directory, entry class and stable config key. Choose one or more relevant `tags` from the list in [the catalogue check](scripts/check.mjs). Put specific search terms such as RuneLite’s original tags in the optional `keywords` array. Catalogue order determines startup order. Place integrations after the plugins they use.
3. Optionally include a root `icon.png` up to 48 by 72 pixels, set `icon` to true and document its origin and licence in `ICON.md`. Otherwise set `icon` to false. The client uses the shared placeholder.
4. Follow the local test steps below and open a pull request. Include the gameplay steps you tried. Changes using the existing client API ship from this repository alone.

## Test locally

Use Node 24 and a compatible TSPS checkout with its client dependencies installed.
Start that checkout with `yarn start` from the TSPS root. Use the port in that checkout’s
`.env`. In a second terminal, from the plugin repository, run

```sh
node scripts/preview.mjs ../tsps/client
```

Replace the path with your checkout’s client directory. Open the printed URL, choose
**Configuration → Plugin hub**, install and enable your plugin, and play through the
feature. Re-run the command and refresh after edits. Check settings, disabling,
re-enabling and removing. The preview packages stay in the ignored
`.plugin-preview` directory. The preview shares that browser’s saved settings, so
use a separate browser profile if you want to keep your usual setup untouched.
Remove the query string to return to the published catalogue.

For TypeScript and individual regression tests, use a clean, disposable TSPS checkout.
Staging overwrites its plugin sources and copies tests into the client test runner.

```sh
node scripts/stage.mjs ../tsps/client
yarn --cwd ../tsps/client typecheck
yarn --cwd ../tsps/client test port-sailing
```

Replace `port-sailing` with your test name. CI checks the staged sources and loads all
compiled entry classes against a pinned TSPS checkout. It cannot verify live gameplay.
A missing client API module requires a client change first. Coordinate changes to
`scripts/client-api.json` with the client’s generated registry
(`node scripts/client-api.mjs ../tsps/client`). Changes to renderer-owned helpers,
worker entry points or client hooks still require a client release.

For a sidebar button, import a small PNG directly in the plugin and pass it to `imageIcon`. Use `./icon.png` and set `sidebarIcon` to true to reuse a hub icon, or import `./sidebar.png` for a different image. The bundler includes the sidebar image with the plugin. The grid uses GitHub URLs and shares a single fallback.
