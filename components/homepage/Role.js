import { motion } from "@/lib/motion";

// Each word with its width in the real font, in em. The fixed width keeps the
// line breaks the same while the real font downloads, so nothing jumps. When a
// word changes, measure its new width.
const words = [
  ["We", 1.35],
  ["craft", 1.993],
  ["digital", 2.375],
  ["masterpieces", 5.52],
  ["line", 1.383],
  ["by", 0.955],
  ["line,", 1.559],
  ["transforming", 5.263],
  ["code", 2.02],
  ["into", 1.502],
  ["innovation,", 4.314],
  ["bytes", 2.191],
  ["into", 1.502],
  ["brilliance,", 3.812],
  ["and", 1.502],
  ["algorithms", 4.283],
  ["into", 1.502],
  ["art.", 1.422],
];

export default function Role() {
  return (
    <section id="role" tabIndex={-1} data-section="role" className="my-20 flex scroll-mt-16 outline-none md:scroll-mt-24 select-none flex-col items-center justify-center overflow-hidden py-10 md:my-[12%]" aria-label="What we do">
      <div className="flex w-full items-center space-x-20">
        <p
          {...motion({ when: "far", y: 50, t: 0.8, ease: "soft" })}
          className="font-general text-heading-1 font-medium leading-[1.25em] tracking-headings text-secondary-400 md:leading-[1.08em]"
        >
          {words.map(([word, em], i) => (
            <span
              key={i}
              {...motion({ y: 20, rotateX: "-90deg", t: 0.5, d: i * 0.05, ease: "soft", hover: "scale(1.1)", style: { width: `${em}em` } })}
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
