import { motion, useReducedMotion } from "framer-motion";
import { Database, Monitor, Server, ShieldCheck, Smartphone } from "lucide-react";
import { services } from "../../data/services";
import { useLanguage } from "../../i18n/useLanguage";
import Container from "../ui/Container";
import SectionHeading from "../ui/SectionHeading";
import Card from "../ui/Card";

const iconMap = {
  Database,
  Monitor,
  Server,
  ShieldCheck,
  Smartphone,
};

export default function Services() {
  const shouldReduceMotion = useReducedMotion();
  const { t } = useLanguage();
  const localizedServices = services.map((service, index) => ({
    ...service,
    ...t.services.items[index],
  }));

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: shouldReduceMotion ? 0 : 0.08 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: shouldReduceMotion ? 0 : 16 },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: shouldReduceMotion ? 0.01 : 0.4, ease: "easeOut" },
    },
  };

  return (
    <section id="servicios" className="scroll-mt-28 py-24 lg:py-32 bg-portfolio/55 relative">
      <div className="absolute inset-0 overflow-hidden pointer-events-none -z-10" aria-hidden="true">
        <div className="absolute top-10 -right-20 sm:-right-12 lg:right-4 w-[240px] sm:w-[320px] lg:w-[420px] h-[240px] sm:h-[320px] lg:h-[420px] bg-accent/5 rounded-full blur-[80px] lg:blur-[100px]" />
        <div className="absolute bottom-0 -left-20 sm:-left-10 lg:left-2 w-[220px] sm:w-[300px] lg:w-[360px] h-[220px] sm:h-[300px] lg:h-[360px] bg-brand/5 rounded-full blur-[80px] lg:blur-[100px]" />
      </div>

      <Container className="max-w-[1280px]">
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          variants={containerVariants}
        >
          <motion.div variants={itemVariants}>
            <SectionHeading
              eyebrow={t.services.eyebrow}
              title={t.services.title}
              description={t.services.description}
              align="left"
            />
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-6 gap-5 lg:gap-6">
            {localizedServices.map((service, index) => {
              const IconComponent = iconMap[service.icon] || Monitor;
              const isLastOddCard = index === localizedServices.length - 1;

              return (
                <motion.div
                  key={service.id}
                  variants={itemVariants}
                  className={`h-full xl:col-span-2 ${isLastOddCard ? "md:col-span-2 xl:col-start-3" : ""}`}
                >
                  <Card className="service-showcase-card relative p-5 sm:p-6 lg:p-7 h-full flex flex-col gap-5 bg-surface-elevated/50 border border-soft text-left">
                    <div className="relative z-10 flex items-start justify-between gap-4">
                      <div className="w-12 h-12 rounded-xl bg-brand/10 border border-brand/20 flex items-center justify-center shrink-0 shadow-[0_0_24px_rgba(56,189,248,0.10)]">
                        <IconComponent className="w-5 h-5 text-brand" aria-hidden="true" />
                      </div>
                      <span
                        className="mt-2 hidden sm:inline-flex h-2 w-2 rounded-full bg-brand shadow-[0_0_18px_rgba(56,189,248,0.48)]"
                        aria-hidden="true"
                      />
                    </div>

                    <div className="relative z-10 flex flex-col gap-3 flex-1">
                      <h3 className="text-xl sm:text-[1.45rem] font-bold text-primary tracking-tight leading-tight">
                        {service.title}
                      </h3>
                      <p className="text-secondary text-sm sm:text-base leading-relaxed">{service.description}</p>
                    </div>

                    <div
                      className="relative z-10 flex flex-wrap gap-2 pt-4 border-t border-soft"
                      aria-label={`${t.services.technologiesAriaPrefix} ${service.title}`}
                    >
                      {service.technologies.map((technology) => (
                        <span
                          key={technology}
                          className="px-2.5 py-1 rounded-md bg-surface/80 border border-soft text-xs font-semibold text-secondary"
                        >
                          {technology}
                        </span>
                      ))}
                    </div>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </Container>
    </section>
  );
}

