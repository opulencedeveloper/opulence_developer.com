import Heading from "../UI/Heading";
import Icon from "../UI/Icon";
import { motion, spring } from "@/lib/motion";
import { site } from "@/lib/site";

const input =
  "peer block w-full appearance-none border-0 border-b border-accent-100 bg-transparent px-0 py-2.5 focus:border-b-2 focus:outline-none focus:ring-0";
const label =
  "absolute top-3 -z-10 origin-[0] -translate-y-6 scale-75 transform text-body-3 text-secondary-700 duration-300 peer-placeholder-shown:translate-y-0 peer-placeholder-shown:scale-100 peer-focus:left-0 peer-focus:-translate-y-6 peer-focus:scale-75 2xl:text-body-2";

export default function Contact() {
  return (
    <section data-section="contact" id="contact" className="my-[10%] scroll-mt-16 overflow-hidden md:scroll-mt-24" aria-label="Contact us">
      <Heading title="Contact" />
      <div data-g="bottom:180" className="mt-10 flex flex-col gap-20 md:grid md:grid-cols-6 md:px-12">
        <div className="col-span-4">
          <h3 {...motion({ when: "g", y: 40, t: 1.25, ease: "p4o" })} className="max-w-lg text-heading-3 font-semibold leading-tight 2xl:max-w-3xl 2xl:text-7xl">
            Have an awesome idea? Let&apos;s bring it to life.
          </h3>
          <p {...motion({ when: "g", y: 40, t: 1.25, d: 0.2, ease: "p4o" })} className="mt-4 max-w-md text-body-2 text-accent-100 2xl:max-w-2xl 2xl:text-4xl">
            We are currently available for work. We are accepting new projects starting from today.
          </p>

          <form {...motion({ y: 30, t: 0.6, d: 0.3 })} id="contact-form" action="/api/project-enquiry" method="POST" autoComplete="on" className="mt-10 font-grotesk">
            <div className="grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2">
              <div {...motion({ x: -20, t: 0.5, d: 0.4, hover: "translateX(5px) scale(1.02)" })} className="relative z-0">
                <input required type="text" id="name" name="name" autoComplete="name" maxLength={100} className={input} placeholder=" " />
                <label htmlFor="name" className={label}>Your name</label>
              </div>
              <div {...motion({ x: 20, t: 0.5, d: 0.5, hover: "translateX(-5px) scale(1.02)" })} className="relative z-0">
                <input required type="email" id="email" name="email" autoComplete="email" maxLength={200} className={input} placeholder=" " />
                <label htmlFor="email" className={label}>Your email</label>
              </div>
              <div {...motion({ y: 20, t: 0.5, d: 0.6, hover: "scale(1.01)" })} className="relative z-0 sm:col-span-2">
                <textarea required id="message" name="message" rows="5" maxLength={5000} className={input} placeholder=" "></textarea>
                <label htmlFor="message" className={label}>Your message</label>
              </div>
            </div>
            {/* Trap for spam robots: hidden from people and screen readers. */}
            <div className="hidden" aria-hidden="true">
              <input type="text" name="leave_empty" tabIndex={-1} autoComplete="off" />
            </div>
            <button
              type="submit"
              {...motion({ scale: 0.9, t: 0.5, d: 0.7, hover: "scale(1.05)", hoverT: ".2s ease" })}
              className="button send mt-10 border hover:border-accent-400 hover:bg-transparent hover:text-accent-400"
            >
              <span className="send-label">Send Message</span>
              <span className="spinner" aria-hidden="true" />
            </button>
          </form>
        </div>

        <div {...motion({ x: 50, t: 0.6, d: 0.3 })} className="col-span-2 grid grid-cols-1 gap-x-4 gap-y-8 text-accent-300 sm:grid-cols-2 sm:gap-y-0 md:grid-cols-1">
          <div {...motion({ y: 20, t: 0.5, d: 0.4 })} className="space-y-3">
            <h4 className="text-body-1 font-semibold 2xl:text-4xl">Contact Details</h4>
            <div className="flex flex-col space-y-3 text-body-2 2xl:text-3xl">
              <a href={`mailto:${site.email}`} {...spring("translateX(5px) scale(1.05)")} className="relative w-fit">
                {site.email}
              </a>
              <a href={site.whatsapp} target="_blank" rel="noreferrer" {...spring("translateX(5px) scale(1.05)")} className="relative w-fit">
                <span className="shake-infinite">Click to WhatsApp us</span>
              </a>
            </div>
          </div>

          <div {...motion({ y: 20, t: 0.5, d: 0.5 })} className="space-y-3">
            <h4 className="text-body-1 font-semibold 2xl:text-4xl">Digital Spaces</h4>
            <div className="space-y-3 text-body-2 2xl:text-3xl">
              {site.socials.map(({ name, icon, url }) => (
                <a key={name} href={url} target="_blank" rel="noreferrer" {...spring("translateX(5px) scale(1.05)")} className="group flex w-fit items-center space-x-2">
                  <span className="wiggle"><Icon name={icon} color="#666" /></span>
                  <span>{name}</span>
                </a>
              ))}
            </div>
          </div>

          <div {...motion({ y: 20, t: 0.5, d: 0.6 })} className="space-y-3">
            <h4 className="text-body-1 font-semibold 2xl:text-4xl">Location</h4>
            <p className="animate-[dim-soft_2s_ease-in-out_infinite] text-body-2 2xl:text-3xl">
              Enugu, Nigeria <br />
              <span data-clock="" className="inline-block min-h-[1.5em]"></span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
