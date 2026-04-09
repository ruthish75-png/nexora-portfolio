import { useEffect, useRef } from "react";
import { useScrollAnimation } from "../hooks/useScrollAnimation";

const SKILLS = [
  { name: "HTML", level: 90 },
  { name: "CSS", level: 88 },
  { name: "JavaScript", level: 82 },
  { name: "Java", level: 70 },
  { name: "MySQL", level: 75 },
];

function SkillBar({
  name,
  level,
  isVisible,
}: { name: string; level: number; isVisible: boolean }) {
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const bar = barRef.current;
    if (!bar) return;
    if (isVisible) {
      bar.style.width = `${level}%`;
    }
  }, [isVisible, level]);

  return (
    <div className="mb-5">
      <div className="flex items-center justify-between mb-2">
        <span
          className="text-sm font-display font-semibold"
          style={{ color: "rgba(255,255,255,0.85)" }}
        >
          {name}
        </span>
        <span
          className="text-xs font-mono"
          style={{ color: "rgba(255,215,0,0.7)" }}
        >
          {level}%
        </span>
      </div>
      <div
        className="w-full rounded-full overflow-hidden"
        style={{ height: "8px", background: "rgba(255,255,255,0.06)" }}
      >
        <div
          ref={barRef}
          className="h-full rounded-full skill-bar-fill"
          style={{ width: "0%", transitionDelay: "0.3s" }}
        />
      </div>
    </div>
  );
}

export default function About() {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section
      id="about"
      ref={ref as React.RefObject<HTMLElement>}
      className="py-24 px-4"
      style={{
        background:
          "linear-gradient(180deg, #000000 0%, #07060a 50%, #000000 100%)",
      }}
    >
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          {/* Left column */}
          <div className={`section-animate ${isVisible ? "animate-in" : ""}`}>
            <p
              className="text-xs tracking-[0.3em] uppercase mb-3 font-body"
              style={{ color: "rgba(255,215,0,0.6)" }}
            >
              About
            </p>
            <h2
              className="font-display font-black text-4xl md:text-5xl mb-4 leading-tight"
              style={{ color: "#ffffff" }}
            >
              About <span className="gradient-text">NEXORA</span>
            </h2>
            <p
              className="font-display font-bold text-xl mb-6"
              style={{ color: "rgba(255,255,255,0.8)" }}
            >
              Turning Ideas Into Digital Success Stories
            </p>
            <p
              className="text-base leading-relaxed mb-8 font-body"
              style={{ color: "rgba(255,255,255,0.5)" }}
            >
              I help small businesses create powerful online presence at low
              cost. Whether you run a food stall, restaurant, or local business,
              I bring premium web design to your fingertips — fast, affordable,
              and mobile-ready. Every pixel is crafted with your growth in mind.
            </p>

            {/* Stat badges */}
            <div className="flex flex-wrap gap-4">
              {[
                { value: "50+", label: "Projects Delivered" },
                { value: "100%", label: "Client Satisfaction" },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="px-6 py-4 rounded-2xl"
                  style={{
                    background: "rgba(255,215,0,0.06)",
                    border: "1px solid rgba(255,215,0,0.2)",
                  }}
                >
                  <div className="font-display font-black text-2xl gradient-text">
                    {stat.value}
                  </div>
                  <div
                    className="text-xs font-body mt-1"
                    style={{ color: "rgba(255,255,255,0.5)" }}
                  >
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right column — Skills */}
          <div
            className={`section-animate ${isVisible ? "animate-in" : ""}`}
            style={{ transitionDelay: "0.2s" }}
          >
            <p
              className="text-xs tracking-[0.3em] uppercase mb-3 font-body"
              style={{ color: "rgba(255,215,0,0.6)" }}
            >
              Technical Skills
            </p>
            <h3
              className="font-display font-bold text-2xl mb-8"
              style={{ color: "#ffffff" }}
            >
              Technologies I Work With
            </h3>

            {SKILLS.map((skill) => (
              <SkillBar key={skill.name} {...skill} isVisible={isVisible} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
