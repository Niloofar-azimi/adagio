import { sanitizeContent } from "@/lib/sanitize";

/**
 * Renders the backend-provided `content_html`.
 *
 * The HTML is untrusted, so it is run through sanitize-html first and then
 * injected with dangerouslySetInnerHTML — the only safe way to render a
 * sanitized rich-text fragment in React.
 *
 * The `prose` classes come from @tailwindcss/typography and match the
 * typography the reference article page uses.
 */
export default function ArticleContent({ html }: { html: string }) {
  return (
    <div
      className="prose prose-invert max-w-none text-[16px] leading-[2.2] text-foreground/90
        prose-headings:font-black prose-headings:leading-[1.5] prose-headings:text-foreground
        prose-h1:text-4xl prose-h1:mt-0 prose-h1:mb-6
        prose-h2:mt-14 prose-h2:text-3xl
        prose-h3:mt-10 prose-h3:text-2xl
        prose-p:my-6
        prose-a:text-foreground prose-a:underline prose-a:underline-offset-4
        prose-strong:text-foreground
        prose-blockquote:border-white/20 prose-blockquote:text-muted-foreground
        prose-img:rounded-[var(--radius)] prose-img:border prose-img:border-border
        prose-li:marker:text-muted-foreground
        md:text-[17px]"
      dangerouslySetInnerHTML={{ __html: sanitizeContent(html) }}
    />
  );
}
