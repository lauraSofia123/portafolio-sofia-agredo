import { useEffect, useRef } from "react";
import type * as THREE from "three";

/**
 * Fondo 3D del portafolio.
 * - Constelación de partículas conectadas como red de nodos (tema de desarrollador/red).
 * - Poliedro wireframe rotando + anillos orbitales.
 * - Colores de la paleta del proyecto (cyan #38BDF8, teal #2DD4BF, azul marino).
 * - Paralaje sutil con el puntero, pause en pestaña oculta y soporte de prefers-reduced-motion.
 * - Three.js se importa de forma dinámica (solo si hay WebGL), para mantener el bundle ligero
 *   y no romper los tests (jsdom no expone WebGL).
 * - Densidad adaptativa: escritorio (>= 640px) = 700 partículas / 2000 conexiones;
 *   móvil (< 640px) = 350 partículas / 800 conexiones. Se re-genera al cruzar el breakpoint.
 */
export default function ThreeBackground() {
  const mountRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return undefined;

    // Detección de WebGL antes de cargar Three.js.
    const probe = document.createElement("canvas");
    const gl2 = probe.getContext("webgl2");
    const gl = gl2 ?? probe.getContext("webgl") ?? probe.getContext("experimental-webgl");
    if (!gl) return undefined;

    let stop = false;
    let rendererRef: THREE.WebGLRenderer | null = null;

    // Estado mutable compartido (solo tipos y datos puros, SIN instancias Three.js)
    let isMobileMode = false;
    let particleCount = 0;
    let maxLinks = 0;
    let positions: Float32Array | null = null;
    let colors: Float32Array | null = null;

    // Referencias a instancias Three.js (se crean dentro de initScene)
    let renderer: THREE.WebGLRenderer | null = null;
    let particleGeometry: THREE.BufferGeometry | null = null;
    let particleMaterial: THREE.PointsMaterial | null = null;
    let lineGeometry: THREE.BufferGeometry | null = null;
    let lineMaterial: THREE.LineBasicMaterial | null = null;
    let group: THREE.Group | null = null;
    let core: THREE.Mesh | null = null;
    let ringA: THREE.LineLoop | null = null;
    let ringB: THREE.LineLoop | null = null;
    let camera: THREE.PerspectiveCamera | null = null;
    let scene: THREE.Scene | null = null;

    const radius = 7.5;
    const linkSquared = 1.6 * 1.6;

    // Funciones auxiliares que usan THREE solo a través del parámetro `THREE`
    const createGeometry = (THREE: typeof import("three"), count: number, links: number) => {
      particleCount = count;
      maxLinks = links;

      // --- Partículas ---
      positions = new Float32Array(particleCount * 3);
      colors = new Float32Array(particleCount * 3);

      for (let i = 0; i < particleCount; i += 1) {
        const rad = radius * (0.35 + Math.random() * 0.75);
        const theta = Math.random() * Math.PI * 2;
        const phi = Math.acos(2 * Math.random() - 1);
        positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
        positions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
        positions[i * 3 + 2] = radius * Math.cos(phi);

        const color = Math.random() > 0.5 ? 0x38bdf8 : 0x2dd4bf; // cyan / teal como hex
        // Convert hex to RGB components
        const r = (color >> 16) / 255;
        const g = ((color >> 8) & 0xff) / 255;
        const b = (color & 0xff) / 255;
        colors[i * 3] = r;
        colors[i * 3 + 1] = g;
        colors[i * 3 + 2] = b;
      }

      if (particleGeometry) particleGeometry.dispose();
      if (particleMaterial) particleMaterial.dispose();

      particleGeometry = new THREE.BufferGeometry();
      particleGeometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
      particleGeometry.setAttribute("color", new THREE.BufferAttribute(colors, 3));

      particleMaterial = new THREE.PointsMaterial({
        size: 0.045,
        vertexColors: true,
        transparent: true,
        opacity: 0.85,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        sizeAttenuation: true,
      });

      // --- Líneas ---
      const connections: [number, number][] = [];

      outer: for (let a = 0; a < particleCount; a += 1) {
        const ax = positions![a * 3];
        const ay = positions![a * 3 + 1];
        const az = positions![a * 3 + 2];
        for (let b = a + 1; b < particleCount; b += 1) {
          const dx = ax - positions![b * 3];
          const dy = ay - positions![b * 3 + 1];
          const dz = az - positions![b * 3 + 2];
          if (dx * dx + dy * dy + dz * dz < linkSquared) {
            connections.push([a, b]);
            if (connections.length >= maxLinks) break outer;
          }
        }
      }

      const linePositions = new Float32Array(connections.length * 6);
      connections.forEach(([a, b], index) => {
        linePositions[index * 6] = positions![a * 3];
        linePositions[index * 6 + 1] = positions![a * 3 + 1];
        linePositions[index * 6 + 2] = positions![a * 3 + 2];
        linePositions[index * 6 + 3] = positions![b * 3];
        linePositions[index * 6 + 4] = positions![b * 3 + 1];
        linePositions[index * 6 + 5] = positions![b * 3 + 2];
      });

      if (lineGeometry) lineGeometry.dispose();
      if (lineMaterial) lineMaterial.dispose();

      lineGeometry = new THREE.BufferGeometry();
      lineGeometry.setAttribute("position", new THREE.BufferAttribute(linePositions, 3));

      lineMaterial = new THREE.LineBasicMaterial({
        color: 0x38bdf8,
        transparent: true,
        opacity: 0.16,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      });
    };

    const initScene = async () => {
      const three = await import("three");
      const THREE = three as typeof import("three");

      try {
        renderer = new THREE.WebGLRenderer({
          alpha: true,
          antialias: true,
          powerPreference: "high-performance",
        });
      } catch {
        return () => {};
      }

      if (stop) {
        renderer.dispose();
        renderer.forceContextLoss();
        return () => {};
      }

      renderer.setClearColor(0x000000, 0);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.6));

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(60, 1, 0.1, 100);
      camera.position.z = 9;

      const group = new THREE.Group();
      scene.add(group);

      // Densidad inicial según ancho
      const isMobileModeInit = window.innerWidth < 640;
      await createGeometry(THREE, isMobileModeInit ? 350 : 700, isMobileModeInit ? 800 : 2000);

      const particles = new THREE.Points(particleGeometry!, particleMaterial!);
      group.add(particles);

      const lines = new THREE.LineSegments(lineGeometry!, lineMaterial!);
      group.add(lines);

      // --- Núcleo wireframe (icosaedro) ---
      const coreMaterial = new THREE.MeshBasicMaterial({
        color: 0x2dd4bf,
        wireframe: true,
        transparent: true,
        opacity: 0.28,
      });
      core = new THREE.Mesh(new THREE.IcosahedronGeometry(1.35, 1), coreMaterial);
      group.add(core);

      // --- Anillos orbitales ---
      const ringMaterial = new THREE.LineBasicMaterial({
        color: 0x38bdf8,
        transparent: true,
        opacity: 0.22,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      });
      ringA = new THREE.LineLoop(new THREE.CircleGeometry(2.4, 64), ringMaterial);
      ringA.rotation.x = Math.PI / 2.4;
      ringB = new THREE.LineLoop(new THREE.CircleGeometry(3.1, 64), ringMaterial);
      ringB.rotation.x = Math.PI / 1.6;
      ringB.rotation.y = 0.6;
      group.add(ringA, ringB);

      scene.add(new THREE.AmbientLight(0xffffff, 0.4));

      // --- Paralaje con el puntero ---
      const pointer = { x: 0, y: 0 };
      const handlePointerMove = (event: PointerEvent) => {
        pointer.x = (event.clientX / window.innerWidth) * 2 - 1;
        pointer.y = -((event.clientY / window.innerHeight) * 2 - 1);
      };

      let isMobileMode = window.innerWidth < 640;

      const recreateScene = async () => {
        const newIsMobile = window.innerWidth < 640;
        if (newIsMobile === isMobileMode) return;
        isMobileMode = newIsMobile;

        // Re-crea geometrías con nueva densidad
        await createGeometry(THREE, isMobileMode ? 350 : 700, isMobileMode ? 800 : 2000);

        // Actualiza meshes existentes
        if (group && particleGeometry && particleMaterial) {
          // Elimina particles y lines viejos
          const oldParticles = group.children.find((c: THREE.Object3D) => c.type === "Points");
          const oldLines = group.children.find((c: THREE.Object3D) => c.type === "LineSegments");
          if (oldParticles) group.remove(oldParticles);
          if (oldLines) group.remove(oldLines);

          // Añade nuevos
          const newParticles = new THREE.Points(particleGeometry!, particleMaterial!);
          const newLines = new THREE.LineSegments(lineGeometry!, lineMaterial!);
          group.add(newParticles, newLines);
        }
      };

      let shouldReduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      let isVisible = !document.hidden;
      let animationFrame = 0;

      const renderOneFrame = (time: number) => {
        const t = time * 0.00014;
        if (group) {
          group.rotation.y = t;
          group.rotation.x = Math.sin(t * 0.5) * 0.08;
        }
        if (core) {
          core.rotation.x = t * 0.6;
          core.rotation.z = t * 0.4;
        }
        if (ringA) ringA.rotation.z = t * 0.8;
        if (ringB) ringB.rotation.z = -t * 0.6;

        const targetX = pointer.x * 0.5;
        const targetY = pointer.y * 0.3;
        if (camera) {
          camera.position.x += (targetX - camera.position.x) * 0.04;
          camera.position.y += (targetY - camera.position.y) * 0.04;
          camera.lookAt(0, 0, 0);
        }

        if (renderer && scene && camera) {
          renderer.render(scene, camera);
        }
      };

      const animate = (time: number) => {
        renderOneFrame(time);
        if (!shouldReduceMotion && isVisible && !stop) {
          animationFrame = requestAnimationFrame(animate);
        } else {
          animationFrame = 0;
        }
      };

      const handleVisibilityChange = () => {
        isVisible = !document.hidden;
        cancelAnimationFrame(animationFrame);
        if (isVisible && !shouldReduceMotion && !stop) {
          animationFrame = requestAnimationFrame(animate);
        }
      };

      const handleMotionChange = (event: MediaQueryListEvent) => {
        shouldReduceMotion = event.matches;
        cancelAnimationFrame(animationFrame);
        if (!shouldReduceMotion && isVisible && !stop) {
          animationFrame = requestAnimationFrame(animate);
        }
      };

      const handleResize = () => {
        if (renderer && camera) {
          const width = window.innerWidth;
          const height = window.innerHeight;
          renderer.setSize(width, height, false);
          if (camera) {
            camera.aspect = width / height;
            camera.updateProjectionMatrix();
          }
          recreateScene();
        }
      };

      if (renderer) {
        handleResize();
        if (!shouldReduceMotion && !document.hidden) {
          animationFrame = requestAnimationFrame(animate);
        } else {
          renderOneFrame(performance.now());
        }

        window.addEventListener("resize", handleResize);
        window.addEventListener("pointermove", handlePointerMove);
        document.addEventListener("visibilitychange", handleVisibilityChange);
        const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
        motionQuery.addEventListener("change", handleMotionChange);

        renderer.domElement.className = "block h-full w-full";
        mount.appendChild(renderer.domElement);
      }

      const cleanup = () => {
        stop = true;
        cancelAnimationFrame(animationFrame);
        window.removeEventListener("resize", handleResize);
        window.removeEventListener("pointermove", handlePointerMove);
        document.removeEventListener("visibilitychange", handleVisibilityChange);
        const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
        motionQuery.removeEventListener("change", handleMotionChange);

        if (particleGeometry) particleGeometry.dispose();
        if (particleMaterial) particleMaterial.dispose();
        if (lineGeometry) lineGeometry.dispose();
        if (lineMaterial) lineMaterial.dispose();
        if (core) core.geometry.dispose();
        if (core) (core.material as THREE.Material).dispose();
        if (ringA) ringA.geometry.dispose();
        if (ringB) ringB.geometry.dispose();
        if (ringA) (ringA.material as THREE.Material).dispose();
        if (ringB) (ringB.material as THREE.Material).dispose();
        if (renderer) {
          renderer.dispose();
          renderer.forceContextLoss();
          if (renderer.domElement.parentNode === mount) {
            mount.removeChild(renderer.domElement);
          }
        }
      };

      // initScene returns cleanup function
      return cleanup;
    };

    let cleanupFn: (() => void) | undefined;
    initScene().then((fn) => {
      cleanupFn = fn;
    });

    return () => {
      stop = true;
      cleanupFn?.();
    };
  }, []);

  return (
    <div
      ref={mountRef}
      className="fixed inset-0 -z-50 pointer-events-none overflow-hidden"
      aria-hidden="true"
    />
  );
}