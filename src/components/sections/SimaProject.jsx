import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { 
  ClipboardList, 
  GitBranch, 
  Workflow, 
  Monitor, 
  Smartphone, 
  Database,
  Users, 
  GraduationCap, 
  UserCheck, 
  CalendarCheck, 
  AlertTriangle, 
  BookOpen, 
  CheckCircle2, 
  Code2, 
  ExternalLink,
  TrendingUp,
  ShieldCheck,
  ArrowRight,
  QrCode,
  Fingerprint,
  ClipboardCheck,
  Clock,
  AlertCircle,
  FileText,
  History,
  ShieldAlert,
  Server,
  Boxes,
  Cpu,
  MapPin,
  X
} from "lucide-react";
import { getSimaData } from "../../data/sima";
import { useLanguage } from "../../i18n/useLanguage";
import Container from "../ui/Container";
import Card from "../ui/Card";
import Badge from "../ui/Badge";
import Button from "../ui/Button";

// Map of icons for features
const iconMap = {
  Users,
  GraduationCap,
  UserCheck,
  CalendarCheck,
  AlertTriangle,
  ClipboardList,
  BookOpen,
  TrendingUp,
  QrCode,
  Fingerprint,
  ClipboardCheck,
  Clock,
  AlertCircle,
  FileText,
  History,
  ShieldAlert,
  ShieldCheck,
  Monitor,
  Smartphone,
  Database,
  Server,
  Boxes,
  Cpu,
  MapPin,
  Code2
};

const getStatusVariant = (status) => {
  if (status === "Implementada" || status === "Implemented") return "teal";
  if (status === "Parcial" || status === "Partial") return "blue";
  return "neutral";
};

const detailSectionTitleClass =
  "text-2xl sm:text-3xl font-bold text-primary border-b border-soft pb-3 leading-tight tracking-tight";
const detailIntroTextClass = "text-secondary text-sm sm:text-base leading-relaxed";
const detailCardBodyClass = "text-secondary text-sm sm:text-base leading-relaxed";

const actorIconMap = {
  Instructores: UserCheck,
  Instructors: UserCheck,
  Coordinadores: Users,
  Coordinators: Users,
  Aprendices: GraduationCap,
  Apprentices: GraduationCap,
};

function useSimaContent() {
  const { language } = useLanguage();
  return getSimaData(language);
}

function SimaPicture({ image, className = "", loading = "lazy", fetchPriority }) {
  return (
    <picture>
      <source srcSet={image.webp} type="image/webp" />
      <img
        src={image.png}
        alt={image.alt}
        width={image.width}
        height={image.height}
        loading={loading}
        fetchPriority={fetchPriority}
        decoding="async"
        className={`block w-full h-full object-contain ${className}`}
      />
    </picture>
  );
}

export function SimaBrowserFrame({ image, priority = false, className = "" }) {
  return (
    <div className={`rounded-xl border border-soft bg-surface-elevated shadow-2xl overflow-hidden ${className}`}>
      <div className="h-7 bg-portfolio border-b border-soft flex items-center gap-2 px-3" aria-hidden="true">
        <span className="w-2.5 h-2.5 rounded-full bg-red-500/80" />
        <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/80" />
        <span className="w-2.5 h-2.5 rounded-full bg-green-500/80" />
      </div>
      <div className="bg-portfolio p-2 sm:p-3">
        <div className="aspect-[1600/769] rounded-lg bg-surface border border-soft overflow-hidden">
          <SimaPicture
            image={image}
            loading={priority ? "eager" : "lazy"}
            fetchPriority={priority ? "high" : undefined}
          />
        </div>
      </div>
    </div>
  );
}

export function SimaPhoneFrame({ image, className = "" }) {
  return (
    <div className={`rounded-[1.6rem] border-[4px] border-slate-800 bg-slate-950 shadow-2xl overflow-hidden ${className}`}>
      <div className="h-6 bg-slate-950 flex items-center justify-center">
        <div className="w-10 h-1.5 rounded-full bg-black" aria-hidden="true" />
      </div>
      <div className="bg-portfolio p-1.5">
        <div className="aspect-[423/735] rounded-[1.05rem] bg-surface border border-soft overflow-hidden">
          <SimaPicture image={image} />
        </div>
      </div>
    </div>
  );
}

export function SimaVisualComposition({ priority = false, className = "" }) {
  const simaContent = useSimaContent();
  const dashboard = simaContent.images.dashboard;
  const mobileBiometric = simaContent.images.mobileBiometricMethod;

  return (
    <div className={`relative min-h-[300px] sm:min-h-[360px] rounded-2xl border border-soft bg-portfolio/80 overflow-hidden p-4 sm:p-6 ${className}`}>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(56,189,248,0.10),transparent_40%),radial-gradient(circle_at_bottom_left,rgba(20,184,166,0.08),transparent_45%)]" aria-hidden="true" />
      <div className="relative h-full min-h-[268px] sm:min-h-[312px]">
        <SimaBrowserFrame
          image={dashboard}
          priority={priority}
          className="absolute left-0 top-2 w-[86%] lg:w-[84%]"
        />
        <SimaPhoneFrame
          image={mobileBiometric}
          className="absolute right-0 bottom-0 w-[31%] min-w-[104px] max-w-[150px] hidden sm:block"
        />
      </div>
    </div>
  );
}

