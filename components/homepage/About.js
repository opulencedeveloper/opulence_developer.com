import founderSmall from "@/assets/img/founder-480.webp";
import founderLarge from "@/assets/img/founder-918.webp";
import founderMoving from "@/assets/video/founder-moving.mp4";
import Heading from "../UI/Heading";
import Picture from "../UI/Picture";
import { motion } from "@/lib/motion";
import { site } from "@/lib/site";

export default function About() {
  return (
    <section data-section="about" data-g="top:400" id="about" className="scroll-mt-16 md:scroll-mt-24" aria-label="About the company">
      <div className="mt-20 border-t border-secondary-600/10 pt-12">
        <div {...motion({ y: 50, t: 0.8, ease: "soft" })}>
          <Heading title="about the company" />
        </div>

        <div className="mt-10 flex flex-col items-start gap-8 md:flex-row lg:gap-10">
          <div
            data-h=""
            data-video={founderMoving}
            style={{ "--h": "scale(1.05) rotateY(5deg)", "--ht": "1s var(--soft)" }}
            className="photo group relative w-[90vw] max-w-full overflow-hidden rounded-md md:sticky md:top-28 md:w-1/2"
          >
            <Picture
              files={[founderSmall, founderLarge]}
              sizes="(min-width: 768px) 44vw, 90vw"
              alt={`${site.founder}, founder of ${site.name}`}
              className="aspect-square h-auto w-full rounded-md object-cover object-center transition-transform duration-300 ease-in-out group-hover:scale-110 md:aspect-[918/1080]"
            />
            <div className="pointer-events-none absolute inset-0 rounded-md border-2 border-secondary-600 opacity-0 shadow-[0_0_30px_rgba(209,209,199,0.3)] transition-opacity duration-300 ease-in-out group-hover:opacity-30" />
          </div>

          <div className="top-20 sm:sticky md:top-28 md:w-1/2 lg:top-32">
            <div className="w-full space-y-4 2xl:space-y-10">
              <h3 {...motion({ when: "g", y: 40, t: 1.25, ease: "p4o" })} className="text-heading-3 2xl:text-7xl font-semibold leading-tight">
                A brief intro, who are we?
              </h3>
              <div {...motion({ when: "g", y: 40, t: 1.25, d: 0.2, ease: "p4o" })} className="space-y-6 text-body-1 2xl:text-4xl">
                <p>
                  {site.name} is a software company based in Enugu, Nigeria. We specialize in website development, web
                  applications, cross-platform mobile apps, AI applications, and backend systems.
                </p>
                <p>
                  We provide services to clients worldwide and build our own products. Our approach combines clean code
                  architecture with thoughtful design, delivering scalable solutions from concept to launch.
                </p>
                <p>
                  <span className="font-semibold">Our founder.</span> {site.founder} is a fullstack software engineer,
                  an AI engineer and the founder of {site.name}. The projects on this page include work delivered before the company
                  was incorporated in November 2025.{" "}
                  <a
                    className="underline duration-300 ease-in-out hover:text-secondary-700"
                    href="https://youtube.com/shorts/f7kedhflEpc?si=dXaI28b4v1SsK0M8"
                    target="_blank"
                    rel="noreferrer"
                  >
                    Watch on YouTube
                  </a>
                </p>
                <blockquote className="border-l-2 border-secondary-600/40 pl-5 md:pl-6">
                  <p className="text-balance font-general text-[clamp(1.5rem,2.5vw,2.1rem)] font-medium leading-snug tracking-headings text-secondary-700 2xl:text-5xl 2xl:leading-snug">
                    “God gives the logic, we write the code”
                  </p>
                </blockquote>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
