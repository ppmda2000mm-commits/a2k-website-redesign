import { useEffect } from "react";
import { base } from "../data/routes.js";

export default function usePageMetadata(path, page) {
  useEffect(() => {
    document.title = `${page[0]} | A2000 Holdings`;
    const description = page[1].startsWith("https:") ? "" : page[1];
    const setMeta = (selector, attr, value, create) => {
      let el = document.head.querySelector(selector);
      if (!el && create) {
        el = document.createElement(create.tag);
        if (create.attr)
          Object.entries(create.attr).forEach(([k, v]) =>
            el.setAttribute(k, v),
          );
        document.head.appendChild(el);
      }
      if (el) el.setAttribute(attr, value);
    };
    setMeta('meta[name="description"]', "content", description, {
      tag: "meta",
      attr: { name: "description" },
    });
    setMeta(
      'meta[name="robots"]',
      "content",
      page[0] === "Page not found" ? "noindex,follow" : "index,follow",
      { tag: "meta", attr: { name: "robots" } },
    );
    setMeta('link[rel="canonical"]', "href", `${base}${path}`, {
      tag: "link",
      attr: { rel: "canonical" },
    });
    setMeta(
      'meta[property="og:title"]',
      "content",
      `${page[0]} | A2000 Holdings`,
      { tag: "meta", attr: { property: "og:title" } },
    );
    setMeta('meta[property="og:description"]', "content", description, {
      tag: "meta",
      attr: { property: "og:description" },
    });
    setMeta('meta[property="og:url"]', "content", `${base}${path}`, {
      tag: "meta",
      attr: { property: "og:url" },
    });
    setMeta(
      'meta[property="og:image"]',
      "content",
      `${base}/images/logo.webp`,
      { tag: "meta", attr: { property: "og:image" } },
    );
  }, [path, page]);
}