export function SimaTechnologyStack({ variant = "section" }) {
  const simaContent = useSimaContent();
  const isModal = variant === "modal";
  const categories = [
    { title: simaContent.ui.techCategories.frontendWeb, data: simaContent.technologies.frontendWeb, icon: Monitor },
    { title: simaContent.ui.techCategories.mobile, data: simaContent.technologies.mobile, icon: Smartphone },
    { title: simaContent.ui.techCategories.backend, data: simaContent.technologies.backend, icon: Server },
    { title: simaContent.ui.techCategories.database, data: simaContent.technologies.database, icon: Database },
    { title: simaContent.ui.techCategories.security, data: simaContent.technologies.security, icon: ShieldCheck },
    { title: simaContent.ui.techCategories.testing, data: simaContent.technologies.testing, icon: ClipboardCheck },
    { title: simaContent.ui.techCategories.toolsAndMethodology, data: simaContent.technologies.toolsAndMethodology, icon: Boxes },
    { title: simaContent.ui.techCategories.librariesAndIntegrations, data: simaContent.technologies.librariesAndIntegrations, icon: Cpu },
  ];

  const content = (
    <div className={`flex flex-col ${isModal ? "gap-6" : "gap-5"}`}>
      {!isModal && (
        <div className="flex flex-col gap-2">
<h4 className="text-2xl sm:text-3xl font-bold text-primary tracking-tight leading-tight">
            {simaContent.ui.techTitle}
          </h4>
          <p className={`${detailIntroTextClass} max-w-4xl`}>
            {simaContent.ui.techDescription}
          </p>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {categories.map((category) => {
          if (!category.data || category.data.length === 0) return null;
          const CategoryIcon = category.icon;
          return (
            <Card key={category.title} className="sima-tech-card relative overflow-hidden p-5 h-full border border-soft bg-surface/35 flex flex-col gap-4">
              <div className="flex items-center gap-3 border-b border-soft pb-3">
                <div className="w-10 h-10 rounded-xl bg-brand/10 border border-brand/20 flex items-center justify-center shrink-0">
                  <CategoryIcon className="w-5 h-5 text-brand" aria-hidden="true" />
                </div>
                <h5 className="relative z-10 text-lg sm:text-xl font-bold text-primary leading-snug">
                  {category.title}
                </h5>
              </div>
              <div className="relative z-10 flex flex-wrap gap-2">
                {category.data.map((tech) => (
                  <span key={tech} className="px-3 py-1.5 text-xs sm:text-sm font-medium rounded-lg bg-surface border border-soft text-secondary">
                    {tech}
                  </span>
                ))}
              </div>
            </Card>
          );
        })}
      </div>

      <Card className="p-5 border border-soft bg-surface/20">
        <p className={detailIntroTextClass}>
          <span className="font-semibold text-primary">Scrum: </span>
          {simaContent.technologies.methodologyText}
        </p>
      </Card>
    </div>
  );

  if (isModal) {
    return <div className="px-4 py-6 sm:px-6 lg:px-8">{content}</div>;
  }

  return (
    <div id="sima-tecnologias" className="flex flex-col gap-5 scroll-mt-28">
      {content}
    </div>
  );
}

function SimaCaptureCard({ image, headingLevel = "h3", className = "" }) {
  const Heading = headingLevel;
  const isMobile = image.type === "mobile";

  return (
    <Card
      className={`sima-capture-card relative p-4 sm:p-5 lg:p-6 bg-surface-elevated/55 border border-soft flex flex-col gap-4 h-full ${className}`}
    >
      <div className="relative z-10 flex items-start justify-between gap-4">
        <Heading className="text-base sm:text-lg lg:text-xl font-bold text-primary leading-snug max-w-[28rem]">
          {image.title}
        </Heading>
        <span
          className="mt-1 hidden sm:inline-flex h-2 w-2 shrink-0 rounded-full bg-brand shadow-[0_0_18px_rgba(56,189,248,0.55)]"
          aria-hidden="true"
        />
      </div>

      <div
        className={`sima-capture-media relative z-10 flex flex-1 items-center justify-center rounded-2xl border border-soft bg-portfolio/55 overflow-hidden ${
          isMobile
            ? "min-h-[380px] sm:min-h-[460px] p-4 sm:p-6"
            : "min-h-[220px] sm:min-h-[260px] p-3 sm:p-5"
        }`}
      >
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_22%_18%,rgba(56,189,248,0.10),transparent_34%),radial-gradient(circle_at_78%_82%,rgba(45,212,191,0.08),transparent_38%)]" aria-hidden="true" />
        {isMobile ? (
          <SimaPhoneFrame image={image} className="relative z-10 w-full max-w-[220px] sm:max-w-[250px]" />
        ) : (
          <SimaBrowserFrame image={image} className="relative z-10 w-full" />
        )}
      </div>
    </Card>
  );
}

