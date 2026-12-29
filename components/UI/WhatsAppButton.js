import Icon from "./Icon";
import { motion } from "@/lib/motion";
import { site } from "@/lib/site";

export default function WhatsAppButton() {
  return (
    <a
      href={site.whatsapp}
      target="_blank"
      rel="noreferrer"
      aria-label="Chat with us on WhatsApp"
      title="Chat with us on WhatsApp"
      {...motion({ when: "now", scale: 0, t: 0.7, d: 1, ease: "s260", hover: "scale(1.1)", hoverT: ".7s var(--s260) 1s" })}
      className="fixed bottom-5 right-5 z-[9999] flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg shadow-black/30 md:bottom-8 md:right-8 md:h-16 md:w-16"
    >
      <span className="absolute inset-0 -z-10 animate-ping rounded-full bg-[#25D366] opacity-40" />
      <Icon name="whatsapp" className="h-8 w-8 md:h-9 md:w-9" />
    </a>
  );
}
