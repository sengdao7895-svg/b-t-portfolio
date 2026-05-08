import {
  type Language,
  languageFlags,
  languageNames,
} from "@/data/translations";
import type { TranslationSet } from "@/data/translations";
import {
  Briefcase,
  Calendar,
  ChevronLeft,
  ChevronRight,
  Code2,
  FolderOpen,
  GraduationCap,
  Home,
  Mail,
  MapPin,
  Moon,
  Phone,
  Sun,
  User,
} from "lucide-react";
import { Linkedin } from "lucide-react";
import { useState } from "react";
import { SiFacebook, SiInstagram, SiX, SiYoutube } from "react-icons/si";

interface SidebarProps {
  t: TranslationSet;
  isDark: boolean;
  onToggleTheme: () => void;
  language: Language;
  onSetLanguage: (lang: Language) => void;
  activeSection: string;
  onNavigate: (section: string) => void;
  collapsed: boolean;
  onCollapsedChange: (val: boolean) => void;
  mobileOpen: boolean;
  onMobileClose: () => void;
}

const skills = [
  { label: "HTML", pct: 98 },
  { label: "CSS", pct: 87 },
  { label: "JavaScript", pct: 69 },
  { label: "MySQL", pct: 69 },
];

const langs: Language[] = ["en", "lo", "th", "vi", "zh", "my"];

const navItems = [
  { id: "home", icon: Home, key: "home" as const },
  { id: "about", icon: User, key: "about" as const },
  { id: "skills", icon: Code2, key: "skills" as const },
  { id: "education", icon: GraduationCap, key: "education" as const },
  { id: "experience", icon: Briefcase, key: "experience" as const },
  { id: "portfolio", icon: FolderOpen, key: "portfolio" as const },
  { id: "contact", icon: Mail, key: "contact" as const },
];

