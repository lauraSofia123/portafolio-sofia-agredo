import { useEffect, useRef } from "react";

const architectureNodes = [
  { id: "web", label: "Web UI", x: 0.16, y: 0.3, color: "56, 189, 248" },
  { id: "mobile", label: "Mobile App", x: 0.82, y: 0.3, color: "45, 212, 191" },
  { id: "api", label: "API Layer", x: 0.5, y: 0.45, color: "125, 211, 252" },
  { id: "auth", label: "Auth", x: 0.3, y: 0.67, color: "96, 165, 250" },
  { id: "data", label: "Data", x: 0.68, y: 0.68, color: "45, 212, 191" },
  { id: "qa", label: "QA", x: 0.5, y: 0.82, color: "148, 163, 184" },
];

const architectureRoutes = [
  ["web", "api"],
  ["mobile", "api"],
  ["api", "auth"],
  ["api", "data"],
  ["auth", "qa"],
  ["data", "qa"],
  ["web", "auth"],
  ["mobile", "data"],
];

const ambientCards = [
  { text: "POST /api", x: 0.08, y: 0.16, w: 116 },
  { text: "React state", x: 0.22, y: 0.58, w: 138 },
  { text: "JWT auth", x: 0.42, y: 0.18, w: 112 },
  { text: "Flutter UI", x: 0.72, y: 0.56, w: 124 },
  { text: "SELECT *", x: 0.82, y: 0.78, w: 108 },
  { text: "QA flow", x: 0.12, y: 0.78, w: 104 },
  { text: "JSON", x: 0.62, y: 0.2, w: 92 },
  { text: "REST", x: 0.36, y: 0.86, w: 94 },
];

const clamp = (value, min, max) => Math.min(Math.max(value, min), max);

