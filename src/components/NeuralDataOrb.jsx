import { useEffect, useRef } from "react";

// A deterministic 3D sphere projected onto a lightweight 2D canvas.
// No WebGL, textures, network requests or per-frame React state.
export default function NeuralDataOrb() {
  const ref = useRef(null);
  useEffect(() => {
    const canvas = ref.current;
    const context = canvas.getContext("2d");
    if (!context) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const desktop = window.matchMedia("(min-width: 769px)");
    const count = 680;
    const points = Array.from({ length: count }, (_, i) => {
      const y = 1 - (i / (count - 1)) * 2;
      const radius = Math.sqrt(1 - y * y);
      const angle = i * Math.PI * (3 - Math.sqrt(5));
      return { x: Math.cos(angle) * radius, y, z: Math.sin(angle) * radius };
    });
    let frame = 0,
      visible = true,
      rotation = 0.3,
      last = 0,
      size = 400;
    let pointerX = 0,
      pointerY = 0;
    const draw = (time) => {
      const delta = last ? Math.min(time - last, 50) : 0;
      last = time;
      if (!reduced.matches) rotation += delta * 0.00006;
      context.clearRect(0, 0, size, size);
      const center = size / 2,
        radius = size * 0.31;
      const light = context.createRadialGradient(
        center - radius * 0.3,
        center - radius * 0.4,
        0,
        center,
        center,
        radius * 1.5,
      );
      light.addColorStop(0, "#113f8730");
      light.addColorStop(0.65, "#0753ca13");
      light.addColorStop(1, "#07112500");
      context.fillStyle = light;
      context.fillRect(0, 0, size, size);
      const a = rotation + pointerX * 0.1;
      const projected = points
        .map((p) => {
          const x = p.x * Math.cos(a) - p.z * Math.sin(a);
          const z = p.x * Math.sin(a) + p.z * Math.cos(a);
          const y =
            p.y * Math.cos(0.18 + pointerY * 0.1) -
            z * Math.sin(0.18 + pointerY * 0.1);
          return { x: center + x * radius, y: center + y * radius, z };
        })
        .sort((a, b) => a.z - b.z);
      for (let i = 0; i < projected.length; i++) {
        const p = projected[i],
          alpha = 0.15 + (p.z + 1) * 0.4;
        context.fillStyle = `rgba(${i % 9 === 0 ? "161,129,255" : "65,170,255"},${alpha})`;
        context.beginPath();
        context.arc(p.x, p.y, 0.65 + (p.z + 1) * 0.7, 0, Math.PI * 2);
        context.fill();
        if (p.z > 0.2 && i % 3 === 0) {
          const next = projected[(i + 7) % projected.length];
          if (Math.hypot(p.x - next.x, p.y - next.y) < radius * 0.26) {
            context.strokeStyle = `rgba(54,144,255,${alpha * 0.17})`;
            context.lineWidth = 0.5;
            context.beginPath();
            context.moveTo(p.x, p.y);
            context.lineTo(next.x, next.y);
            context.stroke();
          }
        }
      }
      if (visible && !document.hidden && !reduced.matches && desktop.matches)
        frame = requestAnimationFrame(draw);
    };
    const start = () => {
      cancelAnimationFrame(frame);
      last = 0;
      if (visible && !document.hidden) frame = requestAnimationFrame(draw);
    };
    const resize = () => {
      size = canvas.getBoundingClientRect().width;
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.round(size * dpr);
      canvas.height = Math.round(size * dpr);
      context.setTransform(dpr, 0, 0, dpr, 0, 0);
      start();
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      start();
    });
    const resizeObserver = new ResizeObserver(resize);
    const move = (event) => {
      if (reduced.matches) return;
      const r = canvas.getBoundingClientRect();
      pointerX = (event.clientX - r.left) / r.width - 0.5;
      pointerY = (event.clientY - r.top) / r.height - 0.5;
    };
    observer.observe(canvas);
    resizeObserver.observe(canvas);
    canvas.addEventListener("pointermove", move);
    document.addEventListener("visibilitychange", start);
    reduced.addEventListener("change", start);
    desktop.addEventListener("change", start);
    resize();
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      resizeObserver.disconnect();
      canvas.removeEventListener("pointermove", move);
      document.removeEventListener("visibilitychange", start);
      reduced.removeEventListener("change", start);
      desktop.removeEventListener("change", start);
    };
  }, []);
  return <canvas className="neural-canvas" ref={ref} aria-hidden="true" />;
}
