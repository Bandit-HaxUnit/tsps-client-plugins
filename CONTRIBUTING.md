# Contributing a client plugin

1. Create a folder under `plugins/`. [Optimal Quest Guide](plugins/optimalquestguide) is an example. Keep runtime files and styles at the root, images and data in `assets/`, and test files in `tests/`. Include a README, licences and credits. Document external services and data sent.
2. Add a catalogue entry with a unique ID, directory, entry class and stable config key. Choose one or more relevant `tags` from the list in [the catalogue check](scripts/check.mjs). Put specific search terms such as RuneLite’s original tags in the optional `keywords` array. Catalogue order determines startup order. Place integrations after the plugins they use.
3. Optionally include a root `icon.png` up to 48 by 72 pixels, set `icon` to true and document its origin and licence in `ICON.md`. Otherwise set `icon` to false. The client uses the shared placeholder.
4. Run `node scripts/check.mjs`. From this repository, run `node scripts/stage.mjs ../tsps/client` against a clean, compatible client checkout. This copies source into the client plugin tree and tests into the client test runner. Imports and tests resolve from those destinations. Run the client type check and your tests as in the [workflow](.github/workflows/check.yml).
5. Open a pull request. Link a TSPS change registering the explicit dynamic import, updating the snapshot and pinning the reviewed revision. Verify installation, settings, startup and removal in the browser.

For a sidebar button, import a small PNG directly in the plugin and pass it to `imageIcon`. Use `./icon.png` and set `sidebarIcon` to true to reuse a hub icon, or import `./sidebar.png` for a different image. The bundler includes the sidebar image with the plugin. The grid uses GitHub URLs and shares a single fallback.
