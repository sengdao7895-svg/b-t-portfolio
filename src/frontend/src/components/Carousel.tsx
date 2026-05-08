import { Button } from "@/components/ui/button";
import type { useLanguage } from "@/hooks/useLanguage";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { motion } from "motion/react";
import { useCallback, useEffect, useRef, useState } from "react";

const slides = [
  {
    id: "slide-seo",
    src: "/assets/generated/hero-digital-marketing.dim_1400x500.jpg",
    title: "SEO Optimization",
    sub: "Search · Visibility · Authority",
    gradient: "from-blue-900/80 via-purple-900/60 to-transparent",
  },
  {
    id: "slide-social",
    src: "/assets/generated/slide-social.dim_1400x500.jpg",
    title: "Social Media Strategy",
    sub: "Engagement · Reach · Brand",
    gradient: "from-purple-900/80 via-pink-900/60 to-transparent",
  },
  {
    id: "slide-content",
    src: "/assets/generated/slide-growth.dim_1400x500.jpg",
    title: "Content Marketing",
    sub: "Story · Trust · Conversion",
    gradient: "from-teal-900/80 via-blue-900/60 to-transparent",
  },
  {
    id: "slide-email",
    src: "/assets/generated/slide-seo.dim_1400x500.jpg",
    title: "Email Campaigns",
    sub: "Nurture · Automate · Convert",
    gradient: "from-amber-900/80 via-orange-900/60 to-transparent",
  },
  {
    id: "slide-analytics",
    src: "/assets/generated/hero-digital-marketing.dim_1400x500.jpg",
    title: "Digital Analytics",
    sub: "Data · Insights · Growth",
    gradient: "from-emerald-900/80 via-teal-900/60 to-transparent",
  },
];

export function Carousel({ t }: { t: ReturnType<typeof useLanguage>["t"] }) {
  const [current, setCurrent] = useState(0);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const startTimer = useCallback(() => {
    if (timerRef.current) clearInterval(timerRef.current);
    timerRef.current = setInterval(() => {
      setCurrent((c) => (c + 1) % slides.length);
    }, 4000);
  }, []);

  useEffect(() => {
    startTimer();
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [startTimer]);

  function goTo(idx: number) {
    startTimer();
    setCurrent(idx);
  }
  function prev() {
    goTo((current - 1 + slides.length) % slides.length);
  }
  function next() {
    goTo((current + 1) % slides.length);
  }

  return (
    <section
      id="home"
      data-section="home"
      className="relative w-full overflow-hidden bg-primary"
      style={{ height: "min(520px, 65vw)" }}
      aria-label="Hero carousel"
    >
      {slides.map((slide, i) => (
        <div
          key={slide.id}
          className={`absolute inset-0 transition-opacity duration-700 ${
            i === current ? "opacity-100" : "opacity-0 pointer-events-none"
          }`}
        >
          <img
            src={slide.src}
            alt={slide.title}
            className="w-full h-full object-cover"
            loading={i === 0 ? "eager" : "lazy"}
          />
          <div
            className={`absolute inset-0 bg-gradient-to-r ${slide.gradient}`}
          />
          {/* Hero overlay */}
          <div className="absolute inset-0 flex flex-col justify-center px-10 md:px-16">
            <motion.p
              key={`badge-${slide.id}`}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-secondary font-semibold text-xs md:text-sm uppercase tracking-widest mb-2"
            >
              {slide.sub}
            </motion.p>
            <motion.h1
              key={`title-${slide.id}`}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-white font-display font-bold text-3xl md:text-5xl lg:text-6xl leading-tight max-w-2xl"
            >
              {slide.title}
            </motion.h1>
            <motion.p
              key={`tagline-${slide.id}`}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.18 }}
              className="mt-2 text-white/80 text-base md:text-lg font-semibold tracking-wide"
            >
              B&T Portfolio &mdash; {t.hero.tagline}
            </motion.p>
            <motion.p
              key={`sub2-${slide.id}`}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25 }}
              className="mt-1 text-white/60 text-sm max-w-lg hidden md:block"
            >
              {t.hero.subtitle}
            </motion.p>
            <div className="mt-6 flex gap-3 flex-wrap">
              <Button
                type="button"
                data-ocid="hero.view_work_button"
                onClick={() =>
                  document
                    .querySelector('[data-section="portfolio"]')
                    ?.scrollIntoView({ behavior: "smooth" })
                }
                className="bg-secondary hover:bg-secondary/90 text-secondary-foreground font-semibold px-6"
              >
                {t.buttons.viewWork}
              </Button>
              <Button
                type="button"
                data-ocid="hero.contact_button"
                variant="outline"
                onClick={() =>
                  document
                    .querySelector('[data-section="contact"]')
                    ?.scrollIntoView({ behavior: "smooth" })
                }
                className="border-white/50 text-white hover:bg-white/10 backdrop-blur-sm px-6"
              >
                {t.buttons.getInTouch}
              </Button>
            </div>
          </div>
        </div>
      ))}

      {/* Nav arrows */}
      <button
        type="button"
        data-ocid="hero.prev_button"
        onClick={prev}
        aria-label="Previous slide"
        className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full
          bg-black/40 hover:bg-black/70 text-white flex items-center justify-center
          transition-smooth backdrop-blur-sm z-10"
      >
        <ChevronLeft size={20} />
      </button>
      <button
        type="button"
        data-ocid="hero.next_button"
        onClick={next}
        aria-label="Next slide"
        className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full
          bg-black/40 hover:bg-black/70 text-white flex items-center justify-center
          transition-smooth backdrop-blur-sm z-10"
      >
        <ChevronRight size={20} />
      </button>

      {/* Dots */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2 z-10">
        {slides.map((slide, i) => (
          <button
            type="button"
            key={slide.id}
            data-ocid={`hero.dot.${i + 1}`}
            onClick={() => goTo(i)}
            aria-label={`Go to slide ${i + 1}`}
            className={`rounded-full transition-smooth ${
              i === current
                ? "w-7 h-2.5 bg-secondary"
                : "w-2.5 h-2.5 bg-white/50 hover:bg-white/80"
            }`}
          />
        ))}
      </div>

      {/* Counter */}
      <div
        className="absolute top-4 right-4 bg-black/40 backdrop-blur-sm text-white/80
          text-xs px-2.5 py-1 rounded-full font-mono z-10"
      >
        {current + 1} / {slides.length}
      </div>
    </section>
  );
}
