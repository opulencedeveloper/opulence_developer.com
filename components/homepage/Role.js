import { motion } from "@/lib/motion";

const words =
  "We craft digital masterpieces line by line, transforming code into innovation, bytes into brilliance, and algorithms into art.".split(" ");

export default function Role() {
  return (
    <section id="role" tabIndex={-1} data-section="role" className="my-20 flex scroll-mt-16 outline-none md:scroll-mt-24 select-none flex-col items-center justify-center overflow-hidden py-10 md:my-[12%]" aria-label="What we do">
      <div className="flex w-full items-center space-x-20">
        <p
          {...motion({ when: "far", y: 50, t: 0.8, ease: "soft" })}
          className="font-general text-heading-1 font-medium leading-[1.25em] tracking-headings text-secondary-400 md:leading-[1.08em]"
        >
          {words.map((word, i) => (
            <span
              key={i}
              {...motion({ y: 20, rotateX: "-90deg", t: 0.5, d: i * 0.05, ease: "soft", hover: "scale(1.1)" })}
              className="glow mr-3 inline-block md:mr-4"
            >
              {word + " "}
            </span>
          ))}
        </p>
      </div>
    </section>
  );
}
