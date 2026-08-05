import { useState } from "react";
import type { FormEvent } from "react";
import { Plus, Save } from "lucide-react";
import { createProject, updateProject } from "../../lib/projectStore";
import type { Project } from "../../lib/projectStore";
import type { LocalizedText } from "../../lib/projectStore";
import Button from "../ui/Button";

function emptyProject(): Omit<Project, "id"> {
  return {
    slug: "",
    featured: false,
    category: { es: "", en: "" },
    status: { es: "", en: "" },
    title: { es: "", en: "" },
    description: { es: "", en: "" },
    technologies: [],
    highlights: { es: ["", "", ""], en: ["", "", ""] },
    caseStudy: "",
    image: "",
  };
}

interface ProjectFormProps {
  projects: Project[];
  editing: Project | null;
  onCancel: () => void;
  onDone: (projects: Project[]) => void;
}

export default function ProjectForm({
  projects,
  editing,
  onCancel,
  onDone,
}: ProjectFormProps) {
  const [form, setForm] = useState<Project>(
    editing ?? ({ ...emptyProject(), id: "" } as Project)
  );
  const [techInput, setTechInput] = useState(
    editing ? editing.technologies.join(", ") : ""
  );
  const [error, setError] = useState("");

  const set = (field: string, value: unknown) =>
    setForm((f) => ({ ...f, [field]: value }));

  const setLocalized = (field: keyof Project, lang: "es" | "en", value: string) => {
    const current = form[field] as LocalizedText | undefined;
    setForm((f) => ({
      ...f,
      [field]:
        current && typeof current === "object" && "es" in current
          ? { ...current, [lang]: value }
          : { es: "", en: "", [lang]: value },
    }));
  };

  const setHighlight = (lang: "es" | "en", index: number, value: string) => {
    const highlights = {
      es: [...(form.highlights.es ?? [])],
      en: [...(form.highlights.en ?? [])],
    };
    highlights[lang][index] = value;
    set("highlights", highlights);
  };

  const toggleFeatured = () => set("featured", !form.featured);

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (!form.title.es && !form.title.en) {
      setError("El título (ES o EN) es obligatorio.");
      return;
    }
    const technologies = techInput
      .split(",")
      .map((t) => t.trim())
      .filter(Boolean);

    const project: Project = {
      ...form,
      technologies,
      highlights: {
        es: (form.highlights.es ?? []).filter((h) => h),
        en: (form.highlights.en ?? []).filter((h) => h),
      },
    };

    const next = editing
      ? projects.map((p) => (p.id === project.id ? project : p))
      : [...projects, project];

    if (editing) {
      updateProject(project);
    } else {
      createProject(project, { setData: () => {} });
    }
    onDone(next);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="space-y-2">
        <span className="inline-flex items-center gap-2 text-sm font-bold uppercase tracking-widest text-brand">
          {editing ? "Editar Proyecto" : "Nuevo Proyecto"}
        </span>
        <h2 className="text-2xl font-bold tracking-tight text-primary">
          {editing
            ? form.title.es || form.title.en || "Editar proyecto"
            : "Crear un nuevo proyecto"}
        </h2>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <Field
          label="Slug"
          hint="Identificador único (ej. ecommerce-app)"
          value={form.slug}
          onChange={(v) => set("slug", v)}
          disabled={!!editing}
        />
        <Field
          label="Caso de estudio"
          hint="Ruta interna o URL externa (ej. /proyectos/sima)"
          value={form.caseStudy}
          onChange={(v) => set("caseStudy", v)}
        />
      </div>

      <LocalizedFields title="Título">
        {(lang) => (
          <Field
            label={lang === "es" ? "Título (ES)" : "Title (EN)"}
            value={form.title[lang]}
            onChange={(v) => setLocalized("title", lang, v)}
          />
        )}
      </LocalizedFields>

      <LocalizedFields title="Descripción">
        {(lang) => (
          <textarea
            value={form.description[lang]}
            onChange={(e) => setLocalized("description", lang, e.target.value)}
            rows={3}
            className="w-full rounded-xl border border-soft bg-surface px-4 py-3 text-primary focus:outline-none focus:ring-2 focus:ring-brand"
            placeholder={
              lang === "es" ? "Descripción del proyecto (ES)" : "Project description (EN)"
            }
          />
        )}
      </LocalizedFields>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <LocalizedFields title="Categoría">
          {(lang) => (
            <Field
              label={lang === "es" ? "Categoría (ES)" : "Category (EN)"}
              value={form.category[lang]}
              onChange={(v) => setLocalized("category", lang, v)}
            />
          )}
        </LocalizedFields>
        <LocalizedFields title="Estado">
          {(lang) => (
            <Field
              label={lang === "es" ? "Estado (ES)" : "Status (EN)"}
              value={form.status[lang]}
              onChange={(v) => setLocalized("status", lang, v)}
            />
          )}
        </LocalizedFields>
      </div>

      <Field
        label="Tecnologías"
        hint="Separadas por coma (ej. React, Node.js, MySQL)"
        value={techInput}
        onChange={setTechInput}
      />

      <LocalizedFields title="Aspectos Destacados (Web / Móvil / Equipo)">
        {(lang) => (
          <div className="mb-2">
            {[0, 1, 2].map((i) => (
              <div key={`${lang}-${i}`} className="mb-2">
                <input
                  aria-label={`Destacado ${i + 1} (${lang.toUpperCase()})`}
                  value={form.highlights[lang]?.[i] ?? ""}
                  onChange={(e) => setHighlight(lang, i, e.target.value)}
                  className="w-full rounded-xl border border-soft bg-surface px-4 py-3 text-primary focus:outline-none focus:ring-2 focus:ring-brand"
                  placeholder={`Destacado ${i + 1} (${lang.toUpperCase()})`}
                />
              </div>
            ))}
          </div>
        )}
      </LocalizedFields>

      <label className="flex items-center gap-3 text-sm font-medium text-secondary">
        <input
          type="checkbox"
          checked={form.featured}
          onChange={toggleFeatured}
          className="h-4 w-4 rounded border-soft accent-brand"
        />
        Proyecto destacado
      </label>

      {error && (
        <p className="text-sm font-medium text-rose-300" role="alert">
          {error}
        </p>
      )}

      <div className="flex flex-col gap-3 sm:flex-row">
        <Button type="submit" variant="primary" icon={editing ? Save : Plus}>
          {editing ? "Guardar cambios" : "Crear proyecto"}
        </Button>
        <Button type="button" variant="ghost" onClick={onCancel}>
          Cancelar
        </Button>
      </div>
    </form>
  );
}

function Field({
  label,
  hint,
  value,
  onChange,
  disabled,
}: {
  label: string;
  hint?: string;
  value: string;
  onChange: (v: string) => void;
  disabled?: boolean;
}) {
  return (
    <div>
      <label className="mb-1.5 block text-sm font-semibold text-secondary">
        {label}
      </label>
      <input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        disabled={disabled}
        className="w-full rounded-xl border border-soft bg-surface px-4 py-3 text-primary focus:outline-none focus:ring-2 focus:ring-brand disabled:opacity-50"
      />
      {hint && <p className="mt-1 text-xs text-secondary/80">{hint}</p>}
    </div>
  );
}

function LocalizedFields({
  title,
  children,
}: {
  title: string;
  children: (lang: "es" | "en") => React.ReactNode;
}) {
  return (
    <div>
      <span className="mb-1.5 block text-sm font-semibold text-secondary">
        {title}
      </span>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>{children("es")}</div>
        <div>{children("en")}</div>
      </div>
    </div>
  );
}