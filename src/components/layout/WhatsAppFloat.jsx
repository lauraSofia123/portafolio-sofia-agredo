import { motion, useReducedMotion } from "framer-motion";
import { profileData } from "../../data/profile";
import { useLanguage } from "../../i18n/useLanguage";
import { buildWhatsAppUrl } from "../../lib/whatsapp";
import WhatsAppIcon from "../ui/WhatsAppIcon";

export default function WhatsAppFloat() {
  const shouldReduceMotion = useReducedMotion();
  const { t } = useLanguage();
  const href = buildWhatsAppUrl(profileData.contact.whatsappNumber, t.hero.whatsappMessage);

  return (
    <motion.a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={t.whatsappFloat.aria}
      initial={{ opacity: 0, scale: shouldReduceMotion ? 1 : 0.6 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{
        duration: shouldReduceMotion ? 0.01 : 0.4,
        delay: shouldReduceMotion ? 0 : 0.8,
        ease: "easeOut",
      }}
      whileHover={shouldReduceMotion ? undefined : { scale: 1.08, y: -3 }}
      whileTap={shouldReduceMotion ? undefined : { scale: 0.96 }}
      className="group fixed bottom-5 right-5 z-[90] flex items-center gap-0 rounded-full bg-[#25D366] p-3.5 shadow-[0_12px_34px_rgba(37,211,102,0.35)] ring-1 ring-white/10 transition-all duration-300 hover:shadow-[0_16px_42px_rgba(37,211,102,0.5)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 focus-visible:ring-offset-portfolio sm:p-4 motion-reduce:transition-none motion-reduce:transform-none"
    >
      <WhatsAppIcon className="h-7 w-7 text-white sm:h-8 sm:w-8" />
      <span className="max-w-0 overflow-hidden whitespace-nowrap text-sm sm:text-base font-bold text-white opacity-0 transition-all duration-300 group-hover:max-w-40 group-hover:pl-3 group-hover:pr-1 group-hover:opacity-100 motion-reduce:transition-none sm:group-hover:max-w-48">
        {t.whatsappFloat.label}
      </span>
    </motion.a>
  );
}