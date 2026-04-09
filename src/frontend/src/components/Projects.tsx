import { ExternalLink } from "lucide-react";
import { useState } from "react";
import {
  useScrollAnimation,
  useStaggerAnimation,
} from "../hooks/useScrollAnimation";

type Category = "All" | "Restaurant" | "Food Stall" | "Small Business";

interface Project {
  title: string;
  desc: string;
  gradient: string;
  accentGradient: string;
  tag: Category;
  icon: string;
}

const PROJECTS: Project[] = [
  {
    title: "Royal Spice Restaurant",
    desc: "Elegant fine-dining website with cinematic hero, interactive menu, and table reservation system for an upscale Indian restaurant.",
    gradient: "linear-gradient(135deg, #1a0500 0%, #3d1200 40%, #0d0300 100%)",
    accentGradient: "linear-gradient(135deg, #FFD700 0%, #C9A227 100%)",
    tag: "Restaurant",
    icon: "🍽️",
  },
  {
    title: "The Urban Kitchen",
    desc: "Casual dining site with a vibrant food gallery, daily specials board, and one-click WhatsApp order integration.",
    gradient: "linear-gradient(135deg, #2a1a00 0%, #3d2800 40%, #1a1000 100%)",
    accentGradient: "linear-gradient(135deg, #FFD700 0%, #8B6914 100%)",
    tag: "Restaurant",
    icon: "🥘",
  },
  {
    title: "Chennai Street Eats",
    desc: "High-converting landing page for a street food brand — vibrant visuals, daily menu display, and direct order CTAs.",
    gradient: "linear-gradient(135deg, #1a0800 0%, #2d1500 40%, #120a00 100%)",
    accentGradient: "linear-gradient(135deg, #C9A227 0%, #8B6914 100%)",
    tag: "Food Stall",
    icon: "🌮",
  },
  {
    title: "Spice Cart",
    desc: "Mobile-first site for a traveling food vendor with GPS location updates, menu showcase, and WhatsApp pre-order CTA.",
    gradient: "linear-gradient(135deg, #150a00 0%, #261400 40%, #0d0600 100%)",
    accentGradient: "linear-gradient(135deg, #C9A227 0%, #FFD700 100%)",
    tag: "Food Stall",
    icon: "🛒",
  },
  {
    title: "GlowUp Salon",
    desc: "Luxe beauty salon website with service catalog, team profiles, photo gallery, and online appointment booking.",
    gradient: "linear-gradient(135deg, #0a0a15 0%, #12122a 40%, #060610 100%)",
    accentGradient: "linear-gradient(135deg, #FFD700 0%, #8B6914 100%)",
    tag: "Small Business",
    icon: "💅",
  },
  {
    title: "TechFix Hub",
    desc: "Professional phone repair shop site with service pricing, live repair status tracker, and instant WhatsApp quote request.",
    gradient: "linear-gradient(135deg, #050f1a 0%, #0a1f2d 40%, #020810 100%)",
    accentGradient: "linear-gradient(135deg, #C9A227 0%, #FFD700 100%)",
    tag: "Small Business",
    icon: "🔧",
  },
];

const CATEGORIES: Category[] = [
  "All",
  "Restaurant",
  "Food Stall",
  "Small Business",
];

