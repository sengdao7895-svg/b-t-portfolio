import { Carousel } from "@/components/Carousel";
import { FloatingButtons } from "@/components/FloatingButtons";
import { Footer } from "@/components/Footer";
import { Layout } from "@/components/Layout";
import { NewsletterPopup } from "@/components/NewsletterPopup";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Toaster } from "@/components/ui/sonner";
import { Textarea } from "@/components/ui/textarea";
import { useLanguage } from "@/hooks/useLanguage";
import {
  Briefcase,
  Calendar,
  Code2,
  ExternalLink,
  Globe,
  GraduationCap,
  Layers,
  Mail,
  MapPin,
  Play,
  Send,
  TrendingUp,
  Volume2,
} from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";

// ─── Data ─────────────────────────────────────────────────────────────────────
const educationData = [
  {
    id: "edu-nuol",
    degree: "Bachelor of Business Administration",
    field: "International Business & Marketing",
    institution: "National University of Laos",
    period: "1983 – 1987",
    location: "Vientiane, Laos PDR",
  },
  {
    id: "edu-google",
    degree: "Digital Marketing Certificate",
    field: "Online Marketing & Social Media",
    institution: "Google Digital Garage",
    period: "2015",
    location: "Online",
  },
  {
    id: "edu-hubspot",
    degree: "SEO & Analytics Certification",
    field: "Search Engine Optimization",
    institution: "HubSpot Academy",
    period: "2018",
    location: "Online",
  },
];

const experienceData = [
  {
    id: "exp-freelance",
    role: "Senior Digital Marketing Consultant",
    company: "Self-Employed / Freelance",
    period: "2006 – Present",
    description:
      "Providing comprehensive digital marketing services to SMEs and NGOs across Southeast Asia. Managed 50+ clients with measurable ROI growth of 120–400% across channels.",
    tags: ["SEO", "SEM", "Social Media", "Analytics"],
  },
  {
    id: "exp-bolikhamsai",
    role: "Marketing Director",
    company: "Bolikhamsai Provincial Business Council",
    period: "2001 – 2006",
    description:
      "Led regional marketing initiatives, coordinated B2B partnerships, and implemented early digital communication strategies for 200+ member businesses.",
    tags: ["B2B Marketing", "Strategy", "Leadership"],
  },
  {
    id: "exp-mekong",
    role: "Business Development Manager",
    company: "Mekong Trade & Commerce Co. Ltd.",
    period: "1995 – 2001",
    description:
      "Developed trade relationships across Laos, Thailand, and Vietnam. Increased export revenue by 65% through targeted marketing campaigns.",
    tags: ["Business Dev", "Trade", "International"],
  },
  {
    id: "exp-tourism",
    role: "Marketing Coordinator",
    company: "Champasack Provincial Tourism Office",
    period: "1988 – 1995",
    description:
      "Coordinated tourism marketing programs, produced promotional materials, and established media partnerships across the Mekong region.",
    tags: ["Tourism", "PR", "Media Relations"],
  },
];

const portfolioItems = [
  {
    id: "pf-tourism",
    title: "Bolikhamsai Tourism Campaign",
    category: "Digital Campaign",
    description:
      "Full-funnel digital tourism campaign generating 300% increase in regional visitor inquiries.",
    tags: ["Facebook Ads", "Google Ads", "SEO"],
    year: "2023",
  },
  {
    id: "pf-organic",
    title: "Laos Organic Products Export",
    category: "E-Commerce Strategy",
    description:
      "Built online export channel for organic goods, establishing cross-border B2C presence in Thailand and Vietnam.",
    tags: ["E-Commerce", "Social Media", "Content"],
    year: "2022",
  },
  {
    id: "pf-festival",
    title: "Mekong River Festival Brand",
    category: "Brand Identity",
    description:
      "Created complete brand identity and digital presence for annual cultural festival with 50K+ attendees.",
    tags: ["Branding", "Design", "Social Media"],
    year: "2021",
  },
  {
    id: "pf-sme",
    title: "SME Digital Transformation",
    category: "Consulting",
    description:
      "Guided 15 Bolikhamsai SMEs through digital transformation program with government partnership.",
    tags: ["Consulting", "Training", "Analytics"],
    year: "2020",
  },
  {
    id: "pf-portal",
    title: "Cross-Border Trade Portal",
    category: "Web Development",
    description:
      "Digital portal connecting Lao exporters with Thai and Vietnamese buyers — 200+ registered businesses.",
    tags: ["Web", "B2B Platform", "UX"],
    year: "2019",
  },
  {
    id: "pf-ecoresort",
    title: "Khamkeuth Eco-Resort Marketing",
    category: "Hospitality Marketing",
    description:
      "End-to-end digital marketing for eco-resort launch: website, SEO, social ads, and booking optimization.",
    tags: ["Tourism", "SEO", "Ads"],
    year: "2018",
  },
];

