import { Globe, Image, Palette, PenTool, Utensils, Zap } from "lucide-react";
import { useRef, useState } from "react";
import { useScrollAnimation } from "../hooks/useScrollAnimation";

const SERVICES = [
  {
    icon: Globe,
    title: "Website Design",
    desc: "Get a stunning, mobile-first website without breaking the bank",
  },
  {
    icon: Utensils,
    title: "Food & Restaurant Websites",
    desc: "Specialized pages for menus, ordering, and food branding that drive footfall",
  },
  {
    icon: Image,
    title: "Photo Editing",
    desc: "Professional social media visuals that attract customers and build brand trust",
  },
  {
    icon: PenTool,
    title: "Content Writing",
    desc: "Compelling menus, ads, and copy that converts casual visitors into paying customers",
  },
  {
    icon: Palette,
    title: "Color Grading",
    desc: "Cinematic color treatment that makes your brand unforgettable and scroll-stopping",
  },
  {
    icon: Zap,
    title: "Fast Delivery",
    desc: "Launch-ready websites in days, not weeks — so you start earning sooner",
  },
];

function ServiceCard({
  icon: Icon,
  title,
  desc,
  delay,
}: {
  icon: typeof Globe;
  title: string;
  desc: string;
  delay: number;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [hovered, setHovered] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = cardRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const rx = ((e.clientY - cy) / (rect.height / 2)) * 6;
    const ry = ((e.clientX - cx) / (rect.width / 2)) * -6;
    setTilt({ x: rx, y: ry });
  };

  const handleMouseLeave = () => {
    setTilt({ x: 0, y: 0 });
    setHovered(false);
  };

  return (
    <div
      ref={cardRef}
      className="glass-card p-6 cursor-default transition-smooth gold-border-glow section-animate"
      style={{
        transform: `perspective(1000px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg) translateY(${hovered ? "-4px" : "0"})`,
        transitionDelay: `${delay}ms`,
        boxShadow: hovered
          ? "0 0 28px rgba(255,215,0,0.2), 0 8px 32px rgba(0,0,0,0.4)"
          : "0 4px 16px rgba(0,0,0,0.3)",
      }}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={handleMouseLeave}
    >
      <div
        className="w-12 h-12 rounded-xl flex items-center justify-center mb-4"
        style={{
          background: "rgba(255,215,0,0.08)",
          border: "1px solid rgba(255,215,0,0.2)",
        }}
      >
        <Icon size={24} style={{ color: "#FFD700" }} />
      </div>
      <h3
        className="font-display font-bold text-lg mb-2"
        style={{ color: "#ffffff" }}
      >
        {title}
      </h3>
      <p
        className="text-sm leading-relaxed font-body"
        style={{ color: "rgba(255,255,255,0.55)" }}
      >
        {desc}
      </p>
    </div>
  );
}

export default function Services() {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section
      id="services"
      ref={ref as React.RefObject<HTMLElement>}
      className="py-24 px-4"
      style={{
        background:
          "linear-gradient(180deg, #000000 0%, #080600 50%, #000000 100%)",
      }}
    >
      <div className="max-w-6xl mx-auto">
        {/* Section header */}
        <div
          className={`text-center mb-16 section-animate ${isVisible ? "animate-in" : ""}`}
        >
          <h2
            className="font-display font-black text-4xl md:text-5xl section-title-underline"
            style={{ color: "#ffffff" }}
          >
            My <span className="gradient-text">Services</span>
          </h2>
          <p
            className="mt-6 text-base font-body max-w-xl mx-auto"
            style={{ color: "rgba(255,255,255,0.5)" }}
          >
            Affordable expertise that transforms your business into a compelling
            online presence
          </p>
        </div>

        {/* Cards grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICES.map((svc, i) => (
            <div key={svc.title} className={isVisible ? "animate-in" : ""}>
              <ServiceCard
                icon={svc.icon}
                title={svc.title}
                desc={svc.desc}
                delay={i * 80}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
