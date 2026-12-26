"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { MessageCircle } from "lucide-react";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

export function FloatingWhatsApp() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 280);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const href = buildWhatsAppUrl(
    "Hello RK Packaging, I would like to enquire about packaging boxes and cake bases."
  );

  return (
    <AnimatePresence>
      {visible && (
        <motion.a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat with RK Packaging on WhatsApp"
          initial={{ opacity: 0, y: 16, scale: 0.94 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 16, scale: 0.94 }}
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="group fixed right-5 bottom-5 z-40 inline-flex items-center gap-2.5 border border-gold/45 bg-ink/95 px-4 py-3 text-ivory shadow-[0_14px_38px_rgba(0,0,0,0.28)] backdrop-blur-md transition-all duration-300 hover:border-gold hover:bg-charcoal sm:right-7 sm:bottom-7"
        >
          <span className="flex h-7 w-7 items-center justify-center bg-gold text-ink transition-transform duration-300 group-hover:scale-105">
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
          </span>
          <span className="hidden pr-1 text-[11px] font-semibold uppercase tracking-[0.16em] sm:inline">
            WhatsApp
          </span>
        </motion.a>
      )}
    </AnimatePresence>
  );
}
