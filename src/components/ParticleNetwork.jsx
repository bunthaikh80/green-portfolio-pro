import { useEffect, useRef } from "react";

export default function ParticleNetwork({ density = 80 }) {
  const ref = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas.getContext("2d", { alpha: true });
    let raf = 0;

    const state = { w: 0, h: 0, pts: [] };

    const resize = () => {
      const parent = canvas.parentElement;
      state.w = canvas.width = parent.clientWidth * devicePixelRatio;
      state.h = canvas.height = parent.clientHeight * devicePixelRatio;

      const count = Math.max(
        40,
        Math.floor((parent.clientWidth * parent.clientHeight) / 12000),
      );
      const n = Math.min(density, count + 30);

      state.pts = Array.from({ length: n }).map(() => ({
        x: Math.random() * state.w,
        y: Math.random() * state.h,
        vx: (Math.random() - 0.5) * 0.35 * devicePixelRatio,
        vy: (Math.random() - 0.5) * 0.35 * devicePixelRatio,
      }));
    };

    const step = () => {
      ctx.clearRect(0, 0, state.w, state.h);

      // points
      for (const p of state.pts) {
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0 || p.x > state.w) p.vx *= -1;
        if (p.y < 0 || p.y > state.h) p.vy *= -1;
      }

      // lines
      const maxDist = 140 * devicePixelRatio;
      for (let i = 0; i < state.pts.length; i++) {
        for (let j = i + 1; j < state.pts.length; j++) {
          const a = state.pts[i];
          const b = state.pts[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const d = Math.hypot(dx, dy);
          if (d < maxDist) {
            const alpha = 1 - d / maxDist;
            ctx.strokeStyle = `rgba(34, 197, 94, ${0.22 * alpha})`; // GREEN
            ctx.lineWidth = 1 * devicePixelRatio;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
      }

      // dots
      for (const p of state.pts) {
        ctx.fillStyle = "rgba(34, 197, 94, 0.50)";
        ctx.beginPath();
        ctx.arc(p.x, p.y, 1.6 * devicePixelRatio, 0, Math.PI * 2);
        ctx.fill();
      }

      raf = requestAnimationFrame(step);
    };

    const onResize = () => resize();

    resize();
    step();
    window.addEventListener("resize", onResize);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", onResize);
    };
  }, [density]);

  return <canvas ref={ref} className="particles" aria-hidden="true" />;
}
