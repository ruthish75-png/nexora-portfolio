import { useCallback, useEffect, useRef } from "react";

interface Ripple {
  x: number;
  y: number;
  radius: number;
  maxRadius: number;
  alpha: number;
  speed: number;
  lineWidth: number;
}

interface ClickSplash {
  x: number;
  y: number;
  rings: { radius: number; maxRadius: number; alpha: number; speed: number }[];
}

interface CausticPatch {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
  targetAlpha: number;
  phase: number;
  phaseSpeed: number;
}

export default function WaterBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const ripplesRef = useRef<Ripple[]>([]);
  const clickSplashesRef = useRef<ClickSplash[]>([]);
  const causticsRef = useRef<CausticPatch[]>([]);
  const rafRef = useRef<number>(0);
  const lastRippleRef = useRef(0);

  const spawnRipple = useCallback((canvas: HTMLCanvasElement) => {
    ripplesRef.current.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      radius: 0,
      maxRadius: 120 + Math.random() * 180,
      alpha: 0.55,
      speed: 0.9 + Math.random() * 1.2,
      lineWidth: 1 + Math.random() * 1.5,
    });
  }, []);

  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const rect = canvas.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      clickSplashesRef.current.push({
        x,
        y,
        rings: Array.from({ length: 5 }, (_, i) => ({
          radius: i * 6,
          maxRadius: 60 + i * 22,
          alpha: 0.8 - i * 0.12,
          speed: 2.2 + i * 0.4,
        })),
      });
    };
    window.addEventListener("click", handleClick);
    return () => window.removeEventListener("click", handleClick);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const NUM_CAUSTICS = 14;
    causticsRef.current = Array.from({ length: NUM_CAUSTICS }, () => ({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      vx: (Math.random() - 0.5) * 0.35,
      vy: (Math.random() - 0.5) * 0.25,
      size: 80 + Math.random() * 200,
      alpha: 0,
      targetAlpha: 0.025 + Math.random() * 0.04,
      phase: Math.random() * Math.PI * 2,
      phaseSpeed: 0.004 + Math.random() * 0.006,
    }));

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    const draw = (timestamp: number) => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // --- Caustic light patches ---
      for (const c of causticsRef.current) {
        c.phase += c.phaseSpeed;
        c.alpha += (c.targetAlpha - c.alpha) * 0.02;
        if (Math.abs(c.alpha - c.targetAlpha) < 0.002) {
          c.targetAlpha = 0.015 + Math.random() * 0.05;
        }
        c.x += c.vx + Math.sin(c.phase) * 0.18;
        c.y += c.vy + Math.cos(c.phase * 0.7) * 0.12;
        if (c.x < -c.size) c.x = canvas.width + c.size;
        if (c.x > canvas.width + c.size) c.x = -c.size;
        if (c.y < -c.size) c.y = canvas.height + c.size;
        if (c.y > canvas.height + c.size) c.y = -c.size;

        const grad = ctx.createRadialGradient(c.x, c.y, 0, c.x, c.y, c.size);
        grad.addColorStop(0, `rgba(255, 215, 0, ${c.alpha})`);
        grad.addColorStop(0.5, `rgba(201, 162, 39, ${c.alpha * 0.4})`);
        grad.addColorStop(1, "rgba(255, 215, 0, 0)");
        ctx.beginPath();
        ctx.ellipse(
          c.x,
          c.y,
          c.size,
          c.size * (0.6 + Math.sin(c.phase) * 0.2),
          c.phase * 0.3,
          0,
          Math.PI * 2,
        );
        ctx.fillStyle = grad;
        ctx.fill();
      }

      // --- Auto ripples ---
      if (timestamp - lastRippleRef.current > 800) {
        spawnRipple(canvas);
        lastRippleRef.current = timestamp;
      }

      ripplesRef.current = ripplesRef.current.filter((r) => r.alpha > 0.005);
      for (const r of ripplesRef.current) {
        r.radius += r.speed;
        r.alpha *= 0.97;
        const progress = r.radius / r.maxRadius;
        const a = r.alpha * (1 - progress * 0.7);
        ctx.beginPath();
        ctx.arc(r.x, r.y, r.radius, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(255, 215, 0, ${a})`;
        ctx.lineWidth = r.lineWidth;
        ctx.stroke();

        if (r.radius > 15) {
          ctx.beginPath();
          ctx.arc(r.x, r.y, r.radius * 0.6, 0, Math.PI * 2);
          ctx.strokeStyle = `rgba(255, 215, 0, ${a * 0.3})`;
          ctx.lineWidth = r.lineWidth * 0.5;
          ctx.stroke();
        }
      }

      // --- Click splashes ---
      clickSplashesRef.current = clickSplashesRef.current.filter((s) =>
        s.rings.some((ring) => ring.alpha > 0.01),
      );
      for (const s of clickSplashesRef.current) {
        for (const ring of s.rings) {
          if (ring.alpha <= 0.01) continue;
          ring.radius += ring.speed;
          ring.alpha *= 0.94;
          ctx.beginPath();
          ctx.arc(s.x, s.y, ring.radius, 0, Math.PI * 2);
          ctx.strokeStyle = `rgba(255, 215, 0, ${ring.alpha})`;
          ctx.lineWidth = 1.8;
          ctx.stroke();
        }
      }

      rafRef.current = requestAnimationFrame(draw);
    };

    rafRef.current = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(rafRef.current);
      window.removeEventListener("resize", resize);
    };
  }, [spawnRipple]);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full"
      style={{ pointerEvents: "none", zIndex: 1 }}
    />
  );
}
