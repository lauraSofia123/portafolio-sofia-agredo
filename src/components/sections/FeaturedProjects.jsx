import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Monitor, Smartphone, Users } from "lucide-react";
import { useLanguage } from "../../i18n/useLanguage";
import Container from "../ui/Container";
import SectionHeading from "../ui/SectionHeading";
import Card from "../ui/Card";
import Badge from "../ui/Badge";
import Button from "../ui/Button";
import { SimaVisualComposition } from "./SimaProject";

const featuredTech = ["React", "Node.js", "MySQL", "Flutter", "JWT"];

export default function FeaturedProjects({ onNavigate }) {
  const shouldReduceMotion = useReducedMotion();
  const { t } = useLanguage();

  const handleProjectClick = (event) => {
    event.preventDefault();
    onNavigate("/proyectos/sima");
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: shouldReduceMotion ? 0 : 0.1 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: shouldReduceMotion ? 0 : 16 },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: shouldReduceMotion ? 0.01 : 0.45, ease: "easeOut" },
    },
  };

  return (
    <section id="proyectos" className="scroll-mt-28 py-20 lg:py-24 bg-surface/20 relative">
      <div className="absolute inset-0 overflow-hidden pointer-events-none -z-10" aria-hidden="true">
        <div className="absolute top-1/4 -right-20 sm:-right-10 lg:right-8 w-[240px] sm:w-[340px] lg:w-[440px] h-[240px] sm:h-[340px] lg:h-[440px] bg-brand/5 rounded-full blur-[80px] lg:blur-[110px]" />
      </div>

      <Container>
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          variants={containerVariants}
        >
          <motion.div variants={itemVariants}>
            <SectionHeading
              eyebrow={t.featured.eyebrow}
              title={t.featured.title}
              description={t.featured.description}
              align="left"
            />
          </motion.div>

          <motion.div variants={itemVariants}>
            <Card elevated className="featured-project-card relative overflow-hidden p-0 bg-surface-elevated/55 border border-soft">
              <div className="relative z-10 grid grid-cols-1 lg:grid-cols-[minmax(0,0.92fr)_minmax(420px,0.9fr)] gap-0 items-stretch">
                <div className="flex flex-col justify-between gap-7 p-6 sm:p-8 lg:p-10">
                  <div className="flex flex-col gap-6">
                    <div className="flex flex-wrap gap-2">
                      <Badge variant="teal">{t.featured.status}</Badge>
                      <Badge variant="blue">{t.featured.webMobile}</Badge>
                      <Badge variant="neutral">{t.featured.collaborative}</Badge>
                    </div>

                    <div className="flex flex-col gap-4">
                      <h3 className="text-2xl sm:text-3xl lg:text-[2.65rem] xl:text-[2.95rem] font-bold text-primary tracking-tight leading-[1.12] max-w-3xl">
                        {t.featured.projectTitle}
                      </h3>
                      <p className="text-secondary text-base sm:text-lg leading-relaxed max-w-2xl">
                        {t.featured.projectDescription}
                      </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      <div className="featured-mini-card">
                        <Monitor className="w-4 h-4 text-brand shrink-0" aria-hidden="true" />
                        <span>{t.featured.web}</span>
                      </div>
                      <div className="featured-mini-card">
                        <Smartphone className="w-4 h-4 text-accent shrink-0" aria-hidden="true" />
                        <span>{t.featured.mobile}</span>
                      </div>
                      <div className="featured-mini-card">
                        <Users className="w-4 h-4 text-brand shrink-0" aria-hidden="true" />
                        <span>{t.featured.team}</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                    <div className="flex flex-wrap gap-2 sm:flex-1" aria-label={t.featured.techAria}>
                      {featuredTech.map((tech) => (
                        <span
                          key={tech}
                          className="px-2.5 py-1 rounded-md bg-surface/80 border border-soft text-xs font-semibold text-secondary"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <Button
                      href="/proyectos/sima"
                      onClick={handleProjectClick}
                      variant="primary"
                      icon={ArrowRight}
                      aria-label={t.featured.buttonAria}
                      className="shrink-0 sm:min-w-[230px]"
                    >
                      {t.featured.button}
                    </Button>
                  </div>
                </div>

                <div className="relative min-h-[340px] lg:min-h-full p-5 sm:p-7 lg:p-8 border-t lg:border-t-0 lg:border-l border-soft bg-portfolio/25">
                  <div
                    className="absolute inset-0 bg-[radial-gradient(circle_at_35%_22%,rgba(56,189,248,0.13),transparent_34%),radial-gradient(circle_at_78%_80%,rgba(45,212,191,0.10),transparent_36%)]"
                    aria-hidden="true"
                  />
                  <div className="relative h-full flex items-center">
                    <SimaVisualComposition priority className="w-full max-w-[640px] mx-auto shadow-[0_28px_80px_rgba(0,0,0,0.28)]" />
                  </div>
                </div>
              </div>
            </Card>
          </motion.div>
        </motion.div>
      </Container>
    </section>
  );
}

