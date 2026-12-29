// Serves /sitemap.xml. Change `updated` in lib/site.js when the homepage
// content changes.
import { site } from "@/lib/site";

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>${site.url}/</loc>
    <lastmod>${site.updated}</lastmod>
  </url>
</urlset>
`;

export async function getServerSideProps({ res }) {
  res.setHeader("Content-Type", "application/xml; charset=utf-8");
  res.setHeader("Cache-Control", "public, s-maxage=86400, stale-while-revalidate");
  res.end(sitemap);
  return { props: {} };
}

export default function Sitemap() {
  return null;
}
