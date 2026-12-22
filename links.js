export function instagramLinks(values) {
  const found = new Set();
  for (const value of values) {
    if (typeof value !== "string") continue;
    for (const match of value.matchAll(/https:\/\/[^\s<>"']+/gi)) {
      try {
        const url = new URL(match[0].replace(/[),.!;:\]}]+$/, ""));
        if (!["instagram.com", "www.instagram.com", "m.instagram.com"].includes(url.hostname)) continue;
        if (url.protocol !== "https:" || url.username || url.password || url.port) continue;
        const post = /^\/(reel|p)\/([A-Za-z0-9_-]+)\/?$/.exec(url.pathname);
        if (post) found.add(`https://www.instagram.com/${post[1]}/${post[2]}/`);
      } catch {
        // Ignore malformed links in otherwise valid shared text.
      }
    }
  }
  return [...found];
}

export const previewCache = (base) => `ai-inbox-share-preview-v1:${base}`;
export const previewKey = (base) => new URL("__local-share-preview", base);
