import { useState } from "react";
import { ArrowLeft, LogOut } from "lucide-react";
import AdminLogin from "../components/admin/AdminLogin";
import AdminDashboard from "../components/admin/AdminDashboard";
import { isAuthenticated, setAuthenticated } from "../lib/adminAuth";
import Container from "../components/ui/Container";
import Button from "../components/ui/Button";
import { getAllProjects } from "../lib/projectStore";
import type { Project } from "../lib/projectStore";

interface AdminPageProps {
  onNavigate: (path: string) => void;
}

export default function AdminPage({ onNavigate }: AdminPageProps) {
  const [authed, setAuthed] = useState(isAuthenticated);
  const [projects, setProjects] = useState<Project[]>(() => getAllProjects());

  const handleNavigateHome = () => {
    onNavigate("/");
  };

  if (!authed) {
    return (
      <div className="relative z-10">
        <div className="px-4 pt-5">
          <Button variant="ghost" icon={ArrowLeft} onClick={handleNavigateHome}>
            Volver al inicio
          </Button>
        </div>
        <AdminLogin onSuccess={() => setAuthed(true)} />
      </div>
    );
  }

  return (
    <div className="relative z-10 pt-5">
      <Container>
        <header className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-primary">
              Panel de Administración
            </h1>
            <p className="text-secondary">
              Gestiona los proyectos del portafolio de Sofia Agredo.
            </p>
          </div>
          <div className="flex gap-2">
            <Button variant="ghost" icon={ArrowLeft} onClick={handleNavigateHome}>
              Ver sitio
            </Button>
            <Button
              variant="ghost"
              icon={LogOut}
              onClick={() => {
                setAuthenticated(false);
                setAuthed(false);
              }}
            >
              Cerrar sesión
            </Button>
          </div>
        </header>
        <AdminDashboard projects={projects} onProjectsChange={setProjects} />
      </Container>
    </div>
  );
}