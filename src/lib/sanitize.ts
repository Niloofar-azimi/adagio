import sanitizeHtml from "sanitize-html";

/**
 * Article `content_html` comes from an external backend, so it is treated as
 * untrusted: only a conservative subset of markup is allowed through before
 * it is rendered. Scripts, event handlers, iframes and external styles are
 * dropped by design.
 */
const OPTIONS: sanitizeHtml.IOptions = {
  allowedTags: [
    "h1",
    "h2",
    "h3",
    "h4",
    "p",
    "ul",
    "ol",
    "li",
    "strong",
    "em",
    "b",
    "i",
    "u",
    "s",
    "blockquote",
    "code",
    "pre",
    "a",
    "img",
    "br",
    "hr",
    "figure",
    "figcaption",
    "span",
  ],
  allowedAttributes: {
    a: ["href", "title", "rel", "target"],
    img: ["src", "alt", "width", "height", "loading"],
  },
  allowedSchemes: ["http", "https", "mailto"],
  allowedSchemesAppliedToAttributes: ["href", "src"],
  transformTags: {
    a: (tagName, attribs) => ({
      tagName,
      attribs: { ...attribs, rel: "noopener noreferrer" },
    }),
  },
};

/** Strip everything unsafe from backend-provided article HTML. */
export function sanitizeContent(html: string): string {
  return sanitizeHtml(html, OPTIONS);
}
