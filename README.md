# Draglinks Continued

**Drag selected text to search Google, DuckDuckGo, YouTube and more. Open links and images in new tabs with simple mouse gestures.**

[Firefox Add-ons](https://addons.mozilla.org/firefox/addon/draglinks-continued/) · [Download the signed GitHub edition](https://github.com/MoTem/draglinks/releases/latest) · [Release notes](RELEASE_NOTES.md)

Highlight a phrase and drag it left to find images, or drag it up to search Google in a background tab. Keep reading while your results open beside the current tab.

Draglinks Continued is an independent update of the original [DragLinks by Speedkore](https://addons.mozilla.org/firefox/addon/draglinks/). MoTem maintains this [fork](https://github.com/Speedkore/draglinks) for Firefox desktop 140 and newer under [MPL 2.0](LICENSE).

![Search with a single drag. Text search preferences with four directions and background controls.](docs/search.png)

## Four directions, four searches

Choose a search engine for each direction. Pick Google, Google Images, DuckDuckGo, YouTube, Bing, Wikipedia, Brave Search or Reddit. Turn off unused directions and decide which results should open in the foreground. Searches preserve special characters including `&`, `+` and `#`.

| Default gesture | Up | Down | Left | Right |
| --- | --- | --- | --- | --- |
| Selected text | Google | Google | Google Images | Google |
| Link or image | Background tab | Foreground tab | Off | Off |

## Open links and images with a drag

Drag a link up to open it in the background or down to switch to the new tab. Standalone images work too. If an image links somewhere, the gesture opens the link. Prefer horizontal gestures? Switch to left and right or reverse the tab behavior.

![Link direction, tab placement, drag hints and distance controls](docs/tabs.png)

Adjust the minimum drag distance from 4 to 60 pixels. The default is 12 pixels. Follow the on-screen hint, release inside the page to finish or press Escape to cancel. Editors, sites with custom drop handlers, embedded frames and protected Firefox pages may not support these gestures.

## Add your own search engine

In **Manage custom search engines**, enter a name and a search URL. Use `{%text%}` for the selected text. For example, enter `https://github.com/search?q={%text%}`, click **Add engine** and assign GitHub to a direction.

![Adding GitHub as a custom search engine](docs/custom.png)

## Install and update

1. Choose one edition. The Firefox Add-ons edition gets updates through Mozilla. The GitHub edition gets signed updates from GitHub Releases. If you download the XPI, open `about:addons`, click the gear and choose **Install Add-on From File**.
2. Disable Speedkore's original extension if installed to avoid duplicate tabs. It has a separate ID. Users updating from MoTem's DragLinks 2.0 keep their settings.
3. Refresh open pages. In Firefox Add-ons Manager, open **Draglinks Continued** and choose **Preferences**.

Firefox manages update checks. In **Details**, set **Allow automatic updates** to On, Off or Default. Off prevents automatic installation. Firefox may still check for updates.

## Privacy and permissions

Draglinks Continued uses access to ordinary HTTP and HTTPS pages to recognize drag gestures. Preferences and custom search templates stay in local Firefox storage. The extension keeps no search log, uses no analytics and sends no data to the maintainer.

When you complete a text search, the selected text goes to the configured search provider in the URL. Opening a link or image contacts its destination. Firefox may retain these URLs in browsing history. Use trusted HTTPS templates and avoid searching confidential text.

## Development

Load `manifest.json` in `about:debugging#/runtime/this-firefox` as a temporary add-on. Run `node tests/test-draglinks.cjs`. No compilation or runtime libraries are needed.

The repository manifest targets GitHub. The Firefox Add-ons package uses version 2.1.0 and omits `update_url`. The GitHub version is 2.1.1. Both packages contain the manifest, LICENSE, icons, and root JS, HTML and CSS files. Screenshots show the preferences UI in a local preview with example settings.
