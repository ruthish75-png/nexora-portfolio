import { ChevronDown, MessageCircle } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import WaterBackground from "./WaterBackground";

const TYPING_TEXTS = [
  "Food Stall Websites",
  "Restaurant Websites",
  "Business Websites",
  "Freelance Services",
];

/* 50 pre-randomized particles: [left%, top%, size, animDuration, animDelay] */
const PARTICLES = Array.from({ length: 50 }, (_, i) => ({
  id: i,
  left: (Math.sin(i * 37.3) * 0.5 + 0.5) * 100,
  top: (Math.cos(i * 23.1) * 0.5 + 0.5) * 100,
  size: 1 + ((i * 7) % 3),
  duration: 4 + ((i * 13) % 5),
  delay: -(i * 0.4),
  opacity: 0.2 + ((i * 11) % 4) * 0.1,
}));

/**
 * Hero section with iOS-style staggered entrance animations.
 * Each content block fades up with spring motion (heroFadeUp keyframe).
 * Delays: logo→0ms, tagline→120ms, headline→240ms, typing→360ms, CTAs→480ms, trust→600ms
 */
export default function Hero() {
  const [typedText, setTypedText] = useState("");
  const [showCursor, setShowCursor] = useState(true);
  const [entered, setEntered] = useState(false);
  const indexRef = useRef(0);
  const charIndexRef = useRef(0);
  const deletingRef = useRef(false);

  // Trigger hero entrance on mount (after a short grace period for loader)
  useEffect(() => {
    const t = setTimeout(() => setEntered(true), 180);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    let timeout: ReturnType<typeof setTimeout>;

    const type = () => {
      const currentWord = TYPING_TEXTS[indexRef.current];
      if (!deletingRef.current) {
        if (charIndexRef.current <= currentWord.length) {
          setTypedText(currentWord.slice(0, charIndexRef.current));
          charIndexRef.current++;
          timeout = setTimeout(type, 80);
        } else {
          timeout = setTimeout(() => {
            deletingRef.current = true;
            type();
          }, 1800);
        }
      } else {
        if (charIndexRef.current > 0) {
          charIndexRef.current--;
          setTypedText(currentWord.slice(0, charIndexRef.current));
          timeout = setTimeout(type, 45);
        } else {
          deletingRef.current = false;
          indexRef.current = (indexRef.current + 1) % TYPING_TEXTS.length;
          timeout = setTimeout(type, 300);
        }
      }
    };

    timeout = setTimeout(type, 800);
    return () => clearTimeout(timeout);
  }, []);

  const scrollToServices = () => {
    document.getElementById("services")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden"
      style={{ background: "#000000" }}
    >
      {/* Water ripple canvas — full hero background */}
      <WaterBackground />

      {/* Animated radial glows */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 80% 50% at 50% 0%, rgba(255,215,0,0.08) 0%, transparent 70%), radial-gradient(ellipse 60% 40% at 80% 80%, rgba(201,162,39,0.05) 0%, transparent 60%)",
        }}
      />

      {/* CSS Particles */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {PARTICLES.map((p) => (
          <div
            key={p.id}
            className="absolute rounded-full"
            style={{
              left: `${p.left}%`,
              top: `${p.top}%`,
              width: `${p.size}px`,
              height: `${p.size}px`,
              background: "#FFD700",
              opacity: p.opacity,
              animation: `floatParticle ${p.duration}s ease-in-out ${p.delay}s infinite`,
            }}
          />
        ))}
      </div>

      {/* Content — each child has an iOS spring entrance animation */}
      <div className="relative z-10 text-center px-4 max-w-5xl mx-auto">
        {/* Brand name — enters first */}
        <div
          className={`mb-4 hero-enter ${entered ? "" : ""}`}
          style={{ animationDelay: "0ms", opacity: entered ? undefined : 0 }}
        >
          <h1
            className="font-display font-black tracking-widest gradient-text text-glow-gold"
            style={{ fontSize: "clamp(3.5rem, 12vw, 8rem)", lineHeight: 1 }}
          >
            NEXORA
          </h1>
          <p
            className="text-xs tracking-[0.4em] uppercase mt-2 font-body"
            style={{ color: "rgba(255,215,0,0.55)" }}
          >
            Low Cost, High Quality Websites
          </p>
        </div>

        {/* Main headline */}
        <h2
          className="font-display font-bold text-foreground mt-6 mb-4 hero-enter"
          style={{
            fontSize: "clamp(1.6rem, 4vw, 3.2rem)",
            lineHeight: 1.2,
            animationDelay: "240ms",
          }}
        >
          We Build <span className="gradient-text">Stunning Websites</span>
          <br />
          That Grow Your Business
        </h2>

        {/* Typing animation */}
        <div
          className="font-body text-lg md:text-xl mb-8 h-8 flex items-center justify-center gap-1 hero-enter"
          style={{ color: "rgba(255,215,0,0.75)", animationDelay: "360ms" }}
        >
          <span>{typedText}</span>
          <span
            className="cursor-blink"
            style={{ display: showCursor ? "inline-block" : "none" }}
            onAnimationIteration={() => setShowCursor((v) => !v)}
          />
        </div>

        {/* CTA Buttons */}
        <div
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-8 hero-enter"
          style={{ animationDelay: "480ms" }}
        >
          <a
            href="https://wa.me/918531079952"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary text-base"
            data-ocid="hero-cta-whatsapp"
          >
            <MessageCircle size={18} />
            Get Website Now (WhatsApp)
          </a>
          <button
            type="button"
            onClick={scrollToServices}
            className="btn-secondary text-base"
            data-ocid="hero-cta-work"
          >
            View My Work
          </button>
        </div>

        {/* Trust line */}
        <p
          className="text-sm font-body hero-enter"
          style={{ color: "rgba(255,255,255,0.35)", animationDelay: "600ms" }}
        >
          Affordable Pricing&nbsp;&nbsp;•&nbsp;&nbsp;Fast
          Delivery&nbsp;&nbsp;•&nbsp;&nbsp;Mobile Friendly
        </p>
      </div>

      {/* Scroll indicator — floats with liquid motion */}
      <button
        type="button"
        onClick={scrollToServices}
        aria-label="Scroll down"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 liquid-float transition-ios"
        style={{ color: "rgba(255,215,0,0.4)" }}
      >
        <ChevronDown size={28} />
      </button>
    </section>
  );
}
