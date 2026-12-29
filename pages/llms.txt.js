// Serves /llms.txt: a plain-text summary of the company for AI assistants
// (llmstxt.org). It is built from the same facts as the page, so the two
// always agree.
import { projects } from "@/components/homepage/Works";
import { expertise, faqs, product, site, toolBox } from "@/lib/site";

const list = (items) => items.map((item) => `- ${item}`).join("\n");

const summary = `# ${site.name}

> ${site.description}

## Company

${list([
  `Legal name: ${site.name}`,
  "Location: Enugu, Nigeria. Clients worldwide.",
  `Incorporated: ${site.incorporated}`,
  `Corporate Affairs Commission registration number: ${site.registrationNumber}`,
  `Founder: ${site.founder}, fullstack software engineer and AI engineer`,
])}

## Services

${list(expertise)}

## Tools

${toolBox.join(", ")}

## Our product: ${product.name}

${product.description}

${product.output}

${product.limitations}

Website: ${product.url}

## Projects

Some of this work was delivered before the company was incorporated in November 2025.

${list(
  projects
    .filter(({ name }) => name !== product.name)
    .map(({ name, link, alt, type, year, tools }) => {
      const title = name.replace(/\.$/, "");
      return `${link ? `[${title}](${link})` : title} (${year}): ${alt}. ${type}. Tools: ${tools}`.replace(/\.\./g, ".");
    })
)}

## Questions and answers

${faqs.map(({ q, a }) => `### ${q}\n\n${a}`).join("\n\n")}

## Contact

${list([
  `[Website](${site.url}/)`,
  `[Contact form](${site.url}/#contact)`,
  `Email: ${site.email}`,
  ...site.socials.map(({ name, url }) => `[${name}](${url})`),
])}
`;

export async function getServerSideProps({ res }) {
  res.setHeader("Content-Type", "text/plain; charset=utf-8");
  res.setHeader("Cache-Control", "public, s-maxage=86400, stale-while-revalidate");
  res.end(summary);
  return { props: {} };
}

export default function Llms() {
  return null;
}
