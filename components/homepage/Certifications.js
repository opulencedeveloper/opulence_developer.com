import cert480 from "@/assets/img/cac-certificate-480.webp";
import cert800 from "@/assets/img/cac-certificate-800.webp";
import cert1099 from "@/assets/img/cac-certificate-1099.webp";
import Picture from "../UI/Picture";
import { motion } from "@/lib/motion";
import { site } from "@/lib/site";

export default function Certifications() {
  return (
    <section data-section="registration" id="registration" className="relative my-[10%]" aria-label="Company registration">
      <div className="mt-20 border-t border-secondary-600/10 pt-12">
        <div {...motion({ y: 30, t: 0.8, d: 0.2 })} className="relative">
          <div className="absolute -left-10 -top-10 h-32 w-32 rounded-full bg-secondary-600/5 blur-3xl" />
          <div className="absolute -bottom-10 -right-10 h-40 w-40 rounded-full bg-secondary-400/5 blur-3xl" />

          <div {...motion({ x: -20, t: 0.6, d: 0.3 })}>
            <h2 className="relative z-10 mb-3 text-3xl font-bold text-secondary-400 md:text-4xl 2xl:text-6xl">
              Company Registration
            </h2>
            <div className="mb-8 h-1 w-20 bg-gradient-to-r from-secondary-600 to-transparent" />
          </div>

          <div className="relative z-10 flex flex-col items-center md:items-start">
            <div
              {...motion({ y: 20, scale: 0.95, t: 0.6, d: 0.4, hover: "translateY(-5px)" })}
              className="group relative w-full max-w-5xl"
            >
              <div className="relative overflow-hidden rounded-2xl border border-secondary-600/20 bg-gradient-to-br from-secondary-600/10 via-secondary-600/5 to-secondary-400/10 shadow-2xl backdrop-blur-sm transition-all duration-500 hover:border-secondary-600/40 hover:shadow-[0_20px_60px_rgba(140,140,115,0.3)]">
                <div className="absolute inset-0 bg-gradient-to-br from-secondary-600/0 via-secondary-400/0 to-secondary-600/0 transition-all duration-700 group-hover:from-secondary-600/10 group-hover:via-secondary-400/5 group-hover:to-secondary-600/10" />
                <div className="absolute inset-0 opacity-0 transition-opacity duration-700 group-hover:opacity-100">
                  <div className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/10 to-transparent transition-transform duration-1000 group-hover:translate-x-full" />
                </div>

                <div className="relative p-8 md:p-10">
                  <div
                    {...motion({ scale: 0, rotate: "-180deg", t: 1.2, d: 0.5, ease: "s200" })}
                    className="mb-6 inline-flex items-center gap-2 rounded-full border border-secondary-600/30 bg-gradient-to-r from-secondary-600/20 to-secondary-400/20 px-4 py-2"
                  >
                    <svg className="h-5 w-5 text-secondary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
                    </svg>
                    <span className="text-sm font-semibold uppercase tracking-wider text-secondary-600">Registered</span>
                  </div>

                  <h3 {...motion({ x: -20, t: 0.6, d: 0.6 })} className="mb-6 text-2xl font-bold leading-tight text-secondary-400 md:text-3xl 2xl:text-5xl">
                    Corporate Affairs Commission
                    <br />
                    <span className="text-xl font-medium text-secondary-600/80 md:text-2xl 2xl:text-4xl">(CAC) Certificate</span>
                  </h3>

                  <div
                    {...motion({ scale: 0.9, t: 0.6, d: 0.7, hover: "scale(1.02)" })}
                    className="group/image relative overflow-hidden rounded-xl border border-secondary-600/20 bg-gradient-to-br from-secondary-600/10 to-secondary-400/5 p-4 shadow-inner"
                  >
                    <div className="absolute inset-0 bg-gradient-to-br from-secondary-600/20 via-transparent to-secondary-400/20 opacity-0 blur-xl transition-opacity duration-500 group-hover/image:opacity-100" />
                    <Picture
                      files={[cert480, cert800, cert1099]}
                      sizes="(min-width: 1184px) 910px, 75vw"
                      alt={`Certificate of incorporation of ${site.name}, company registration number ${site.registrationNumber}, issued by the Corporate Affairs Commission on ${site.incorporated}`}
                      className="relative z-10 h-auto w-full max-w-full rounded-lg border-2 border-secondary-600/30 shadow-2xl transition-all duration-500 group-hover/image:border-secondary-600/50"
                    />
                    <div className="pointer-events-none absolute inset-0 rounded-xl bg-gradient-to-t from-secondary-600/20 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover/image:opacity-100" />
                  </div>

                  <div {...motion({ y: 10, t: 0.6, d: 0.8 })} className="mt-6 flex items-start gap-3">
                    <svg className="mt-1.5 h-5 w-5 shrink-0 text-secondary-600/60" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <p className="text-base leading-relaxed text-secondary-600 md:text-lg 2xl:text-2xl">
                      {site.name} is a private company limited by shares, registered with the{" "}
                      <span className="font-semibold">Corporate Affairs Commission of Nigeria</span>. Company registration
                      number {site.registrationNumber}, incorporated on {site.incorporated}.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
