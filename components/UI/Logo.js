import logo from "@/assets/img/company-logo.webp";
import symbol from "@/assets/img/company-symbol.webp";
import { site } from "@/lib/site";

// The logo file is white. On light sections the .logo class darkens its colour
// only; the shape is never changed. Phones get the symbol, larger screens the
// full logo.
export default function Logo({ className = "" }) {
  return (
    <picture>
      <source media="(min-width: 768px)" srcSet={logo.src} width={logo.width} height={logo.height} />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={symbol.src} width={symbol.width} height={symbol.height} alt={site.name} className={`logo w-auto ${className}`} />
    </picture>
  );
}
