import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "Services", href: "#services" },
  { label: "Projects", href: "#projects" },
  { label: "Pricing", href: "#pricing" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

function scrollToSection(href: string) {
  const id = href.replace("#", "");
  const el = document.getElementById(id);
  if (el) {
    el.scrollIntoView({ behavior: "smooth", block: "start" });
  }
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string,
  ) => {
    e.preventDefault();
    scrollToSection(href);
    setMenuOpen(false);
  };

  return (
    <nav
      data-ocid="navbar"
      className={`fixed top-3 left-0 right-0 z-[9000] transition-smooth ${
        scrolled ? "navbar-scrolled" : ""
      }`}
    >
      <div className="mx-auto max-w-6xl px-4">
        <div
          className="flex items-center justify-between px-6 py-3 rounded-2xl glass-effect-strong"
          style={{
            borderColor: scrolled
              ? "rgba(255,215,0,0.2)"
              : "rgba(255,255,255,0.08)",
          }}
        >
          {/* Logo */}
          <button
            type="button"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection("#home");
            }}
            className="font-display text-xl font-black tracking-widest gradient-text text-glow-gold"
            data-ocid="navbar-logo"
          >
            NEXORA
          </button>

          {/* Desktop links */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className="px-4 py-2 text-sm font-medium rounded-lg transition-smooth"
                style={{ color: "rgba(255,255,255,0.75)" }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLAnchorElement).style.color =
                    "#FFD700";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLAnchorElement).style.color =
                    "rgba(255,255,255,0.75)";
                }}
                data-ocid={`nav-link-${link.label.toLowerCase()}`}
              >
                {link.label}
              </a>
            ))}
            <a
              href="https://wa.me/918531079952"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary ml-4 text-sm px-5 py-2"
              data-ocid="nav-cta-whatsapp"
            >
              Hire Me
            </a>
          </div>

          {/* Mobile hamburger */}
          <button
            type="button"
            className="md:hidden p-2 rounded-lg transition-smooth"
            style={{ color: "#FFD700" }}
            onClick={() => setMenuOpen((v) => !v)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            data-ocid="navbar-menu-toggle"
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

        {/* Mobile menu */}
        {menuOpen && (
          <div
            className="md:hidden mt-2 rounded-2xl glass-effect-strong py-4 mobile-menu-open"
            data-ocid="navbar-mobile-menu"
          >
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className="block px-6 py-3 text-sm font-medium transition-smooth"
                style={{ color: "rgba(255,255,255,0.8)" }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLAnchorElement).style.color =
                    "#FFD700";
                  (e.currentTarget as HTMLAnchorElement).style.background =
                    "rgba(255,215,0,0.05)";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLAnchorElement).style.color =
                    "rgba(255,255,255,0.8)";
                  (e.currentTarget as HTMLAnchorElement).style.background =
                    "transparent";
                }}
              >
                {link.label}
              </a>
            ))}
            <div className="px-6 pt-2">
              <a
                href="https://wa.me/918531079952"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary w-full justify-center text-sm"
              >
                Hire Me
              </a>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
