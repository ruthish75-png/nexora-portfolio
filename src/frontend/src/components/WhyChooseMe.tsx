import {
  BadgeDollarSign,
  Smartphone,
  Sparkles,
  Users,
  Zap,
} from "lucide-react";
import { useScrollAnimation } from "../hooks/useScrollAnimation";

const REASONS = [
  {
    icon: BadgeDollarSign,
    title: "Low Cost Pricing",
    desc: "Premium quality at prices that work for small business budgets — no hidden fees",
  },
  {
    icon: Zap,
    title: "Fast Delivery",
    desc: "Your website goes live within days, not months — start earning sooner",
  },
  {
    icon: Smartphone,
    title: "Mobile-First Design",
    desc: "Every website looks perfect on phones, tablets, and desktops — guaranteed",
  },
  {
    icon: Sparkles,
    title: "Modern UI/UX",
    desc: "Cutting-edge design that makes your business look world-class and trustworthy",
  },
  {
    icon: Users,
    title: "Personal Support",
    desc: "Direct support from me — no middlemen, no delays, just fast and friendly help",
  },
];

export default function WhyChooseMe() {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section
      id="why"
      ref={ref as React.RefObject<HTMLElement>}
      className="py-24 px-4"
      style={{
        background:
          "linear-gradient(180deg, #000000 0%, #060400 50%, #000000 100%)",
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
            Why Choose <span className="gradient-text">NEXORA</span>
          </h2>
          <p
            className="mt-6 text-base font-body max-w-xl mx-auto"
            style={{ color: "rgba(255,255,255,0.5)" }}
          >
            Everything you need to launch and grow — delivered with care, speed,
            and quality
          </p>
        </div>

        {/* Reason cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-5">
          {REASONS.map((reason, i) => {
            const Icon = reason.icon;
            return (
              <div
                key={reason.title}
                className={`glass-card p-6 text-center gold-border-glow section-animate ${
                  isVisible ? "animate-in" : ""
                }`}
                style={{
                  transitionDelay: `${i * 100}ms`,
                }}
                data-ocid={`why-card-${i}`}
              >
                <div
                  className="w-14 h-14 rounded-2xl mx-auto mb-4 flex items-center justify-center"
                  style={{
                    background: "rgba(255,215,0,0.08)",
                    border: "1px solid rgba(255,215,0,0.2)",
                  }}
                >
                  <Icon size={26} style={{ color: "#FFD700" }} />
                </div>
                <h3
                  className="font-display font-bold text-base mb-2"
                  style={{ color: "#ffffff" }}
                >
                  {reason.title}
                </h3>
                <p
                  className="text-xs leading-relaxed font-body"
                  style={{ color: "rgba(255,255,255,0.45)" }}
                >
                  {reason.desc}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
