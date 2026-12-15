import { remark } from "remark";
import html from "remark-html";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export default async function markdownToHtml(markdown: string) {
  const result = await remark().use(html).process(markdown);
  // Links and images written from the site root need the base path on GitHub Pages.
  return result
    .toString()
    .replace(/(href|src)="\/(?!\/)/g, `$1="${basePath}/`)
    .replace(/(<img\b[^>]*\bsrc="[^"]*\/storage-jar\.png")/, '$1 width="800" height="450"');
}
