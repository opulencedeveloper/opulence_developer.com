import Picture from "./Picture";
import { motion } from "@/lib/motion";

const chip =
  "rounded-full bg-transparent border border-secondary-600 flex justify-center items-center px-4 py-1 text-secondary-600 text-body-4 2xl:text-3xl";
const chipHover = { "data-h": "", style: { "--h": "scale(1.1)", "--ht": ".7s var(--s400-17)" } };

export default function Projects({ name, files, sizes, alt, type, link, year, tools, index = 0 }) {
  // Past projects whose website is gone are shown without a link.
  const Frame = link ? "a" : "div";
  const frameProps = link
    ? { href: link, target: "_blank", rel: "noreferrer noopener", "aria-label": `View ${name} project` }
    : {};

  return (
    <article
      {...motion({ when: "far", y: 50, scale: 0.9, t: 0.6, d: index * 0.1, ease: "soft", hover: "translateY(-10px)" })}
      data-project=""
      className="relative"
    >
      <Frame
        {...frameProps}
        className={`${link ? "img " : ""}tilt group relative block h-max overflow-hidden bg-gray-400 duration-200 ease-linear hover:rounded-3xl`}
      >
        <div className="tilt-plane">
          <div className="tilt-lift">
            <Picture files={files} sizes={sizes} alt={alt} className="w-screen duration-700 ease-in-out group-hover:scale-105" />
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(255,255,255,0.1)_0%,transparent_70%)] opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
          </div>
        </div>
      </Frame>

      <div {...motion({ t: 0.5, d: index * 0.1 + 0.3 })} className="mt-4">
        <div className="mb-3 flex space-x-2">
          <span {...chipHover} className={chip}>{year}</span>
          <span {...chipHover} className={chip}>{tools}</span>
        </div>
        <div className="2xl:space-y-3">
          <h3
            {...motion({ x: -20, t: 0.5, d: index * 0.1 + 0.4, hover: "scale(1.05)" })}
            className="text-works-title 2xl:text-5xl font-medium uppercase text-primary-200"
          >
            {name}
          </h3>
          <p {...motion({ x: -20, t: 0.5, d: index * 0.1 + 0.5 })} className="text-body-2 2xl:text-4xl font-light text-primary-400">
            {type}
          </p>
        </div>
      </div>
    </article>
  );
}
