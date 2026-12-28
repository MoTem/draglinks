"use strict";
// Shared by the page and the background. No URL construction during dragover.
function direction({horizontal, distance}, {type, dx, dy}) {
  if (!Number.isFinite(dx) || !Number.isFinite(dy)) return;
  const useX = type === "link" ? horizontal : Math.abs(dx) > Math.abs(dy);
  if (Math.abs(useX ? dx : dy) < distance) return;
  return useX ? (dx > 0 ? "right" : "left") : (dy > 0 ? "down" : "up");
}

function webAddress(value) {
  const url = URL.parse(value);
  return !!url && (url.protocol === "https:" || url.protocol === "http:") &&
    !url.username && !url.password;
}
