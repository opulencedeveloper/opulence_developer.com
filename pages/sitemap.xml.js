// Serves /sitemap.xml. Change lastmod when the homepage content changes.
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>https://opulencedeveloper.com/</loc>
    <lastmod>2026-12-29</lastmod>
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
