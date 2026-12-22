import { instagramLinks, previewCache, previewKey } from "./links.js";

const base = new URL("./", window.location.href).href;
const setup = document.querySelector("#setup");
const install = document.querySelector("#install");
const result = document.querySelector("#result");
const links = document.querySelector("#links");
const clear = document.querySelector("#clear");
const paste = document.querySelector("#paste");
let installPrompt;

window.addEventListener("beforeinstallprompt", (event) => {
  event.preventDefault();
  installPrompt = event;
  install.hidden = false;
});

install.addEventListener("click", async () => {
  if (!installPrompt) return;
  const prompt = installPrompt;
  installPrompt = undefined;
  install.hidden = true;
  await prompt.prompt();
});

function showLinks(urls, emptyMessage) {
  links.replaceChildren();
  for (const url of urls) {
    const item = document.createElement("li");
    item.textContent = url;
    links.append(item);
  }
  links.hidden = urls.length === 0;
  clear.hidden = urls.length === 0;
  result.textContent = urls.length === 0
    ? emptyMessage
    : urls.length === 1
      ? "Link received. Preview only."
      : "Multiple links received. Preview only.";
}

document.querySelector("#paste-form").addEventListener("submit", (event) => {
  event.preventDefault();
  showLinks(instagramLinks([paste.value]), "No supported Instagram Reel or post link found.");
});

clear.addEventListener("click", () => {
  paste.value = "";
  showLinks([], "Waiting for a Reel or post link.");
});

async function openSharedPreview() {
  const params = new URLSearchParams(window.location.search);
  if (!params.has("shared") && !params.has("share-error")) return;
  history.replaceState(null, "", base);
  if (params.has("share-error")) {
    showLinks([], "The share could not be read. Copy the Instagram link and paste it below.");
    return;
  }
  try {
    const cache = await caches.open(previewCache(base));
    const key = previewKey(base);
    const response = await cache.match(key);
    if (!response) throw new Error("Missing preview");
    await cache.delete(key);
    const preview = await response.json();
    const fresh = Date.now() - preview.createdAt < 10 * 60 * 1000;
    const urls = fresh ? instagramLinks(preview.urls) : [];
    showLinks(urls, "No usable link received. Copy the Instagram link and paste it below.");
  } catch {
    showLinks([], "The share preview is unavailable. Copy the Instagram link and paste it below.");
  }
}

if ("serviceWorker" in navigator) {
  navigator.serviceWorker.register("./sw.js", { type: "module" })
    .then(() => navigator.serviceWorker.ready)
    .then(() => {
      setup.textContent = "Share receiver ready. If Install is hidden, use Chrome’s menu to install the app.";
    })
    .catch(() => {
      setup.textContent = "Share receiver could not start. You can still paste a link below.";
    });
} else {
  setup.textContent = "This browser does not support the share receiver. You can still paste a link below.";
}

await openSharedPreview();
