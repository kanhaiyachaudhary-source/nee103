"use client";
import { useEffect } from "react";

export default function ClientEffects() {
  useEffect(() => {
    // Theme persistence + hero photo swap (one-time on load — Menu handles clicks)
    const themeToImage: Record<string, string> = {
      neon: "/images/neeshu-1.svg",
      nothing: "/images/neeshu-2.svg",
      elegant: "/images/neeshu-3.svg",
      classic: "/images/neeshu-4.svg",
      glass: "/images/neeshu-5.svg",
      game: "/images/neeshu-6.svg",
    };
    const heroPhoto = document.getElementById("heroPhoto");
    const updateHeroPhoto = (theme: string) => {
      if (heroPhoto && themeToImage[theme]) {
        heroPhoto.style.backgroundImage = `url(${themeToImage[theme]})`;
      }
    };

    const saved = localStorage.getItem("nt-theme") || "neon";
    document.documentElement.setAttribute("data-theme", saved);
    updateHeroPhoto(saved);

    // Cursor (neon only)
    const dot = document.getElementById("cursorDot");
    const ring = document.getElementById("cursorRing");
    let mouseX = 0, mouseY = 0, ringX = 0, ringY = 0;
    const onMove = (e: MouseEvent) => {
      mouseX = e.clientX; mouseY = e.clientY;
      if (dot) { dot.style.left = mouseX + "px"; dot.style.top = mouseY + "px"; }
    };
    document.addEventListener("mousemove", onMove);
    let rafId: number;
    const animateRing = () => {
      ringX += (mouseX - ringX) * 0.18;
      ringY += (mouseY - ringY) * 0.18;
      if (ring) { ring.style.left = ringX + "px"; ring.style.top = ringY + "px"; }
      rafId = requestAnimationFrame(animateRing);
    };
    animateRing();

    const expandOn = () => ring?.classList.add("expand");
    const expandOff = () => ring?.classList.remove("expand");
    const interactiveEls = document.querySelectorAll("a, button, .project-card, .skill-tag, .cert-card, .interest-card, .pub-card, .award-card");
    interactiveEls.forEach((el) => {
      el.addEventListener("mouseenter", expandOn);
      el.addEventListener("mouseleave", expandOff);
    });

    // Particles
    const particles = document.getElementById("particles");
    if (particles && particles.childElementCount === 0) {
      for (let i = 0; i < 30; i++) {
        const p = document.createElement("div");
        p.className = "particle";
        const size = Math.random() * 3 + 1;
        p.style.width = size + "px";
        p.style.height = size + "px";
        p.style.left = Math.random() * 100 + "%";
        p.style.animationDelay = Math.random() * 20 + "s";
        p.style.animationDuration = (Math.random() * 15 + 15) + "s";
        particles.appendChild(p);
      }
    }

    // Typewriter — Neeshu's research roles
    const typedEl = document.getElementById("typed");
    const phrases = [
      "Semiconductor Device Researcher",
      "FD-SOI MOSFET Specialist",
      "TCAD Simulation Engineer",
      "Detector Design Researcher",
      "Radiation Effects Analyst",
      "PhD Candidate · Open to 2026",
    ];
    let phraseIdx = 0, charIdx = 0, isDeleting = false;
    let typingTimer: any;
    const type = () => {
      if (!typedEl) return;
      const current = phrases[phraseIdx];
      if (isDeleting) {
        typedEl.textContent = current.substring(0, charIdx - 1);
        charIdx--;
        if (charIdx === 0) {
          isDeleting = false;
          phraseIdx = (phraseIdx + 1) % phrases.length;
          typingTimer = setTimeout(type, 500);
          return;
        }
        typingTimer = setTimeout(type, 40);
      } else {
        typedEl.textContent = current.substring(0, charIdx + 1);
        charIdx++;
        if (charIdx === current.length) {
          typingTimer = setTimeout(() => { isDeleting = true; type(); }, 1800);
          return;
        }
        typingTimer = setTimeout(type, 80);
      }
    };
    type();

    // Reveal on scroll
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("visible");
            observer.unobserve(e.target);
          }
        });
      },
      { threshold: 0.1 }
    );
    document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));

    return () => {
      document.removeEventListener("mousemove", onMove);
      cancelAnimationFrame(rafId);
      clearTimeout(typingTimer);
      interactiveEls.forEach((el) => {
        el.removeEventListener("mouseenter", expandOn);
        el.removeEventListener("mouseleave", expandOff);
      });
      observer.disconnect();
    };
  }, []);

  return null;
}
