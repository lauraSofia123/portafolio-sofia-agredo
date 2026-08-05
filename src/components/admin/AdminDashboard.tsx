import { useRef, useState } from "react";
import type { ChangeEvent } from "react";
import {
  Download,
  Pencil,
  Plus,
  RefreshCcw,
  Star,
  Trash2,
  Upload,
} from "lucide-react";
import {
  deleteProject,
  exportProjectsJson,
  importProjectsJson,
  resetProjects,
} from "../../lib/projectStore";
import type { Project } from "../../lib/projectStore";
import ProjectForm from "./ProjectForm";
import Button from "../ui/Button";
import Badge from "../ui/Badge";

interface AdminDashboardProps {
  projects: Project[];
  onProjectsChange: (projects: Project[]) => void;
}

export default function AdminDashboard({
  projects,
  onProjectsChange,
}: AdminDashboardProps) {
  const [editing, setEditing] = useState<Project | null>(null);
  const [creating, setCreating] = useState(false);
  const [message, setMessage] = useState<{ type: "ok" | "err"; text: string } | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);

  const notify = (type: "ok" | "err", text: string) => setMessage({ type, text });

  const handleDelete = (project: Project) => {
    const label =
      project.title.es || project.title.en || project.slug || "este proyecto";
    if (!window.confirm(`¿Eliminar "${label}"? Esta acción no se puede deshacer.`)) return;
    const { projects: next, ok } = deleteProject(project.id);
    onProjectsChange(next);
    notify(ok ? "ok" : "err", ok ? "Proyecto eliminado." : "No se encontró el proyecto.");
  };

  const handleExport = () => {
    const blob = new Blob([exportProjectsJson()], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "projects.json";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    notify("ok", "Archivo projects.json descargado. Súbelo al repositorio para desplegarlo.");
  };

  const handleImportFile = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const { data, ok } = importProjectsJson(String(reader.result), {
          setData: onProjectsChange,
        });
        if (ok) {
          notify("ok", `Importados ${data.projects.length} proyectos.`);
        }
      } catch (e) {
        notify("err", `Error al importar: ${(e as Error).message}`);
      }
    };
    reader.readAsText(file);
    event.target.value = "";
  };

  const handleReset = () => {
    if (!window.confirm("¿Restaurar los proyectos de fábrica? Se perderán los cambios locales.")) return;
    const { projects: next } = resetProjects();
    onProjectsChange(next);
    notify("ok", "Proyectos restaurados a los valores iniciales.");
  };

  if (creating || editing) {
    return (
      <div className="mx-auto max-w-3xl">
        <ProjectForm
          projects={projects}
          editing={editing}
          onCancel={() => {
            setEditing(null);
            setCreating(false);
          }}
          onDone={(next) => {
            onProjectsChange(next);
            setEditing(null);
            setCreating(false);
            notify("ok", editing ? "Cambios guardados." : "Proyecto creado.");
          }}
        />
      </div>
    );
  }

  return (
    <div>
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-primary">
            Proyectos ({projects.length})
          </h2>
          <p className="text-sm text-secondary">
            Crea, edita o elimina proyectos. Descarga el archivo JSON actualizado para desplegarlo.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <input
            ref={fileRef}
            type="file"
            accept=".json,application/json"
            onChange={handleImportFile}
            className="hidden"
            aria-hidden="true"
            tabIndex={-1}
          />
          <Button variant="secondary" icon={Upload} onClick={() => fileRef.current?.click()}>
            Importar
          </Button>
          <Button variant="secondary" icon={Download} onClick={handleExport}>
            Exportar
          </Button>
          <Button variant="ghost" icon={RefreshCcw} onClick={handleReset}>
            Restaurar
          </Button>
        </div>
      </div>

      {message && (
        <div
          role="status"
          className={`mb-6 rounded-xl border px-4 py-3 text-sm font-medium ${
            message.type === "ok"
              ? "border-accent/30 bg-accent/10 text-accent"
              : "border-rose-400/30 bg-rose-400/10 text-rose-300"
          }`}
        >
          {message.text}
        </div>
      )}

      <Button variant="primary" icon={Plus} onClick={() => setCreating(true)} className="mb-6">
        Nuevo proyecto
      </Button>

      {projects.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-soft bg-surface/40 p-10 text-center">
          <p className="text-secondary">Aún no hay proyectos. Crea el primero o importa un JSON.</p>
        </div>
      ) : (
        <ul className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {projects.map((project) => {
            const title = project.title.es || project.title.en || project.slug;
            return (
              <li
                key={project.id}
                className="rounded-2xl border border-soft bg-surface-elevated p-5"
              >
                <div className="mb-1 flex items-center justify-between gap-2">
                  <Badge variant={project.featured ? "blue" : "neutral"}>
                    {project.featured && (
                      <Star className="mr-1 inline h-3 w-3" aria-hidden="true" />
                    )}
                    {project.featured ? "Destacado" : "Normal"}
                  </Badge>
                  <div className="flex gap-1">
                    <button
                      onClick={() => {
                        setEditing(project);
                        setCreating(false);
                      }}
                      className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-soft text-secondary hover:border-brand/40 hover:text-brand"
                      aria-label={`Editar ${title}`}
                    >
                      <Pencil className="h-4 w-4" aria-hidden="true" />
                    </button>
                    <button
                      onClick={() => handleDelete(project)}
                      className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-soft text-secondary hover:border-rose-400/50 hover:text-rose-300"
                      aria-label={`Eliminar ${title}`}
                    >
                      <Trash2 className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
                <h3 className="text-base font-bold tracking-tight text-primary">{title}</h3>
                <p className="mt-1 line-clamp-2 text-sm text-secondary">
                  {project.description.es || project.description.en}
                </p>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {project.technologies.slice(0, 5).map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md bg-surface px-2 py-0.5 text-xs font-semibold text-secondary"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}