export default function CodeRainBackground() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;

    const context = canvas.getContext("2d");
    if (!context) return undefined;

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let shouldReduceMotion = motionQuery.matches;
    let animationFrame = 0;
    let width = 0;
    let height = 0;
    let dpr = 1;
    let lastTime = 0;
    let isVisible = !document.hidden;
    let particles = [];

    const random = (min, max) => Math.random() * (max - min) + min;

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 1.6);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      context.setTransform(dpr, 0, 0, dpr, 0, 0);

      const particleCount = width < 640 ? 8 : width < 1024 ? 12 : 18;
      particles = Array.from({ length: particleCount }, (_, index) => ({
        route: index % architectureRoutes.length,
        t: random(0, 1),
        speed: shouldReduceMotion ? 0 : random(0.026, 0.058),
        size: random(1.8, 3.2),
        color: index % 2 === 0 ? "56, 189, 248" : "45, 212, 191",
      }));

      draw(performance.now());
    };

    const nodePosition = (node, time = 0) => {
      const compact = width < 720;
      const pull = compact ? 0.18 : 0;
      const amplitude = compact ? 5 : 10;
      const driftX = shouldReduceMotion ? 0 : Math.sin(time * 0.00018 + node.x * 12) * amplitude;
      const driftY = shouldReduceMotion ? 0 : Math.cos(time * 0.00016 + node.y * 10) * amplitude;

      return {
        ...node,
        x: width * (node.x + (0.5 - node.x) * pull) + driftX,
        y: height * (node.y + (0.52 - node.y) * pull) + driftY,
      };
    };

    const nodeMap = (time) => {
      const map = new Map();
      architectureNodes.forEach((node) => map.set(node.id, nodePosition(node, time)));
      return map;
    };

    const routePoint = (start, end, t, time) => {
      const curve = Math.sin(time * 0.00012 + start.x * 0.01) * 18;
      const controlX = (start.x + end.x) / 2;
      const controlY = (start.y + end.y) / 2 - clamp(Math.abs(start.x - end.x) * 0.08, 18, 52) + curve;
      const inverse = 1 - t;

      return {
        x: inverse * inverse * start.x + 2 * inverse * t * controlX + t * t * end.x,
        y: inverse * inverse * start.y + 2 * inverse * t * controlY + t * t * end.y,
      };
    };

    const drawAtmosphere = () => {
      const base = context.createLinearGradient(0, 0, width, height);
      base.addColorStop(0, "#02070b");
      base.addColorStop(0.48, "#03080d");
      base.addColorStop(1, "#010308");
      context.fillStyle = base;
      context.fillRect(0, 0, width, height);

      const cyanGlow = context.createRadialGradient(width * 0.18, height * 0.16, 0, width * 0.18, height * 0.16, width * 0.52);
      cyanGlow.addColorStop(0, "rgba(56, 189, 248, 0.105)");
      cyanGlow.addColorStop(0.4, "rgba(56, 189, 248, 0.026)");
      cyanGlow.addColorStop(1, "rgba(2, 6, 23, 0)");
      context.fillStyle = cyanGlow;
      context.fillRect(0, 0, width, height);

      const tealGlow = context.createRadialGradient(width * 0.86, height * 0.28, 0, width * 0.86, height * 0.28, width * 0.55);
      tealGlow.addColorStop(0, "rgba(45, 212, 191, 0.085)");
      tealGlow.addColorStop(0.42, "rgba(45, 212, 191, 0.022)");
      tealGlow.addColorStop(1, "rgba(2, 6, 23, 0)");
      context.fillStyle = tealGlow;
      context.fillRect(0, 0, width, height);
    };

    const drawBlueprintGrid = (time) => {
      const gap = width < 640 ? 92 : 118;
      const offset = shouldReduceMotion ? 0 : (time * 0.004) % gap;
      context.save();
      context.lineWidth = 1;

      for (let x = -gap; x < width + gap; x += gap) {
        context.strokeStyle = "rgba(56, 189, 248, 0.015)";
        context.beginPath();
        context.moveTo(x + offset, 0);
        context.lineTo(x + offset - width * 0.22, height);
        context.stroke();
      }

      for (let y = -gap; y < height + gap; y += gap) {
        context.strokeStyle = "rgba(45, 212, 191, 0.012)";
        context.beginPath();
        context.moveTo(0, y + offset * 0.35);
        context.lineTo(width, y + offset * 0.35);
        context.stroke();
      }

      context.restore();
    };

    const drawSoftDeviceFrames = (time) => {
      const float = shouldReduceMotion ? 0 : Math.sin(time * 0.00014) * 8;
      context.save();
      context.lineWidth = 1.2;

      const desktopW = clamp(width * 0.25, 210, 390);
      const desktopH = desktopW * 0.55;
      const desktopX = width * 0.055 + float;
      const desktopY = height * 0.18;
      context.fillStyle = "rgba(15, 23, 42, 0.032)";
      context.strokeStyle = "rgba(56, 189, 248, 0.048)";
      context.beginPath();
      context.roundRect(desktopX, desktopY, desktopW, desktopH, 18);
      context.fill();
      context.stroke();
      context.beginPath();
      context.moveTo(desktopX, desktopY + 30);
      context.lineTo(desktopX + desktopW, desktopY + 30);
      context.stroke();

      const phoneW = clamp(width * 0.065, 48, 78);
      const phoneH = phoneW * 1.92;
      const phoneX = width * 0.83 - float * 0.6;
      const phoneY = height * 0.18;
      context.strokeStyle = "rgba(45, 212, 191, 0.052)";
      context.beginPath();
      context.roundRect(phoneX, phoneY, phoneW, phoneH, 20);
      context.fill();
      context.stroke();

      const dataX = width * 0.5;
      const dataY = height * 0.77 - float * 0.35;
      context.strokeStyle = "rgba(148, 163, 184, 0.042)";
      context.beginPath();
      context.ellipse(dataX, dataY, 70, 15, 0, 0, Math.PI * 2);
      context.stroke();
      context.beginPath();
      context.moveTo(dataX - 70, dataY);
      context.lineTo(dataX - 70, dataY + 54);
      context.ellipse(dataX, dataY + 54, 70, 15, 0, 0, Math.PI);
      context.lineTo(dataX + 70, dataY);
      context.stroke();

      context.restore();
    };

    const drawAmbientCards = (time) => {
      const visibleCards = width < 640 ? ambientCards.slice(0, 4) : ambientCards;
      context.save();

      visibleCards.forEach((card, index) => {
        const drift = shouldReduceMotion ? 0 : Math.sin(time * 0.00016 + index) * 10;
        const x = width * card.x + drift;
        const y = height * card.y + Math.cos(time * 0.00013 + index) * 7;
        const alpha = width < 640 ? 0.035 : 0.055;

        context.fillStyle = `rgba(15, 23, 42, ${alpha})`;
        context.strokeStyle = `rgba(56, 189, 248, ${alpha})`;
        context.lineWidth = 1;
        context.beginPath();
        context.roundRect(x, y, card.w, 38, 12);
        context.fill();
        context.stroke();

        context.font = "700 12px system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif";
        context.fillStyle = `rgba(125, 211, 252, ${alpha + 0.055})`;
        context.fillText(card.text, x + 14, y + 23);
      });

      context.restore();
    };

    const drawRoutes = (time, nodes) => {
      architectureRoutes.forEach(([from, to], index) => {
        const start = nodes.get(from);
        const end = nodes.get(to);
        if (!start || !end) return;

        const gradient = context.createLinearGradient(start.x, start.y, end.x, end.y);
        gradient.addColorStop(0, "rgba(56, 189, 248, 0.095)");
        gradient.addColorStop(0.5, "rgba(45, 212, 191, 0.052)");
        gradient.addColorStop(1, "rgba(148, 163, 184, 0.032)");

        const control = routePoint(start, end, 0.5, time + index * 1200);
        context.strokeStyle = gradient;
        context.lineWidth = width < 640 ? 0.8 : 1;
        context.beginPath();
        context.moveTo(start.x, start.y);
        context.quadraticCurveTo(control.x, control.y, end.x, end.y);
        context.stroke();
      });
    };

    const drawParticles = (delta, time, nodes) => {
      particles.forEach((particle) => {
        const [from, to] = architectureRoutes[particle.route];
        const start = nodes.get(from);
        const end = nodes.get(to);
        if (!start || !end) return;

        particle.t += particle.speed * delta;
        if (particle.t > 1) {
          particle.t = 0;
          particle.route = Math.floor(random(0, architectureRoutes.length));
        }

        const point = routePoint(start, end, particle.t, time);
        context.shadowColor = `rgba(${particle.color}, 0.24)`;
        context.shadowBlur = 10;
        context.fillStyle = `rgba(${particle.color}, 0.48)`;
        context.beginPath();
        context.arc(point.x, point.y, particle.size, 0, Math.PI * 2);
        context.fill();
        context.shadowBlur = 0;
      });
    };

    const drawNodes = (nodes) => {
      nodes.forEach((node) => {
        const ring = width < 640 ? 22 : 28;
        context.fillStyle = `rgba(${node.color}, 0.105)`;
        context.beginPath();
        context.arc(node.x, node.y, ring * 0.68, 0, Math.PI * 2);
        context.fill();

        context.strokeStyle = `rgba(${node.color}, 0.12)`;
        context.lineWidth = 1;
        context.beginPath();
        context.arc(node.x, node.y, ring, 0, Math.PI * 2);
        context.stroke();

        context.fillStyle = `rgba(${node.color}, 0.56)`;
        context.beginPath();
        context.arc(node.x, node.y, 4, 0, Math.PI * 2);
        context.fill();

        if (width >= 520) {
          context.font = "700 12px system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif";
          context.fillStyle = `rgba(${node.color}, 0.14)`;
          context.fillText(node.label, node.x + 13, node.y - 10);
        }
      });
    };

    const draw = (timestamp = 0) => {
      const delta = Math.min((timestamp - lastTime) / 1000 || 0, 0.05);
      lastTime = timestamp;

      const nodes = nodeMap(timestamp);
      drawAtmosphere();
      drawBlueprintGrid(timestamp);
      drawSoftDeviceFrames(timestamp);
      drawAmbientCards(timestamp);
      drawRoutes(timestamp, nodes);
      drawNodes(nodes);
      drawParticles(shouldReduceMotion ? 0 : delta, timestamp, nodes);

      if (!shouldReduceMotion && isVisible) {
        animationFrame = requestAnimationFrame(draw);
      }
    };

    const handleVisibilityChange = () => {
      isVisible = !document.hidden;
      cancelAnimationFrame(animationFrame);

      if (isVisible && !shouldReduceMotion) {
        lastTime = performance.now();
        animationFrame = requestAnimationFrame(draw);
      }
    };

    const handleMotionChange = (event) => {
      shouldReduceMotion = event.matches;
      cancelAnimationFrame(animationFrame);
      resize();

      if (!shouldReduceMotion && isVisible) {
        lastTime = performance.now();
        animationFrame = requestAnimationFrame(draw);
      }
    };

    resize();

    if (!shouldReduceMotion && isVisible) {
      lastTime = performance.now();
      animationFrame = requestAnimationFrame(draw);
    }

    window.addEventListener("resize", resize);
    document.addEventListener("visibilitychange", handleVisibilityChange);
    motionQuery.addEventListener("change", handleMotionChange);

    return () => {
      cancelAnimationFrame(animationFrame);
      window.removeEventListener("resize", resize);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      motionQuery.removeEventListener("change", handleMotionChange);
    };
  }, []);

  return (
    <div className="fixed inset-0 -z-50 pointer-events-none overflow-hidden" aria-hidden="true">
      <canvas ref={canvasRef} className="block h-full w-full" />
      <div className="absolute inset-0 bg-black/54" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_16%,rgba(56,189,248,0.075),transparent_34%),radial-gradient(circle_at_82%_22%,rgba(45,212,191,0.06),transparent_32%),linear-gradient(180deg,rgba(2,4,9,0.12),rgba(2,4,9,0.72))]" />
    </div>
  );
}
