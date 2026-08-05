import { useState } from "react";
import type { FormEvent } from "react";
import { Eye, EyeOff, Lock } from "lucide-react";
import { ADMIN_PASSWORD, setAuthenticated } from "../../lib/adminAuth";
import Button from "../ui/Button";

interface AdminLoginProps {
  onSuccess: () => void;
}

export default function AdminLogin({ onSuccess }: AdminLoginProps) {
  const [password, setPassword] = useState("");
  const [show, setShow] = useState(false);
  const [error, setError] = useState(false);

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (password === ADMIN_PASSWORD) {
      setAuthenticated(true);
      onSuccess();
    } else {
      setError(true);
    }
  };

  return (
    <div className="grid place-items-center min-h-[70vh] px-4">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-md rounded-2xl border border-soft bg-surface-elevated p-6 sm:p-8 shadow-lg"
      >
        <div className="mb-6 flex flex-col items-center gap-3 text-center">
          <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-brand/10 text-brand">
            <Lock className="h-6 w-6" aria-hidden="true" />
          </span>
          <h1 className="text-2xl font-bold tracking-tight text-primary">
            Panel de Administración
          </h1>
          <p className="text-sm text-secondary">
            Ingresa la clave para gestionar los proyectos del portafolio.
          </p>
        </div>

        <label className="mb-2 block text-sm font-semibold text-secondary" htmlFor="admin-password">
          Contraseña
        </label>
        <div className="relative">
          <input
            id="admin-password"
            type={show ? "text" : "password"}
            value={password}
            onChange={(e) => {
              setPassword(e.target.value);
              setError(false);
            }}
            autoComplete="current-password"
            autoFocus
            className={`w-full rounded-xl border bg-surface px-4 py-3 text-primary focus:outline-none focus:ring-2 focus:ring-brand ${
              error ? "border-rose-400/60" : "border-soft"
            }`}
            placeholder="••••••••"
          />
          <button
            type="button"
            onClick={() => setShow((s) => !s)}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-secondary hover:text-primary"
            aria-label={show ? "Ocultar contraseña" : "Mostrar contraseña"}
          >
            {show ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
          </button>
        </div>

        {error && (
          <p className="mt-2 text-sm font-medium text-rose-300" role="alert">
            Contraseña incorrecta. Inténtalo de nuevo.
          </p>
        )}

        <Button type="submit" className="mt-6 w-full" variant="primary">
          Ingresar
        </Button>
      </form>
    </div>
  );
}