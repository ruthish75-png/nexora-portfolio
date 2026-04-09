import { ArrowUp } from "lucide-react";
import { useEffect, useState } from "react";

export default function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => setVisible(window.scrollY > 300);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleClick = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      aria-label="Back to top"
      data-ocid="back-to-top"
      className="fixed bottom-8 right-8 z-[8000] w-12 h-12 rounded-full flex items-center justify-center transition-smooth"
      style={{
        background: "linear-gradient(135deg, #FFD700, #C9A227)",
        color: "#000",
        opacity: visible ? 1 : 0,
        pointerEvents: visible ? "auto" : "none",
        transform: visible ? "scale(1)" : "scale(0.8)",
        boxShadow: visible ? "0 0 16px rgba(255,215,0,0.5)" : "none",
      }}
      onMouseEnter={(e) => {
        (e.currentTarget as HTMLButtonElement).style.boxShadow =
          "0 0 28px rgba(255,215,0,0.7), 0 0 8px rgba(255,215,0,0.4)";
        (e.currentTarget as HTMLButtonElement).style.transform = "scale(1.1)";
      }}
      onMouseLeave={(e) => {
        (e.currentTarget as HTMLButtonElement).style.boxShadow =
          "0 0 16px rgba(255,215,0,0.5)";
        (e.currentTarget as HTMLButtonElement).style.transform = "scale(1)";
      }}
    >
      <ArrowUp size={20} strokeWidth={2.5} />
    </button>
  );
}