function ProjectCard({
  title,
  desc,
  gradient,
  accentGradient,
  tag,
  icon,
  staggerStyle,
  visible,
}: Project & { staggerStyle: React.CSSProperties; visible: boolean }) {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      className={`glass-card overflow-hidden cursor-default liquid-reveal ${visible ? "is-visible" : ""}`}
      style={{
        ...staggerStyle,
        boxShadow: hovered
          ? "0 0 32px rgba(255,215,0,0.18), 0 16px 40px rgba(0,0,0,0.5)"
          : "0 4px 20px rgba(0,0,0,0.4)",
        transform: hovered ? "translateY(-8px) scale(1.02)" : undefined,
        transition:
          "transform 0.4s cubic-bezier(0.34,1.56,0.64,1), box-shadow 0.4s cubic-bezier(0.34,1.56,0.64,1)",
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Image placeholder */}
      <div
        className="relative w-full overflow-hidden"
        style={{ height: "200px", background: gradient }}
      >
        {/* Decorative overlay lines */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "repeating-linear-gradient(45deg, transparent, transparent 40px, rgba(255,215,0,0.02) 40px, rgba(255,215,0,0.02) 41px)",
          }}
        />

        {/* Center accent */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div
            className="w-20 h-20 rounded-2xl flex items-center justify-center"
            style={{
              background: accentGradient,
              opacity: 0.15,
              transform: hovered
                ? "scale(1.2) rotate(10deg)"
                : "scale(1) rotate(0deg)",
              transition: "all 0.4s cubic-bezier(0.34,1.56,0.64,1)",
            }}
          />
          <span
            className="absolute text-3xl"
            style={{
              transform: hovered
                ? "scale(1.15) rotate(-5deg)"
                : "scale(1) rotate(0deg)",
              transition: "all 0.4s cubic-bezier(0.34,1.56,0.64,1)",
              filter: hovered
                ? "drop-shadow(0 0 12px rgba(255,215,0,0.6))"
                : "none",
            }}
          >
            {icon}
          </span>
        </div>

        {/* Category badge */}
        <div className="absolute top-4 left-4">
          <span
            className="font-display font-bold text-xs tracking-widest uppercase px-3 py-1 rounded-full"
            style={{
              background: "rgba(0,0,0,0.55)",
              border: "1px solid rgba(255,215,0,0.35)",
              color: "#FFD700",
              backdropFilter: "blur(8px)",
            }}
          >
            {tag}
          </span>
        </div>

        {/* Hover overlay */}
        <div
          className="absolute inset-0"
          style={{
            background: "rgba(0,0,0,0.4)",
            opacity: hovered ? 1 : 0,
            border: "2px solid rgba(255,215,0,0.25)",
            transition: "opacity 0.3s cubic-bezier(0.25,0.46,0.45,0.94)",
          }}
        />
      </div>

      {/* Card body */}
      <div className="p-6">
        <h3
          className="font-display font-bold text-lg mb-2"
          style={{ color: "#ffffff" }}
        >
          {title}
        </h3>
        <p
          className="text-sm leading-relaxed mb-5 font-body"
          style={{ color: "rgba(255,255,255,0.5)" }}
        >
          {desc}
        </p>
        <button
          type="button"
          className="btn-secondary text-sm px-5 py-2 inline-flex items-center gap-2"
          data-ocid={`project-demo-${title.toLowerCase().replace(/\s+/g, "-")}`}
        >
          <ExternalLink size={14} />
          View Demo
        </button>
      </div>
    </div>
  );
}

export default function Projects() {
  const { ref, isVisible } = useScrollAnimation();
  const { getStaggerStyle } = useStaggerAnimation(isVisible, 80, 120);
  const [activeCategory, setActiveCategory] = useState<Category>("All");

  const filtered =
    activeCategory === "All"
      ? PROJECTS
      : PROJECTS.filter((p) => p.tag === activeCategory);

  return (
    <section
      id="projects"
      ref={ref as React.RefObject<HTMLElement>}
      className="py-24 px-4"
      style={{
        background:
          "linear-gradient(180deg, #000000 0%, #060504 50%, #000000 100%)",
      }}
    >
      <div className="max-w-6xl mx-auto">
        {/* Section header */}
        <div
          className={`text-center mb-12 liquid-fade-scale ${isVisible ? "is-visible" : ""}`}
        >
          <h2
            className="font-display font-black text-4xl md:text-5xl section-title-underline"
            style={{ color: "#ffffff" }}
          >
            Featured <span className="gradient-text">Projects</span>
          </h2>
          <p
            className="mt-6 text-base font-body max-w-xl mx-auto"
            style={{ color: "rgba(255,255,255,0.5)" }}
          >
            Real results for real businesses — crafted with care and conversion
            in mind
          </p>
        </div>

        {/* Category filter tabs */}
        <div
          className={`flex flex-wrap justify-center gap-3 mb-12 liquid-reveal ${isVisible ? "is-visible" : ""}`}
          style={{ animationDelay: "100ms" }}
          data-ocid="projects-filter-tabs"
        >
          {CATEGORIES.map((cat) => {
            const isActive = activeCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                data-ocid={`filter-tab-${cat.toLowerCase().replace(/\s+/g, "-")}`}
                className="font-display font-semibold text-sm tracking-wide px-6 py-2.5 rounded-full"
                style={{
                  transition: "all 0.35s cubic-bezier(0.34,1.56,0.64,1)",
                  ...(isActive
                    ? {
                        background:
                          "linear-gradient(135deg, #FFD700 0%, #C9A227 100%)",
                        color: "#000000",
                        boxShadow:
                          "0 0 20px rgba(255,215,0,0.4), 0 0 8px rgba(255,215,0,0.2)",
                        border: "1.5px solid transparent",
                      }
                    : {
                        background: "rgba(255,255,255,0.04)",
                        color: "rgba(255,255,255,0.65)",
                        border: "1.5px solid rgba(255,215,0,0.2)",
                        backdropFilter: "blur(8px)",
                      }),
                }}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Projects grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((proj, i) => (
            <ProjectCard
              key={proj.title}
              {...proj}
              staggerStyle={getStaggerStyle(i)}
              visible={isVisible}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
