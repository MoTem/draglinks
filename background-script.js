"use strict";
// Cache only preferences. A change or an event-page restart invalidates them.
let settings;
browser.storage.local.onChanged.addListener(() => { settings = undefined; });

browser.runtime.onMessage.addListener(async (message, sender) => {
  const tab = sender.tab;
  if (!tab || sender.id !== browser.runtime.id || !message) return;
  try {
    settings ??= browser.storage.local.get().then(DL.read);
    const config = await settings;
    if (message.type === "preview") return DL.preview(config);
    if (message.revision !== config.revision) return;
    const action = DL.resolve(config, message);
    if (!action) return;
    const options = { url: action.url, active: action.active, windowId: tab.windowId };
    if (config.adjacent) options.index = tab.index + 1;
    await browser.tabs.create(options);
  } catch {
    settings = undefined;
    // Browser errors may include the full query.
    console.warn("Draglinks Continued could not complete this gesture.");
  }
});
