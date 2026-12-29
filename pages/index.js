import Head from "next/head";

import NavBar from "@/components/UI/NavBar";
import Hero from "@/components/homepage/Hero";
import Role from "@/components/homepage/Role";
import Works from "@/components/homepage/Works";
import Services from "@/components/homepage/Services";
import About from "@/components/homepage/About";
import Certifications from "@/components/homepage/Certifications";
import Faq from "@/components/homepage/Faq";
import Contact from "@/components/homepage/Contact";
import Footer from "@/components/UI/Footer";
import { site, jsonLd } from "@/lib/site";

// The page is plain HTML: visitors do not download React. public/site.js adds
// the animations and the contact form.
export const config = { unstable_runtimeJS: false };

const image = `${site.url}/company-share-image.png`;

export default function HomePage() {
  return (
    <>
      <Head>
        <title>{site.title}</title>
        <meta name="description" content={site.description} />
        <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" />
        <link rel="canonical" href={`${site.url}/`} />
        <meta property="og:type" content="website" />
        <meta property="og:locale" content="en_US" />
        <meta property="og:site_name" content={site.name} />
        <meta property="og:title" content={site.title} />
        <meta property="og:description" content={site.description} />
        <meta property="og:url" content={`${site.url}/`} />
        <meta property="og:image" content={image} />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta property="og:image:alt" content={`${site.name} logo`} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:site" content="@KudosLucky" />
        <meta name="twitter:title" content={site.title} />
        <meta name="twitter:description" content={site.description} />
        <meta name="twitter:image" content={image} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
        />
      </Head>
      <div className="overflow-x-hidden bg-secondary-100">
        <NavBar />
        <main>
          <Hero />
          <div className="px-5 md:px-10 xl:px-20 2xl:px-28">
            <Role />
            <Works />
            <Services />
            <About />
            <Certifications />
            <Faq />
            <Contact />
          </div>
        </main>
        <Footer />
      </div>
    </>
  );
}
