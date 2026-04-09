import { Check } from "lucide-react";
import { useEffect, useRef } from "react";

interface PricingTier {
  name: string;
  price: string;
  tagline: string;
  features: string[];
  popular: boolean;
  waMessage: string;
}

const tiers: PricingTier[] = [
  {
    name: "Starter",
    price: "₹1,999",
    tagline: "Perfect for food stalls & small shops",
    popular: false,
    waMessage: "Hi! I'm interested in the Starter Package (₹1,999)",
    features: [
      "1-Page Website",
      "Mobile Responsive",
      "Contact Form",
      "3 Revisions",
      "Delivery in 3 Days",
    ],
  },
  {
    name: "Professional",
    price: "₹3,999",
    tagline: "Ideal for restaurants & salons",
    popular: true,
    waMessage: "Hi! I'm interested in the Professional Package (₹3,999)",
    features: [
      "Up to 5 Pages",
      "Mobile Responsive",
      "Contact Form",
      "WhatsApp Integration",
      "Photo Gallery",
      "5 Revisions",
      "Delivery in 5 Days",
      "SEO Basics",
    ],
  },
  {
    name: "Premium",
    price: "₹6,999",
    tagline: "Full-scale business website",
    popular: false,
    waMessage: "Hi! I'm interested in the Premium Package (₹6,999)",
    features: [
      "Up to 10 Pages",
      "Mobile Responsive",
      "Contact Form",
      "WhatsApp Integration",
      "Photo Gallery",
      "Booking/Reservation Form",
      "Admin Dashboard",
      "Unlimited Revisions",
      "Delivery in 10 Days",
      "Full SEO Optimization",
      "1 Month Free Support",
    ],
  },
];