const allSkills = [
  {
    id: "sk-html",
    label: "HTML / CSS",
    pct: 98,
    color: "from-orange-400 to-red-500",
  },
  {
    id: "sk-css",
    label: "CSS Advanced",
    pct: 87,
    color: "from-blue-400 to-blue-600",
  },
  {
    id: "sk-js",
    label: "JavaScript",
    pct: 69,
    color: "from-yellow-400 to-yellow-600",
  },
  {
    id: "sk-mysql",
    label: "MySQL",
    pct: 69,
    color: "from-teal-400 to-teal-600",
  },
  {
    id: "sk-google",
    label: "Google Ads",
    pct: 95,
    color: "from-primary to-accent",
  },
  {
    id: "sk-fb",
    label: "Facebook Ads",
    pct: 93,
    color: "from-blue-500 to-indigo-600",
  },
  { id: "sk-seo", label: "SEO", pct: 97, color: "from-secondary to-primary" },
  {
    id: "sk-analytics",
    label: "Analytics",
    pct: 88,
    color: "from-accent to-primary",
  },
];

const WAVEFORM_BARS = Array.from({ length: 40 }, (_, i) => ({
  id: `bar-${i}`,
  height: Math.round(20 + Math.sin(i * 0.5) * 12),
}));

// ─── Shared components ────────────────────────────────────────────────────────
function SectionHeading({
  title,
  icon,
}: { title: string; icon: React.ReactNode }) {
  return (
    <div className="flex items-center gap-3 mb-8">
      <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
        {icon}
      </div>
      <div>
        <h2 className="font-display font-bold text-2xl text-foreground">
          {title}
        </h2>
        <div className="h-1 w-12 rounded-full bg-gradient-to-r from-primary to-accent mt-1" />
      </div>
    </div>
  );
}

