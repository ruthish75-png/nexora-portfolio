import { useEffect, useRef } from "react";

interface WaveDividerProps {
  /** flip the wave vertically so it points up instead of down */
  flip?: boolean;
  /** intensity of the wave height */
  intensity?: "subtle" | "medium" | "strong";
}

export default function WaveDivider({
  flip = false,
  intensity = "medium",
}: WaveDividerProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const rafRef = useRef<number>(0);
  const tRef = useRef(0);

  const heightMap = { subtle: 22, medium: 38, strong: 58 };
  const waveH = heightMap[intensity];

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resize = () => {
      canvas.width = canvas.offsetWidth * window.devicePixelRatio;
      canvas.height = canvas.offsetHeight * window.devicePixelRatio;
      ctx.scale(window.devicePixelRatio, window.devicePixelRatio);
    };

    const observer = new ResizeObserver(resize);
    observer.observe(canvas);
    resize();

    const draw = () => {
      const W = canvas.offsetWidth;
      const H = canvas.offsetHeight;
      ctx.clearRect(0, 0, W, H);
      tRef.current += 0.012;

      // --- Wave 1 (back, faint) ---
      ctx.beginPath();
      ctx.moveTo(0, H);
      for (let x = 0; x <= W; x += 4) {
        const y =
          H * 0.55 +
          Math.sin((x / W) * Math.PI * 3 + tRef.current) * waveH * 0.8 +
          Math.sin((x / W) * Math.PI * 5 - tRef.current * 1.3) * waveH * 0.4;
        ctx.lineTo(x, y);
      }
      ctx.lineTo(W, H);
      ctx.closePath();
      const grad1 = ctx.createLinearGradient(0, 0, W, 0);
      grad1.addColorStop(0, "rgba(255, 215, 0, 0.06)");
      grad1.addColorStop(0.5, "rgba(201, 162, 39, 0.1)");
      grad1.addColorStop(1, "rgba(255, 215, 0, 0.06)");
      ctx.fillStyle = grad1;
      ctx.fill();

      // --- Wave 2 (mid) ---
      ctx.beginPath();
      ctx.moveTo(0, H);
      for (let x = 0; x <= W; x += 4) {
        const y =
          H * 0.62 +
          Math.sin((x / W) * Math.PI * 4 - tRef.current * 0.8) * waveH +
          Math.sin((x / W) * Math.PI * 7 + tRef.current * 1.6) * waveH * 0.35;
        ctx.lineTo(x, y);
      }
      ctx.lineTo(W, H);
      ctx.closePath();
      const grad2 = ctx.createLinearGradient(0, 0, W, 0);
      grad2.addColorStop(0, "rgba(255, 215, 0, 0.09)");
      grad2.addColorStop(0.5, "rgba(201, 162, 39, 0.15)");
      grad2.addColorStop(1, "rgba(255, 215, 0, 0.09)");
      ctx.fillStyle = grad2;
      ctx.fill();

      // --- Wave 3 (front, brightest) ---
      ctx.beginPath();
      ctx.moveTo(0, H);
      for (let x = 0; x <= W; x += 4) {
        const y =
          H * 0.7 +
          Math.sin((x / W) * Math.PI * 2 + tRef.current * 1.1) * waveH * 1.2 +
          Math.cos((x / W) * Math.PI * 6 - tRef.current * 0.9) * waveH * 0.3;
        ctx.lineTo(x, y);
      }
      ctx.lineTo(W, H);
      ctx.closePath();
      const grad3 = ctx.createLinearGradient(0, 0, W, 0);
      grad3.addColorStop(0, "rgba(255, 215, 0, 0.12)");
      grad3.addColorStop(0.4, "rgba(255, 140, 0, 0.18)");
      grad3.addColorStop(0.7, "rgba(201, 162, 39, 0.2)");
      grad3.addColorStop(1, "rgba(255, 215, 0, 0.12)");
      ctx.fillStyle = grad3;
      ctx.fill();

      // Shimmer highlight line on top wave edge
      ctx.beginPath();
      for (let x = 0; x <= W; x += 4) {
        const y =
          H * 0.7 +
          Math.sin((x / W) * Math.PI * 2 + tRef.current * 1.1) * waveH * 1.2 +
          Math.cos((x / W) * Math.PI * 6 - tRef.current * 0.9) * waveH * 0.3;
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.strokeStyle = `rgba(255, 215, 0, ${0.25 + Math.sin(tRef.current * 2) * 0.1})`;
      ctx.lineWidth = 1.5;
      ctx.stroke();

      rafRef.current = requestAnimationFrame(draw);
    };

    rafRef.current = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(rafRef.current);
      observer.disconnect();
    };
  }, [waveH]);

  return (
    <div
      aria-hidden="true"
      style={{
        width: "100%",
        height: `${waveH * 3}px`,
        position: "relative",
        overflow: "hidden",
        transform: flip ? "scaleY(-1)" : "none",
        pointerEvents: "none",
        margin: 0,
        padding: 0,
        lineHeight: 0,
      }}
    >
      <canvas
        ref={canvasRef}
        style={{ width: "100%", height: "100%", display: "block" }}
      />
    </div>
  );
}
