import { motion } from "@/lib/motion";

export default function ServiceUi({ title, description, items }) {
  return (
    <div data-g="bottom:150" className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 md:gap-24">
      <div className="space-y-6">
        <div className="space-y-3 2xl:space-y-10">
          <h3 {...motion({ when: "g", y: 40, t: 1.25, ease: "p4o" })} className="text-heading-3 2xl:text-7xl font-semibold leading-tight">
            {title}
          </h3>
          <p {...motion({ when: "g", y: 40, t: 1.25, d: 0.2, ease: "p4o" })} className="max-w-md xl:max-w-2xl text-body-1 2xl:text-3xl">
            {description}
          </p>
        </div>
        <div data-a="g" className="grow-line h-1 w-full bg-accent-100 opacity-50 md:hidden"></div>
      </div>

      <ul
        {...motion({ when: "g", y: 40, t: 1.25, d: 0.5, ease: "p4o" })}
        className="select-none leading-[2.3rem] text-secondary-600 md:leading-[2.5rem] lg:leading-[3.4rem]"
      >
        {items.map((item, i) => (
          <li
            key={item}
            {...motion({ x: -30, t: 0.6, d: i * 0.1 + 0.5, ease: "soft", hover: "translateX(20px) scale(1.1)" })}
            className="glow font-general text-special 2xl:text-7xl font-extrabold"
          >
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}
