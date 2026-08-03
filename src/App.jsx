import { useCallback, useEffect, useState } from "react";
import Navbar from "./components/layout/Navbar";
import Hero from "./components/sections/Hero";
import Services from "./components/sections/Services";
import FeaturedProjects from "./components/sections/FeaturedProjects";
import Contact from "./components/sections/Contact";
import Footer from "./components/layout/Footer";
import CodeRainBackground from "./components/ui/CodeRainBackground";
import { LanguageProvider } from "./i18n/LanguageContext";
import SimaPage from "./pages/SimaPage";

function App() {
  const [location, setLocation] = useState(() => ({
    pathname: window.location.pathname,
    hash: window.location.hash,
  }));
  const { pathname } = location;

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

  if (pathname === "/proyectos/sima") {
    return (
      <LanguageProvider>
        <CodeRainBackground />
        <div className="relative z-10">
          <SimaPage onNavigate={navigateTo} />
        </div>
      </LanguageProvider>
    );
  }

  return (
    <LanguageProvider>
      <CodeRainBackground />
      <div className="relative z-10">
        <Navbar />
        <main tabIndex={-1}>
          <Hero />
          <Services />
          <FeaturedProjects onNavigate={navigateTo} />
          <Contact />
        </main>
        <Footer />
      </div>
    </LanguageProvider>
  );
}

export default App;
