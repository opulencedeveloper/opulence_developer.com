import { motion } from "@/lib/motion";

const rise = { when: "now", y: 384, opacity: 1, t: 2, d: 0.85, ease: "p4io" };

export default function Hero() {
  return (
    <section
      id="hero"
      className="hero relative flex w-full select-none flex-col items-center overflow-hidden pb-3 pt-20 md:pb-5 md:pt-[8.5rem]"
      aria-label="Introduction"
    >
      <div className="z-10 flex w-full flex-1 flex-col items-center justify-center text-accent-300">
        <h1 className="hero-title flex flex-col items-center font-bold uppercase">
          <span
            {...motion({ when: "now", x: -100, rotateY: "-90deg", t: 1.2, d: 0.5, ease: "soft", hover: "translateX(20px) scale(1.05)" })}
            className="title block font-general"
          >
            <span {...motion(rise)} className="block font-general">Opulence </span>
          </span>
          <span
            {...motion({ when: "now", x: 100, rotateY: "90deg", t: 1.2, d: 0.7, ease: "soft", hover: "translateX(-20px) scale(1.05)" })}
            className="title block font-general"
          >
            <span {...motion(rise)} className="font-outline-3 md:font-outline-4 block font-general text-transparent">Developer </span>
          </span>
          <span
            {...motion({ when: "now", y: 100, scale: 0.8, t: 1.2, d: 0.9, ease: "soft", hover: "translateY(-10px) scale(1.1)" })}
            className="title block font-general"
          >
            <span {...motion(rise)} className="block font-general">Ltd</span>
          </span>
        </h1>

        <p
          {...motion({ when: "now", y: 30, opacity: 1, t: 1.2, ease: "soft" })}
          className="mt-4 max-w-2xl text-balance px-5 text-center text-body-1 2xl:max-w-5xl 2xl:text-4xl"
        >
          We build AI applications, websites, mobile apps and backend systems for clients worldwide, from first idea to
          launch. <a href="#contact" className="underline duration-300 ease-in-out hover:text-secondary-700">Contact us</a>{" "}
          to start your project.
        </p>
      </div>

      <div {...motion({ when: "now", y: 30, t: 1.2, ease: "soft" })} className="z-20 mt-2 md:mt-4">
        <a
          href="#role"
          className="scroll-sign flex flex-col items-center gap-2 px-4 py-2 sm:px-6 text-xs font-medium uppercase text-secondary-700 hover:text-accent-300 2xl:text-base"
        >
          <span className="pl-[0.3em] tracking-[0.3em]">Scroll down</span>
          <svg className="scroll-arrow" width="12" height="28" viewBox="0 0 12 28" fill="none" stroke="currentColor" aria-hidden="true">
            <path d="M6 0v27M1 22l5 5 5-5" />
          </svg>
        </a>
      </div>

      <div className="hero-frame absolute inset-0 h-full w-full overflow-hidden rounded-md opacity-50">
        <div className="hero-image h-full w-full scale-110 rounded-md opacity-50" />
        <div className="absolute inset-0 animate-[spin_20s_linear_infinite] bg-gradient-to-tr from-transparent via-white/5 to-transparent" />
      </div>
    </section>
  );
}
