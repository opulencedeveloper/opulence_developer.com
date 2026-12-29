import HeadingSVG from "./HeadingSVG";
import { motion } from "@/lib/motion";

export default function Heading({ title }) {
  return (
    <div className="section-heading select-none" data-g="top:550">
      <div
        {...motion({ when: "g", y: 224, t: 1, ease: "p4o" })}
        className="heading flex items-center justify-center space-x-[3%]"
      >
        <HeadingSVG />
        <h2 className="w-fit text-center text-5xl sm:text-heading-2 font-medium uppercase text-secondary-600">
          {title}
        </h2>
        <HeadingSVG />
      </div>
    </div>
  );
}
