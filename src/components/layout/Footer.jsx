import { Code2, Mail, MapPin, Phone } from "lucide-react";
import { profileData } from "../../data/profile";
import { useLanguage } from "../../i18n/useLanguage";
import { buildWhatsAppUrl } from "../../lib/whatsapp";
import Container from "../ui/Container";
import WhatsAppIcon from "../ui/WhatsAppIcon";

export default function Footer() {
  const { t } = useLanguage();
  const { contact } = profileData;
  const whatsappUrl = buildWhatsAppUrl(contact.whatsappNumber, t.hero.whatsappMessage);

  const contactLinks = [
    {
      name: contact.city,
      href: null,
      icon: MapPin,
      ariaLabel: t.footer.locationAria,
    },
    {
      name: contact.phoneDisplay,
      href: `tel:+${contact.whatsappNumber}`,
      icon: Phone,
      ariaLabel: t.footer.phoneAria,
    },
    {
      name: contact.email,
      href: `mailto:${contact.email}`,
      icon: Mail,
      ariaLabel: t.footer.emailAria,
    },
    {
      name: "WhatsApp",
      href: whatsappUrl,
      icon: WhatsAppIcon,
      ariaLabel: t.footer.whatsappAria,
      external: true,
    },
    {
      name: "GitHub",
      href: contact.github.url,
      icon: Code2,
      ariaLabel: t.footer.githubAria,
      external: true,
    },
  ];

  return (
    <footer className="border-t border-soft bg-portfolio py-10 lg:py-12 relative overflow-hidden">
      <Container className="flex flex-col gap-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
          <div className="flex flex-col gap-3">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-brand to-accent flex items-center justify-center shadow-md shadow-brand/20">
                <span className="text-portfolio font-bold text-sm">{profileData.shortName}</span>
              </div>
              <div>
                <p className="text-lg font-bold text-primary tracking-tight">{profileData.name}</p>
                <p className="text-sm font-medium text-brand">{t.footer.role}</p>
              </div>
            </div>
            <p className="text-sm text-secondary leading-relaxed max-w-sm">{t.footer.description}</p>
          </div>

          <nav aria-label={t.footer.navigation} className="flex flex-col gap-3">
            <h2 className="text-sm font-semibold tracking-wider text-primary">{t.footer.navigation}</h2>
            <ul className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-1 gap-2 text-sm text-secondary">
              {t.nav.links.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="inline-flex rounded-md hover:text-primary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex flex-col gap-3">
            <h2 className="text-sm font-semibold tracking-wider text-primary">{t.footer.contact}</h2>
            <ul className="flex flex-col gap-2 text-sm text-secondary">
              {contactLinks.map(({ name, href, icon: Icon, ariaLabel, external }) => {
                const iconColor = name === "WhatsApp" ? "text-emerald-400" : "text-brand";

                return (
                  <li key={name}>
                    {href ? (
                      <a
                        href={href}
                        target={external ? "_blank" : undefined}
                        rel={external ? "noopener noreferrer" : undefined}
                        className="inline-flex items-center gap-2 rounded-md hover:text-primary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand break-all"
                        aria-label={ariaLabel}
                      >
                        {name === "WhatsApp" ? (
                          <Icon twoTone className={`w-5 h-5 ${iconColor} shrink-0`} aria-hidden="true" />
                        ) : (
                          <Icon className={`w-4 h-4 ${iconColor} shrink-0`} aria-hidden="true" />
                        )}
                        {name}
                      </a>
                    ) : (
                      <span className="inline-flex items-center gap-2">
                        <Icon className={`w-4 h-4 ${iconColor} shrink-0`} aria-hidden="true" />
                        {name}
                      </span>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>
        </div>

        <div className="pt-5 border-t border-soft text-sm text-secondary">
          <p>{t.footer.copyright}</p>
        </div>
      </Container>
    </footer>
  );
}

