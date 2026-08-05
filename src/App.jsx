import { Suspense, lazy, useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Navbar from "./components/layout/Navbar";
import Hero from "./components/sections/Hero";
import Services from "./components/sections/Services";
import FeaturedProjects from "./components/sections/FeaturedProjects";
import Contact from "./components/sections/Contact";
import Footer from "./components/layout/Footer";
import WhatsAppFloat from "./components/layout/WhatsAppFloat";
import ThreeBackground from "./components/ui/ThreeBackground";
import StaticBackground from "./components/ui/StaticBackground";
import LoadingSkeleton from "./components/ui/LoadingSkeleton";
import { LanguageProvider } from "./i18n/LanguageContext";
import { useLanguage } from "./i18n/useLanguage";
import { BackgroundProvider } from "./i18n/BackgroundContext";
import { useBackground } from "./i18n/useBackground";
import { usePageMeta } from "./hooks/usePageMeta";
import { absoluteUrl, absoluteOgImage, site } from "./lib/site";

const SimaPage = lazy(() => import("./pages/SimaPage"));
// El panel de administración es una herramienta SOLO de desarrollo.
// `import.meta.env.DEV` es verdadero en `vite dev` y falso en build de
// producción; por eso el import dinámico del admin se elimina del bundle
// de producción (Vite hace dead-code elimination de esta rama).
const AdminPage = import.meta.env.DEV
  ? lazy(() => import("./pages/AdminPage"))
  : null;

function buildPersonJsonLd(t) {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: site.name,
    jobTitle: t.hero.title,
    url: absoluteUrl("/"),
    email: "mailto:lauraagredo1918@gmail.com",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Popayán",
      addressCountry: "CO",
    },
    sameAs: ["https://github.com/lauraSofia123"],
    image: absoluteOgImage(),
  };
}

function BackgroundLayer() {
  const { mode } = useBackground();
  return (
    <AnimatePresence mode="sync" initial={false}>
      <motion.div
        key={mode}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.7, ease: "easeInOut" }}
        className="fixed inset-0 -z-50"
      >
        {mode === "3d" ? <ThreeBackground /> : <StaticBackground />}
      </motion.div>
    </AnimatePresence>
  );
}

function AppShell() {
  const { language, t } = useLanguage();
  const [location, setLocation] = useState(() => ({
    pathname: window.location.pathname,
    hash: window.location.hash,
  }));
  const { pathname } = location;
  const isSima = pathname === "/proyectos/sima";
  // El admin es una herramienta SOLO de desarrollo. Cuando
  // import.meta.env.DEV es false (build de producción), Vite reemplaza esta
  // expresión por `false`, elimina la detección y el literal "/admin" del
  // bundle. La redirección de /admin a / en producción se maneja en el
  // host (vercel.json), no en el código.
  const isAdmin = import.meta.env.DEV && pathname === "/admin";
  const isDevOnlyAdmin = isAdmin && AdminPage !== null;

  const focusMain = () => {
    document.querySelector("main")?.focus({ preventScroll: true });
  };

  const scrollToTarget = (hash) => {
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        if (hash) {
          document.querySelector(hash)?.scrollIntoView({ block: "start" });
        } else {
          window.scrollTo({ top: 0, behavior: "auto" });
        }

        focusMain();
      });
    });
  };

  const navigateTo = useCallback((path) => {
    const targetUrl = new URL(path, window.location.origin);
    const currentPath = `${window.location.pathname}${window.location.hash}`;
    const nextPath = `${targetUrl.pathname}${targetUrl.hash}`;

    if (currentPath !== nextPath) {
      window.history.pushState({}, "", path);
    }

    setLocation({ pathname: targetUrl.pathname, hash: targetUrl.hash });
  }, []);

  useEffect(() => {
    const handlePopState = () => {
      setLocation({
        pathname: window.location.pathname,
        hash: window.location.hash,
      });
    };

    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  useEffect(() => {
    scrollToTarget(location.hash);
  }, [location]);

  usePageMeta(
    isSima
      ? {
          title: `${t.simaPage.projectTitle}`,
          description: t.simaPage.projectDescription,
          image: absoluteOgImage(),
          url: absoluteUrl("/proyectos/sima"),
          type: "article",
          locale: language === "es" ? "es_CO" : "en_US",
          jsonLd: buildPersonJsonLd(t),
        }
      : {
          title: t.meta.title,
          description: t.meta.description,
          image: absoluteOgImage(),
          url: absoluteUrl("/"),
          type: "website",
          locale: language === "es" ? "es_CO" : "en_US",
          jsonLd: buildPersonJsonLd(t),
        }
  );

  if (isDevOnlyAdmin) {
    return (
      <>
        <BackgroundLayer />
        <div className="relative z-10">
          <Suspense fallback={<LoadingSkeleton />}>
            <AdminPage onNavigate={navigateTo} />
          </Suspense>
        </div>
        <WhatsAppFloat />
      </>
    );
  }

  if (isSima) {
    return (
      <>
        <BackgroundLayer />
        <div className="relative z-10">
          <Suspense fallback={<LoadingSkeleton />}>
            <SimaPage onNavigate={navigateTo} />
          </Suspense>
        </div>
        <WhatsAppFloat />
      </>
    );
  }

  return (
    <>
      <BackgroundLayer />
      <div className="relative z-10">
        <a
          href="#contenido"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:rounded-xl focus:bg-brand focus:px-4 focus:py-2 focus:text-portfolio focus:font-bold"
        >
          {t.a11y.skipToContent}
        </a>
        <Navbar />
        <main id="contenido" tabIndex={-1}>
          <Hero />
          <Services />
          <FeaturedProjects onNavigate={navigateTo} />
          <Contact />
        </main>
        <Footer />
      </div>
      <WhatsAppFloat />
    </>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <BackgroundProvider>
        <AppShell />
      </BackgroundProvider>
    </LanguageProvider>
  );
}