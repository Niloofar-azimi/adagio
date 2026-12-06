import { redirect } from "next/navigation";

/**
 * The site's homepage is the magazine at /blog (that is the canonical URL
 * for the index page), so the root permanently redirects there instead of
 * duplicating the same content at two addresses.
 */
export default function Home() {
  redirect("/blog");
}
