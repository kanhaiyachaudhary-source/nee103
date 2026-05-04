"use client";
import { useState, useEffect } from "react";

const THEMES = [
  { id: "neon", label: "Neon Cyberpunk", swatch: "swatch-neon" },
  { id: "nothing", label: "Nothing OS", swatch: "swatch-nothing" },
  { id: "elegant", label: "Elegant", swatch: "swatch-elegant" },
  { id: "classic", label: "Classic", swatch: "swatch-classic" },
  { id: "glass", label: "Glassmorph", swatch: "swatch-glass" },
  { id: "game", label: "Arcade", swatch: "swatch-game" },
];

const NAV_LINKS = [
  { href: "#hero", label: "Home", num: "00" },
  { href: "#about", label: "Profile", num: "01" },
  { href: "#research", label: "Research", num: "02" },
  { href: "#publications", label: "Publications", num: "03" },
  { href: "#projects", label: "Projects", num: "04" },
  { href: "#skills", label: "Skills", num: "05" },
  { href: "#certifications", label: "Certifications", num: "06" },
  { href: "#awards", label: "Awards", num: "07" },
  { href: "#education", label: "Education", num: "08" },
  { href: "#contact", label: "Contact", num: "09" },
];

export default function Menu() {
  const [open, setOpen] = useState(false);
  const [theme, setTheme] = useState("neon");

  useEffect(() => {
    const saved = (typeof window !== "undefined" && localStorage.getItem("nt-theme")) || "neon";
    setTheme(saved);
  }, []);

  // Close menu on Escape
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && open) setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  // Lock body scroll when open
  useEffect(() => {
    if (open) document.body.style.overflow = "hidden";
    else document.body.style.overflow = "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  const setActiveTheme = (t: string) => {
    setTheme(t);
    document.documentElement.setAttribute("data-theme", t);
    try { localStorage.setItem("nt-theme", t); } catch {}
    // Update hero photo
    const themeToImage: Record<string, string> = {
      neon: "/images/neeshu-1.svg",
      nothing: "/images/neeshu-2.svg",
      elegant: "/images/neeshu-3.svg",
      classic: "/images/neeshu-4.svg",
      glass: "/images/neeshu-5.svg",
      game: "/images/neeshu-6.svg",
    };
    const heroPhoto = document.getElementById("heroPhoto");
    if (heroPhoto && themeToImage[t]) {
      heroPhoto.style.backgroundImage = `url(${themeToImage[t]})`;
    }
  };

  const navClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setOpen(false);
    setTimeout(() => {
      const target = document.querySelector(href);
      if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 200);
  };

  return (
    <>
      <button
        className={`menu-toggle ${open ? "open" : ""}`}
        onClick={() => setOpen(!open)}
        aria-label="Toggle menu"
      >
        <span className="bar bar-1" />
        <span className="bar bar-2" />
        <span className="bar bar-3" />
      </button>

      <div
        className={`menu-overlay ${open ? "open" : ""}`}
        onClick={() => setOpen(false)}
      />

      <aside className={`menu-panel ${open ? "open" : ""}`}>
        <div className="menu-header">
          <div className="menu-brand">NEESHU TOMAR</div>
          <div className="menu-tagline">ELX · RESEARCHER · PHD CANDIDATE</div>
        </div>

        <nav className="menu-nav">
          {NAV_LINKS.map((l) => (
            <a key={l.href} href={l.href} onClick={(e) => navClick(e, l.href)}>
              <span className="menu-num">{l.num}</span>
              <span>{l.label}</span>
            </a>
          ))}
        </nav>

        <div className="menu-section">
          <div className="menu-section-title">Theme</div>
          <div className="menu-theme-select">
            {THEMES.map((t) => (
              <button
                key={t.id}
                className={`menu-theme-btn ${theme === t.id ? "active" : ""}`}
                onClick={() => setActiveTheme(t.id)}
              >
                <span className={`swatch ${t.swatch}`} />
                <span>{t.label}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="menu-footer">
          <span>v.2026.05</span>
          <span className="menu-status">PHD READY</span>
        </div>
      </aside>
    </>
  );
}
