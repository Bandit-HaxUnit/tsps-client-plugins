# TSPS client plugins

This is the source repository for optional plugins in the [TSPS client](https://github.com/RSPSApp/tsps). Browse [the catalogue](catalogue.json) or [contribute a plugin](CONTRIBUTING.md).

| Plugin | What it does | Service required |
| --- | --- | --- |
| [Isometric Camera](client/game/plugins/isometric) by grassygrassy | Switches to a fixed diagonal camera with quarter turns and adjustable pitch | None |
| [Optimal Quest Guide](client/game/plugins/optimalquestguide) by cesoun | Shows quests in wiki order, colours progress and filters by skill requirements | None |

Optimal Quest Guide is a checklist. For step-by-step directions, use the separate Quest Helper plugin. Most of its guides require the Quest Helper bridge.

## How plugins reach players

A client release includes a reviewed snapshot of the source and catalogue. The TSPS build creates a separate, content-hashed file for each registered plugin. Once the hub ships, open **Configuration → Plugin hub** and select **Install** on a plugin card. Close the hub, choose **Installed** and switch the plugin on. Enabled plugins load on subsequent visits.

Merging here does not immediately change running clients. The TSPS maintainers review the exact revision and include it in a client release. Browser code runs with client privileges, so every change requires review. Server plugins belong in [tsps-plugins](https://github.com/RSPSApp/tsps-plugins).

Each plugin carries its own licence and asset credits.
