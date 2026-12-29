import Link from "next/link";

import Logo from "./Logo";
import { motion, spring } from "@/lib/motion";

const links = [
  { href: "/#about", label: "About" },
  { href: "/#services", label: "Services" },
  { href: "/#works", label: "Projects" },
];

export default function NavBar() {
  return (
    <header
      {...motion({ when: "now", y: "-100%", opacity: 1, t: 3, d: 0.5, ease: "p4io" })}
      className="site-header fixed top-0 z-50 flex w-full items-center justify-between bg-secondary-100 px-5 py-3"
    >
      <Link href="/#hero" className="z-50">
        <Logo className="h-[40px] md:h-[80px]" />
      </Link>
      <nav className="space-x-7 font-grotesk text-body-3 sm:block" aria-label="Main">
        {links.map(({ href, label }) => (
          <Link key={href} href={href} {...spring("translateY(-2px) scale(1.1)")} className="relative hidden md:inline-block">
            {label}
          </Link>
        ))}
        <Link href="/#contact" {...spring("translateY(-2px) scale(1.05)")} className="button cta relative inline-block">
          <span className="text-sm size5:text-base">Let&apos;s Talk.</span>
        </Link>
      </nav>
    </header>
  );
}
