# DragLinks 2.0

<img src="icons/draglinks.svg" width="64" alt="DragLinks mouse and arrows">

Drag selected text to search without leaving the page. Drag a link or image to open it in a foreground or background tab.

**[Download the signed Firefox add-on](https://github.com/MoTem/draglinks/releases/download/v2.0.1/draglinks-2.0.1.xpi)** · [What changed in 2.0.1](https://github.com/MoTem/draglinks/releases/tag/v2.0.1)

A modern Firefox desktop fork of [Speedkore’s DragLinks](https://github.com/Speedkore/draglinks). Requires Firefox 140 or newer.

## Install

1. Open the [latest release](https://github.com/MoTem/draglinks/releases/latest) in Firefox and select the signed `.xpi` asset. The source archives are for developers.
2. If Firefox downloads the file, open `about:addons`, click the gear and choose **Install Add-on From File**. Select the XPI and review the permissions.
3. Disable the original DragLinks to avoid duplicate tabs. This fork has its own ID, so settings from the original installation stay separate.
4. Refresh an ordinary webpage and try a drag.

## Default gestures

| Drag | Up | Down | Left | Right |
| --- | --- | --- | --- | --- |
| Selected text | Google | Google | Google Images | Google |
| Link or image | Background tab | Foreground tab | — | — |

Drag at least 12 pixels along the relevant axis. Release inside the page to commit. Press Escape to cancel. Linked images open the link. Drops into editors, sites with custom drop handlers, embedded frames, local files and protected Firefox pages may not trigger a search.

## Make it yours

Open **DragLinks 2.0 → Preferences** in `about:addons`. Assign Google, Google Images, DuckDuckGo, YouTube, Bing, Wikipedia, Brave Search or Reddit to each direction, or choose Disabled. Set background behavior separately for each search.

Under **Manage custom search engines**, enter a name and a URL such as `https://www.youtube.com/results?search_query={%text%}`. The placeholder receives the encoded selection. Choose the new engine in a direction menu. Prefer HTTPS.

Switch link gestures to left/right, reverse foreground behavior, hide hints or adjust the threshold from 4 to 60 pixels.

### Preferences in dark mode

[![DragLinks preferences with four search directions, background tabs, link controls and a 12-pixel drag threshold](docs/preferences.png)](docs/preferences.png)

## Updates

Firefox checks the GitHub release feed about once a day by default. In **Details → Allow automatic updates**, choose **On**, **Off** or **Default**. Off prevents automatic installation. Firefox may still check for available versions. To check now, use the gear in `about:addons` and select **Check for Updates**.

Only newer Mozilla-signed versions published to the stable release feed are eligible. Temporary installations do not test this update path.

## Privacy and permissions

DragLinks listens for gestures on HTTP and HTTPS pages. It stores preferences locally and keeps no search log. A completed search sends the selected text to your chosen provider in the URL. Opening a link or image contacts its destination. These URLs can appear in Firefox history. Firefox contacts GitHub for updates. There is no telemetry, remote script or analytics service.

## Development

Load `manifest.json` from `about:debugging#/runtime/this-firefox` using **Load Temporary Add-on**. No build step or runtime dependencies. Test special characters, all directions, Escape, toolbar releases, editable targets and adjacent tabs. Temporary add-ons disappear after restart.

## Changes since 1.11

Manifest V3, a responsive light/dark preferences page, reusable search templates, gesture hints, configurable thresholds and more reliable cancellation. Fixed a bug that cut off searches at the first ampersand (`&`). DragLinks now sends the full selection to the search engine. Searches also preserve `+` and `#`. The extension no longer requests the tabs permission or runs on local files.
