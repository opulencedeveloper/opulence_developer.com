import Heading from "../UI/Heading";
import { motion } from "@/lib/motion";
import { faqs } from "@/lib/site";

export default function Faq() {
  return (
    <section id="questions" className="my-[10%]" aria-label="Questions and answers">
      <Heading title="questions" />
      <div className="mt-10">
        {faqs.map(({ q, a }) => (
          <div key={q} data-g="bottom:150" className="grid grid-cols-1 gap-3 border-t border-secondary-600/10 py-8 md:grid-cols-2 md:gap-24">
            <h3 {...motion({ when: "g", y: 40, t: 1.25, ease: "p4o" })} className="text-works-title 2xl:text-5xl font-semibold leading-tight">
              {q}
            </h3>
            <p {...motion({ when: "g", y: 40, t: 1.25, d: 0.2, ease: "p4o" })} className="text-body-1 2xl:text-3xl">
              {a}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