export function Sidebar({
  t,
  isDark,
  onToggleTheme,
  language,
  onSetLanguage,
  activeSection,
  onNavigate,
  collapsed,
  onCollapsedChange,
  mobileOpen,
  onMobileClose,
}: SidebarProps) {
  const [langMenuOpen, setLangMenuOpen] = useState(false);

  return (
    <aside
      data-ocid="sidebar"
      className={`fixed left-0 top-0 h-full z-40 flex flex-col transition-all duration-300 ease-in-out
        bg-card border-r border-border shadow-xl
        ${collapsed ? "w-16" : "w-64"}
        ${
          // On mobile: hidden by default, slide in when mobileOpen
          mobileOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"
        }`}
    >
      {/* Toggle button — visible on md+ */}
      <button
        type="button"
        data-ocid="sidebar.toggle"
        onClick={() => onCollapsedChange(!collapsed)}
        aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
        className="absolute -right-3 top-6 z-50 w-6 h-6 rounded-full bg-primary text-primary-foreground
          hidden md:flex items-center justify-center shadow-md hover:scale-110 transition-smooth"
      >
        {collapsed ? <ChevronRight size={12} /> : <ChevronLeft size={12} />}
      </button>

      {/* Mobile close button */}
      <button
        type="button"
        data-ocid="sidebar.mobile_close"
        onClick={onMobileClose}
        aria-label="Close sidebar"
        className="absolute top-3 right-3 z-50 w-7 h-7 rounded-full bg-muted
          md:hidden flex items-center justify-center text-muted-foreground
          hover:bg-destructive/15 hover:text-destructive transition-smooth"
      >
        <span className="text-sm font-bold leading-none">✕</span>
      </button>

      <div className="flex-1 overflow-y-auto overflow-x-hidden scrollbar-thin">
        {/* Avatar + Name */}
        <div
          className={`flex flex-col items-center py-6 px-3 ${
            collapsed ? "pt-4 pb-2" : ""
          }`}
        >
          <div
            className="relative w-16 h-16 rounded-full flex items-center justify-center shrink-0
              bg-gradient-to-br from-primary via-secondary to-accent shadow-lg"
          >
            <span className="text-white font-display font-bold text-xl tracking-tight select-none">
              B&T
            </span>
            <span className="absolute bottom-0 right-0 w-4 h-4 rounded-full bg-green-500 border-2 border-card" />
          </div>
          {!collapsed && (
            <div className="mt-3 text-center fade-in">
              <p className="font-display font-bold text-foreground text-base leading-tight">
                B&T
              </p>
              <p className="text-xs text-muted-foreground mt-0.5">
                {t.hero.tagline}
              </p>
            </div>
          )}
        </div>

        {!collapsed && (
          <>
            {/* Personal Info */}
            <div className="px-4 pb-4 border-b border-border space-y-1.5 fade-in">
              <InfoRow
                icon={<User size={12} />}
                label={t.info.name}
                value="B&T"
              />
              <InfoRow
                icon={<Calendar size={12} />}
                label={t.info.dob}
                value="08/08/1963"
              />
              <InfoRow
                icon={<MapPin size={12} />}
                label={t.info.pob}
                value="Champasack, Laos PDR"
              />
              <InfoRow
                icon={<Phone size={12} />}
                label={t.info.tel}
                value="+81-70-6688-7667"
              />
              <InfoRow
                icon={<Mail size={12} />}
                label={t.info.email}
                value="sbounethone7851@gmail.com"
                small
              />
              <InfoRow
                icon={<MapPin size={12} />}
                label={t.info.address}
                value="P.O.Box 073, Km 20, Khamkeuth, Bolikhamxay, Laos PDR"
                small
              />
            </div>
          </>
        )}

        {/* Navigation */}
        <nav className="py-3 px-2" aria-label="Main navigation">
          {navItems.map(({ id, icon: Icon, key }) => (
            <button
              type="button"
              key={id}
              data-ocid={`sidebar.nav.${id}`}
              onClick={() => onNavigate(id)}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg mb-1
                text-sm font-medium transition-smooth group
                ${
                  activeSection === id
                    ? "bg-primary text-primary-foreground shadow-sm"
                    : "text-muted-foreground hover:bg-muted hover:text-foreground"
                }`}
              aria-current={activeSection === id ? "page" : undefined}
            >
              <Icon size={16} className="shrink-0" />
              {!collapsed && <span className="truncate">{t.nav[key]}</span>}
            </button>
          ))}
        </nav>

        {!collapsed && (
          <>
            {/* Skills Progress Bars */}
            <div className="px-4 pb-4 border-t border-border pt-3 fade-in">
              <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3">
                {t.sections.skills}
              </p>
              {skills.map(({ label, pct }) => (
                <div key={label} className="mb-3">
                  <div className="flex justify-between text-xs mb-1">
                    <span className="font-medium text-foreground">{label}</span>
                    <span className="text-muted-foreground">{pct}%</span>
                  </div>
                  <div className="h-1.5 bg-muted rounded-full overflow-hidden">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-primary to-accent
                        transition-all duration-1000 ease-out"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>

            {/* Social Links */}
            <div className="px-4 pb-4 border-t border-border pt-3 fade-in">
              <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3">
                Social
              </p>
              <div className="flex gap-2 flex-wrap">
                <SocialIcon
                  href="https://facebook.com"
                  icon={<SiFacebook />}
                  label="Facebook"
                  color="hover:text-blue-600"
                />
                <SocialIcon
                  href="https://linkedin.com"
                  icon={<Linkedin size={14} />}
                  label="LinkedIn"
                  color="hover:text-blue-500"
                />
                <SocialIcon
                  href="https://twitter.com"
                  icon={<SiX />}
                  label="X / Twitter"
                  color="hover:text-foreground"
                />
                <SocialIcon
                  href="https://instagram.com"
                  icon={<SiInstagram />}
                  label="Instagram"
                  color="hover:text-pink-500"
                />
                <SocialIcon
                  href="https://youtube.com"
                  icon={<SiYoutube />}
                  label="YouTube"
                  color="hover:text-red-500"
                />
              </div>
            </div>
          </>
        )}
      </div>

      {/* Bottom controls: theme + language */}
      <div
        className={`border-t border-border p-3 flex ${
          collapsed
            ? "flex-col items-center gap-2"
            : "items-center justify-between gap-2"
        }`}
      >
        {/* Theme toggle */}
        <button
          type="button"
          data-ocid="sidebar.theme_toggle"
          onClick={onToggleTheme}
          aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
          className="flex items-center gap-2 px-2 py-1.5 rounded-lg text-xs font-medium
            text-muted-foreground hover:bg-muted hover:text-foreground transition-smooth"
        >
          {isDark ? <Sun size={14} /> : <Moon size={14} />}
          {!collapsed && <span>{isDark ? "Light" : "Dark"}</span>}
        </button>

        {/* Language picker */}
        {!collapsed && (
          <div className="relative">
            <button
              type="button"
              data-ocid="sidebar.lang_toggle"
              onClick={() => setLangMenuOpen((o) => !o)}
              className="flex items-center gap-1.5 px-2 py-1.5 rounded-lg text-xs font-medium
                text-muted-foreground hover:bg-muted hover:text-foreground transition-smooth"
              aria-label="Change language"
              aria-expanded={langMenuOpen}
            >
              <span>{languageFlags[language]}</span>
              <span className="uppercase font-bold">{language}</span>
            </button>
            {langMenuOpen && (
              <div
                className="absolute bottom-full right-0 mb-1 bg-card border border-border
                  rounded-xl shadow-xl overflow-hidden z-50 min-w-[140px] fade-in"
              >
                {langs.map((lang) => (
                  <button
                    type="button"
                    key={lang}
                    data-ocid={`sidebar.lang.${lang}`}
                    onClick={() => {
                      onSetLanguage(lang);
                      setLangMenuOpen(false);
                    }}
                    className={`w-full flex items-center gap-2 px-3 py-2 text-xs text-left
                      transition-smooth
                      ${
                        lang === language
                          ? "bg-primary text-primary-foreground"
                          : "text-foreground hover:bg-muted"
                      }`}
                  >
                    <span>{languageFlags[lang]}</span>
                    <span>{languageNames[lang]}</span>
                  </button>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </aside>
  );
}

function InfoRow({
  icon,
  label,
  value,
  small,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  small?: boolean;
}) {
  return (
    <div className="flex items-start gap-1.5">
      <span className="text-accent mt-0.5 shrink-0">{icon}</span>
      <div className="min-w-0">
        <p className="text-[10px] font-semibold uppercase text-muted-foreground tracking-wide">
          {label}
        </p>
        <p
          className={`font-medium text-foreground leading-tight break-words ${
            small ? "text-[10px]" : "text-xs"
          }`}
        >
          {value}
        </p>
      </div>
    </div>
  );
}

function SocialIcon({
  href,
  icon,
  label,
  color,
}: {
  href: string;
  icon: React.ReactNode;
  label: string;
  color: string;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className={`text-muted-foreground transition-smooth hover:scale-110 text-base ${
        color
      }`}
    >
      {icon}
    </a>
  );
}