// ─── About Section ────────────────────────────────────────────────────────────
function AboutSection({ t }: { t: ReturnType<typeof useLanguage>["t"] }) {
  return (
    <section
      id="about"
      data-section="about"
      className="py-16 px-6 md:px-12 bg-background"
    >
      <div className="max-w-4xl">
        <SectionHeading title={t.sections.about} icon={<Code2 size={20} />} />
        <div className="grid md:grid-cols-2 gap-10">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <div
              className="w-full aspect-square max-w-xs rounded-2xl overflow-hidden
              bg-gradient-to-br from-primary/20 via-secondary/20 to-accent/20
              flex items-center justify-center shadow-xl border border-border"
            >
              <div className="text-center p-8">
                <div
                  className="w-24 h-24 rounded-full bg-gradient-to-br from-primary via-secondary to-accent
                  flex items-center justify-center mx-auto mb-4 shadow-lg"
                >
                  <span className="text-white font-display font-bold text-3xl">
                    B&T
                  </span>
                </div>
                <p className="font-display font-bold text-xl text-foreground">
                  B&T
                </p>
                <p className="text-sm text-accent font-medium mt-1">
                  {t.hero.tagline}
                </p>
                <div className="mt-4 flex flex-col gap-1 text-xs text-muted-foreground">
                  <span className="flex items-center gap-1 justify-center">
                    <MapPin size={11} /> Champasack, Laos PDR
                  </span>
                  <span className="flex items-center gap-1 justify-center">
                    <Calendar size={11} /> Since 2006
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex flex-col justify-center"
          >
            <h3 className="font-display font-bold text-xl text-foreground mb-3">
              {t.hero.greeting} <span className="text-primary">B&T</span>
            </h3>
            <p className="text-muted-foreground leading-relaxed mb-4">
              {t.hero.subtitle}
            </p>
            <p className="text-muted-foreground leading-relaxed mb-6">
              {t.hero.aboutBody}
            </p>
            <div className="flex gap-3 flex-wrap">
              {[
                "SEO",
                "SEM",
                "Social Media",
                "Analytics",
                "Content",
                "Brand Strategy",
              ].map((tag) => (
                <Badge key={tag} variant="secondary" className="font-medium">
                  {tag}
                </Badge>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

// ─── Skills Section ───────────────────────────────────────────────────────────
function SkillsSection({ t }: { t: ReturnType<typeof useLanguage>["t"] }) {
  return (
    <section
      id="skills"
      data-section="skills"
      className="py-16 px-6 md:px-12 bg-muted/30"
    >
      <div className="max-w-4xl">
        <SectionHeading
          title={t.sections.skills}
          icon={<TrendingUp size={20} />}
        />
        <div className="grid sm:grid-cols-2 gap-6">
          {allSkills.map(({ id, label, pct, color }, idx) => (
            <motion.div
              key={id}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.05 }}
              className="bg-card rounded-xl p-5 border border-border hover-lift"
            >
              <div className="flex justify-between mb-2">
                <span className="font-semibold text-foreground text-sm">
                  {label}
                </span>
                <span className="font-bold text-sm text-primary">{pct}%</span>
              </div>
              <div className="h-2.5 bg-muted rounded-full overflow-hidden">
                <motion.div
                  className={`h-full rounded-full bg-gradient-to-r ${color}`}
                  initial={{ width: 0 }}
                  whileInView={{ width: `${pct}%` }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 1,
                    ease: "easeOut",
                    delay: idx * 0.05,
                  }}
                />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Education Section ────────────────────────────────────────────────────────
function EducationSection({ t }: { t: ReturnType<typeof useLanguage>["t"] }) {
  return (
    <section
      id="education"
      data-section="education"
      className="py-16 px-6 md:px-12 bg-background"
    >
      <div className="max-w-4xl">
        <SectionHeading
          title={t.sections.education}
          icon={<GraduationCap size={20} />}
        />
        <div className="relative">
          <div className="absolute left-5 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary via-accent to-secondary" />
          {educationData.map((edu, idx) => (
            <motion.div
              key={edu.id}
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="relative pl-14 pb-10 last:pb-0"
            >
              <div className="absolute left-3 top-1 w-4 h-4 rounded-full border-2 border-primary bg-card" />
              <div className="bg-card border border-border rounded-xl p-5 hover-lift">
                <div className="flex items-start justify-between gap-2 flex-wrap">
                  <div>
                    <h3 className="font-display font-bold text-foreground">
                      {edu.degree}
                    </h3>
                    <p className="text-sm text-accent font-medium">
                      {edu.field}
                    </p>
                  </div>
                  <Badge variant="outline" className="text-xs shrink-0">
                    {edu.period}
                  </Badge>
                </div>
                <div className="mt-2 flex items-center gap-3 text-xs text-muted-foreground">
                  <span className="flex items-center gap-1">
                    <GraduationCap size={11} />
                    {edu.institution}
                  </span>
                  <span className="flex items-center gap-1">
                    <MapPin size={11} />
                    {edu.location}
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Experience Section ───────────────────────────────────────────────────────
function ExperienceSection({ t }: { t: ReturnType<typeof useLanguage>["t"] }) {
  return (
    <section
      id="experience"
      data-section="experience"
      className="py-16 px-6 md:px-12 bg-muted/30"
    >
      <div className="max-w-4xl">
        <SectionHeading
          title={t.sections.experience}
          icon={<Briefcase size={20} />}
        />
        <div className="relative">
          <div className="absolute left-5 top-0 bottom-0 w-0.5 bg-gradient-to-b from-secondary via-primary to-accent" />
          {experienceData.map((exp, idx) => (
            <motion.div
              key={exp.id}
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="relative pl-14 pb-10 last:pb-0"
            >
              <div className="absolute left-3 top-1 w-4 h-4 rounded-full border-2 border-secondary bg-card" />
              <div className="bg-card border border-border rounded-xl p-5 hover-lift">
                <div className="flex items-start justify-between gap-2 flex-wrap">
                  <div>
                    <h3 className="font-display font-bold text-foreground">
                      {exp.role}
                    </h3>
                    <p className="text-sm text-secondary font-medium">
                      {exp.company}
                    </p>
                  </div>
                  <Badge className="text-xs shrink-0 bg-secondary/10 text-secondary border-secondary/30 hover:bg-secondary/20">
                    {exp.period}
                  </Badge>
                </div>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                  {exp.description}
                </p>
                <div className="mt-3 flex gap-2 flex-wrap">
                  {exp.tags.map((tag) => (
                    <Badge key={tag} variant="outline" className="text-xs">
                      {tag}
                    </Badge>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Portfolio Section ────────────────────────────────────────────────────────
const gradientClasses = [
  "from-primary to-secondary",
  "from-secondary to-accent",
  "from-accent to-primary",
] as const;

function PortfolioSection({ t }: { t: ReturnType<typeof useLanguage>["t"] }) {
  return (
    <section
      id="portfolio"
      data-section="portfolio"
      className="py-16 px-6 md:px-12 bg-background"
    >
      <div className="max-w-5xl">
        <SectionHeading
          title={t.sections.portfolio}
          icon={<Layers size={20} />}
        />
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {portfolioItems.map((item, idx) => (
            <motion.div
              key={item.id}
              data-ocid={`portfolio.item.${idx + 1}`}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.07 }}
              className="group bg-card border border-border rounded-2xl overflow-hidden hover-lift cursor-pointer"
            >
              <div
                className={`h-2 w-full bg-gradient-to-r ${gradientClasses[idx % 3]}`}
              />
              <div className="p-5">
                <div className="flex items-start justify-between gap-2 mb-2">
                  <Badge variant="outline" className="text-xs">
                    {item.category}
                  </Badge>
                  <span className="text-xs text-muted-foreground font-mono">
                    {item.year}
                  </span>
                </div>
                <h3 className="font-display font-bold text-foreground mb-2">
                  {item.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed mb-3">
                  {item.description}
                </p>
                <div className="flex gap-1.5 flex-wrap">
                  {item.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-xs bg-muted text-muted-foreground px-2 py-0.5 rounded-full"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
              <div className="px-5 pb-4">
                <button
                  type="button"
                  className="flex items-center gap-1.5 text-xs text-primary font-semibold
                    hover:gap-2.5 transition-smooth group-hover:text-accent"
                >
                  <ExternalLink size={12} /> View Project
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Video & Audio Section ────────────────────────────────────────────────────
function VideoAudioSection({ t }: { t: ReturnType<typeof useLanguage>["t"] }) {
  return (
    <section
      id="video-audio"
      data-section="video-audio"
      className="py-16 px-6 md:px-12 bg-muted/30"
    >
      <div className="max-w-5xl">
        <SectionHeading
          title={t.sections.videoAudio}
          icon={<Play size={20} />}
        />
        <div className="grid md:grid-cols-2 gap-8">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-card border border-border rounded-2xl overflow-hidden"
          >
            <div
              className="relative aspect-video bg-gradient-to-br from-primary/20 to-accent/20
                flex flex-col items-center justify-center cursor-pointer group"
              data-ocid="media.video_player"
            >
              <div
                className="w-16 h-16 rounded-full bg-primary/20 border-2 border-primary
                flex items-center justify-center group-hover:scale-110 transition-smooth"
              >
                <Play size={24} className="text-primary ml-1" />
              </div>
              <p className="mt-3 text-sm font-medium text-foreground">
                {t.media.videoTitle}
              </p>
              <p className="text-xs text-muted-foreground mt-1">
                {t.media.videoDuration}
              </p>
            </div>
            <div className="p-4">
              <p className="font-semibold text-foreground text-sm">
                {t.media.videoOverview}
              </p>
              <p className="text-xs text-muted-foreground mt-1">
                {t.media.videoSubtitle}
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="bg-card border border-border rounded-2xl overflow-hidden"
          >
            <div
              className="p-6 bg-gradient-to-br from-secondary/10 to-primary/10"
              data-ocid="media.audio_player"
            >
              <div className="flex items-center gap-4 mb-4">
                <div
                  className="w-14 h-14 rounded-full bg-secondary/20 border-2 border-secondary
                  flex items-center justify-center pulse-soft"
                >
                  <Volume2 size={20} className="text-secondary" />
                </div>
                <div>
                  <p className="font-semibold text-foreground">
                    {t.media.podcastTitle}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {t.media.podcastEpisode}
                  </p>
                </div>
              </div>
              <div className="flex items-end gap-1 h-10">
                {WAVEFORM_BARS.map((bar) => (
                  <div
                    key={bar.id}
                    className="flex-1 rounded-full bg-secondary/60"
                    style={{ height: bar.height }}
                  />
                ))}
              </div>
              <div className="mt-3 flex items-center justify-between text-xs text-muted-foreground">
                <span>{t.media.podcastTimeStart}</span>
                <button
                  type="button"
                  className="w-8 h-8 rounded-full bg-secondary flex items-center justify-center hover:bg-secondary/80 transition-smooth"
                  aria-label={t.media.podcastPlay}
                >
                  <Play
                    size={14}
                    className="text-secondary-foreground ml-0.5"
                  />
                </button>
                <span>{t.media.podcastTimeEnd}</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

// ─── Banner Section ───────────────────────────────────────────────────────────
function BannerSection({ t }: { t: ReturnType<typeof useLanguage>["t"] }) {
  return (
    <section
      id="banner"
      data-section="banner"
      className="px-6 md:px-12 py-8 bg-background"
    >
      <div className="max-w-5xl">
        <p className="text-xs font-semibold uppercase text-muted-foreground tracking-wider mb-3">
          {t.sections.bannerAd}
        </p>
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative w-full rounded-2xl overflow-hidden bg-gradient-to-r
            from-primary via-accent to-secondary h-24 flex items-center px-8
            border border-border shadow-md"
          data-ocid="banner.ad_space"
        >
          <div className="flex items-center gap-6 text-white">
            <Globe size={32} className="shrink-0 opacity-80" />
            <div>
              <p className="font-display font-bold text-lg">
                Digital Marketing Solutions for Southeast Asia
              </p>
              <p className="text-sm opacity-80">
                B&T Consulting · Bolikhamsai, Laos PDR · Est. 2006
              </p>
            </div>
          </div>
          <div className="absolute right-8 hidden md:block">
            <Button
              type="button"
              variant="outline"
              className="border-white/50 text-white hover:bg-white/10 text-sm"
            >
              {t.buttons.learnMore}
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

// ─── Contact Section ──────────────────────────────────────────────────────────
function ContactSection({ t }: { t: ReturnType<typeof useLanguage>["t"] }) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });
  const [sending, setSending] = useState(false);

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSending(true);
    setTimeout(() => {
      setSending(false);
      toast.success(t.form.sent, {
        description: "We'll get back to you within 24 hours.",
        duration: 5000,
      });
      setFormData({ name: "", email: "", phone: "", subject: "", message: "" });
    }, 1500);
  }

  return (
    <section
      id="contact"
      data-section="contact"
      className="py-16 px-6 md:px-12 bg-muted/30"
    >
      <div className="max-w-3xl">
        <SectionHeading title={t.sections.contact} icon={<Mail size={20} />} />
        <motion.form
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          onSubmit={handleSubmit}
          className="bg-card border border-border rounded-2xl p-8 space-y-5 shadow-sm"
        >
          <div className="grid sm:grid-cols-2 gap-5">
            <div className="space-y-1.5">
              <Label htmlFor="c-name">{t.form.nameLabel}</Label>
              <Input
                id="c-name"
                name="name"
                data-ocid="contact.name_input"
                placeholder={t.form.namePlaceholder}
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="c-email">{t.form.emailLabel}</Label>
              <Input
                id="c-email"
                name="email"
                type="email"
                data-ocid="contact.email_input"
                placeholder={t.form.emailPlaceholder}
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="c-phone">{t.form.phoneLabel}</Label>
              <Input
                id="c-phone"
                name="phone"
                type="tel"
                data-ocid="contact.phone_input"
                placeholder={t.form.phonePlaceholder}
                value={formData.phone}
                onChange={handleChange}
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="c-subject">{t.form.subjectLabel}</Label>
              <Input
                id="c-subject"
                name="subject"
                data-ocid="contact.subject_input"
                placeholder={t.form.subjectPlaceholder}
                value={formData.subject}
                onChange={handleChange}
                required
              />
            </div>
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="c-message">{t.form.messageLabel}</Label>
            <Textarea
              id="c-message"
              name="message"
              data-ocid="contact.message_input"
              placeholder={t.form.messagePlaceholder}
              value={formData.message}
              onChange={handleChange}
              required
              rows={5}
            />
          </div>
          <Button
            type="submit"
            data-ocid="contact.submit_button"
            disabled={sending}
            className="w-full sm:w-auto bg-primary hover:bg-primary/90 font-semibold px-8"
          >
            {sending ? (
              <>
                <span className="animate-spin mr-2">⟳</span>
                {t.form.sending}
              </>
            ) : (
              <>
                <Send size={14} className="mr-2" />
                {t.buttons.send}
              </>
            )}
          </Button>
        </motion.form>
      </div>
    </section>
  );
}

// ─── App ──────────────────────────────────────────────────────────────────────
export default function App() {
  const { t } = useLanguage();

  return (
    <>
      <Layout>
        <Carousel t={t} />
        <AboutSection t={t} />
        <SkillsSection t={t} />
        <EducationSection t={t} />
        <ExperienceSection t={t} />
        <PortfolioSection t={t} />
        <VideoAudioSection t={t} />
        <BannerSection t={t} />
        <ContactSection t={t} />
        <Footer t={t} />
      </Layout>

      <NewsletterPopup t={t} />
      <FloatingButtons />
      <Toaster richColors position="top-right" />
    </>
  );
}
