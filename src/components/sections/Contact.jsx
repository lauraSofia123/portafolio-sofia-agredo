import { motion, useReducedMotion } from "framer-motion";
import { useLanguage } from "../../i18n/useLanguage";
import Container from "../ui/Container";
import ContactForm from "./ContactForm";

export default function Contact() {
  const shouldReduceMotion = useReducedMotion();
  const { t } = useLanguage();

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: shouldReduceMotion ? 0 : 0.12 },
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
    <section id="contacto" className="scroll-mt-28 py-16 lg:py-20 bg-portfolio/45 relative overflow-hidden">
      <div className="absolute inset-0 overflow-hidden pointer-events-none -z-10" aria-hidden="true">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[280px] sm:w-[460px] lg:w-[620px] h-[280px] sm:h-[460px] lg:h-[620px] bg-brand/5 rounded-full blur-[90px] lg:blur-[130px]" />
        <div className="absolute bottom-0 right-0 w-[220px] sm:w-[340px] h-[220px] sm:h-[340px] bg-emerald-500/5 rounded-full blur-[80px] lg:blur-[110px]" />
      </div>

      <Container>
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          variants={containerVariants}
          className="flex flex-col items-center gap-8 lg:gap-10 max-w-3xl mx-auto"
        >
          <motion.div variants={itemVariants} className="text-center">
            <span className="block text-brand text-2xl sm:text-3xl lg:text-4xl font-semibold tracking-wider mb-3">
              {t.contact.eyebrow}
            </span>
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-primary tracking-tight leading-tight">
              {t.contact.title}
            </h2>
            <div className="mt-4 h-1 w-20 rounded-full bg-gradient-to-r from-brand to-accent mx-auto" aria-hidden="true" />
            <p className="mt-6 text-secondary text-base sm:text-lg leading-relaxed max-w-xl mx-auto">
              {t.contact.description}
            </p>
          </motion.div>

          <motion.div variants={itemVariants} className="w-full">
            <ContactForm />
          </motion.div>
        </motion.div>
      </Container>
    </section>
  );
}