function PricingCard({ tier, index }: { tier: PricingTier; index: number }) {
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = cardRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => {
            el.classList.add("animate-in");
          }, index * 150);
          observer.disconnect();
        }
      },
      { threshold: 0.15 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [index]);

  function handleMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    const card = cardRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const cx = rect.width / 2;
    const cy = rect.height / 2;
    const rotateX = ((y - cy) / cy) * -8;
    const rotateY = ((x - cx) / cx) * 8;
    card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.02)`;
  }

  function handleMouseLeave() {
    const card = cardRef.current;
    if (!card) return;
    card.style.transform =
      "perspective(1000px) rotateX(0deg) rotateY(0deg) scale(1)";
  }

  const waUrl = `https://wa.me/918531079952?text=${encodeURIComponent(tier.waMessage)}`;

  return (
    <div
      ref={cardRef}
      className="section-animate relative flex flex-col rounded-2xl p-0.5 transition-smooth"
      style={{
        background: tier.popular
          ? "linear-gradient(135deg, #FFD700 0%, #C9A227 50%, #FFD700 100%)"
          : "rgba(255,255,255,0.07)",
        boxShadow: tier.popular
          ? "0 0 32px rgba(255,215,0,0.25), 0 8px 40px rgba(0,0,0,0.5)"
          : "0 8px 40px rgba(0,0,0,0.4)",
      }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      data-ocid={`pricing-card-${tier.name.toLowerCase()}`}
    >
      {tier.popular && (
        <div
          className="absolute -top-4 left-1/2 -translate-x-1/2 z-10 px-5 py-1.5 rounded-full text-xs font-display font-black uppercase tracking-widest"
          style={{
            background: "linear-gradient(135deg, #FFD700 0%, #C9A227 100%)",
            color: "#000000",
            boxShadow: "0 0 20px rgba(255,215,0,0.5)",
          }}
        >
          ★ Most Popular
        </div>
      )}

      <div
        className="flex flex-col flex-1 rounded-2xl p-7"
        style={{
          background: tier.popular
            ? "rgba(10, 8, 0, 0.92)"
            : "rgba(255, 255, 255, 0.03)",
          backdropFilter: "blur(16px)",
        }}
      >
        {/* Tier header */}
        <div className="mb-6">
          <h3
            className="font-display font-black text-xl mb-1"
            style={{
              color: tier.popular ? "#FFD700" : "rgba(255,255,255,0.9)",
            }}
          >
            {tier.name}
          </h3>
          <p
            className="font-body text-sm mb-4"
            style={{ color: "rgba(255,255,255,0.45)" }}
          >
            {tier.tagline}
          </p>
          <div className="flex items-end gap-1">
            <span
              className="font-display font-black text-4xl"
              style={{
                background: tier.popular
                  ? "linear-gradient(135deg, #FFD700 0%, #C9A227 100%)"
                  : "linear-gradient(135deg, rgba(255,215,0,0.8) 0%, rgba(201,162,39,0.8) 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              {tier.price}
            </span>
            <span
              className="font-body text-sm mb-1.5"
              style={{ color: "rgba(255,255,255,0.35)" }}
            >
              / project
            </span>
          </div>
        </div>

        {/* Divider */}
        <div
          className="h-px mb-6 w-full"
          style={{
            background: tier.popular
              ? "linear-gradient(90deg, transparent, rgba(255,215,0,0.4), transparent)"
              : "rgba(255,255,255,0.07)",
          }}
        />

        {/* Features */}
        <ul className="flex flex-col gap-3 flex-1 mb-8">
          {tier.features.map((feature) => (
            <li key={feature} className="flex items-center gap-3">
              <span
                className="flex-shrink-0 w-5 h-5 rounded-full flex items-center justify-center"
                style={{
                  background: tier.popular
                    ? "rgba(255,215,0,0.15)"
                    : "rgba(255,215,0,0.08)",
                }}
              >
                <Check size={11} strokeWidth={3} style={{ color: "#FFD700" }} />
              </span>
              <span
                className="font-body text-sm"
                style={{ color: "rgba(255,255,255,0.75)" }}
              >
                {feature}
              </span>
            </li>
          ))}
        </ul>

        {/* CTA */}
        <a
          href={waUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={tier.popular ? "btn-primary" : "btn-secondary"}
          style={
            tier.popular
              ? { justifyContent: "center", width: "100%" }
              : { justifyContent: "center", width: "100%" }
          }
          data-ocid={`pricing-cta-${tier.name.toLowerCase()}`}
        >
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="currentColor"
            aria-hidden="true"
          >
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
            <path d="M12 0C5.373 0 0 5.373 0 12c0 2.096.538 4.066 1.484 5.787L0 24l6.37-1.459A11.926 11.926 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.818a9.79 9.79 0 01-4.996-1.367l-.356-.212-3.78.865.936-3.673-.232-.375A9.79 9.79 0 012.18 12C2.18 6.57 6.57 2.18 12 2.18c5.43 0 9.82 4.39 9.82 9.82 0 5.43-4.39 9.818-9.82 9.818z" />
          </svg>
          Get This Package
        </a>
      </div>
    </div>
  );
}

export default function Pricing() {
  const titleRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = titleRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add("animate-in");
          observer.disconnect();
        }
      },
      { threshold: 0.2 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="pricing"
      className="relative py-24 px-4"
      style={{
        background:
          "linear-gradient(180deg, rgba(10,8,0,0.0) 0%, rgba(5,4,0,0.8) 50%, rgba(0,0,0,1) 100%)",
      }}
    >
      {/* Subtle background glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 70% 40% at 50% 60%, rgba(255,215,0,0.04) 0%, transparent 70%)",
        }}
        aria-hidden="true"
      />

      <div className="relative max-w-6xl mx-auto">
        {/* Section header */}
        <div
          ref={titleRef}
          className="section-animate text-center mb-16"
          data-ocid="pricing-section-header"
        >
          <p
            className="font-body text-xs tracking-widest uppercase mb-4 font-semibold"
            style={{ color: "rgba(255,215,0,0.6)" }}
          >
            Packages &amp; Plans
          </p>
          <h2
            className="font-display font-black text-4xl md:text-5xl section-title-underline mb-4"
            style={{ color: "rgba(255,255,255,0.95)" }}
          >
            Simple,{" "}
            <span
              style={{
                background:
                  "linear-gradient(135deg, #FFD700 0%, #C9A227 50%, #FFD700 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              Transparent
            </span>{" "}
            Pricing
          </h2>
          <p
            className="font-body text-base mt-6"
            style={{ color: "rgba(255,255,255,0.45)" }}
          >
            No hidden fees. Just results.
          </p>
        </div>

        {/* Cards grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
          {tiers.map((tier, i) => (
            <PricingCard key={tier.name} tier={tier} index={i} />
          ))}
        </div>

        {/* Bottom note */}
        <p
          className="text-center font-body text-xs mt-12"
          style={{ color: "rgba(255,255,255,0.3)" }}
        >
          All packages include free domain setup consultation •{" "}
          <a
            href="https://wa.me/918531079952?text=Hi!%20I%20have%20a%20custom%20requirement"
            target="_blank"
            rel="noopener noreferrer"
            className="transition-smooth"
            style={{ color: "rgba(255,215,0,0.5)" }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLAnchorElement).style.color = "#FFD700";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLAnchorElement).style.color =
                "rgba(255,215,0,0.5)";
            }}
            data-ocid="pricing-custom-cta"
          >
            Need a custom plan? Chat with us →
          </a>
        </p>
      </div>
    </section>
  );
}
