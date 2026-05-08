import { ChevronUp } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { SiWhatsapp } from "react-icons/si";

export function FloatingButtons() {
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    function handleScroll() {
      setShowBackToTop(window.scrollY > 300);
    }
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col-reverse gap-3 items-center">
      {/* Back to top — appears first in DOM but renders above WhatsApp visually */}
      <AnimatePresence>
        {showBackToTop && (
          <motion.button
            type="button"
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            aria-label="Back to top"
            data-ocid="floating.back_to_top_button"
            className="w-12 h-12 rounded-full bg-primary hover:bg-primary/90
              flex items-center justify-center text-primary-foreground shadow-lg hover:shadow-xl
              transition-smooth hover:scale-110"
          >
            <ChevronUp size={20} />
          </motion.button>
        )}
      </AnimatePresence>

      {/* WhatsApp */}
      <motion.a
        href="https://wa.me/817066887667"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        data-ocid="floating.whatsapp_button"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 1, type: "spring" }}
        className="w-12 h-12 rounded-full bg-green-500 hover:bg-green-600
          flex items-center justify-center text-white shadow-lg hover:shadow-xl
          transition-smooth hover:scale-110"
      >
        <SiWhatsapp size={22} />
      </motion.a>
    </div>
  );
}
