import Projects from "../UI/Projects";
import Heading from "../UI/Heading";
import { motion } from "@/lib/motion";
import { product } from "@/lib/site";

import framecompile480 from "@/assets/img/framecompile-480.webp";
import framecompile800 from "@/assets/img/framecompile-800.webp";
import framecompile1280 from "@/assets/img/framecompile-1280.webp";
import ebocabApp480 from "@/assets/img/ebocab-app-480.webp";
import ebocabApp800 from "@/assets/img/ebocab-app-800.webp";
import ebocabApp1280 from "@/assets/img/ebocab-app-1280.webp";
import rei480 from "@/assets/img/rei-capital-480.webp";
import rei800 from "@/assets/img/rei-capital-800.webp";
import rei1080 from "@/assets/img/rei-capital-1080.webp";
import juriaan480 from "@/assets/img/juriaan-480.webp";
import juriaan800 from "@/assets/img/juriaan-800.webp";
import juriaan1200 from "@/assets/img/juriaan-1200.webp";
import contentmatch480 from "@/assets/img/contentmatch-480.webp";
import contentmatch800 from "@/assets/img/contentmatch-800.webp";
import contentmatch1280 from "@/assets/img/contentmatch-1280.webp";
import outstanding480 from "@/assets/img/outstanding-dot-480.webp";
import outstanding800 from "@/assets/img/outstanding-dot-800.webp";
import outstanding1200 from "@/assets/img/outstanding-dot-1200.webp";
import uchecrypt480 from "@/assets/img/uchecrypt-480.webp";
import uchecrypt800 from "@/assets/img/uchecrypt-800.webp";
import uchecrypt1280 from "@/assets/img/uchecrypt-1280.webp";
import ebocab480 from "@/assets/img/ebocab-480.webp";
import ebocab800 from "@/assets/img/ebocab-800.webp";
import ebocab1200 from "@/assets/img/ebocab-1200.webp";

export const projects = [
  {
    cell: "md:col-span-12",
    vw: 90,
    link: product.url,
    files: [framecompile480, framecompile800, framecompile1280],
    alt: "FrameCompile homepage: turn your Framer or WordPress site into clean Next.js code",
    name: product.name,
    type: "Our own product: Framer and WordPress to Next.js converter",
    year: "2026",
    tools: "Next.js • TypeScript • MongoDB",
  },
  {
    cell: "md:col-span-12",
    vw: 90,
    link: "https://www.ebocab.com/",
    files: [ebocabApp480, ebocabApp800, ebocabApp1280],
    alt: "Ebocab passenger and driver app screens",
    name: "Ebocab Passenger and Driver App.",
    type: "Services: App. Development • Backend Dev.",
    year: "2025",
    tools: "Flutter • Node.js • TypeScript",
  },
  {
    cell: "pt-0 md:col-span-7 md:pt-16",
    vw: 52,
    link: "https://reicapitalgrowth.com/",
    files: [rei480, rei800, rei1080],
    alt: "REI Capital Growth website",
    name: "REI capital growth",
    type: "Services: Frontend Development",
    year: "2021",
    tools: "HTML • CSS • Javascript",
  },
  {
    cell: "pt-0 md:col-span-5 md:pt-80",
    vw: 36,
    link: "https://juriaan.ai/",
    files: [juriaan480, juriaan800, juriaan1200],
    alt: "Juriaan.ai website, an AI assistant for lawyers, buyers and tender advisors",
    name: "AI Assistant",
    type: "Services: Frontend Development",
    year: "2023",
    tools: "HTML • TailwindCSS • Javascript",
  },
  {
    cell: "h-fit pt-0 md:col-span-8 md:pt-20",
    vw: 60,
    link: "https://contentmatch.io",
    files: [contentmatch480, contentmatch800, contentmatch1280],
    alt: "Contentmatch website",
    name: "Contentmatch",
    type: "Services: Frontend Development",
    year: "2023",
    tools: "HTML • TailwindCSS • Javascript",
  },
  {
    // The project's domain is no longer registered, so it has no link.
    cell: "h-fit md:col-span-4",
    vw: 28,
    files: [outstanding480, outstanding800, outstanding1200],
    alt: "Outstanding Dot website",
    name: "Outstanding dot website",
    type: "Services: Backend Development",
    year: "2023",
    tools: "Node.js • Typescript • PostgreSql",
  },
  {
    cell: "h-fit md:col-span-7",
    vw: 52,
    link: "https://uchecrypt.com",
    files: [uchecrypt480, uchecrypt800, uchecrypt1280],
    alt: "Uchecrypt website",
    name: "Uchecrypt",
    type: "Services: Backend • Front end Development",
    year: "2023",
    tools: "Next.js • TailwindCSS • Node.js • MongoDb",
  },
  {
    cell: "h-fit md:col-span-5",
    vw: 36,
    link: "https://www.ebocab.com",
    files: [ebocab480, ebocab800, ebocab1200],
    alt: "Ebocab website",
    name: "Ebocab",
    type: "Services: Backend • Front end Development",
    year: "2024",
    tools: "Next.js • Node.js",
  },
];

export default function Works() {
  return (
    <section data-section="works" id="works" className="relative my-[10%] scroll-mt-16 md:scroll-mt-24" aria-label="Projects">
      <div
        {...motion({ t: 1 })}
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-1/4 -left-[10%] -right-[10%] -top-1/4 h-[150%] w-[120%] opacity-30"
      >
        <div className="absolute left-1/4 top-[30%] h-96 w-96 animate-pulse rounded-full bg-secondary-600 mix-blend-multiply blur-3xl" />
        <div className="absolute bottom-[30%] right-1/4 h-96 w-96 animate-pulse rounded-full bg-primary-200 mix-blend-multiply blur-3xl" style={{ animationDelay: "1s" }} />
      </div>

      <div {...motion({ y: 20, t: 0.6 })}>
        <Heading title="Projects" />
        <p {...motion({ t: 0.5, d: 0.2 })} className="text-sm text-secondary-600 sm:text-lg">
          Project Highlight
        </p>
      </div>

      <div data-g="far" className="relative z-10 mt-10 grid grid-cols-1 gap-16 gap-y-10 overflow-visible md:grid-cols-12">
        {projects.map(({ cell, vw, ...project }, i) => (
          <div key={project.name} {...motion({ when: "g", y: 30, t: 0.6, d: 0.2 + i * 0.15, ease: "soft" })} className={`col-span-1 ${cell}`}>
            <Projects {...project} index={i} sizes={`(min-width: 768px) ${vw}vw, 90vw`} />
          </div>
        ))}
      </div>
    </section>
  );
}
