// Every fact about the company lives here, so the page, the search data and the
// share tags always say the same thing.
export const site = {
  name: "Opulence Developer Ltd",
  shortName: "Opulence Developer",
  url: "https://opulencedeveloper.com",
  title: "Opulence Developer Ltd | Software Company in Enugu, Nigeria",
  description:
    "Opulence Developer Ltd is a software company in Enugu, Nigeria. We build AI applications, websites, mobile apps and backend systems for clients worldwide.",
  email: "opulencedeveloper@gmail.com",
  whatsapp:
    "https://api.whatsapp.com/send?phone=2349037865253&text=" +
    encodeURIComponent(
      "Hello! 👋 I just visited the Opulence Developer Ltd website and I'd like to talk about a project."
    ),
  registrationNumber: "9028778",
  incorporated: "27 November 2025",
  // When the homepage content last changed, for the sitemap and search data.
  updated: "2026-12-29",
  founder: "Amobi Victor Chukwuka",
  socials: [
    { name: "Github", icon: "github", url: "https://github.com/opulencedeveloper" },
    { name: "LinkedIn", icon: "linkedin", url: "https://www.linkedin.com/in/opulencedeveloper" },
    { name: "Twitter(X)", icon: "twitter", url: "https://x.com/KudosLucky" },
    { name: "Facebook", icon: "facebook", url: "https://www.facebook.com/victor.opulence" },
  ],
};

// The company's own product, described as on framecompile.com.
export const product = {
  name: "FrameCompile",
  url: "https://framecompile.com/",
  description:
    "FrameCompile is a tool that converts a published Framer or WordPress website into a Next.js project you own, from nothing but the site's URL.",
  output:
    "You get a standard Next.js project in TypeScript: every page as React components, with the site's images, fonts, styles and scripts included. Preview it, download it as a ZIP, or deploy it to your own Vercel account.",
  limitations:
    "The converted site is a copy of the published pages, not a live connection. Forms, comments, search, logins and checkout need to be connected to your own services.",
};

export const expertise = [
  "AI Application Development",
  "Web Development",
  "Mobile App Development",
  "Backend Development",
];

export const toolBox = [
  "JavaScript",
  "TypeScript",
  "Flutter",
  "ReactJS",
  "NextJS",
  "NuxtJS",
  "TailwindCSS",
  "Node.js (ExpressJS)",
  "MongoDB",
  "PostgreSQL",
  "Arduino",
];

export const faqs = [
  {
    q: `What does ${site.name} do?`,
    a: `${site.name} is a software company that builds AI applications, websites, web applications, cross-platform mobile apps and backend systems. We build for clients and also develop our own products.`,
  },
  {
    q: `Does ${site.name} have its own products?`,
    a: `Yes. ${site.name} owns ${product.name}. ${product.description} You can preview the result, download the code or deploy it to Vercel. Try it at framecompile.com.`,
  },
  {
    q: "Which services do you offer?",
    a: "We offer AI application development, web development, mobile app development and backend development. Our main tools are JavaScript, TypeScript, Flutter, React, Next.js, Node.js, MongoDB and PostgreSQL.",
  },
  {
    q: "Where are you located?",
    a: "We are based in Enugu, Nigeria. We work with clients worldwide.",
  },
  {
    q: "Who do you work with?",
    a: "We work with clients worldwide who need software designed, built and launched. The projects on this page include a ride-booking app, a commercial real estate platform and an AI assistant for lawyers and buyers.",
  },
  {
    q: "How do I start a project?",
    a: `Send us a message with the contact form on this page, by email at ${site.email}, or on WhatsApp. Tell us what you want to build and we will take it from there.`,
  },
];

export const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${site.url}/#organization`,
      name: site.name,
      legalName: site.name,
      alternateName: site.shortName,
      url: `${site.url}/`,
      logo: { "@type": "ImageObject", url: `${site.url}/icon-512.png`, width: 512, height: 512 },
      image: `${site.url}/company-share-image.png`,
      description: site.description,
      email: site.email,
      foundingDate: "2025-11-27",
      founder: { "@id": `${site.url}/#founder` },
      address: { "@type": "PostalAddress", addressLocality: "Enugu", addressCountry: "NG" },
      identifier: {
        "@type": "PropertyValue",
        name: "Corporate Affairs Commission registration number",
        value: site.registrationNumber,
      },
      contactPoint: {
        "@type": "ContactPoint",
        contactType: "sales",
        email: site.email,
        url: `${site.url}/#contact`,
      },
      knowsAbout: expertise,
      owns: { "@id": `${product.url}#app` },
      sameAs: site.socials.map((s) => s.url),
    },
    {
      "@type": "WebSite",
      "@id": `${site.url}/#website`,
      name: site.name,
      url: `${site.url}/`,
      description: site.description,
      inLanguage: "en",
      publisher: { "@id": `${site.url}/#organization` },
    },
    {
      "@type": "WebPage",
      "@id": `${site.url}/#webpage`,
      url: `${site.url}/`,
      name: site.title,
      description: site.description,
      isPartOf: { "@id": `${site.url}/#website` },
      about: { "@id": `${site.url}/#organization` },
      dateModified: site.updated,
      inLanguage: "en",
    },
    {
      // The same @id as in FrameCompile's own search data.
      "@type": "WebApplication",
      "@id": `${product.url}#app`,
      name: product.name,
      url: product.url,
      description: product.description,
      applicationCategory: "DeveloperApplication",
      operatingSystem: "Web browser",
      creator: { "@id": `${site.url}/#organization` },
    },
    {
      "@type": "Person",
      "@id": `${site.url}/#founder`,
      name: site.founder,
      jobTitle: ["Founder", "Fullstack Software Engineer", "AI Engineer"],
      worksFor: { "@id": `${site.url}/#organization` },
      sameAs: site.socials.map((s) => s.url),
    },
    {
      "@type": "FAQPage",
      "@id": `${site.url}/#faq`,
      mainEntity: faqs.map(({ q, a }) => ({
        "@type": "Question",
        name: q,
        acceptedAnswer: { "@type": "Answer", text: a },
      })),
    },
  ],
};
