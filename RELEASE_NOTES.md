# Draglinks Continued 2.1

DragLinks 2.0 is now **Draglinks Continued**. This independent update of [Speedkore's original DragLinks](https://addons.mozilla.org/firefox/addon/draglinks/) keeps the existing MoTem add-on ID, preferences and gestures.

- **Firefox Add-ons 2.1.0** introduces the public store edition with Mozilla updates.
- **GitHub 2.1.1** keeps the signed GitHub update channel for existing installations.
- The preferences page now credits Speedkore, links to the source and explains both update channels. No new permissions.

## Try it

Highlight text and drag left for Google Images. Drag a link up to keep reading or down to switch tabs. Open Preferences to assign eight built-in engines or your own search URLs, change tab placement and set the minimum drag distance. Searches preserve ampersands, plus signs and hash marks.

# DragLinks 2.0.1

DragLinks lets you drag selected text to search, or drag a link or image to open it in a new tab. This first release of the [MoTem fork](https://github.com/MoTem/draglinks) updates [Speedkore’s DragLinks 1.11](https://github.com/Speedkore/draglinks) for **Firefox desktop 140 and later**.

**[Download the Mozilla-signed extension](https://github.com/MoTem/draglinks/releases/download/v2.0.1/draglinks-2.0.1.xpi)** · [View the settings screenshot](https://github.com/MoTem/draglinks/blob/master/docs/preferences.png)

If Firefox saves the XPI, open `about:addons` and choose **⚙ → Install Add-on From File**. If you used the original extension, disable it to avoid duplicate actions. This fork has a separate ID, so you’ll need to set up your preferences again.

### Fixes since 1.11

- **Complete search queries.** Fixed a bug that cut off searches at the first ampersand (`&`). Searches also preserve `+`, `#`, percent signs, emoji and non-Latin text.
- **Accurate cancellation.** Press Escape or release over a toolbar or outside the page and DragLinks won’t open a tab. Only a drop inside the page completes the gesture.
- **Fewer accidental searches.** Small movements below the threshold are ignored. Drops into editable fields and drop targets already handled by the page are left alone.
- **Correct link targets.** Dragging a linked image opens its parent link. Standalone images open the image displayed on the page. Links work when a drag starts on a nested element.
- **More reliable tab placement.** New tabs use the window and position of the tab where the drag started. Changing preferences during a drag cancels the outdated action.

### Search and gesture controls

| Drag by default | Up | Down | Left | Right |
| --- | --- | --- | --- | --- |
| Selected text | Google | Google | Google Images | Google |
| Link or image | Background tab | Foreground tab | — | — |

Text searches open in adjacent background tabs by default. Open **DragLinks 2.0 → Preferences** in `about:addons` to customize them.

- **Eight built-in engines.** Choose Google, Google Images, DuckDuckGo, YouTube, Bing, Wikipedia, Brave Search or Reddit. Each direction can use its own engine, open in the foreground or background, or be disabled.
- **Reusable custom engines.** Add, edit or remove templates using `{%text%}`. Editing an engine updates every direction assigned to it. Invalid URLs and duplicates are rejected, and HTTP searches trigger a warning during setup.
- **More text sources.** Drag selections from text areas and supported text, search, phone and URL fields. Password inputs are excluded.
- **Adjustable sensitivity.** Choose a minimum drag distance from 4 to 60 pixels. The default is 12 pixels.
- **Optional live hints.** Preview the search direction and engine or see whether a link will open in the foreground or background.
- **Link and image controls.** Switch to left/right gestures, reverse foreground and background behavior, or turn off adjacent tab placement.
- **Redesigned preferences.** A responsive layout, light and dark themes, a scalable icon and visible save status make settings easier to use.

### Performance and privacy

- Migrated to Manifest V3. Only one gesture listener stays active while idle. Preferences are loaded on demand and cached, and search URLs are built only on drop.
- Removed the `tabs` permission and local-file access. DragLinks uses local storage for settings and runs on top-level HTTP and HTTPS pages.
- No telemetry, remote scripts or extension search history. A completed search sends the selection to the chosen provider in the URL. Firefox may record that URL in browsing history.

### Updates and compatibility

Firefox normally checks GitHub daily for newer signed releases. Under **Details → Allow automatic updates**, choose **On**, **Off** or **Default**. Turning installation off may still allow update checks. Only the XPI is needed for installation. Firefox uses `updates.json` automatically.

Gestures don’t run inside embedded frames, on protected Firefox pages or on local files. Sites that handle their own drag-and-drop may take priority.
