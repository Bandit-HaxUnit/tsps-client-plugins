# Contributing a client plugin

1. Fork this repository and create a branch. Use [Optimal Quest Guide](client/game/plugins/optimalquestguide) as a working example.
2. Put TypeScript and styles in `client/game/plugins/<directory>/`, optional images in `client/public/<directory>/` and tests in `client/tests/`. Include a README, source licence and asset credits. Document external services, network requests and any data sent.
3. Add a listing to `catalogue.json`. Keep the ID, directory and configuration key stable. Increment the version when updating a published plugin.
4. Keep the descriptor and settings schema small. Load implementation code and data only from the plugin entry point. Clean up panels, timers, subscriptions and pending work on shutdown. Never fetch executable code.
5. Run `node scripts/check.mjs`. The [workflow](.github/workflows/check.yml) shows how to overlay files onto a clean TSPS checkout and run the client checks. Add your test to the workflow. Use a muted browser to confirm first enable, disable and re-enable.
6. Open a pull request with screenshots and test results. Include any TSPS API changes needed in a linked TSPS pull request.

## Release review

Maintain the compatible TSPS commit in the workflow. In TSPS, update the pinned source revision and review the copied files. Register each new plugin with an explicit dynamic import in `client/runelite/client/plugins/hub.ts`. Verify its chunk is absent from the initial scripts. The catalogue is metadata only and cannot add executable imports.
