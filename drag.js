"use strict";
(() => {
  function source(event) {
    const el = event.composedPath().find(node => node instanceof Element);
    if (!el) return;
    if (el.matches("input,textarea")) {
      if (el.matches("input") && !["text", "search", "tel", "url"].includes(el.type)) return;
      return { type: "text", value: el.value.slice(el.selectionStart, el.selectionEnd) };
    }
    const selection = window.getSelection();
    if (selection && !selection.isCollapsed) {
      const value = selection.toString();
      if (event.target.nodeType === Node.TEXT_NODE || event.dataTransfer?.getData("text/plain") === value) {
        return { type: "text", value };
      }
    }
    const value = el.closest("a[href]")?.href ||
      (el instanceof HTMLImageElement && (el.currentSrc || el.src));
    if (typeof value === "string" && webAddress(value)) return { type: "link", value };
  }

  let cancel;
  window.addEventListener("dragstart", event => {
    if (!event.isTrusted) return;
    cancel?.();
    if (event.button !== 0 || event.defaultPrevented) return;
    const item = source(event);
    if (!item?.value) return;

    const { screenX, screenY } = event;
    const controller = new AbortController();
    const { signal } = controller;
    let prefs, badge, content, last;
    function clear() {
      controller.abort();
      badge?.remove();
      cancel = undefined;
    }
    cancel = clear;
    // No page-load storage reads. The preview request contains no selection.
    browser.runtime.sendMessage({ type: "preview" }).then(result => {
      prefs = result;
    }).catch(() => { if (!signal.aborted) clear(); });

    function handle(e) {
      if (!e.isTrusted) return;
      const drop = e.type === "drop";
      if (drop) clear();
      if (!prefs || e.defaultPrevented) return badge?.remove();
      item.dx = e.screenX - screenX;
      item.dy = e.screenY - screenY;
      const dir = direction(prefs, item);
      const label = prefs[item.type][dir];
      if (label == null || e.composedPath().some(node => node instanceof Element &&
          (node.isContentEditable || node.matches("input,textarea,select,[role=textbox]")))) {
        return badge?.remove();
      }
      e.preventDefault();
      if (drop) {
        item.revision = prefs.revision;
        browser.runtime.sendMessage(item).catch(() => {});
        return;
      }
      e.dataTransfer.dropEffect = e.dataTransfer.effectAllowed === "link" ? "link" : "copy";
      if (!label) return badge?.remove();
      if (!badge) {
        badge = document.createElement("span");
        badge.style.cssText = "all:initial;position:fixed;top:18px;left:50%;transform:translateX(-50%);pointer-events:none;z-index:2147483647;background:#211f38;color:white;border-radius:22px;padding:9px 18px;font:600 14px system-ui";
        content = badge.attachShadow({mode:"closed"});
      }
      if (last !== label) {
        content.textContent = label;
        last = label;
      }
      if (!badge.isConnected) document.documentElement.append(badge);
    }

    // Only a drop in this document commits. Escape and outside releases just clean up.
    window.addEventListener("dragover", handle, { signal });
    window.addEventListener("drop", handle, { signal });
    window.addEventListener("dragleave", e => {
      if (!e.relatedTarget) badge?.remove();
    }, { signal, capture:true });
    window.addEventListener("dragend", clear, { signal, capture:true });
    window.addEventListener("pagehide", clear, { signal });
  });
})();
