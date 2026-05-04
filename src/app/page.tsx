import Chatbot from "@/components/Chatbot";
import ContactForm from "@/components/ContactForm";
import ClientEffects from "@/components/ClientEffects";
import ThemeBackground from "@/components/ThemeBackground";
import ParticleUniverse from "@/components/ParticleUniverseWrapper";
import PublicationsTimeline from "@/components/PublicationsTimeline";
import Menu from "@/components/Menu";

export default function Home() {
  return (
    <>
      <ClientEffects />
      <ThemeBackground />

      {/* Custom cursor (neon only) */}
      <div className="cursor-dot" id="cursorDot"></div>
      <div className="cursor-ring" id="cursorRing"></div>

      {/* Legacy particles (hidden via CSS) */}
      <div className="particles" id="particles"></div>

      {/* Hamburger menu (replaces fixed theme switcher) */}
      <Menu />

      {/* NAV — minimal, just brand */}
      <nav className="nav">
        <div className="nav-logo">NT · NEESHU</div>
      </nav>

      {/* HERO */}
      <section className="hero" id="hero">
        <div className="reveal">
          <div className="hero-meta">
            <span>SHE / HER</span>
            <span className="hero-meta-dot"></span>
            <span>DELHI · INDIA</span>
            <span className="hero-meta-dot"></span>
            <span>OPEN TO PHD · 2026</span>
          </div>
          <h1>Neeshu<br/>Tomar</h1>
          <div className="hero-typed" id="typed">Semiconductor Device Researcher</div>
          <p className="hero-bio">
            Final-year <strong>B.Sc. Electronics Hons.</strong> at the <strong>University of Delhi</strong>,
            engineering the next generation of <strong>FD-SOI MOSFETs</strong>, FET-based detectors,
            and radiation-hardened devices. Published in <strong>IEEE</strong> &amp; <strong>Springer Nature</strong>.
            <strong> Samsung Fellow</strong>. <strong>Best Paper</strong> at MNDCS&rsquo;26.
          </p>
          <div className="hero-cta">
            <a href="#publications" className="btn btn-primary">View Publications →</a>
            <a href="#contact" className="btn btn-secondary">Get In Touch</a>
            <a href="/files/Neeshu-Tomar-Resume.pdf" download className="btn btn-secondary">↓ Resume</a>
          </div>
        </div>
        <div className="hero-visual reveal">
          <div className="hero-particles-wrap">
            <ParticleUniverse />
            <div className="hero-photo-overlay" id="heroPhoto" style={{ backgroundImage: "url(/images/neeshu-1.svg)" }} />
            <div className="hero-card-badge badge-1">
              <div className="label">Status</div>
              <div className="value">PhD Candidate · 2026</div>
            </div>
            <div className="hero-card-badge badge-2">
              <div className="label">Recognition</div>
              <div className="value">Samsung Fellow · IEEE Best Paper</div>
            </div>
          </div>
        </div>
        <div className="hero-stats reveal">
          <div>
            <div className="stat-num">04</div>
            <div className="stat-label">Publications</div>
          </div>
          <div>
            <div className="stat-num">04</div>
            <div className="stat-label">Awards</div>
          </div>
          <div>
            <div className="stat-num">IEEE</div>
            <div className="stat-label">+ Springer</div>
          </div>
          <div>
            <div className="stat-num">PhD</div>
            <div className="stat-label">Bound · 2026</div>
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" data-num="01 — ABOUT">
        <div className="section-label reveal">About</div>
        <h2 className="section-title reveal">Designing the silicon that thinks, senses, survives.</h2>
        <p className="section-subtitle reveal">From device physics to silicon — undergraduate research with industry-grade output.</p>
        <div className="about-grid">
          <div className="about-text reveal">
            <p>
              I&apos;m an <strong>undergraduate researcher</strong> at the <strong>University of Delhi</strong> working at the edge of semiconductor device physics — where transistor geometry meets photonics, radiation environments, and the next generation of sensing hardware.
            </p>
            <p>
              My work spans <strong>TCAD-based device simulation</strong> of FD-SOI MOSFETs, novel detector architectures using dielectric pockets and ground-plane embedded designs, and characterizing how devices behave under extreme conditions — UV exposure, ionizing radiation, aggressive scaling.
            </p>
            <p>
              I&apos;m actively seeking <strong>PhD opportunities globally</strong> in nanoelectronics, VLSI, and emerging device technologies. Particularly interested in groups working on radiation-hardened electronics, neuromorphic devices, and quantum-relevant transistor design. Also pursuing the <strong>MEXT Scholarship</strong> for PhD in Japan.
            </p>
            <p>
              Beyond simulation, I love hands-on hardware — I&apos;ve shipped a 512-LED audio visualizer driven by ML, and built a multi-node Raspberry Pi HPC cluster running MPI for scientific simulations.
            </p>
          </div>
          <div className="about-cards">
            <div className="about-card reveal">
              <div className="about-card-icon">🎓</div>
              <div className="about-card-title">Current</div>
              <div className="about-card-value">B.Sc. Electronics Hons.<br/>University of Delhi</div>
            </div>
            <div className="about-card reveal">
              <div className="about-card-icon">📍</div>
              <div className="about-card-title">Location</div>
              <div className="about-card-value">Delhi<br/>India</div>
            </div>
            <div className="about-card reveal">
              <div className="about-card-icon">🔬</div>
              <div className="about-card-title">Domain</div>
              <div className="about-card-value">Semiconductor<br/>Device Physics</div>
            </div>
            <div className="about-card reveal">
              <div className="about-card-icon">🎯</div>
              <div className="about-card-title">Seeking</div>
              <div className="about-card-value">PhD · Fall 2026<br/>MEXT · DAAD · Open</div>
            </div>
          </div>
        </div>
      </section>

      {/* RESEARCH FOCUS */}
      <section id="research" data-num="02 — RESEARCH">
        <div className="section-label reveal">Research Vectors</div>
        <h2 className="section-title reveal">Four threads of silicon inquiry</h2>
        <p className="section-subtitle reveal">Where my work lives — at the intersection of device physics, simulation, and detection.</p>
        <div className="research-grid">
          <div className="research-card reveal">
            <div className="research-card-num">R / 01</div>
            <h3>FD-SOI MOSFETs</h3>
            <p>Fully-depleted silicon-on-insulator transistors with engineered ground planes for low-power, high-performance, radiation-tolerant applications. Investigating UV sensitivity modulation and detector-grade response.</p>
            <div className="research-tags">
              <span>Sentaurus TCAD</span><span>Ground Plane</span><span>UV Detection</span>
            </div>
          </div>
          <div className="research-card reveal">
            <div className="research-card-num">R / 02</div>
            <h3>Advanced FET Architectures</h3>
            <p>Designing novel field-effect transistor topologies — including dielectric-pocket double-gate structures — optimized for optical sensitivity and emerging detector applications.</p>
            <div className="research-tags">
              <span>Double-Gate</span><span>Dielectric Pocket</span><span>Optical FET</span>
            </div>
          </div>
          <div className="research-card reveal">
            <div className="research-card-num">R / 03</div>
            <h3>Radiation Effects &amp; Reliability</h3>
            <p>Quantifying how ionizing radiation degrades performance and reliability in GP-SOI MOSFETs. Building toward radiation-hardened-by-design devices for space and high-energy environments.</p>
            <div className="research-tags">
              <span>TID Effects</span><span>Reliability</span><span>Hardening</span>
            </div>
          </div>
          <div className="research-card reveal">
            <div className="research-card-num">R / 04</div>
            <h3>Hardware × ML</h3>
            <p>Bringing machine learning to embedded systems — from KNN-driven LED-cube audio visualizers to MPI-distributed Raspberry Pi clusters running scientific simulations and Monte Carlo methods.</p>
            <div className="research-tags">
              <span>Edge ML</span><span>Embedded</span><span>HPC Clusters</span>
            </div>
          </div>
        </div>
      </section>

      {/* PUBLICATIONS */}
      <section id="publications" data-num="03 — PUBLICATIONS">
        <div className="section-label reveal">Peer-Reviewed Trail</div>
        <h2 className="section-title reveal">Publications</h2>
        <p className="section-subtitle reveal">Four papers across IEEE and Springer — two award-winning. Click any card to expand.</p>
        <PublicationsTimeline />
      </section>

      {/* PROJECTS */}
      <section id="projects" data-num="04 — PROJECTS">
        <div className="section-label reveal">Build Log</div>
        <h2 className="section-title reveal">Hardware brought to life</h2>
        <p className="section-subtitle reveal">Where simulation meets soldering iron — recognized projects in embedded ML and HPC.</p>

        <div className="projects-grid">
          <div className="project-card reveal">
            <div className="project-num">P / 01</div>
            <h3 className="project-title">8×8×8 LED Cube · Audio Visualizer</h3>
            <div className="project-tagline">Volumetric audio visualization with ML genre classification</div>
            <p className="project-desc">
              A 512-LED volumetric display that visualizes audio in real time. Genre classification driven by KNN runs on a Raspberry Pi, mapping spectral features to spatial light patterns. Awarded Best Poster at ICIST&rsquo;25.
            </p>
            <div className="project-features">
              <div className="project-features-label">Stack</div>
              <div className="project-features-text">Raspberry Pi · KNN ML · Audio DSP · C/Python · Multiplexing</div>
            </div>
            <div className="project-stack">
              <span>Raspberry Pi</span><span>KNN</span><span>Audio DSP</span><span>Python</span><span>C</span>
            </div>
            <div className="project-actions">
              <span className="project-link primary">⬢ Best Poster · ICIST&rsquo;25</span>
            </div>
          </div>

          <div className="project-card reveal">
            <div className="project-num">P / 02</div>
            <h3 className="project-title">Raspberry Pi HPC Cluster</h3>
            <div className="project-tagline">Multi-node parallel computing with MPI</div>
            <p className="project-desc">
              Designed and built a multi-node Raspberry Pi cluster for parallel computing and real-world simulations. Integrated MPI to enable distributed task execution. Optimized for scientific simulations, genetic algorithms, and Monte Carlo methods.
            </p>
            <div className="project-features">
              <div className="project-features-label">Workloads</div>
              <div className="project-features-text">Genetic Algorithms · Monte Carlo · Distributed Sim · MPI</div>
            </div>
            <div className="project-stack">
              <span>OpenMPI</span><span>Linux</span><span>Bash</span><span>Networking</span><span>HPC</span>
            </div>
            <div className="project-actions">
              <span className="project-link primary">⬢ Jul 2024</span>
            </div>
          </div>
        </div>
      </section>

      {/* SKILLS */}
      <section id="skills" data-num="05 — SKILLS">
        <div className="section-label reveal">Tech Stack</div>
        <h2 className="section-title reveal">Toolchain · End-to-End</h2>
        <p className="section-subtitle reveal">From device simulation to silicon to system integration.</p>
        <div className="skills-grid">
          <div className="skill-cat reveal">
            <div className="skill-cat-title">⚡ Languages</div>
            <div className="skill-list">
              <span className="skill-tag">Python</span><span className="skill-tag">C / C++</span>
              <span className="skill-tag">MATLAB</span><span className="skill-tag">Verilog HDL</span>
              <span className="skill-tag">SQL</span>
            </div>
          </div>
          <div className="skill-cat reveal">
            <div className="skill-cat-title">🔬 EDA &amp; Simulation</div>
            <div className="skill-list">
              <span className="skill-tag">Synopsys Sentaurus</span><span className="skill-tag">TCAD</span>
              <span className="skill-tag">Xilinx Vivado</span><span className="skill-tag">Proteus</span>
              <span className="skill-tag">MATLAB / Simulink</span><span className="skill-tag">MySQL</span>
            </div>
          </div>
          <div className="skill-cat reveal">
            <div className="skill-cat-title">🛠️ Hardware &amp; Embedded</div>
            <div className="skill-list">
              <span className="skill-tag">FPGAs (Xilinx)</span><span className="skill-tag">AVR</span>
              <span className="skill-tag">ESP</span><span className="skill-tag">Arduino</span>
              <span className="skill-tag">Raspberry Pi</span><span className="skill-tag">PCB Design</span>
              <span className="skill-tag">Sensors</span><span className="skill-tag">IoT</span>
            </div>
          </div>
          <div className="skill-cat reveal">
            <div className="skill-cat-title">🧪 Methods</div>
            <div className="skill-list">
              <span className="skill-tag">Device Simulation</span><span className="skill-tag">RTL Design</span>
              <span className="skill-tag">Synthesis</span><span className="skill-tag">Linux</span>
              <span className="skill-tag">Machine Learning</span><span className="skill-tag">KNN</span>
              <span className="skill-tag">Data Visualization</span>
            </div>
          </div>
          <div className="skill-cat reveal">
            <div className="skill-cat-title">📐 Domains</div>
            <div className="skill-list">
              <span className="skill-tag">Device Physics</span><span className="skill-tag">FD-SOI</span>
              <span className="skill-tag">VLSI</span><span className="skill-tag">Detector Design</span>
              <span className="skill-tag">Radiation Effects</span><span className="skill-tag">UV Sensors</span>
            </div>
          </div>
          <div className="skill-cat reveal">
            <div className="skill-cat-title">🌐 Languages Spoken</div>
            <div className="skill-list">
              <span className="skill-tag">English (Fluent)</span>
              <span className="skill-tag">Hindi (Native)</span>
            </div>
          </div>
        </div>
      </section>

      {/* CERTIFICATIONS */}
      <section id="certifications" data-num="06 — CERTS">
        <div className="section-label reveal">Credentials</div>
        <h2 className="section-title reveal">Certifications &amp; Training</h2>
        <p className="section-subtitle reveal">Industry-grade training from IISc, Samsung, Synopsys, and CoreEL Technologies.</p>
        <div className="certs-grid">
          <div className="cert-card reveal">
            <div className="cert-icon">ISWDP</div>
            <div className="cert-info">
              <div className="cert-name">India Semiconductor Workforce Development Program (Advanced)</div>
              <div className="cert-issuer">IISc · Samsung · Synopsys · Mar – May 2025</div>
              <div className="cert-actions">
                <a href="https://github.com/" target="_blank" rel="noopener" className="cert-btn">Verify ↗</a>
                <a href="/files/Neeshu_ISWDP_Advanced_Certificate.pdf" download className="cert-btn">↓ PDF</a>
              </div>
            </div>
          </div>
          <div className="cert-card reveal">
            <div className="cert-icon" style={{ background: "linear-gradient(135deg, #c5ff4d, #00f0ff)" }}>FPGA</div>
            <div className="cert-info">
              <div className="cert-name">Verilog Implementation of Digital Circuit Designs on FPGA using Vivado</div>
              <div className="cert-issuer">DDU College · CoreEL Technologies · Jan – Feb 2025</div>
              <div className="cert-actions">
                <a href="https://github.com/" target="_blank" rel="noopener" className="cert-btn">Verify ↗</a>
                <a href="/files/Neeshu_Verilog_FPGA_Certificate.pdf" download className="cert-btn">↓ PDF</a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* AWARDS */}
      <section id="awards" data-num="07 — AWARDS">
        <div className="section-label reveal">Honors</div>
        <h2 className="section-title reveal">Recognition · On the record</h2>
        <p className="section-subtitle reveal">Best paper awards, fellowships, and research recognition across IEEE and Springer venues.</p>
        <div className="awards-grid">
          <div className="award-card reveal">
            <div className="award-icon">◆</div>
            <div className="award-period">Jan 2026</div>
            <div className="award-title">Best Paper Award</div>
            <div className="award-venue">MNDCS&rsquo;26 · NIT Silchar</div>
            <div className="award-detail">For &ldquo;Simulation-Based Investigation of Advanced FET Design for Detector Applications&rdquo; at the International Conference on Micro/Nanoelectronics Devices, Circuits, and Systems.</div>
          </div>
          <div className="award-card reveal">
            <div className="award-icon">⬢</div>
            <div className="award-period">Feb – May 2025</div>
            <div className="award-title">Samsung Fellowship · Grade IV</div>
            <div className="award-venue">ISWDP · IISc · Samsung · Synopsys</div>
            <div className="award-detail">Awarded based on academic merit and potential to contribute to the India Semiconductor Mission. Comprehensive training in semiconductor manufacturing, VLSI design, and EDA workflows.</div>
          </div>
          <div className="award-card reveal">
            <div className="award-icon">✦</div>
            <div className="award-period">Mar 2025</div>
            <div className="award-title">Best Poster Presentation</div>
            <div className="award-venue">ICIST&rsquo;25 · DDU College · DU</div>
            <div className="award-detail">For the project &ldquo;Design and Construction of 8×8×8 LED Cube for Visualization of Audio Signals Using Machine Learning Algorithms&rdquo;.</div>
          </div>
          <div className="award-card reveal">
            <div className="award-icon">⬡</div>
            <div className="award-period">Jan 2025</div>
            <div className="award-title">Best Paper Presentation</div>
            <div className="award-venue">IEEE DELCON · BVICAM</div>
            <div className="award-detail">For &ldquo;Exploring Radiation Effect on GP-SOI MOSFET Performance and Reliability&rdquo; at the international conference organized by Bharati Vidyapeeth&rsquo;s Institute of Computer Applications and Management.</div>
          </div>
        </div>
      </section>

      {/* EDUCATION */}
      <section id="education" data-num="08 — EDUCATION">
        <div className="section-label reveal">Academic Background</div>
        <h2 className="section-title reveal">Education</h2>
        <p className="section-subtitle reveal">Strong foundation through B.Sc. Electronics Hons. with consistent academic excellence.</p>
        <div className="edu-grid">
          <div className="edu-card reveal">
            <div className="edu-period">Nov 2022 — Present</div>
            <div className="edu-degree">B.Sc. Electronics (Hons.)</div>
            <div className="edu-school">University of Delhi<br/>New Delhi, India</div>
            <div className="edu-grade">📊 Final Year · Active Researcher</div>
          </div>
          <div className="edu-card reveal">
            <div className="edu-period">2020 — 2022</div>
            <div className="edu-degree">Senior Secondary (Class XII)</div>
            <div className="edu-school">CBSE-Affiliated School<br/>Uttar Pradesh, India</div>
            <div className="edu-grade">📊 90%</div>
          </div>
          <div className="edu-card reveal">
            <div className="edu-period">2018 — 2020</div>
            <div className="edu-degree">Secondary (Class X)</div>
            <div className="edu-school">CBSE-Affiliated School<br/>Uttar Pradesh, India</div>
            <div className="edu-grade">📊 93%</div>
          </div>
          <div className="edu-card reveal">
            <div className="edu-period">Ongoing · Self-driven</div>
            <div className="edu-degree">Research &amp; Industry Training</div>
            <div className="edu-school">IISc, Samsung, Synopsys, CoreEL<br/>Continuous learning</div>
            <div className="edu-grade">📊 Samsung Fellow · 2 Industry Certs</div>
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" data-num="09 — CONTACT">
        <div className="section-label reveal">Get In Touch</div>
        <h2 className="section-title reveal">Let&apos;s build the next node together</h2>
        <p className="section-subtitle reveal">Open to PhD positions, research collaborations, and graduate fellowship programs in nanoelectronics, semiconductor devices, and emerging hardware.</p>
        <div className="contact-grid">
          <div className="contact-info reveal">
            <a href="mailto:nishu.tomar103@gmail.com" className="contact-card">
              <div className="contact-icon">✉️</div>
              <div>
                <div className="contact-label">Email</div>
                <div className="contact-value">nishu.tomar103@gmail.com</div>
              </div>
            </a>
            <a href="tel:+918433468564" className="contact-card">
              <div className="contact-icon">📱</div>
              <div>
                <div className="contact-label">Phone</div>
                <div className="contact-value">+91 8433 468 564</div>
              </div>
            </a>
            <a href="/files/Neeshu-Tomar-Resume.pdf" download className="contact-card">
              <div className="contact-icon">📄</div>
              <div>
                <div className="contact-label">Full CV</div>
                <div className="contact-value">Download Resume · PDF</div>
              </div>
            </a>
            <a href="https://doi.org/10.1007/s11220-026-00768-w" target="_blank" rel="noopener" className="contact-card">
              <div className="contact-icon">📚</div>
              <div>
                <div className="contact-label">Latest Paper</div>
                <div className="contact-value">Springer · UV Sensor</div>
              </div>
            </a>
          </div>
          <div className="reveal">
            <ContactForm />
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <p>Built with <span className="heart">♥</span> for the next generation of silicon · © 2026 Neeshu Tomar</p>
        <p style={{ marginTop: 6, fontSize: 10, opacity: 0.5 }}>Designed in 6 themes · Powered by LLM · Deployed on Vercel</p>
      </footer>

      <Chatbot />
    </>
  );
}
