import { motion, useReducedMotion } from "framer-motion";
import { Code2, Mail, MapPin, Phone } from "lucide-react";
import { profileData } from "../../data/profile";
import { useLanguage } from "../../i18n/useLanguage";
import Container from "../ui/Container";
import Card from "../ui/Card";
import WhatsAppIcon from "../ui/WhatsAppIcon";

export default function Contact() {
  const shouldReduceMotion = useReducedMotion();
  const { t } = useLanguage();
  const { contact } = profileData;
  const whatsappUrl = `https://wa.me/${contact.whatsappNumber}?text=${encodeURIComponent(
    t.hero.whatsappMessage
  )}`;
  const phoneHref = `tel:+${contact.whatsappNumber}`;
  const emailHref = `mailto:${contact.email}`;

  const contactItems = [
    {
      label: t.contact.location,
      value: contact.city,
      href: null,
      icon: MapPin,
    },
    {
      label: t.contact.phone,
      value: contact.phoneDisplay,
      href: phoneHref,
      icon: Phone,
    },
    {
      label: t.contact.email,
      value: contact.email,
      href: emailHref,
      icon: Mail,
    },
  ];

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
          className="grid grid-cols-1 lg:grid-cols-[minmax(0,0.95fr)_minmax(340px,0.68fr)] gap-6 lg:gap-8 items-stretch max-w-6xl mx-auto"
        >
          <motion.div variants={itemVariants}>
            <Card elevated className="h-full p-6 sm:p-7 lg:p-8 bg-surface-elevated/65 border-brand/20">
              <span className="block text-brand text-base sm:text-lg font-semibold tracking-wider mb-3">
                {t.contact.eyebrow}
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-primary tracking-tight leading-tight">
                {t.contact.title}
              </h2>
              <div className="mt-4 h-1 w-20 rounded-full bg-gradient-to-r from-brand to-accent" aria-hidden="true" />
              <p className="mt-6 text-secondary text-sm sm:text-base leading-relaxed max-w-xl">
                {t.contact.description}
              </p>
              <p className="mt-4 text-secondary text-sm sm:text-base leading-relaxed max-w-xl">
                {t.contact.support}
              </p>
            </Card>
          </motion.div>

          <motion.div variants={itemVariants}>
            <Card elevated className="h-full p-5 sm:p-6 bg-surface-elevated/75 border-soft">
              <div className="flex flex-col gap-4">
                <div className="flex flex-col gap-3">
                  {contactItems.map(({ label, value, href, icon: Icon }) => {
                    const content = (
                      <>
                        <span className="w-10 h-10 rounded-lg bg-brand/10 border border-brand/20 flex items-center justify-center shrink-0">
                          <Icon className="w-5 h-5 text-brand" aria-hidden="true" />
                        </span>
                        <span className="min-w-0">
                          <span className="block text-xs font-bold tracking-wide text-secondary">{label}</span>
                          <span className="block text-sm sm:text-base font-bold text-primary break-words">
                            {value}
                          </span>
                        </span>
                      </>
                    );

                    return href ? (
                      <a
                        key={label}
                        href={href}
                        className="flex items-center gap-3 rounded-xl border border-soft bg-surface/60 p-3.5 hover:border-brand/40 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
                      >
                        {content}
                      </a>
                    ) : (
                      <div key={label} className="flex items-center gap-3 rounded-xl border border-soft bg-surface/60 p-3.5">
                        {content}
                      </div>
                    );
                  })}
                </div>

                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex min-h-12 w-full items-center justify-center gap-2.5 rounded-xl border border-accent/70 bg-transparent px-5 py-3 text-sm sm:w-auto sm:text-base font-bold tracking-[0.01em] text-primary shadow-[0_14px_34px_rgba(45,212,191,0.08)] transition-all duration-300 whitespace-nowrap hover:-translate-y-0.5 hover:border-accent hover:bg-accent/10 hover:text-primary hover:shadow-[0_14px_34px_rgba(45,212,191,0.12)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-portfolio motion-reduce:transform-none motion-reduce:transition-none"
                  aria-label={t.contact.whatsappAria}
                >
                  {t.contact.whatsapp}
                  <WhatsAppIcon
                    twoTone
                    className="h-6 w-6 text-emerald-400 transition-transform duration-300 group-hover:translate-x-0.5 motion-reduce:transform-none"
                  />
                </a>

                <a
                  href={contact.github.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-soft bg-surface/70 px-5 py-3 text-sm font-bold text-brand hover:border-brand/40 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
                  aria-label={t.contact.githubAria}
                >
                  <Code2 className="w-4 h-4" aria-hidden="true" />
                  GitHub
                </a>
              </div>
            </Card>
          </motion.div>
        </motion.div>
      </Container>
    </section>
  );
}

