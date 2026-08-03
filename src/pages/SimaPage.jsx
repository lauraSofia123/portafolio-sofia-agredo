import { useEffect, useRef, useState } from "react";
import {
  ArrowLeft,
  ArrowUpRight,
  CheckCircle2,
  Code2,
  ExternalLink,
  Images,
  Layers3,
  Radar,
  Wrench,
  ShieldCheck,
  X,
} from "lucide-react";
import { profileData } from "../data/profile";
import { getSimaData } from "../data/sima";
import { useLanguage } from "../i18n/useLanguage";
import SimaProject, {
  SimaTechnologyStack,
  SimaUsageGallery,
  SimaVisualComposition
} from "../components/sections/SimaProject";
import Container from "../components/ui/Container";
import Card from "../components/ui/Card";
import Badge from "../components/ui/Badge";
import Button from "../components/ui/Button";
import WhatsAppIcon from "../components/ui/WhatsAppIcon";

const summaryIcons = [Radar, Layers3, ShieldCheck, CheckCircle2];

function GreenWhatsAppIcon({ className = "" }) {
  return <WhatsAppIcon twoTone className={`${className} !w-6 !h-6 text-emerald-400`} />;
}

export default function SimaPage({ onNavigate }) {
  const { language, t } = useLanguage();
  const page = t.simaPage;
  const simaContent = getSimaData(language);
  const [isGalleryModalOpen, setIsGalleryModalOpen] = useState(false);
  const [isTechModalOpen, setIsTechModalOpen] = useState(false);
  const closeGalleryButtonRef = useRef(null);
  const closeTechButtonRef = useRef(null);
  const whatsapp = profileData.contact.whatsapp;
  const whatsappHref = `https://wa.me/${whatsapp.number}?text=${encodeURIComponent(t.hero.whatsappMessage)}`;

  const openGalleryModal = (event) => {
    event?.preventDefault();
    setIsGalleryModalOpen(true);
  };

  const closeGalleryModal = () => {
    setIsGalleryModalOpen(false);
  };

  const openTechModal = (event) => {
    event?.preventDefault();
    setIsTechModalOpen(true);
  };

  const closeTechModal = () => {
    setIsTechModalOpen(false);
  };

  const handleGalleryBackdropClick = (event) => {
    if (event.target === event.currentTarget) {
      closeGalleryModal();
    }
  };

  const handleTechBackdropClick = (event) => {
    if (event.target === event.currentTarget) {
      closeTechModal();
    }
  };

  const handleGalleryNavigation = (event) => {
    event.preventDefault();
    openGalleryModal();
  };

  const handleTechNavigation = (event) => {
    event.preventDefault();
    openTechModal();
  };

  const handleInternalNavigation = (path) => (event) => {
    if (!onNavigate) return;
    event.preventDefault();
    onNavigate(path);
  };

  useEffect(() => {
    const handleHashChange = () => {
      if (window.location.hash === "#sima-capturas") {
        setIsGalleryModalOpen(true);
      }
      if (window.location.hash === "#sima-tecnologias") {
        setIsTechModalOpen(true);
      }
    };

    handleHashChange();
    window.addEventListener("hashchange", handleHashChange);

    return () => window.removeEventListener("hashchange", handleHashChange);
  }, []);

  useEffect(() => {
    if (!isGalleryModalOpen && !isTechModalOpen) return undefined;

    const previousOverflow = document.body.style.overflow;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        closeGalleryModal();
        closeTechModal();
      }
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);
    if (isGalleryModalOpen) {
      closeGalleryButtonRef.current?.focus();
    } else {
      closeTechButtonRef.current?.focus();
    }

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isGalleryModalOpen, isTechModalOpen]);

  return (
    <main tabIndex={-1} className="min-h-[100svh] bg-transparent pt-24 sm:pt-28 pb-16">
      <section id="sima-resumen" className="relative overflow-hidden scroll-mt-28">
        <div className="absolute inset-0 overflow-hidden pointer-events-none -z-10" aria-hidden="true">
          <div className="absolute -top-28 -right-24 w-[260px] sm:w-[380px] lg:w-[520px] h-[260px] sm:h-[380px] lg:h-[520px] bg-brand/10 rounded-full blur-[90px] lg:blur-[120px]" />
          <div className="absolute top-40 -left-24 w-[240px] sm:w-[340px] lg:w-[440px] h-[240px] sm:h-[340px] lg:h-[440px] bg-accent/10 rounded-full blur-[90px] lg:blur-[120px]" />
        </div>

        <Container>
          <div className="flex flex-col gap-6">
            <a
              href="/"
              onClick={handleInternalNavigation("/")}
              className="group inline-flex w-fit items-center gap-2.5 rounded-full border border-brand/25 bg-brand/10 px-4 py-2.5 text-sm sm:text-base font-semibold text-brand shadow-[0_12px_30px_rgba(56,189,248,0.08)] transition-all duration-300 hover:-translate-y-0.5 hover:border-brand/45 hover:bg-brand/15 hover:text-cyan-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 focus-visible:ring-offset-portfolio motion-reduce:transform-none"
            >
              <ArrowLeft className="w-4 h-4 transition-transform duration-300 group-hover:-translate-x-0.5 motion-reduce:transform-none" aria-hidden="true" />
              {page.back}
            </a>

            <Card elevated className="p-6 sm:p-8 lg:p-10 border border-soft bg-surface-elevated/70">
              <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,0.9fr)_minmax(420px,1fr)] gap-8 lg:gap-10 items-center">
                <div className="flex flex-col gap-5">
                  <span className="text-brand text-base sm:text-lg font-extrabold tracking-wide">
                    {page.eyebrow}
                  </span>

                  <div className="flex flex-col gap-3">
                    <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-primary tracking-tight leading-[1.08]">
                      {page.projectTitle}
                    </h1>

                    <p className="text-secondary text-base sm:text-lg leading-relaxed">
                      {page.projectDescription}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-2" aria-label={page.statusAria}>
                    <Badge variant="teal">{page.status}</Badge>
                    <Badge variant="blue">{page.web}</Badge>
                    <Badge variant="teal">{page.mobile}</Badge>
                    <Badge variant="blue">{page.collaborative}</Badge>
                  </div>

                  <div id="sima-repositorios" className="flex flex-col sm:flex-row gap-3 pt-2 scroll-mt-28">
                    {simaContent.repositories.frontend && (
                      <Button
                        href={simaContent.repositories.frontend}
                        target="_blank"
                        rel="noopener noreferrer"
                        variant="primary"
                        icon={Code2}
                        aria-label={page.repoWebAria}
                      >
                        {page.repoWeb}
                      </Button>
                    )}
                    {simaContent.repositories.mobile && (
                      <Button
                        href={simaContent.repositories.mobile}
                        target="_blank"
                        rel="noopener noreferrer"
                        variant="secondary"
                        icon={ExternalLink}
                        aria-label={page.repoMobileAria}
                      >
                        {page.repoMobile}
                      </Button>
                    )}
                  </div>
                </div>

                <div className="relative flex h-full flex-col justify-between gap-5">
                  <SimaVisualComposition priority className="w-full" />
                  <div className="flex flex-col gap-3 sm:flex-row lg:justify-end">
                    <button
                      type="button"
                      onClick={openGalleryModal}
                      className="group inline-flex min-h-12 w-full items-center justify-center gap-2.5 rounded-xl border border-brand/70 bg-transparent px-5 py-3 text-sm font-bold tracking-[0.01em] text-primary shadow-[0_14px_34px_rgba(56,189,248,0.08)] backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:border-brand hover:bg-brand/10 hover:text-primary hover:shadow-[0_14px_34px_rgba(56,189,248,0.12)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 focus-visible:ring-offset-portfolio motion-reduce:transform-none sm:w-auto"
                      aria-label={page.galleryButtonAria}
                      aria-haspopup="dialog"
                      aria-controls="sima-gallery-modal"
                      aria-expanded={isGalleryModalOpen}
                    >
                      {page.galleryButton}
                      <Images className="h-5 w-5 text-brand transition-transform duration-300 group-hover:translate-x-0.5 motion-reduce:transform-none" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={openTechModal}
                      className="group inline-flex min-h-12 w-full items-center justify-center gap-2.5 rounded-xl border border-accent/70 bg-transparent px-5 py-3 text-sm font-bold tracking-[0.01em] text-primary shadow-[0_14px_34px_rgba(45,212,191,0.08)] backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:border-accent hover:bg-accent/10 hover:text-primary hover:shadow-[0_14px_34px_rgba(45,212,191,0.12)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-portfolio motion-reduce:transform-none sm:w-auto"
                      aria-label={page.techButtonAria}
                      aria-haspopup="dialog"
                      aria-controls="sima-tech-modal"
                      aria-expanded={isTechModalOpen}
                    >
                      {page.techButton}
                      <Wrench className="h-5 w-5 text-accent transition-transform duration-300 group-hover:translate-x-0.5 motion-reduce:transform-none" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </div>
            </Card>

            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
              {simaContent.project.caseSummary.map((item, index) => {
                const SummaryIcon = summaryIcons[index] || CheckCircle2;
                return (
                  <Card
                    key={item.label}
                    className="sima-summary-card relative overflow-hidden p-4 sm:p-5 border border-soft bg-surface-elevated/45"
                  >
                    <div className="relative z-10 flex flex-col gap-3">
                      <div className="flex items-center justify-between gap-3">
                        <span className="text-[10px] sm:text-xs font-black uppercase tracking-wider text-brand">
                          {item.label}
                        </span>
                        <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-brand/20 bg-brand/10">
                          <SummaryIcon className="h-4 w-4 text-brand" aria-hidden="true" />
                        </div>
                      </div>
                      <div>
                        <h3 className="text-lg sm:text-xl font-bold text-primary leading-snug">
                          {item.title}
                        </h3>
                        <p className="mt-2 text-sm sm:text-base leading-7 text-secondary">
                          {item.text}
                        </p>
                      </div>
                    </div>
                  </Card>
                );
              })}
            </div>

            <nav
              aria-label={page.internalNavAria}
              className="flex flex-wrap gap-2 rounded-2xl border border-soft bg-surface/35 p-2"
            >
              {page.nav.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={
                    item.href === "#sima-capturas"
                      ? handleGalleryNavigation
                      : item.href === "#sima-tecnologias"
                        ? handleTechNavigation
                        : undefined
                  }
                  className="rounded-xl px-3.5 py-2 text-sm font-semibold text-secondary transition-colors hover:bg-brand/10 hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
                >
                  {item.label}
                </a>
              ))}
            </nav>
          </div>
        </Container>
      </section>

      <SimaProject
        variant="detail"
        showIntro={false}
        showRepositories={false}
        showVisualOverview={false}
      />

      {isGalleryModalOpen && (
        <div
          id="sima-gallery-modal"
          className="fixed inset-0 z-50 flex items-center justify-center bg-portfolio/88 px-3 py-4 backdrop-blur-xl sm:px-5 sm:py-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="sima-gallery-modal-title"
          onMouseDown={handleGalleryBackdropClick}
        >
          <div className="relative flex max-h-[92svh] w-full max-w-7xl flex-col overflow-hidden rounded-3xl border border-brand/25 bg-[#06111d]/95 shadow-[0_30px_90px_rgba(2,6,23,0.75)]">
            <div className="flex items-start justify-between gap-4 border-b border-soft bg-surface-elevated/75 px-4 py-4 sm:px-6">
              <div>
                <span className="text-sm font-bold tracking-wide text-brand">
                  {page.galleryEyebrow}
                </span>
                <h2
                  id="sima-gallery-modal-title"
                  className="mt-1 text-xl font-bold text-primary sm:text-2xl"
                >
                  {page.galleryTitle}
                </h2>
                <p className="mt-1 max-w-3xl text-sm leading-6 text-secondary">
                  {page.galleryDescription}
                </p>
              </div>
              <button
                ref={closeGalleryButtonRef}
                type="button"
                onClick={closeGalleryModal}
                className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-soft bg-surface/70 text-secondary transition-colors hover:border-brand/45 hover:bg-brand/10 hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
                aria-label={page.closeGallery}
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="overflow-y-auto overscroll-contain">
              <SimaUsageGallery variant="modal" />
            </div>
          </div>
        </div>
      )}

      {isTechModalOpen && (
        <div
          id="sima-tech-modal"
          className="fixed inset-0 z-50 flex items-center justify-center bg-portfolio/88 px-3 py-4 backdrop-blur-xl sm:px-5 sm:py-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="sima-tech-modal-title"
          onMouseDown={handleTechBackdropClick}
        >
          <div className="relative flex max-h-[92svh] w-full max-w-7xl flex-col overflow-hidden rounded-3xl border border-accent/25 bg-[#06111d]/95 shadow-[0_30px_90px_rgba(2,6,23,0.75)]">
            <div className="flex items-start justify-between gap-4 border-b border-soft bg-surface-elevated/75 px-4 py-4 sm:px-6">
              <div>
                <span className="text-sm font-bold tracking-wide text-accent">
                  {page.techEyebrow}
                </span>
                <h2
                  id="sima-tech-modal-title"
                  className="mt-1 text-xl font-bold text-primary sm:text-2xl"
                >
                  {page.techTitle}
                </h2>
                <p className="mt-1 max-w-3xl text-sm leading-6 text-secondary">
                  {page.techDescription}
                </p>
              </div>
              <button
                ref={closeTechButtonRef}
                type="button"
                onClick={closeTechModal}
                className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-soft bg-surface/70 text-secondary transition-colors hover:border-accent/45 hover:bg-accent/10 hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                aria-label={page.closeTech}
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="overflow-y-auto overscroll-contain">
              <SimaTechnologyStack variant="modal" />
            </div>
          </div>
        </div>
      )}

      <section id="sima-contacto" className="pt-4 pb-4 scroll-mt-28">
        <Container>
          <Card elevated className="p-5 sm:p-6 lg:p-8 bg-surface-elevated/80 border border-soft">
            <div className="flex flex-col lg:flex-row gap-5 lg:items-center lg:justify-between">
              <div className="max-w-2xl">
                <h2 className="text-xl sm:text-2xl font-bold text-primary mb-2">
                  {page.continueTitle}
                </h2>
                <p className="text-secondary text-sm sm:text-base leading-relaxed">
                  {page.continueText}
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-3 shrink-0">
                <Button
                  href="/#proyectos"
                  onClick={handleInternalNavigation("/#proyectos")}
                  variant="secondary"
                  icon={ArrowLeft}
                  aria-label={page.backProjectsAria}
                >
                  {page.backProjects}
                </Button>
                <Button
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="secondary"
                  icon={GreenWhatsAppIcon}
                  className="focus-visible:ring-accent"
                  aria-label={page.whatsappAria}
                >
                  {page.whatsapp}
                </Button>
              </div>
            </div>
          </Card>

          <div className="pt-6 text-center">
            <a
              href="/"
              onClick={handleInternalNavigation("/")}
              className="inline-flex items-center gap-2 rounded-lg text-xs sm:text-sm font-medium text-secondary hover:text-primary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
            >
              {page.backHome}
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>
        </Container>
      </section>
    </main>
  );
}





