import type { Plugin } from "vite"
import { portalArtwork, portalImageSizes } from "../src/features/trips/portalArtwork.ts"

/** Discover the LCP image before React boots, but never download a hero for a trip deep link. */
export function portalHead(publicOrigin?: string): Plugin {
  return {
    name: "portal-head",
    transformIndexHtml(html) {
      // Only the explicitly configured public origin is publishable. Never use request headers,
      // user information, paths or query strings when constructing social metadata.
      if (publicOrigin) {
        const url = new URL(publicOrigin)
        if (url.protocol !== "https:" && url.protocol !== "http:")
          throw new Error("Expected an HTTP(S) public origin")
        html = html.replace('content="/brand/share.png"', `content="${url.origin}/brand/share.png"`)
      }
      return {
        html,
        tags: [
          {
            tag: "script",
            injectTo: "head",
            children: `if (location.pathname === "/") {
        const art = ${JSON.stringify(portalArtwork)}[document.documentElement.dataset.theme === "dark" ? "dark" : "light"];
        const link = document.createElement("link");
        Object.assign(link, {rel: "preload", as: "image", fetchPriority: "high", imageSizes: ${JSON.stringify(portalImageSizes)}, imageSrcset: art.srcSet});
        document.head.append(link);
      }`,
          },
        ],
      }
    },
  }
}
