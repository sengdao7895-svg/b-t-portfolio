import type { useLanguage } from "@/hooks/useLanguage";
import { Linkedin } from "lucide-react";
import {
  SiFacebook,
  SiInstagram,
  SiTiktok,
  SiX,
  SiYoutube,
} from "react-icons/si";

const socialLinks = [
  {
    id: "facebook",
    href: "https://facebook.com",
    icon: SiFacebook,
    label: "Facebook",
    color: "hover:text-blue-500",
  },
  {
    id: "instagram",
    href: "https://instagram.com",
    icon: SiInstagram,
    label: "Instagram",
    color: "hover:text-pink-500",
  },
  {
    id: "linkedin",
    href: "https://linkedin.com",
    icon: null,
    label: "LinkedIn",
    color: "hover:text-blue-400",
    isLucide: true,
  },
  {
    id: "twitter",
    href: "https://twitter.com",
    icon: SiX,
    label: "Twitter / X",
    color: "hover:text-foreground",
  },
  {
    id: "youtube",
    href: "https://youtube.com",
    icon: SiYoutube,
    label: "YouTube",
    color: "hover:text-red-500",
  },
  {
    id: "tiktok",
    href: "https://tiktok.com",
    icon: SiTiktok,
    label: "TikTok",
    color: "hover:text-foreground",
  },
];

export function Footer({ t }: { t: ReturnType<typeof useLanguage>["t"] }) {
  const hostname =
    typeof window !== "undefined" ? window.location.hostname : "";
  const caffeineUrl = `https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(hostname)}`;

  function scrollToContact() {
    document
      .querySelector('[data-section="contact"]')
      ?.scrollIntoView({ behavior: "smooth" });
  }

  return (
    <footer className="bg-card border-t border-border">
      {/* Gradient accent bar */}
      <div className="h-1 w-full bg-gradient-to-r from-primary via-secondary to-accent" />

      <div className="max-w-5xl mx-auto px-6 md:px-12 py-10">
        {/* Brand row */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6 mb-8">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <div
                className="w-10 h-10 rounded-full bg-gradient-to-br from-primary via-secondary to-accent
                  flex items-center justify-center shadow-md"
              >
                <span className="text-white font-display font-bold text-sm">
                  B&T
                </span>
              </div>
              <div>
                <p className="font-display font-bold text-foreground text-lg leading-none">
                  B&amp;T Portfolio
                </p>
                <p className="text-xs text-muted-foreground">
                  {t.hero.tagline}
                </p>
              </div>
            </div>
          </div>

          {/* Social icons */}
          <div className="flex items-center gap-3 flex-wrap">
            {socialLinks.map(
              ({ id, href, icon: Icon, label, color, isLucide }) => (
                <a
                  key={id}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  data-ocid={`footer.social.${id}`}
                  className={`text-muted-foreground text-xl transition-smooth hover:scale-110 ${color}`}
                >
                  {isLucide ? <Linkedin size={18} /> : Icon ? <Icon /> : null}
                </a>
              ),
            )}
          </div>
        </div>

        {/* Bottom row */}
        <div
          className="border-t border-border pt-6 flex flex-col sm:flex-row items-start sm:items-center
            justify-between gap-4 flex-wrap"
        >
          <div className="text-sm text-muted-foreground">
            <p className="font-bold text-foreground">{t.footer.copyright}</p>
            <p className="text-xs mt-0.5">
              <a
                href={caffeineUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-accent hover:underline"
              >
                Built with love using caffeine.ai
              </a>
            </p>
          </div>
          <nav
            className="flex items-center gap-4 text-xs text-muted-foreground"
            aria-label="Footer navigation"
          >
            <button
              type="button"
              data-ocid="footer.privacy_link"
              className="hover:text-foreground transition-smooth"
            >
              {t.footer.privacyPolicy}
            </button>
            <button
              type="button"
              data-ocid="footer.terms_link"
              className="hover:text-foreground transition-smooth"
            >
              {t.footer.terms}
            </button>
            <button
              type="button"
              data-ocid="footer.contact_link"
              onClick={scrollToContact}
              className="hover:text-foreground transition-smooth"
            >
              {t.footer.contact}
            </button>
          </nav>
        </div>
      </div>
    </footer>
  );
}