export function SimaGallery() {
  const simaContent = useSimaContent();
  const galleryImages = [
    simaContent.images.dashboard,
    simaContent.images.observations,
    simaContent.images.mobileBiometricMethod,
    simaContent.images.mobileAttendanceCalendar,
  ];

  return (
    <section className="py-12 lg:py-16">
      <Container>
        <div className="flex flex-col gap-6">
          <div className="max-w-3xl">
<span className="block text-brand text-base sm:text-lg font-semibold tracking-wider mb-3">
              {simaContent.ui.galleryLegacyEyebrow}
            </span>
<h2 className="text-2xl sm:text-3xl font-bold text-primary tracking-tight leading-tight">
              {simaContent.ui.galleryLegacyTitle}
            </h2>
            <p className="text-secondary text-sm sm:text-base leading-relaxed mt-3">
              {simaContent.galleryNote}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 lg:gap-6">
            {galleryImages.map((image) => (
              <SimaCaptureCard key={image.title} image={image} />
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}

export function SimaUsageGallery({ variant = "section" }) {
  const simaContent = useSimaContent();
  const isModal = variant === "modal";
  const accessImages = Object.values(simaContent.images).filter(
    (image) => image.group === "acceso-multiplataforma"
  );
  const operationImages = Object.values(simaContent.images).filter(
    (image) => image.group === "operacion-y-seguimiento"
  );
  const projectImages = [
    simaContent.images.dashboard,
    simaContent.images.observations,
    simaContent.images.mobileBiometricMethod,
    simaContent.images.mobileAttendanceCalendar,
  ];

  const renderImageCard = (image) => (
    <SimaCaptureCard
      key={image.title}
      image={image}
      headingLevel="h4"
    />
  );

  const galleryContent = (
    <div className={`flex flex-col ${isModal ? "gap-8" : "gap-10"}`}>
      {!isModal && (
        <div className="max-w-3xl">
<span className="block text-brand text-base sm:text-lg font-semibold tracking-wider mb-3">
            {simaContent.ui.galleryEyebrow}
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold text-primary tracking-tight leading-tight">
            {simaContent.ui.galleryTitle}
          </h2>
          <p className="text-secondary text-sm sm:text-base leading-relaxed mt-3">
            {simaContent.ui.galleryDescription}
          </p>
        </div>
      )}

      <div className="flex flex-col gap-5">
<h3 className="text-xl sm:text-2xl font-bold text-primary tracking-tight leading-tight">
          {simaContent.ui.galleryGroups.access}
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 lg:gap-6">
          {accessImages.map((image) => renderImageCard(image))}
        </div>
      </div>

      <div className="flex flex-col gap-5">
<h3 className="text-xl sm:text-2xl font-bold text-primary tracking-tight leading-tight">
          {simaContent.ui.galleryGroups.operation}
        </h3>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 lg:gap-6">
          {operationImages.map((image) => renderImageCard(image))}
        </div>
      </div>

      <div className="flex flex-col gap-5">
<h3 className="text-xl sm:text-2xl font-bold text-primary tracking-tight leading-tight">
          {simaContent.ui.galleryGroups.ecosystem}
        </h3>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 lg:gap-6">
          {projectImages.map((image) => renderImageCard(image))}
        </div>
      </div>
    </div>
  );

  return (
    <section
      id={isModal ? undefined : "sima-capturas"}
      className={isModal ? "px-4 py-6 sm:px-6 lg:px-8" : "py-12 lg:py-16 bg-surface/20 scroll-mt-28"}
    >
      {isModal ? galleryContent : <Container>{galleryContent}</Container>}
    </section>
  );
}

export default function SimaProject({
  variant = "section",
  showIntro = true,
  showRepositories = true,
  showVisualOverview = true
}) {
  const simaContent = useSimaContent();
  const isDetail = variant === "detail";
  const shouldReduceMotion = useReducedMotion();
  const [activeDetailModal, setActiveDetailModal] = useState(null);
  const closeDetailButtonRef = useRef(null);

  const closeDetailModal = () => {
    setActiveDetailModal(null);
  };

  const handleDetailBackdropClick = (event) => {
    if (event.target === event.currentTarget) closeDetailModal();
  };

  useEffect(() => {
    if (!activeDetailModal) return undefined;

    const previousOverflow = document.body.style.overflow;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") closeDetailModal();
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);
    closeDetailButtonRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [activeDetailModal]);

  // --- SUB-COMPONENTES / FUNCIONES DE RENDERIZADO REUTILIZABLES ---

  // 1. Reglas de asistencia
  const renderAttendanceRulesContent = () => (
    <div className="flex flex-col gap-8">
      {/* Registro Multicanal */}
      <div className="flex flex-col gap-4">
        <h4 className={detailSectionTitleClass}>
          {simaContent.ui.attendanceTitle}
        </h4>
        <p className={`${detailIntroTextClass} max-w-5xl`}>
          {simaContent.ui.attendanceIntro}
        </p>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          {simaContent.attendanceChannels.map((channel, index) => {
            const IconComp = channel.icon === 'QrCode' ? QrCode : channel.icon === 'Fingerprint' ? Fingerprint : ClipboardCheck;
            const methodLabels = simaContent.ui.attendanceMethodLabels;
            return (
              <Card
                key={channel.title}
                className={`sima-attendance-card sima-attendance-card--${channel.type} relative overflow-hidden p-5 sm:p-6 h-full flex flex-col gap-5 border border-soft bg-surface/35`}
              >
                <div className="relative z-10 flex items-start justify-between gap-4">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-12 h-12 rounded-2xl bg-brand/10 border border-brand/25 flex items-center justify-center shrink-0 shadow-[0_0_24px_rgba(56,189,248,0.12)]">
                      <IconComp className="w-5 h-5 text-brand" aria-hidden="true" />
                    </div>
                    <div className="min-w-0">
                      <span className="text-[10px] sm:text-xs font-black tracking-wider text-brand">
                        0{index + 1} � {methodLabels[index]}
                      </span>
                      <h5 className="mt-1 text-xl sm:text-2xl font-bold text-primary leading-tight">{channel.title}</h5>
                    </div>
                  </div>
                  <Badge variant={getStatusVariant(channel.status)} className="shrink-0 text-[10px] sm:text-xs">
                    {channel.status}
                  </Badge>
                </div>

                <p className={`relative z-10 ${detailCardBodyClass} flex-1`}>
                  {channel.text}
                </p>

                <div className="relative z-10 rounded-2xl border border-soft bg-surface/55 p-3.5 text-sm leading-6 font-medium text-secondary">
                  <span className="block text-[10px] font-black tracking-wider text-brand mb-1">
                    {simaContent.ui.methodScope}
                  </span>
                  <span>{channel.note}</span>
                </div>
              </Card>
            );
          })}
        </div>
      </div>

      {/* Clasificaci�n Horaria */}
      <div className="flex flex-col gap-4">
        <h4 className={detailSectionTitleClass}>
          {simaContent.ui.timingTitle}
        </h4>
        <p className={detailIntroTextClass}>
          {simaContent.attendanceTiming.textIntro}
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {simaContent.attendanceTiming.blocks.map((blk, index) => (
            <Card
              key={blk.state}
              className={`sima-timing-card sima-timing-card--${blk.badgeVariant} relative overflow-hidden p-5 sm:p-6 h-full flex flex-col gap-4 border border-soft bg-surface-elevated/35`}
            >
              <div className="relative z-10 flex items-start justify-between gap-4">
                <div>
                  <span className="block text-[10px] sm:text-xs font-black tracking-wider text-secondary mb-2">
                    {simaContent.ui.timingRule} 0{index + 1}
                  </span>
                  <Badge variant={blk.badgeVariant} className="text-xs sm:text-sm font-black px-3 py-1">
                    {blk.state}
                  </Badge>
                </div>
                <div className="w-11 h-11 rounded-2xl bg-surface/70 border border-soft flex items-center justify-center shrink-0">
                  <Clock className="w-5 h-5 text-secondary" aria-hidden="true" />
                </div>
              </div>
              <p className={`relative z-10 ${detailCardBodyClass} flex-1`}>
                {blk.text}
              </p>
              <div className="relative z-10 rounded-2xl border border-soft bg-surface/60 p-3.5 text-sm sm:text-base font-mono text-secondary leading-relaxed">
                {blk.example}
              </div>
            </Card>
          ))}
        </div>
      </div>

      {/* Reglas de Trazabilidad */}
      <div className="flex flex-col gap-4">
        <h4 className={detailSectionTitleClass}>
          {simaContent.ui.traceabilityTitle}
        </h4>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {simaContent.traceabilityRules.map((rule) => {
            const RuleIcon = rule.icon === 'AlertCircle' ? AlertCircle : rule.icon === 'FileText' ? FileText : rule.icon === 'History' ? History : ShieldAlert;
            return (
              <Card key={rule.title} className="p-4 h-full flex flex-col gap-2 border border-soft bg-surface/30">
                <div className="flex items-center gap-2">
                  <RuleIcon className="w-4 h-4 text-brand shrink-0" aria-hidden="true" />
                  <h5 className="text-base sm:text-lg font-bold text-primary leading-snug">{rule.title}</h5>
                </div>
                <p className={detailCardBodyClass}>
                  {rule.text}
                </p>
              </Card>
            );
          })}
        </div>
      </div>
    </div>
  );

  // 2. Funcionalidades completas (Actores, Superadmin, Flujo, Ecosistema, Funcionalidades)
  const renderFullFeaturesContent = () => (
    <div className="flex flex-col gap-8">
      {/* Actores y roles */}
      <div className="flex flex-col gap-4">
        <h4 className={detailSectionTitleClass}>
          {simaContent.ui.actorsTitle}
        </h4>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {simaContent.actors.map((actor) => {
            const ActorIcon = actorIconMap[actor.role] || Users;
            return (
              <Card key={actor.role} className="sima-actor-card relative p-4 sm:p-5 h-full flex flex-col gap-4 border border-soft bg-surface/35 overflow-hidden">
                <div className="relative z-10 flex items-start justify-between gap-4">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-10 h-10 rounded-xl bg-brand/10 border border-brand/20 flex items-center justify-center shrink-0">
                      <ActorIcon className="w-5 h-5 text-brand" aria-hidden="true" />
                    </div>
                    <h5 className="text-lg font-bold text-primary leading-tight">{actor.role}</h5>
                  </div>
                  <span className="text-xs font-semibold px-2.5 py-1 bg-brand/10 text-brand rounded-full border border-brand/20 shrink-0">
                    {actor.action}
                  </span>
                </div>
                <p className="relative z-10 text-secondary text-sm leading-relaxed flex-1">
                  {actor.description}
                </p>
                <div className="relative z-10 flex flex-wrap gap-2 pt-2 border-t border-soft">
                  {actor.keyPoints.map((point) => (
                    <span key={point} className="rounded-md border border-soft bg-surface/70 px-2.5 py-1 text-xs font-medium text-secondary">
                      {point}
                    </span>
                  ))}
                </div>
              </Card>
            );
          })}
        </div>
      </div>

      {/* Flujo de seguimiento */}
      <div className="flex flex-col gap-4">
        <h4 className={detailSectionTitleClass}>
          {simaContent.ui.flowTitle}
        </h4>
        <Card className="sima-flow-card relative overflow-hidden p-5 sm:p-6 border border-soft bg-surface/25">
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-[minmax(210px,0.32fr)_minmax(0,1fr)] gap-5 lg:gap-7 items-center">
            <div className="flex flex-col sm:flex-row lg:flex-col items-start sm:items-center lg:items-start gap-4">
              <div className="sima-flow-orbit shrink-0" aria-hidden="true">
                <span className="text-3xl font-black text-primary leading-none">6</span>
                <span className="text-[10px] font-bold tracking-[0.22em] text-brand">{simaContent.ui.flowSteps}</span>
              </div>
              <p className="max-w-xl text-secondary text-sm sm:text-base lg:text-sm leading-relaxed">
                {simaContent.ui.flowIntro}
              </p>
            </div>

            <ol className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-3.5">
              {simaContent.valueFlow.map((item, index) => {
                const flowIcons = [CalendarCheck, QrCode, ClipboardCheck, FileText, AlertTriangle, UserCheck];
                const FlowIcon = flowIcons[index] || ClipboardList;
                return (
                  <li key={item.step} className="sima-flow-step relative overflow-hidden rounded-2xl border border-soft bg-surface-elevated/45 p-4">
                    <div className="relative z-10 flex items-start gap-3">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-brand/20 bg-brand/10">
                        <FlowIcon className="h-4 w-4 text-brand" aria-hidden="true" />
                      </div>
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="text-[10px] font-black tracking-wider text-brand">
                            0{index + 1}
                          </span>
                          {index < simaContent.valueFlow.length - 1 && (
                            <ArrowRight className="w-3.5 h-3.5 text-muted" aria-hidden="true" />
                          )}
                        </div>
                        <h5 className="mt-1 text-base sm:text-lg font-bold text-primary leading-snug">{item.step}</h5>
                        <p className="text-sm sm:text-base text-secondary leading-relaxed mt-1.5">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ol>
          </div>
        </Card>
      </div>

      {/* Ecosistema */}
      <div className="flex flex-col gap-4">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-3 border-b border-soft pb-3">
          <h4 className="text-2xl sm:text-3xl font-bold text-primary leading-tight tracking-tight">
            {simaContent.ui.ecosystemTitle}
          </h4>
          <p className="max-w-2xl text-secondary text-sm sm:text-base leading-relaxed">
            {simaContent.ui.ecosystemIntro}
          </p>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          {simaContent.ecosystem.map((item, index) => {
            const EcosystemIcon = iconMap[item.icon] || Monitor;
            return (
              <Card key={item.title} className="sima-ecosystem-card relative overflow-hidden p-5 sm:p-6 h-full flex flex-col gap-5 border border-soft bg-surface/35">
                <div className="relative z-10 flex items-start justify-between gap-4">
                  <div className="w-14 h-14 bg-brand/10 rounded-2xl flex items-center justify-center border border-brand/25 shrink-0 shadow-[0_0_26px_rgba(56,189,248,0.12)]">
                    <EcosystemIcon className="text-brand w-6 h-6" aria-hidden="true" />
                  </div>
                  <span className="text-[10px] sm:text-xs font-black tracking-wider text-brand">
                    {simaContent.ui.layer} 0{index + 1}
                  </span>
                </div>
                <div className="relative z-10 flex flex-col gap-2">
                  <span className="text-xs sm:text-sm font-bold tracking-wider text-secondary">
                    {item.label}
                  </span>
                  <h5 className="text-2xl sm:text-3xl font-bold text-primary leading-tight">{item.title}</h5>
                  <p className={detailCardBodyClass}>
                    {item.text}
                  </p>
                </div>
                <div className="relative z-10 flex flex-wrap gap-2 pt-3 border-t border-soft">
                  {item.keyPoints.map((point) => (
                    <span key={point} className="rounded-md border border-soft bg-surface/70 px-2.5 py-1 text-xs sm:text-sm font-medium text-secondary">
                      {point}
                    </span>
                  ))}
                </div>
              </Card>
            );
          })}
        </div>
      </div>

      {/* Funcionalidades principales */}
      <div className="flex flex-col gap-4">
        <h4 className={detailSectionTitleClass}>
          {simaContent.ui.featuresTitle}
        </h4>
        <p className={`${detailIntroTextClass} max-w-4xl`}>
          {simaContent.featuresIntro}
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {simaContent.features.map((feat) => {
            const IconComponent = iconMap[feat.icon] || ClipboardList;
            return (
              <Card key={feat.name} className={`sima-feature-card relative overflow-hidden flex h-full flex-col gap-4 p-5 sm:p-6 border ${
                feat.isFuture 
                  ? "bg-surface/25 border-dashed border-soft" 
                  : "bg-surface/45 border-soft"
              }`}>
                <div className="relative z-10 flex items-start justify-between gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-brand/10 flex items-center justify-center text-brand border border-brand/20 shrink-0 shadow-[0_0_24px_rgba(56,189,248,0.12)]" aria-hidden="true">
                    <IconComponent className="w-5 h-5 text-brand" />
                  </div>
                  <Badge variant={getStatusVariant(feat.status)} className="text-[11px] shrink-0">
                    {feat.status}
                  </Badge>
                </div>

                <div className="relative z-10 flex min-w-0 flex-1 flex-col gap-2">
                  <h5 className="font-bold text-primary text-lg sm:text-xl leading-tight">
                    {feat.name}
                  </h5>
<p className="text-secondary text-sm sm:text-base leading-relaxed">
                  {feat.description}
                </p>
                </div>
              </Card>
            );
          })}
        </div>
      </div>
    </div>
  );

  // 4. Administraci�n institucional
  const renderInstitutionalAdministrationContent = () => (
    <Card elevated className="sima-superadmin-card relative overflow-hidden p-5 sm:p-6 lg:p-8 border border-brand/20 bg-surface-elevated/45">
      <div className="relative z-10 flex flex-col gap-4">
        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,0.55fr)_minmax(0,1fr)] gap-5 border-b border-soft pb-4">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-2xl bg-brand/10 border border-brand/25 flex items-center justify-center shrink-0 shadow-[0_0_28px_rgba(56,189,248,0.12)]">
              <ShieldAlert className="w-6 h-6 text-brand" aria-hidden="true" />
            </div>
            <div className="min-w-0">
              <span className="inline-flex w-fit text-[10px] sm:text-xs font-bold tracking-wider px-2.5 py-1 bg-brand/10 text-brand rounded-full border border-brand/20">
                {simaContent.superAdmin.badge}
              </span>
              <h4 className="text-xl sm:text-2xl font-bold text-primary mt-2">
                {simaContent.superAdmin.role}
              </h4>
            </div>
          </div>
          <p className="text-left text-secondary text-sm sm:text-base leading-relaxed">
            {simaContent.superAdmin.description}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-5 gap-3.5">
          {simaContent.superAdmin.points.map((point, index) => (
            <div key={point.title} className="sima-superadmin-point relative overflow-hidden rounded-2xl border border-soft bg-surface/45 p-4">
              <div className="relative z-10 flex flex-col gap-3">
                <div className="flex items-center justify-between gap-3">
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl border border-brand/25 bg-brand/10 text-xs font-black text-brand">
                    0{index + 1}
                  </span>
                  <CheckCircle2 className="w-4 h-4 text-accent shrink-0" aria-hidden="true" />
                </div>
                <div>
                  <h5 className="text-base sm:text-lg font-bold text-primary leading-snug">{point.title}</h5>
<p className="text-sm sm:text-base text-secondary leading-relaxed mt-2">
                    {point.text}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Card>
  );

  // 5. Pruebas y validaci�n
  const renderTestingValidationContent = () => (
    <Card className="p-5 sm:p-6 border border-soft bg-surface/35">
      <div className="flex flex-col gap-2 mb-5">
<h4 className="text-2xl sm:text-3xl font-bold text-primary flex items-center gap-3 tracking-tight leading-tight">
          <ShieldCheck className="text-teal-400 w-6 h-6" aria-hidden="true" />
          {simaContent.ui.testingTitle}
        </h4>
        <p className={detailIntroTextClass}>
          {simaContent.ui.testingIntro}
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-5 gap-3.5">
        {simaContent.testingValidation.map((test) => (
          <div key={test.title} className="sima-testing-card relative overflow-hidden p-4 rounded-2xl bg-surface-elevated/45 border border-soft flex flex-col gap-2.5">
            <div className="relative z-10 flex flex-col gap-1.5">
              <h5 className="text-lg font-bold text-primary leading-snug">{test.title}</h5>
              <Badge variant="neutral" className="text-[10px] py-0.5 px-2 w-fit">
                {test.tag}
              </Badge>
            </div>
            <p className="relative z-10 text-secondary text-sm leading-6">
              {test.text}
            </p>
          </div>
        ))}
      </div>

      <p className="text-sm text-secondary italic mt-4">
        {simaContent.ui.testingNote}
      </p>
    </Card>
  );

  const detailPanels = [
    {
      id: "sima-system-features",
      title: simaContent.ui.accordions.features,
      description: simaContent.ui.projectDetailCards.features,
      icon: Boxes,
      content: renderFullFeaturesContent,
    },
    {
      id: "sima-institutional-administration",
      title: simaContent.ui.accordions.administration,
      description: simaContent.ui.projectDetailCards.administration,
      icon: ShieldAlert,
      content: renderInstitutionalAdministrationContent,
    },
    {
      id: "sima-attendance-rules",
      title: simaContent.ui.accordions.attendance,
      description: simaContent.ui.projectDetailCards.attendance,
      icon: ClipboardCheck,
      content: renderAttendanceRulesContent,
    },
    {
      id: "sima-testing-validation",
      title: simaContent.ui.accordions.testing,
      description: simaContent.ui.projectDetailCards.testing,
      icon: ShieldCheck,
      content: renderTestingValidationContent,
    },
  ];

  const activeDetail = detailPanels.find((detail) => detail.id === activeDetailModal);

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.08 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: shouldReduceMotion ? 0 : 15 },
    show: { opacity: 1, y: 0, transition: { duration: 0.4, ease: "easeOut" } }
  };

  return (
    <section
      id={isDetail ? "sima-detalle" : "sima"}
      className={isDetail ? "py-12 lg:py-16 relative overflow-hidden scroll-mt-28" : "scroll-mt-28 py-16 lg:py-24 bg-portfolio/50 relative overflow-hidden"}
    >
      {/* Background Glows */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[600px] lg:w-[800px] h-[600px] lg:h-[800px] bg-brand/5 rounded-full blur-[120px] pointer-events-none -z-10" />
      <div className="absolute bottom-0 right-0 w-[300px] lg:w-[400px] h-[300px] lg:h-[400px] bg-accent/5 rounded-full blur-[100px] pointer-events-none -z-10" />

      <Container>
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          variants={containerVariants}
          className="flex flex-col gap-10 lg:gap-12"
        >
          {showIntro && (
            <motion.div variants={itemVariants} className="flex flex-col gap-4 border-b border-soft pb-8">
<span className="text-brand text-base sm:text-lg font-semibold tracking-wider">
                {simaContent.ui.introEyebrow}
              </span>
              
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-primary tracking-tight">
                {simaContent.project.fullName}
              </h2>

              <p className="text-brand font-medium text-lg sm:text-xl">
                {`"${simaContent.project.tagline}"`}
              </p>
              
              <p className="text-secondary text-base sm:text-lg leading-relaxed max-w-3xl">
                {simaContent.project.shortDescription}
              </p>

              <div className="flex flex-wrap gap-2 mt-2" aria-label={simaContent.ui.projectTagsAria}>
                <Badge variant="blue">{simaContent.ui.projectTraining}</Badge>
                <Badge variant="teal">{simaContent.project.status}</Badge>
                <Badge variant="blue">{simaContent.ui.web}</Badge>
                <Badge variant="teal">{simaContent.ui.mobile}</Badge>
                <Badge variant="blue">{simaContent.ui.collaborative}</Badge>
              </div>
            </motion.div>
          )}

          {showVisualOverview && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              <motion.div variants={itemVariants} className="lg:col-span-5 flex flex-col gap-5">
                <div className="flex">
                  <Badge variant="blue" className="px-3 py-1 text-sm font-semibold">
                    {simaContent.project.name}
                  </Badge>
                </div>
                
                <h3 className="text-2xl sm:text-3xl font-bold text-primary tracking-tight">
                  {simaContent.ui.visualTitle}
                </h3>
                
                <p className="text-secondary text-base leading-relaxed">
                  {simaContent.ui.visualDescription}
                </p>

                <ul className="flex flex-col gap-2.5 my-1" aria-label={simaContent.ui.visualFeaturesAria}>
                  {simaContent.ui.visualFeatures.map((feature, index) => {
                    const FeatureIcon = [GraduationCap, CalendarCheck, AlertTriangle, Smartphone][index] || CheckCircle2;
                    const colorClass = index % 2 === 0 ? "text-brand bg-brand/10 border-brand/20" : "text-accent bg-accent/10 border-accent/20";

                    return (
                      <li key={feature} className="flex items-start gap-3">
                        <div className={`w-5 h-5 rounded border flex items-center justify-center mt-0.5 shrink-0 ${colorClass}`} aria-hidden="true">
                          <FeatureIcon className="w-3.5 h-3.5" />
                        </div>
                        <span className="text-secondary text-sm">{feature}</span>
                      </li>
                    );
                  })}
                </ul>

                {showRepositories && (
                  <div className="flex flex-wrap gap-3 pt-2">
                    <Button 
                      href={simaContent.repositories.frontend} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      variant="primary" 
                      icon={Code2}
                      aria-label={simaContent.ui.repoWebAria}
                    >
                      {simaContent.ui.repoWeb}
                    </Button>
                    <Button 
                      href={simaContent.repositories.mobile} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      variant="secondary" 
                      icon={ExternalLink}
                      aria-label={simaContent.ui.repoMobileAria}
                    >
                      {simaContent.ui.repoMobile}
                    </Button>
                  </div>
                )}
              </motion.div>

              <motion.div variants={itemVariants} className="lg:col-span-7 relative flex flex-col items-center py-4">
                <SimaVisualComposition priority={isDetail} className="w-full max-w-[560px]" />
              </motion.div>
            </div>
          )}

          {/* 3. ESTADO DEL PROYECTO */}
          <motion.div id="sima-estado" className="scroll-mt-28" variants={itemVariants}>
            <Card className="sima-status-card relative p-5 sm:p-6 bg-surface-elevated/45 border border-soft overflow-hidden">
              <div className="relative z-10 grid grid-cols-1 lg:grid-cols-[minmax(0,0.95fr)_minmax(280px,0.7fr)] gap-5 lg:gap-6 items-start">
                <div className="flex flex-col gap-3">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <Badge variant="teal" className="shrink-0 font-semibold">
                      {simaContent.project.status}
                    </Badge>
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-soft bg-surface/60 px-3 py-1 text-xs font-medium text-secondary">
                      <Server className="w-3.5 h-3.5 text-brand" aria-hidden="true" />
                      {simaContent.project.deployment.label}
                    </span>
                  </div>
                  <div>
                    <h3 className="text-xl sm:text-2xl font-bold text-primary">
                      {simaContent.ui.statusTitle}
                    </h3>
                    <p className="max-w-[66ch] text-secondary text-sm sm:text-base leading-relaxed mt-2.5">
                      {simaContent.project.statusDescription}
                    </p>
                  </div>
                </div>

                <div className="rounded-2xl border border-accent/20 bg-accent/5 p-4 sm:p-5">
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-xl bg-accent/10 border border-accent/25 flex items-center justify-center shrink-0">
                      <TrendingUp className="w-5 h-5 text-accent" aria-hidden="true" />
                    </div>
                    <div className="min-w-0">
                      <h4 className="text-base sm:text-lg font-bold text-primary">
                        {simaContent.futureEvolution.title}
                      </h4>
                      <p className="max-w-[46ch] text-left text-secondary text-sm sm:text-base leading-relaxed mt-2">
                        {simaContent.futureEvolution.text}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </Card>
          </motion.div>

          <div id="sima-funcionalidades" className="scroll-mt-28" aria-hidden="true" />

          <motion.div variants={itemVariants} className="flex flex-col gap-4">
            <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-3 border-b border-soft pb-4">
              <div>
<h3 className="text-2xl sm:text-3xl font-bold text-primary leading-tight tracking-tight">
                  {simaContent.ui.projectDetailsTitle}
                </h3>
                <p className="mt-2 max-w-3xl text-secondary text-sm sm:text-base leading-relaxed">
                  {simaContent.ui.projectDetailsIntro}
                </p>
              </div>
              <span className="text-xs sm:text-sm font-semibold text-brand">
                {simaContent.ui.projectDetailsHint}
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
              {detailPanels.map(({ id, title, description, icon: DetailIcon }) => (
                <Card
                  key={id}
                  className="sima-feature-card relative overflow-hidden flex h-full flex-col gap-4 border border-soft bg-surface-elevated/45 p-5"
                >
                  <div className="relative z-10 flex h-full flex-col gap-4">
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-brand/25 bg-brand/10">
                        <DetailIcon className="h-5 w-5 text-brand" aria-hidden="true" />
                      </div>
                      <span className="mt-1 h-2 w-2 rounded-full bg-brand shadow-[0_0_18px_rgba(56,189,248,0.55)]" aria-hidden="true" />
                    </div>
                    <div className="flex flex-1 flex-col gap-2">
                      <h4 className="text-lg sm:text-xl font-bold text-primary leading-snug">
                        {title}
                      </h4>
                      <p className="text-secondary text-sm leading-6">
                        {description}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setActiveDetailModal(id)}
                      className="group inline-flex min-h-11 w-full items-center justify-center gap-2.5 rounded-xl border border-brand/60 bg-transparent px-4 py-2.5 text-sm font-bold text-primary transition-all duration-300 hover:-translate-y-0.5 hover:border-brand hover:bg-brand/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 focus-visible:ring-offset-portfolio motion-reduce:transform-none"
                      aria-haspopup="dialog"
                      aria-controls="sima-project-detail-modal"
                    >
                      {simaContent.ui.projectDetailsAction}
                      <ArrowRight className="h-4 w-4 text-brand transition-transform duration-300 group-hover:translate-x-0.5 motion-reduce:transform-none" aria-hidden="true" />
                    </button>
                  </div>
                </Card>
              ))}
            </div>
          </motion.div>

{activeDetail && (
            <div
              id="sima-project-detail-modal"
              className="fixed inset-0 z-50 flex items-center justify-center bg-portfolio/88 px-3 py-4 backdrop-blur-xl sm:px-5 sm:py-6"
              role="dialog"
              aria-modal="true"
              aria-labelledby="sima-project-detail-modal-title"
              onMouseDown={handleDetailBackdropClick}
            >
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_30%_20%,rgba(56,189,248,0.06),transparent_50%),radial-gradient(ellipse_at_70%_80%,rgba(45,212,191,0.05),transparent_50%)]" aria-hidden="true" />
              <div className="relative flex max-h-[92svh] w-full max-w-7xl flex-col overflow-hidden rounded-3xl border border-brand/25 bg-[#06111d]/95 shadow-[0_30px_90px_rgba(2,6,23,0.75)]">
                <div className="flex items-start justify-between gap-4 border-b border-soft bg-surface-elevated/75 px-4 py-4 sm:px-6">
                  <div>
                    <span className="text-sm font-bold tracking-wide text-brand">
                      {simaContent.ui.projectDetailsTitle}
                    </span>
                    <h3
                      id="sima-project-detail-modal-title"
                      className="mt-1 text-xl font-bold text-primary sm:text-2xl"
                    >
                      {activeDetail.title}
                    </h3>
                    <p className="mt-1 max-w-3xl text-sm leading-6 text-secondary">
                      {activeDetail.description}
                    </p>
                  </div>
                  <button
                    ref={closeDetailButtonRef}
                    type="button"
                    onClick={closeDetailModal}
                    className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-soft bg-surface/70 text-secondary transition-colors hover:border-brand/45 hover:bg-brand/10 hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
                    aria-label={simaContent.ui.closeProjectDetail}
                  >
                    <X className="h-5 w-5" aria-hidden="true" />
                  </button>
                </div>

                <div className="overflow-y-auto overscroll-contain px-4 py-6 sm:px-6 lg:px-8">
                  {activeDetail.content()}
                </div>
              </div>
            </div>
          )}

          {/* 6. TRABAJO COLABORATIVO (PERMANENTE ESCRITORIO Y M�VIL) */}
          <motion.div variants={itemVariants}>
            <Card className="p-5 sm:p-6 lg:p-8 border border-soft bg-surface-elevated/40 relative">
              <div className="absolute top-0 right-0 w-40 h-40 bg-accent/5 rounded-full blur-3xl pointer-events-none -z-10" />
              
              <div className="flex flex-col gap-5">
                <div>
                  <Badge variant="teal" className="mb-2">
                    {simaContent.ui.teamBadge}
                  </Badge>
                  <h3 className="text-2xl font-bold text-primary mb-2">
                    {simaContent.ui.teamTitle}
                  </h3>
                  <p className="text-secondary text-sm sm:text-base leading-relaxed max-w-4xl">
                    {simaContent.collaboration} {simaContent.ui.teamText}
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-5 pt-4 border-t border-soft">
                  <div className="flex items-start gap-3">
                    <ClipboardList className="text-brand w-5 h-5 shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <h4 className="text-base sm:text-lg font-semibold text-primary leading-snug">{simaContent.ui.collaborationCards[0].title}</h4>
                      <p className="text-secondary text-sm mt-1 leading-6">{simaContent.ui.collaborationCards[0].text}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <GitBranch className="text-accent w-5 h-5 shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <h4 className="text-base sm:text-lg font-semibold text-primary leading-snug">{simaContent.ui.collaborationCards[1].title}</h4>
                      <p className="text-secondary text-sm mt-1 leading-6">{simaContent.ui.collaborationCards[1].text}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Workflow className="text-brand w-5 h-5 shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <h4 className="text-base sm:text-lg font-semibold text-primary leading-snug">{simaContent.ui.collaborationCards[2].title}</h4>
                      <p className="text-secondary text-sm mt-1 leading-6">{simaContent.ui.collaborationCards[2].text}</p>
                    </div>
                  </div>
                </div>
              </div>
            </Card>
          </motion.div>

          {showRepositories && (
            <motion.div variants={itemVariants}>
              <Card elevated className="p-5 sm:p-6 lg:p-8 bg-surface-elevated text-center sm:text-left flex flex-col sm:flex-row items-center justify-between gap-6 border border-brand/10">
                <div className="max-w-2xl">
                  <h3 className="text-xl font-bold text-primary mb-2">
                    {simaContent.ui.exploreTitle}
                  </h3>
                  <p className="text-secondary text-sm leading-relaxed">
                    {simaContent.ui.exploreText}
                  </p>
                </div>
                <div className="flex flex-wrap gap-3 shrink-0 justify-center">
                  <Button 
                    href={simaContent.repositories.frontend} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    variant="primary" 
                    icon={Code2}
                  >
                    {simaContent.ui.repoWeb}
                  </Button>
                  <Button 
                    href={simaContent.repositories.mobile} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    variant="secondary" 
                    icon={ExternalLink}
                  >
                    {simaContent.ui.repoMobile}
                  </Button>
                </div>
              </Card>
            </motion.div>
          )}

        </motion.div>
      </Container>
    </section>
  );
}



