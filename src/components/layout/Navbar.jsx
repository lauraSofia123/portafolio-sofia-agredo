import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { profileData } from "../../data/profile";
import { useLanguage } from "../../i18n/useLanguage";
import Container from "../ui/Container";
import LanguageToggle from "../ui/LanguageToggle";
import BackgroundToggle from "../ui/BackgroundToggle";

export default function Navbar() {
const [isOpen, setIsOpen] = useState(false);
  const shouldReduceMotion = useReducedMotion();
  const { t } = useLanguage();
  const navLinks = t.nav.links;
  const headerRef = useRef(null);

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === "Escape") setIsOpen(false);
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, []);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(min-width: 768px)");
    const handleMediaChange = (event) => {
      if (event.matches) setIsOpen(false);
    };

    if (mediaQuery.addEventListener) {
      mediaQuery.addEventListener("change", handleMediaChange);
    } else {
      mediaQuery.addListener(handleMediaChange);
    }

    return () => {
      if (mediaQuery.removeEventListener) {
        mediaQuery.removeEventListener("change", handleMediaChange);
      } else {
        mediaQuery.removeListener(handleMediaChange);
      }
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";

    const header = headerRef.current;
    const siblings = header?.parentElement?.children
      ? Array.from(header.parentElement.children)
      : [];

    siblings.forEach((el) => {
      if (el !== header) {
        el.inert = isOpen;
      }
    });

    return () => {
      document.body.style.overflow = "";
      siblings.forEach((el) => {
        if (el !== header) {
          el.inert = false;
        }
      });
    };
  }, [isOpen]);

return (
    <header ref={headerRef} className="fixed top-0 left-0 right-0 z-50 h-[76px] bg-transparent backdrop-blur-sm border-b border-white/5">
      <Container className="h-full flex items-center justify-between">
        <a
          href="#inicio"
          className="flex items-center gap-3.5 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand rounded-xl"
          aria-label={t.nav.homeAria}
        >
          <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-brand to-accent flex items-center justify-center shadow-lg shadow-brand/20 transition-transform group-hover:scale-105 motion-reduce:transform-none">
            <span className="text-portfolio font-bold text-xl tracking-tight">{profileData.shortName}</span>
          </div>
          <span className="font-bold text-primary tracking-wide text-lg hidden sm:block whitespace-nowrap">{profileData.name}</span>
        </a>

        <nav className="hidden md:flex items-center gap-5 lg:gap-7" aria-label={t.nav.aria}>
          <ul className="flex items-center gap-5 lg:gap-7">
            {navLinks.map((link) => (
              <li key={link.name}>
                <a
                  href={link.href}
                  className="rounded-lg px-2.5 py-2 text-base font-semibold text-secondary transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
                >
                  {link.name}
                </a>
              </li>
            ))}
          </ul>

<LanguageToggle />

          <BackgroundToggle />

        </nav>

        <button
          type="button"
          className="md:hidden p-2 -mr-2 text-secondary hover:text-primary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand rounded-lg"
          onClick={() => setIsOpen((current) => !current)}
          aria-label={isOpen ? t.nav.closeMenu : t.nav.openMenu}
          aria-expanded={isOpen}
          aria-controls="mobile-menu"
        >
          {isOpen ? <X className="w-6 h-6" aria-hidden="true" /> : <Menu className="w-6 h-6" aria-hidden="true" />}
        </button>
      </Container>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, y: shouldReduceMotion ? 0 : -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: shouldReduceMotion ? 0 : -10 }}
            transition={{ duration: shouldReduceMotion ? 0.01 : 0.2 }}
            className="absolute top-[76px] left-0 right-0 bg-surface/95 backdrop-blur-md border-b border-soft shadow-xl md:hidden"
          >
            <nav className="flex flex-col p-4 gap-2" aria-label={t.nav.mobileAria}>
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="block px-4 py-3.5 rounded-lg text-lg font-bold text-secondary hover:text-primary hover:bg-surface-elevated transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
                >
                  {link.name}
                </a>
              ))}

<div className="px-4 py-2">
                <LanguageToggle className="w-full justify-center" />
              </div>

              <div className="px-4 py-2">
                <BackgroundToggle className="w-full justify-center" />
              </div>

            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

