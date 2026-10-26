import { Icon } from "@iconify/react";
import { motion } from "framer-motion";
import { sendMessageHandler } from "@/helpers/whatsapp";

export default function WhatsAppButton() {
  return (
    <motion.button
      type="button"
      onClick={sendMessageHandler}
      aria-label="Chat with me on WhatsApp"
      title="Chat with me on WhatsApp"
      className="fixed bottom-5 right-5 z-[9999] flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg shadow-black/30 md:bottom-8 md:right-8 md:h-16 md:w-16"
      initial={{ opacity: 0, scale: 0 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 1, type: "spring", stiffness: 260, damping: 20 }}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
    >
      <span className="absolute inset-0 -z-10 animate-ping rounded-full bg-[#25D366] opacity-40" />
      <Icon icon="ic:baseline-whatsapp" className="h-8 w-8 md:h-9 md:w-9" />
    </motion.button>
  );
}
