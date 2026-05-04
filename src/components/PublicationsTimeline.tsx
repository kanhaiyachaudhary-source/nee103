"use client";
import { useState } from "react";

interface Pub {
  year: string;
  type: string;
  publisher: string;
  status: string;
  award?: string;
  title: string;
  venue: string;
  abstract: string;
  doi?: string;
  url?: string;
}

const PUBLICATIONS: Pub[] = [
  {
    year: "2026",
    type: "Conference",
    publisher: "Springer",
    status: "To be Published",
    award: "Best Paper Award",
    title: "Simulation-Based Investigation of Advanced FET Design for Detector Applications",
    venue: "MNDCS 2026 · NIT Silchar",
    abstract:
      "Investigates novel FET geometries optimized for detector applications via TCAD simulation. Demonstrates measurable performance gains in sensitivity and SNR, supporting integration in radiation and optical sensing platforms.",
  },
  {
    year: "2026",
    type: "Journal",
    publisher: "Springer Nature",
    status: "Published",
    title: "Ground Plane Embedded FD-SOI MOSFET Based UV Sensor: A Performance Enhancement Perspective",
    venue: "Silicon · Springer Nature",
    abstract:
      "Explores ground-plane embedded FD-SOI MOSFETs as ultraviolet sensors. Quantifies enhancement in photo-response and proposes the architecture as a low-power, scalable UV detection platform.",
    doi: "10.1007/s11220-026-00768-w",
    url: "https://link.springer.com/article/10.1007/s11220-026-00768-w",
  },
  {
    year: "2025",
    type: "Conference",
    publisher: "Springer",
    status: "Under Proceedings",
    title: "Optical Sensitivity Modulation in Double-Gate MOSFETs through Dielectric Pocket",
    venue: "MNDCS 2025 · NIT Silchar",
    abstract:
      "Introduces a dielectric-pocket modification to double-gate MOSFET architecture, demonstrating tunable optical sensitivity for next-generation photodetector design.",
  },
  {
    year: "2024",
    type: "Conference",
    publisher: "IEEE",
    status: "Published",
    award: "Best Paper Presentation",
    title: "Exploring Radiation Effects on GP-MOSFET Performance and Reliability",
    venue: "IEEE DELCON",
    abstract:
      "Systematic study of how ionizing radiation impacts ground-plane MOSFET performance metrics. Findings inform design rules for radiation-hardened devices in space and high-energy environments.",
    doi: "10.1109/DELCON64804.2024.10867100",
    url: "https://ieeexplore.ieee.org/document/10867100/",
  },
];

export default function PublicationsTimeline() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <div className="pubs-grid">
      {PUBLICATIONS.map((p, i) => {
        const isOpen = openIdx === i;
        return (
          <div
            key={i}
            className="pub-card reveal"
            onClick={() => setOpenIdx(isOpen ? null : i)}
          >
            <div className="pub-meta">
              <span className="pub-meta-tag pub-meta-year">{p.year}</span>
              <span className="pub-meta-tag accent">{p.type}</span>
              <span className="pub-meta-tag">{p.publisher}</span>
              <span className="pub-meta-tag">{p.status}</span>
              {p.award && <span className="pub-meta-tag award">⬢ {p.award}</span>}
            </div>
            <h3 className="pub-title">{p.title}</h3>
            <div className="pub-venue">{p.venue}</div>

            {isOpen && (
              <>
                <div className="pub-abstract">{p.abstract}</div>
                <div className="pub-actions" onClick={(e) => e.stopPropagation()}>
                  {p.url && (
                    <a
                      href={p.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="pub-btn primary"
                    >
                      → Read Paper
                    </a>
                  )}
                  {p.doi && (
                    <a
                      href={`https://doi.org/${p.doi}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="pub-btn"
                    >
                      DOI: {p.doi}
                    </a>
                  )}
                </div>
              </>
            )}
          </div>
        );
      })}
    </div>
  );
}
