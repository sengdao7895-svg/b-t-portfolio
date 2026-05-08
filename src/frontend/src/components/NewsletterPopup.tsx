import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import type { useLanguage } from "@/hooks/useLanguage";
import { Mail, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { toast } from "sonner";

export function NewsletterPopup({
  t,
}: { t: ReturnType<typeof useLanguage>["t"] }) {
  const [visible, setVisible] = useState(false);
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  useEffect(() => {
    const dismissed = sessionStorage.getItem("newsletter-dismissed");
    if (!dismissed) {
      const timer = setTimeout(() => setVisible(true), 3000);
      return () => clearTimeout(timer);
    }
  }, []);

  function dismiss() {
    setVisible(false);
    sessionStorage.setItem("newsletter-dismissed", "1");
  }

  function handleSubscribe(e: React.FormEvent) {
    e.preventDefault();
    setSubscribed(true);
    setTimeout(() => {
      dismiss();
      toast.success("Subscribed!", {
        description: "Thank you for joining the newsletter.",
      });
    }, 1200);
  }

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/55 backdrop-blur-sm"
          onClick={(e) => {
            if (e.target === e.currentTarget) dismiss();
          }}
          data-ocid="newsletter.dialog"
        >
          <motion.div
            initial={{ scale: 0.88, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.88, opacity: 0 }}
            transition={{ type: "spring", damping: 20 }}
            className="relative bg-card border border-border rounded-2xl shadow-2xl overflow-hidden"
            style={{ width: 348, maxWidth: "calc(100vw - 2rem)" }}
          >
            {/* Gradient decorative bar */}
            <div className="h-1.5 w-full bg-gradient-to-r from-primary via-secondary to-accent" />

            {/* Gradient background blob */}
            <div
              className="absolute top-0 right-0 w-40 h-40 rounded-full opacity-10
                bg-gradient-to-br from-primary to-accent -translate-y-1/2 translate-x-1/2"
              aria-hidden="true"
            />

            {/* Close button */}
            <button
              type="button"
              data-ocid="newsletter.close_button"
              onClick={dismiss}
              aria-label={t.buttons.close}
              className="absolute top-3 right-3 z-10 w-7 h-7 rounded-full bg-muted
                flex items-center justify-center text-muted-foreground
                hover:bg-destructive/15 hover:text-destructive transition-smooth"
            >
              <X size={14} />
            </button>

            <div className="p-6 pt-5">
              {/* Icon + title */}
              <div className="flex items-center gap-3 mb-2">
                <div
                  className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-accent
                    flex items-center justify-center text-white shrink-0 shadow-md"
                >
                  <Mail size={18} />
                </div>
                <h2 className="font-display font-bold text-foreground text-lg leading-tight">
                  {t.newsletter.title}
                </h2>
              </div>
              <p className="text-sm text-muted-foreground mb-5 leading-relaxed">
                {t.newsletter.description}
              </p>

              {!subscribed ? (
                <form onSubmit={handleSubscribe} className="space-y-3">
                  <Input
                    type="email"
                    data-ocid="newsletter.email_input"
                    placeholder={t.newsletter.emailPlaceholder}
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className="text-sm"
                  />
                  <Button
                    type="submit"
                    data-ocid="newsletter.subscribe_button"
                    className="w-full bg-gradient-to-r from-primary to-accent hover:opacity-90
                      text-white font-semibold text-sm"
                  >
                    {t.buttons.subscribe}
                  </Button>
                  <p className="text-center text-xs text-muted-foreground">
                    {t.newsletter.privacyNote}
                  </p>
                </form>
              ) : (
                <div
                  className="text-center py-4"
                  data-ocid="newsletter.success_state"
                >
                  <div className="w-12 h-12 rounded-full bg-green-500/15 flex items-center justify-center mx-auto mb-3">
                    <span className="text-green-500 text-2xl">✓</span>
                  </div>
                  <p className="font-semibold text-foreground">
                    {t.newsletterSuccess.heading}
                  </p>
                  <p className="text-xs text-muted-foreground mt-1">
                    {t.newsletterSuccess.body}
                  </p>
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
