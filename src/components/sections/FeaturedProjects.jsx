import { motion } from "framer-motion";
import { ArrowRight, ExternalLink, Monitor, Smartphone, Users } from "lucide-react";
import { useLanguage } from "../../i18n/useLanguage";
import { useFadeUpVariants } from "../../lib/motion";
import { getAllProjects } from "../../lib/projects";
import Container from "../ui/Container";
import SectionHeading from "../ui/SectionHeading";
import Card from "../ui/Card";
import Badge from "../ui/Badge";
import Button from "../ui/Button";
import SectionGlow from "../ui/SectionGlow";
import { SimaVisualComposition } from "./SimaProject";

export default function FeaturedProjects({ onNavigate }) {
  const { containerVariants, itemVariants } = useFadeUpVariants({
    stagger: 0.1,
  });
  const { t, language } = useLanguage();
  const projects = getAllProjects();
  const featured = projects.find((p) => p.featured) ?? projects[0];
  const featuredTech = featured?.technologies ?? [];
  const isSima = featured?.slug === "sima" || featured?.id === "sima";
  const others = projects.filter((p) => p.id !== featured?.id);

  const handleProjectClick = (event) => {
    event.preventDefault();
    onNavigate(featured?.caseStudy || "/proyectos/sima");
  };

  const openProject = (event, project) => {
    if (project.caseStudy.startsWith("/")) {
      event.preventDefault();
      onNavigate(project.caseStudy);
    }
  };

  return (
    <section id="proyectos" className="scroll-mt-28 py-20 lg:py-24 bg-surface/20 relative">
      <SectionGlow
        circles={[
          "top-1/4 -right-20 sm:-right-10 lg:right-8 w-[240px] sm:w-[340px] lg:w-[440px] h-[240px] sm:h-[340px] lg:h-[440px] bg-brand/5 rounded-full blur-[80px] lg:blur-[110px]",
        ]}
      />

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
                      <Badge variant="teal">{featured?.status?.[language] || t.featured.status}</Badge>
                      <Badge variant="blue">{featured?.category?.[language] || t.featured.webMobile}</Badge>
                    </div>

                    <div className="flex flex-col gap-4">
                      <h3 className="text-2xl sm:text-3xl lg:text-[2.65rem] xl:text-[2.95rem] font-bold text-primary tracking-tight leading-[1.12] max-w-3xl">
                        {featured?.title?.[language] || t.featured.projectTitle}
                      </h3>
                      <p className="text-secondary text-base sm:text-lg leading-relaxed max-w-2xl">
                        {featured?.description?.[language] || t.featured.projectDescription}
                      </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      <div className="featured-mini-card">
                        <Monitor className="w-4 h-4 text-brand shrink-0" aria-hidden="true" />
                        <span>{featured?.highlights?.[language]?.[0] || t.featured.web}</span>
                      </div>
                      <div className="featured-mini-card">
                        <Smartphone className="w-4 h-4 text-accent shrink-0" aria-hidden="true" />
                        <span>{featured?.highlights?.[language]?.[1] || t.featured.mobile}</span>
                      </div>
                      <div className="featured-mini-card">
                        <Users className="w-4 h-4 text-brand shrink-0" aria-hidden="true" />
                        <span>{featured?.highlights?.[language]?.[2] || t.featured.team}</span>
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
                      href={featured?.caseStudy || "/proyectos/sima"}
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
                    {isSima ? (
                      <SimaVisualComposition priority className="w-full max-w-[640px] mx-auto shadow-[0_28px_80px_rgba(0,0,0,0.28)]" />
                    ) : (
                      <div className="flex w-full max-w-[640px] mx-auto items-center justify-center rounded-2xl border border-soft bg-surface/60 p-10 text-center">
                        <span className="text-lg font-semibold text-secondary">
                          {featured?.title?.[language] || t.featured.projectTitle}
                        </span>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </Card>
          </motion.div>

          {others.length > 0 && (
            <motion.div variants={itemVariants} className="mt-8">
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {others.map((project) => (
                  <Card
                    key={project.id}
                    interactive
                    className="flex flex-col p-6"
                  >
                    <div className="mb-3 flex flex-wrap gap-2">
                      <Badge variant="neutral">{project.category?.[language]}</Badge>
                    </div>
                    <h3 className="text-xl font-bold tracking-tight text-primary">
                      {project.title?.[language]}
                    </h3>
                    <p className="mt-2 flex-1 text-sm text-secondary leading-relaxed">
                      {project.description?.[language]}
                    </p>
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {project.technologies?.slice(0, 4).map((tech) => (
                        <span
                          key={tech}
                          className="px-2 py-0.5 rounded-md bg-surface/80 border border-soft text-xs font-semibold text-secondary"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                    {project.caseStudy && (
                      <div className="mt-5">
                        <a
                          href={project.caseStudy}
                          onClick={(e) => openProject(e, project)}
                          className="inline-flex items-center gap-2 text-sm font-bold text-brand hover:text-cyan-300"
                        >
                          {t.featured.button}
                          {project.caseStudy.startsWith("/") ? (
                            <ArrowRight className="h-4 w-4" aria-hidden="true" />
                          ) : (
                            <ExternalLink className="h-4 w-4" aria-hidden="true" />
                          )}
                        </a>
                      </div>
                    )}
                  </Card>
                ))}
              </div>
            </motion.div>
          )}
        </motion.div>
      </Container>
    </section>
  );
}

