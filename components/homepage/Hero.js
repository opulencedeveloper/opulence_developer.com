import { motion } from "@/lib/motion";

const rise = { when: "now", y: 384, opacity: 1, t: 2, d: 0.85, ease: "p4io" };

export default function Hero() {
  return (
    <section
      id="hero"
      className="hero relative flex min-h-screen w-full select-none items-center justify-center overflow-hidden pb-12 pt-20 md:pb-16 md:pt-24 2xl:pb-20"
      aria-label="Introduction"
    >
      <div className="z-10 mt-4 flex w-full flex-col items-center text-accent-300 2xl:mt-16 2xl:space-y-16">
        <h1 className="flex flex-col items-center text-title font-bold uppercase 2xl:space-y-16 2xl:text-[10vw]">
          <span
            {...motion({ when: "now", x: -100, rotateY: "-90deg", t: 1.2, d: 0.5, ease: "soft", hover: "translateX(20px) scale(1.05)" })}
            className="title block font-general 2xl:py-16"
          >
            <span {...motion(rise)} className="block font-general">Opulence </span>
          </span>
          <span
            {...motion({ when: "now", x: 100, rotateY: "90deg", t: 1.2, d: 0.7, ease: "soft", hover: "translateX(-20px) scale(1.05)" })}
            className="title block font-general 2xl:py-16"
          >
            <span {...motion(rise)} className="font-outline-3 md:font-outline-4 block font-general text-transparent">Developer </span>
          </span>
          <span
            {...motion({ when: "now", y: 100, scale: 0.8, t: 1.2, d: 0.9, ease: "soft", hover: "translateY(-10px) scale(1.1)" })}
            className="title block font-general 2xl:py-16"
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

        <div {...motion({ when: "now", y: 30, t: 1.2, ease: "soft" })} className="relative z-20 mt-6 px-5 text-center 2xl:mt-8">
          <div className="slogan relative inline-flex items-center gap-3 rounded-r-md border-l-2 border-secondary-600/40 bg-secondary-600/5 px-6 py-3 font-bold uppercase backdrop-blur-sm md:px-8 md:py-4">
            <span className="text-sm text-secondary-700 md:text-base" aria-hidden="true">{"//"}</span>
            <p className="text-base text-secondary-700 md:text-xl 2xl:text-2xl">
              <span className="inline-block">God gives the logic,</span>{" "}
              <span className="inline-block font-semibold">we write the code</span>
            </p>
          </div>
        </div>
      </div>

      <div className="hero-frame absolute mx-auto h-full w-full overflow-hidden rounded-md opacity-50">
        <div className="hero-image h-full w-full scale-110 rounded-md opacity-50" />
        <div className="absolute inset-0 animate-[spin_20s_linear_infinite] bg-gradient-to-tr from-transparent via-white/5 to-transparent" />
      </div>
    </section>
  );
}
