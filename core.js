"use strict";
const DL = (() => {
  const token = "{%text%}";
  const engines = [
    ["Google", "https://www.google.com/search?q="],
    ["DuckDuckGo", "https://duckduckgo.com/?q="],
    ["Google Images", "https://www.google.com/search?q=", "&udm=2"],
    ["YouTube", "https://www.youtube.com/results?search_query="],
    ["Bing", "https://www.bing.com/search?q="],
    ["Wikipedia", "https://en.wikipedia.org/wiki/Special:Search?search="],
    ["Brave Search", "https://search.brave.com/search?q="],
    ["Reddit", "https://www.reddit.com/search/?q="]
  ].map(([name, base, suffix = ""]) => ({name, url: base + token + suffix}));
  const dirs = ["up", "down", "left", "right"];
  function read(data) {
    if (data.dragLinksV2) return data.dragLinksV2;
    const config = {
      custom: [], actions: {}, horizontal: !!data.drag_link_LR,
      swap: !!data.drag_link_swap, adjacent: data.open_next_to_current ?? true,
      distance: 12, hint: true
    };
    for (const dir of dirs) {
      const key = "drag_text_" + dir;
      const fallback = engines[dir === "left" ? 2 : 0];
      const url = (data[key] ?? fallback.url).trim().replace(/^https?:(?!\/\/)/i, "$&//");
      const name = data[key + "Name"]?.trim();
      const match = engines.find(e => e.url === url);
      if (url && !match && !config.custom.some(e => e.url === url)) {
        config.custom.push({name: name || "Imported • " + dir, url});
      }
      config.actions[dir] = {url, label: name ?? match?.name ?? "",
        background: data["drag_text_b" + dir] ?? true};
    }
    return config;
  }
  function template(url) {
    return typeof url === "string" && /^https?:\/\/[^/?#]+[/?#].*\{%text%\}/i.test(url)
      && url.includes(token) && webAddress(url);
  }

  function foreground(config, dir) {
    return (dir === "down" || dir === "left") !== config.swap;
  }

  function preview(config) {
    const text = {}, link = {};
    for (const dir of dirs) {
      const action = config.actions[dir];
      if (template(action.url)) {
        text[dir] = config.hint && action.label ? arrows[dir] + " " + action.label : "";
      }
      link[dir] = config.hint ? (foreground(config, dir) ? "Foreground tab" : "Background tab") : "";
    }
    return {text, link, revision:config.revision, distance:config.distance, horizontal:config.horizontal};
  }

  function resolve(config, msg) {
    const {type, value} = msg;
    const dir = direction(config, msg);
    if (!dir || typeof value !== "string" || !value) return;
    if (type === "link" && webAddress(value)) return {url:value, active:foreground(config, dir)};
    if (type !== "text") return;
    const action = config.actions[dir];
    if (!template(action.url)) return;
    const url = action.url.replaceAll(token, encodeURIComponent(value.toWellFormed()));
    return {url, active:!action.background, label:action.label, dir};
  }

  const arrows = {up:"↑", down:"↓", left:"←", right:"→"};
  return {read, engines, dirs, arrows, template, resolve, preview};
})();
