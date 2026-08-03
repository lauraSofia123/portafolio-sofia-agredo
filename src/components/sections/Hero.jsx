import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { profileData } from "../../data/profile";
import { useLanguage } from "../../i18n/useLanguage";
import Container from "../ui/Container";
import Button from "../ui/Button";
import WhatsAppIcon from "../ui/WhatsAppIcon";

const profileImage = {
  webp: "/images/profile/sofia-desarrolladora-portafolio-v2.webp",
  png: "/images/profile/sofia-desarrolladora-portafolio-v2.png",
  width: 1024,
  height: 1536,
};

function GreenWhatsAppIcon({ className = "" }) {
  return <WhatsAppIcon twoTone className={`${className} !w-6 !h-6 text-emerald-400`} />;
}

function ProfessionalPhoto({ alt }) {
  return (
    <div className="relative mx-auto w-full max-w-[min(74vw,300px)] sm:max-w-[315px] lg:max-w-[325px]">
      <div
        className="absolute -inset-4 rounded-[1.8rem] bg-[radial-gradient(circle_at_50%_8%,rgba(56,189,248,0.16),transparent_46%),radial-gradient(circle_at_20%_92%,rgba(45,212,191,0.12),transparent_42%)] blur-2xl"
        aria-hidden="true"
      />
      <div className="relative rounded-[1.35rem] border border-accent/20 bg-surface/35 p-1.5 shadow-[0_24px_64px_rgba(0,0,0,0.42),0_0_0_1px_rgba(45,212,191,0.09)] backdrop-blur-sm overflow-hidden">
        <div
          className="pointer-events-none absolute inset-0 rounded-[1.45rem] bg-gradient-to-br from-white/10 via-transparent to-brand/10"
          aria-hidden="true"
        />
        <div className="relative aspect-[2/3] rounded-[1.15rem] border border-white/10 bg-black/20 overflow-hidden">
          <picture>
            <source srcSet={profileImage.webp} type="image/webp" />
            <img
              src={profileImage.png}
              alt={alt}
              width={profileImage.width}
              height={profileImage.height}
              loading="eager"
              fetchPriority="high"
              className="block w-full h-full object-cover object-center"
            />
          </picture>
        </div>
      </div>
    </div>
  );
}

export default function Hero() {
  const shouldReduceMotion = useReducedMotion();
  const { t } = useLanguage();
  const whatsappHref = `https://wa.me/${profileData.contact.whatsappNumber}?text=${encodeURIComponent(
    t.hero.whatsappMessage
  )}`;

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: shouldReduceMotion ? 0 : 0.12 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: shouldReduceMotion ? 0 : 14 },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: shouldReduceMotion ? 0.01 : 0.45, ease: "easeOut" },
    },
  };

  return (
    <section
      id="inicio"
      className="relative min-h-[100svh] pt-24 sm:pt-28 lg:pt-[7.5rem] pb-14 sm:pb-16 lg:pb-[4.5rem] flex items-center overflow-hidden"
    >
      <div className="absolute inset-0 overflow-hidden pointer-events-none -z-10" aria-hidden="true">
        <div className="absolute top-10 -left-24 sm:-left-10 lg:left-10 w-[260px] sm:w-[380px] lg:w-[520px] h-[260px] sm:h-[380px] lg:h-[520px] bg-brand/10 rounded-full blur-[90px] lg:blur-[120px]" />
        <div className="absolute bottom-0 -right-20 sm:right-0 lg:right-20 w-[240px] sm:w-[360px] lg:w-[500px] h-[240px] sm:h-[360px] lg:h-[500px] bg-accent/10 rounded-full blur-[90px] lg:blur-[120px]" />
      </div>

      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,0.98fr)_minmax(320px,0.78fr)] gap-10 lg:gap-12 items-center">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="show"
            className="flex flex-col gap-5 sm:gap-6"
          >
            <motion.div variants={itemVariants}>
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-brand/10 border border-brand/20">
                <span className="relative flex h-2.5 w-2.5" aria-hidden="true">
                  <span className="absolute inline-flex h-full w-full rounded-full bg-brand opacity-60 motion-reduce:hidden" />
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-brand" />
                </span>
                <span className="text-xs font-semibold text-brand">{t.hero.availability}</span>
              </div>
            </motion.div>

            <motion.div variants={itemVariants} className="flex flex-col gap-3">
              <span className="text-secondary font-medium tracking-wide">{t.hero.greeting}</span>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-primary tracking-tight leading-tight">
                {profileData.name}
              </h1>
              <p className="text-xl sm:text-2xl lg:text-3xl font-semibold text-transparent bg-clip-text bg-gradient-to-r from-brand to-accent leading-tight">
                {t.hero.title}
              </p>
              <p className="max-w-[600px] text-sm sm:text-base font-semibold text-primary/90 leading-relaxed">
                {t.hero.focusLine}
              </p>
            </motion.div>

            <motion.p variants={itemVariants} className="text-secondary text-base sm:text-lg leading-relaxed max-w-[590px]">
              {t.hero.description}
            </motion.p>

            <motion.div variants={itemVariants} className="flex flex-wrap gap-2" aria-label={t.hero.skillsAria}>
              {t.hero.skills.map((skill) => (
                <span
                  key={skill}
                  className="px-3 py-1.5 rounded-md bg-surface/80 border border-soft text-xs sm:text-sm font-semibold text-secondary"
                >
                  {skill}
                </span>
              ))}
            </motion.div>

            <motion.div variants={itemVariants} className="flex flex-col sm:flex-row gap-3 sm:gap-4 pt-1 sm:pt-2">
              <Button
                href="#proyectos"
                variant="primary"
                icon={ArrowRight}
                className="px-6 shadow-[0_16px_34px_rgba(56,189,248,0.16)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
              >
                {t.hero.projectsButton}
              </Button>
              <Button
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                variant="secondary"
                icon={GreenWhatsAppIcon}
                className="focus-visible:ring-accent"
                aria-label={t.hero.whatsappAria}
              >
                {t.hero.whatsappButton}
              </Button>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: shouldReduceMotion ? 0 : 18 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{
              duration: shouldReduceMotion ? 0.01 : 0.6,
              delay: shouldReduceMotion ? 0 : 0.15,
              ease: "easeOut",
            }}
            className="relative flex justify-center"
          >
            <ProfessionalPhoto alt={t.hero.imageAlt} />
          </motion.div>
        </div>
      </Container>
    </section>
  );
}

