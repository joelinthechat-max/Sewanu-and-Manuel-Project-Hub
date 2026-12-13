import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const siteUrl = (process.env.SITE_URL || process.env.VITE_SITE_URL || "https://sewanuxmanuel.whatiwant.com").replace(/\/+$/, "");

let parsedUrl;
try {
  parsedUrl = new URL(siteUrl);
} catch {
  throw new Error(`Invalid SITE_URL: ${siteUrl}`);
}
if (!["http:", "https:"].includes(parsedUrl.protocol)) {
  throw new Error("SITE_URL must use http or https.");
}

const projectSource = await readFile(resolve(root, "src/data/projects.ts"), "utf8");
const slugs = [...projectSource.matchAll(/^\s*slug:\s*"([^"]+)"/gm)].map((match) => match[1]);
const paths = ["/", "/about", "/contact", "/projects", ...slugs.map((slug) => `/projects/${slug}`)];
const escapeXml = (value) =>
  value.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;").replaceAll("'", "&apos;");

const urls = paths
  .map((path) => `  <url><loc>${escapeXml(new URL(path, siteUrl).toString())}</loc></url>`)
  .join("\n");
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
const robots = `User-agent: *\nAllow: /\n\nSitemap: ${siteUrl}/sitemap.xml\n`;

await mkdir(resolve(root, "public"), { recursive: true });
await Promise.all([
  writeFile(resolve(root, "public/sitemap.xml"), sitemap, "utf8"),
  writeFile(resolve(root, "public/robots.txt"), robots, "utf8"),
]);
console.log(`Generated sitemap.xml with ${paths.length} URLs and robots.txt for ${siteUrl}`);
