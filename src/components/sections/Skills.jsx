import { motion, useReducedMotion } from "framer-motion";
import { 
  Monitor, 
  Smartphone, 
  ShieldCheck, 
  GitBranch, 
  Server, 
  ListChecks, 
  ArrowRight 
} from "lucide-react";
import { skillCategories } from "../../data/skills";
import Container from "../ui/Container";
import SectionHeading from "../ui/SectionHeading";
import Card from "../ui/Card";
import Badge from "../ui/Badge";
import Button from "../ui/Button";

const iconMap = {
  Monitor,
  Smartphone,
  ShieldCheck,
  GitBranch,
  Server,
  ListChecks
};

export default function Skills() {
  const shouldReduceMotion = useReducedMotion();

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: shouldReduceMotion ? 0 : 15 },
    show: { opacity: 1, y: 0, transition: { duration: 0.4, ease: "easeOut" } }
  };

  return (
    <section id="habilidades" className="scroll-mt-28 py-20 lg:py-24 bg-surface/30 relative">
      {/* Glow ambiental */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none -z-10" aria-hidden="true">
        <div className="absolute top-1/2 -left-20 sm:-left-12 lg:left-0 w-[240px] sm:w-[320px] lg:w-[400px] h-[240px] sm:h-[320px] lg:h-[400px] bg-brand/5 rounded-full blur-[80px] lg:blur-[100px]" />
      </div>

      <Container>
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          variants={containerVariants}
        >
          {/* Encabezado */}
          <motion.div variants={itemVariants}>
            <SectionHeading 
              eyebrow="Mi Perfil Técnico"
              title="Habilidades Y Herramientas"
              description="Tecnologías y prácticas presentes durante mi formación y en el ecosistema colaborativo de SIMA."
              align="center"
            />
          </motion.div>

          {/* Grid de Habilidades */}
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 mb-12">
            {skillCategories.map((category) => {
              const IconComponent = iconMap[category.icon] || Monitor;
              return (
                <motion.div key={category.id} variants={itemVariants} className="h-full">
                  <Card interactive className="p-6 h-full flex flex-col gap-4 border border-soft bg-surface-elevated/40">
                    <div className="flex items-start justify-between gap-3">
                      <div className="w-10 h-10 bg-brand/10 rounded-lg flex items-center justify-center border border-brand/20 shrink-0">
                        <IconComponent className="text-brand w-5 h-5" aria-hidden="true" />
                      </div>
                      {category.scopeNote && (
                        <Badge 
                          variant={category.badgeVariant || "neutral"} 
                          className="text-[10px] sm:text-xs py-0.5 px-2 font-medium"
                        >
                          {category.scopeNote}
                        </Badge>
                      )}
                    </div>

                    <div className="flex-1 flex flex-col gap-2">
                      <h3 className="text-xl font-bold text-primary tracking-tight">
                        {category.title}
                      </h3>
                      <p className="text-secondary text-sm leading-relaxed">
                        {category.description}
                      </p>
                    </div>

                    {/* Chips de tecnologías */}
                    <div className="flex flex-wrap gap-1.5 pt-3 border-t border-soft mt-auto" aria-label={`Tecnologías de ${category.title}`}>
                      {category.skills.map((skill) => (
                        <span 
                          key={skill} 
                          className="px-2.5 py-1 text-xs font-medium rounded-md bg-surface border border-soft text-secondary transition-colors hover:border-brand/30 hover:text-primary"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </Card>
                </motion.div>
              );
            })}
          </div>

          {/* CTA Final hacia la página de SIMA */}
          <motion.div variants={itemVariants}>
            <Card elevated className="py-8 px-6 md:px-8 bg-surface-elevated/80 relative overflow-hidden flex flex-col md:flex-row items-center gap-6 justify-between border border-soft text-center md:text-left">
              <div className="max-w-2xl w-full flex flex-col gap-1">
                <h3 className="text-xl md:text-2xl font-bold text-primary tracking-tight">
                  ¿Quieres conocer el proyecto destacado?
                </h3>
                <p className="text-secondary text-sm md:text-base leading-relaxed">
                  Revisa la información general, funcionalidades, tecnologías y estado actual de SIMA.
                </p>
              </div>

              <div className="shrink-0 w-full md:w-auto flex justify-center md:justify-end">
                <Button 
                  href="/proyectos/sima" 
                  variant="primary" 
                  icon={ArrowRight}
                  aria-label="Navegar a la página del proyecto SIMA"
                >
                  Conocer El Proyecto SIMA
                </Button>
              </div>
            </Card>
          </motion.div>

        </motion.div>
      </Container>
    </section>
  );
}
