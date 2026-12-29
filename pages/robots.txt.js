// Serves /robots.txt. Crawler names were checked in each company's own
// documentation on 29 December 2026.
const robots = `User-agent: *
Allow: /
Disallow: /api/

# AI search and assistants
User-agent: OAI-SearchBot
User-agent: ChatGPT-User
User-agent: GPTBot
User-agent: Claude-SearchBot
User-agent: Claude-User
User-agent: ClaudeBot
User-agent: PerplexityBot
User-agent: Perplexity-User
User-agent: Google-Extended
User-agent: Applebot
User-agent: Applebot-Extended
Allow: /
Disallow: /api/

Sitemap: https://opulencedeveloper.com/sitemap.xml
`;

export async function getServerSideProps({ res }) {
  res.setHeader("Content-Type", "text/plain; charset=utf-8");
  res.setHeader("Cache-Control", "public, s-maxage=86400, stale-while-revalidate");
  res.end(robots);
  return { props: {} };
}

export default function Robots() {
  return null;
}
