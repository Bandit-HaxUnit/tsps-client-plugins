# TSPS client plugins

Browse the [catalogue](catalogue.json) or [contribute a plugin](CONTRIBUTING.md). Each [plugin folder](plugins/) contains its source, documentation and any assets, tests and hub icon. Common helpers live in [shared](shared/).

Open **Configuration → Plugin hub**, find a plugin and select **Install**. Close the hub, choose **Installed** and turn it on. The client selects which plugins are installed and enabled by default. Removing a plugin keeps its settings.

- [Optimal Quest Guide](plugins/optimalquestguide) tracks progress in wiki order. It works without a service.
- [Quest Helper](plugins/questhelper) gives step-by-step directions. Most guides require the Quest Helper bridge.
- [Isometric Camera](plugins/isometric) switches to a diagonal view and rotates in quarter turns.

## Releases

The [TSPS client](https://github.com/RSPSApp/tsps) builds reviewed snapshots of the plugin source and gameplay assets. The client downloads optional code from its own release when needed. Changes here reach players after a client update. [Server plugins](https://github.com/RSPSApp/tsps-plugins) have their own repository.

The hub reads card icons directly from this repository at the reviewed revision. Plugins without an icon share one [placeholder](missingicon.png) from [RuneLite](https://runelite.net/img/plugin-hub/missingicon.png). The [RuneLite Plugin Hub](https://github.com/runelite/plugin-hub) identifies the upstream repositories and revisions. See each ICON.md for the source and licence. TSPS code is covered by [LICENSE](LICENSE) with upstream notices retained in the plugin directories.
