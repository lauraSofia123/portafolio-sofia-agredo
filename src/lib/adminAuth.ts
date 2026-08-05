// Clave local del panel de administración. Este módulo solo se usa en
// desarrollo (el admin no entra al bundle de producción), por lo que se
// define como constante local, sin variables de entorno.
export const ADMIN_PASSWORD = "admin1234";
export const AUTH_KEY = "portfolio-admin-authed";

export function isAuthenticated(): boolean {
  try {
    return window.sessionStorage.getItem(AUTH_KEY) === "1";
  } catch {
    return false;
  }
}

export function setAuthenticated(value: boolean): void {
  try {
    if (value) {
      window.sessionStorage.setItem(AUTH_KEY, "1");
    } else {
      window.sessionStorage.removeItem(AUTH_KEY);
    }
  } catch {
    // sinop
  }
}