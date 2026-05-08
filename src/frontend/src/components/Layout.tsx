import { useLanguage } from "@/hooks/useLanguage";
import { useTheme } from "@/hooks/useTheme";
import { useEffect, useState } from "react";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { Sidebar } from "./Sidebar";

interface LayoutProps {
  children: React.ReactNode;
}

export function Layout({ children }: LayoutProps) {
  const { t, language, setLanguage } = useLanguage();
  const { isDark, toggleTheme } = useTheme();
  const [activeSection, setActiveSection] = useState("home");
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);

  // Intersection observer for active nav tracking
  useEffect(() => {
    const sections = document.querySelectorAll("[data-section]");
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(
              (entry.target as HTMLElement).dataset.section ?? "home",
            );
          }
        }
      },
      { threshold: 0.3 },
    );
    for (const s of Array.from(sections)) {
      observer.observe(s);
    }
    return () => observer.disconnect();
  }, []);

  function handleNavigate(section: string) {
    const el = document.querySelector(`[data-section="${section}"]`);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
    // Close mobile sidebar after navigating
    setMobileSidebarOpen(false);
  }

  return (
    <div
      className={`min-h-screen bg-background flex${
        sidebarCollapsed ? " sidebar-collapsed" : ""
      }`}
    >
      {/* Mobile overlay backdrop */}
      {mobileSidebarOpen && (
        <div
          role="button"
          tabIndex={-1}
          className="fixed inset-0 z-30 bg-black/50 backdrop-blur-sm md:hidden"
          onClick={() => setMobileSidebarOpen(false)}
          onKeyDown={(e) => e.key === "Escape" && setMobileSidebarOpen(false)}
          aria-hidden="true"
        />
      )}

      <Sidebar
        t={t}
        isDark={isDark}
        onToggleTheme={toggleTheme}
        language={language}
        onSetLanguage={setLanguage}
        activeSection={activeSection}
        onNavigate={handleNavigate}
        collapsed={sidebarCollapsed}
        onCollapsedChange={setSidebarCollapsed}
        mobileOpen={mobileSidebarOpen}
        onMobileClose={() => setMobileSidebarOpen(false)}
      />
      {/* Main scrollable content area, offset by sidebar width */}
      <main
        id="main-content"
        className={`flex-1 min-w-0 transition-all duration-300 ease-in-out ${
          sidebarCollapsed ? "md:ml-16" : "md:ml-64"
        } ml-0`}
      >
        {/* Top header bar with language switcher and mobile menu button */}
        <header
          className="sticky top-0 z-30 h-10 flex items-center justify-between px-4
          bg-gradient-to-r from-primary/90 via-accent/80 to-secondary/90
          backdrop-blur-sm shadow-md"
        >
          {/* Mobile hamburger */}
          <button
            type="button"
            data-ocid="layout.menu_button"
            onClick={() => setMobileSidebarOpen((o) => !o)}
            aria-label="Open menu"
            className="md:hidden w-7 h-7 flex flex-col items-center justify-center gap-1.5
              text-white"
          >
            <span className="w-5 h-0.5 bg-white rounded-full" />
            <span className="w-5 h-0.5 bg-white rounded-full" />
            <span className="w-5 h-0.5 bg-white rounded-full" />
          </button>
          <div className="hidden md:block" />
          <LanguageSwitcher language={language} onSetLanguage={setLanguage} />
        </header>
        {children}
      </main>
    </div>
  );
}

export function useLayoutContext() {
  return {
    handleNavigate: (section: string) => {
      const el = document.querySelector(`[data-section="${section}"]`);
      if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
    },
  };
}
