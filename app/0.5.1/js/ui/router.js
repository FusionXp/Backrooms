// Keeps the URL hash clean: only known sections stay in the address bar.

import { resolveRoute } from "../lib/routes.js";

function cleanUrl(hash = "") {
  return window.location.pathname + window.location.search + hash;
}

function handle() {
  const route = resolveRoute(window.location.hash);

  if (route.type === "unknown") {
    history.replaceState(null, "", cleanUrl());
    window.scrollTo(0, 0);
    return;
  }

  if (route.type === "legacy") {
    history.replaceState(null, "", cleanUrl(`#${route.id}`));
    document.getElementById(route.id)?.scrollIntoView();
    return;
  }

  if (route.type === "section" && route.id === "home") {
    history.replaceState(null, "", cleanUrl());
  }
}

export function initRouter() {
  window.addEventListener("hashchange", handle);
  handle();
}
