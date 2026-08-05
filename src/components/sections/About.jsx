import { motion } from "framer-motion";
import { GraduationCap, Layers, Users } from "lucide-react";
import { profileData } from "../../data/profile";
import { useFadeUpVariants } from "../../lib/motion";
import Container from "../ui/Container";
import SectionHeading from "../ui/SectionHeading";
import Card from "../ui/Card";
import Button from "../ui/Button";
import IconBadge from "../ui/IconBadge";
import SectionGlow from "../ui/SectionGlow";

const aboutHighlights = [
  {
    title: "Formación",
    icon: GraduationCap,
    text: `${profileData.program} en el ${profileData.institution}, con etapa lectiva finalizada.`
  },
  {
    title: "Enfoque técnico",
    icon: Layers,
    text: "Interés en desarrollo web, móvil, backend y procesos de prueba aplicados a soluciones funcionales."
  },
  {
    title: "Forma de trabajo",
    icon: Users,
    text: "Comunicación clara, responsabilidad, trabajo en equipo y disposición para aprender en entornos profesionales."
  }
];

export default function About() {
  const { containerVariants, itemVariants } = useFadeUpVariants({
    stagger: 0.12,
    distance: 14,
  });

  return (
    <section id="sobre-mi" className="scroll-mt-28 py-16 sm:py-20 lg:py-24 bg-surface/30 relative">
      <SectionGlow
        circles={[
          "top-8 -right-24 sm:-right-10 lg:right-0 w-[240px] sm:w-[340px] lg:w-[460px] h-[240px] sm:h-[340px] lg:h-[460px] bg-brand/5 rounded-full blur-[70px] lg:blur-[100px]",
        ]}
      />

      <Container>
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          variants={containerVariants}
        >
          <motion.div variants={itemVariants}>
            <SectionHeading
              eyebrow="Sobre Mí"
              title="Desarrollo soluciones con enfoque funcional y atención al detalle."
              align="left"
            />
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] gap-8 lg:gap-12 items-start">
            <motion.div variants={itemVariants}>
              <Card elevated className="p-6 sm:p-8 lg:p-10 h-full bg-surface-elevated/80">
                <p className="text-secondary text-base sm:text-lg leading-relaxed">
                  Soy {profileData.role.toLowerCase()}, formada en {profileData.program} en el {profileData.institution}. Me interesa construir soluciones web y móviles, integrar backend y bases de datos, y aplicar procesos de prueba para entregar productos claros, funcionales y mantenibles.
                </p>
                <p className="mt-5 text-secondary text-base sm:text-lg leading-relaxed">
                  Mi forma de trabajo combina comunicación, responsabilidad, aprendizaje continuo y atención al detalle para aportar en equipos que desarrollan software orientado a necesidades reales.
                </p>
                <div className="mt-8">
                  <Button
                    href="#proyectos"
                    variant="primary"
                    className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
                  >
                    Conocer mi proyecto destacado
                  </Button>
                </div>
              </Card>
            </motion.div>

            <motion.div variants={itemVariants} className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 gap-4">
              {aboutHighlights.map(({ title, icon: Icon, text }) => (
                <Card key={title} className="p-5 sm:p-6 bg-surface/80">
                    <div className="flex items-start gap-4">
                      <IconBadge icon={Icon} />
                      <div>
                        <h3 className="text-lg font-bold text-primary mb-2">{title}</h3>
                        <p className="text-sm sm:text-base text-secondary leading-relaxed">{text}</p>
                      </div>
                    </div>
                </Card>
              ))}
            </motion.div>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
