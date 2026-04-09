import { useEffect, useState } from "react";

export default function Loader() {
  const [isVisible, setIsVisible] = useState(true);
  const [isFadingOut, setIsFadingOut] = useState(false);

  useEffect(() => {
    const fadeTimer = setTimeout(() => {
      setIsFadingOut(true);
    }, 2000);

    const removeTimer = setTimeout(() => {
      setIsVisible(false);
    }, 2600);

    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(removeTimer);
    };
  }, []);

  if (!isVisible) return null;

  return (
    <div
      data-ocid="loader-overlay"
      className={`fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-black ${
        isFadingOut ? "loader-fade-out" : ""
      }`}
    >
      {/* Ambient glow rings */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div
          className="absolute w-64 h-64 rounded-full opacity-10"
          style={{
            background: "radial-gradient(circle, #FFD700 0%, transparent 70%)",
            animation: "pulse-glow 2s ease-in-out infinite",
          }}
        />
      </div>

      {/* Logo text */}
      <h1
        className="font-display text-6xl md:text-8xl font-black tracking-widest loader-text"
        style={{ color: "#FFD700" }}
      >
        NEXORA
      </h1>

      {/* Tagline */}
      <p
        className="mt-4 text-sm tracking-[0.3em] uppercase font-body"
        style={{
          color: "rgba(255, 215, 0, 0.6)",
          animation: "loaderFadeIn 0.8s ease 0.3s both",
        }}
      >
        Low Cost, High Quality Websites
      </p>

      {/* Loading bar */}
      <div
        className="mt-8 w-48 h-0.5 rounded-full overflow-hidden"
        style={{ background: "rgba(255,215,0,0.15)" }}
      >
        <div
          className="h-full rounded-full"
          style={
            {
              background: "linear-gradient(90deg, #FFD700, #C9A227)",
              animation: "progressFill 1.8s ease forwards",
              "--target-width": "100%",
            } as React.CSSProperties
          }
        />
      </div>
    </div>
  );
}
