import About from "./components/About";
import BackToTop from "./components/BackToTop";
import Contact from "./components/Contact";
import Hero from "./components/Hero";
import Loader from "./components/Loader";
import Navbar from "./components/Navbar";
import Pricing from "./components/Pricing";
import Projects from "./components/Projects";
import ScrollProgress from "./components/ScrollProgress";
import Services from "./components/Services";
import WaveDivider from "./components/WaveDivider";
import WhyChooseMe from "./components/WhyChooseMe";

function Footer() {
  const year = new Date().getFullYear();
  const hostname =
    typeof window !== "undefined" ? window.location.hostname : "";

  return (
    <footer
      className="py-10 px-4 text-center"
      style={{
        background: "#000000",
        borderTop: "1px solid rgba(255,215,0,0.1)",
      }}
    >
      <p
        className="font-display font-black text-lg mb-1"
        style={{
          background: "linear-gradient(135deg, #FFD700 0%, #C9A227 100%)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
          backgroundClip: "text",
        }}
      >
        NEXORA
      </p>
      <p
        className="text-xs font-body mb-3 tracking-widest uppercase"
        style={{ color: "rgba(255,215,0,0.45)" }}
      >
        Low Cost, High Quality Websites
      </p>
      <p
        className="text-xs font-body"
        style={{ color: "rgba(255,255,255,0.25)" }}
      >
        © {year} NEXORA. All rights reserved.{" "}
        <span style={{ color: "rgba(255,255,255,0.15)" }}>•</span> Built with
        love using{" "}
        <a
          href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(hostname)}`}
          target="_blank"
          rel="noopener noreferrer"
          className="transition-smooth"
          style={{ color: "rgba(255,215,0,0.4)" }}
          onMouseEnter={(e) => {
            (e.currentTarget as HTMLAnchorElement).style.color = "#FFD700";
          }}
          onMouseLeave={(e) => {
            (e.currentTarget as HTMLAnchorElement).style.color =
              "rgba(255,215,0,0.4)";
          }}
        >
          caffeine.ai
        </a>
      </p>
    </footer>
  );
}

export default function App() {
  return (
    <>
      <Loader />
      <ScrollProgress />
      <Navbar />
      <main>
        <Hero />
        <WaveDivider intensity="medium" />
        <Services />
        <WaveDivider intensity="subtle" flip />
        <Projects />
        <WaveDivider intensity="medium" />
        <Pricing />
        <WaveDivider intensity="subtle" flip />
        <About />
        <WaveDivider intensity="medium" />
        <WhyChooseMe />
        <WaveDivider intensity="subtle" flip />
        <Contact />
      </main>
      <Footer />
      <BackToTop />
    </>
  );
}
