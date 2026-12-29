import Logo from "./Logo";
import { motion } from "@/lib/motion";
import { site } from "@/lib/site";

export default function Footer() {
  return (
    <footer {...motion({ y: 50, t: 0.6 })} className="mt-14 px-5 pb-24 pt-4 text-body-4 md:pb-28 md:text-body-3">
      <Logo className="mb-6 h-[40px] md:h-[80px]" />
      <div className="flex items-end justify-between">
        <div {...motion({ x: -30, t: 0.6, d: 0.2 })} className="flex flex-col justify-between md:w-[68vw] md:flex-row md:gap-6 lg:w-[57.5vw]">
          <div data-h="" style={{ "--h": "translateX(5px) scale(1.05)", "--ht": ".45s var(--s500)" }} className="flex space-x-1">
            <span>&copy;</span>
            <span data-year="">{new Date().getFullYear()}</span>
            <span className="font-extrabold uppercase 2xl:text-body-1">{site.name}</span>
          </div>
          <div data-h="" style={{ "--h": "scale(1.05)", "--ht": ".45s var(--s500)" }}>
            <span className="inline-block animate-[beat_2s_ease-in-out_infinite] text-body-4 2xl:text-body-1">
              Site designed and coded with ❤️‍🔥
            </span>
          </div>
        </div>
        <a
          href="#hero"
          data-top=""
          {...motion({ x: 30, t: 0.6, d: 0.3, hover: "translateY(-5px) scale(1.1)", hoverT: ".6s ease-in-out .3s" })}
          className="flex w-fit items-center space-x-2 2xl:text-body-1"
        >
          <span className="font-extrabold uppercase duration-200 hover:font-black">BACK TO TOP</span>
          <span className="animate-[bob_2s_ease-in-out_infinite]">
            <svg className="-rotate-90" width="24" height="24" viewBox="0 0 200 200" fill="none" aria-hidden="true">
              <path
                fillRule="evenodd"
                clipRule="evenodd"
                d="M0 0V50L100 100L0 150V200L100 150V200L200 150V50L100 0V50L0 0ZM100 50V150L200 100L100 50Z"
                fill="#D1D1C7"
              />
            </svg>
          </span>
        </a>
      </div>
    </footer>
  );
}
