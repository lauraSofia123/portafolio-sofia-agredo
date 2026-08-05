/**
 * Fondo 2D estático del portafolio (alternativa limpia al 3D de Three.js).
 * - Fondo azul marino oscuro (mismo color base del sitio: --color-portfolio).
 * - Gradientes radiales sutiles en cian/teal para dar profundidad sin movimiento.
 * - Sin animaciones ni Canvas, ideal para dispositivos sin WebGL o usuarios
 *   que prefieren menos movimiento / un look más plano.
 */
export default function StaticBackground() {
  return (
    <div
      className="fixed inset-0 -z-50 pointer-events-none overflow-hidden"
      aria-hidden="true"
    >
      {/* Base azul marino oscuro */}
      <div className="absolute inset-0 bg-portfolio" />

      {/* Aura radial superior en cian */}
      <div className="absolute -top-24 left-1/2 -translate-x-1/2 h-[420px] w-[720px] max-w-full rounded-full bg-[radial-gradient(ellipse_at_center,rgba(56,189,248,0.10),transparent_65%)]" />

      {/* Aura radial inferior en teal/accent */}
      <div className="absolute -bottom-32 right-[-10%] h-[380px] w-[560px] max-w-full rounded-full bg-[radial-gradient(ellipse_at_center,rgba(45,212,191,0.08),transparent_65%)]" />

      {/* Aura lateral izquierda en azul intenso */}
      <div className="absolute -left-24 top-1/3 h-[360px] w-[480px] max-w-full rounded-full bg-[radial-gradient(ellipse_at_center,rgba(37,99,235,0.10),transparent_60%)]" />

      {/* Textura de puntos muy sutil (estética de red/nodos, sin movimiento) */}
      <div className="absolute inset-0 opacity-[0.35] [background-image:radial-gradient(rgba(148,163,184,0.22)_1px,transparent_1px)] [background-size:34px_34px] [mask-image:radial-gradient(ellipse_at_center,black,transparent_85%)]" />
    </div>
  );
}