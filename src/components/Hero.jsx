import React, { useState, useEffect } from 'react';
import { ArrowRight, Code, ShieldCheck, Zap, Star } from 'lucide-react';
import Hero3D from './Hero3D';

export default function Hero() {
  const words = ["Mini & Main Projects", "Client Web Applications", "Digital Marketing Campaigns", "Social Media Handles"];
  const [index, setIndex] = useState(0);
  const [subIndex, setSubIndex] = useState(0);
  const [reverse, setReverse] = useState(false);
  const [blink, setBlink] = useState(true);

  // Typewriter effect
  useEffect(() => {
    if (subIndex === words[index].length + 1 && !reverse) {
      setReverse(true);
      return;
    }

    if (subIndex === 0 && reverse) {
      setReverse(false);
      setIndex((prev) => (prev + 1) % words.length);
      return;
    }

    const timeout = setTimeout(() => {
      setSubIndex((prev) => prev + (reverse ? -1 : 1));
    }, reverse ? 40 : 100);

    return () => clearTimeout(timeout);
  }, [subIndex, reverse, index]);

  // Cursor blinker
  useEffect(() => {
    const timeout2 = setTimeout(() => {
      setBlink((prev) => !prev);
    }, 500);
    return () => clearTimeout(timeout2);
  }, [blink]);

  const handleCTA = (sectionId) => {
    const el = document.getElementById(sectionId);
    if (el) {
      const yOffset = -80;
      const y = el.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  return (
    <section id="hero" style={{
      minHeight: '85vh',
      display: 'flex',
      alignItems: 'center',
      padding: '4rem 0 3rem 0',
      position: 'relative',
      overflow: 'hidden'
    }}>
      {/* Decorative Interactive Grid in background */}
      <div style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        backgroundImage: `radial-gradient(var(--border-color) 1px, transparent 1px)`,
        backgroundSize: '30px 30px',
        opacity: 0.25,
        zIndex: 1,
        pointerEvents: 'none'
      }} />

      {/* Floating neon glow ball */}
      <div style={{
        position: 'absolute',
        top: '20%',
        right: '15%',
        width: '350px',
        height: '350px',
        background: 'radial-gradient(circle, var(--secondary-glow) 0%, transparent 60%)',
        zIndex: 1,
        pointerEvents: 'none',
        animation: 'pulse-glow 8s ease-in-out infinite'
      }} />

      <div className="container hero-grid" data-aos="fade-up" style={{
        position: 'relative',
        zIndex: 2,
        display: 'grid',
        gridTemplateColumns: '1.2fr 1fr',
        gap: '4rem',
        alignItems: 'center'
      }}>
        
        {/* Main Content Column */}
        <div className="hero-left-column">
          <div className="hero-badge-wrapper">
            <span className="badge badge-primary hero-badge" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.82rem', padding: '0.45rem 1.1rem', borderRadius: '30px', whiteSpace: 'nowrap' }}>
              <span style={{
                width: '8px',
                height: '8px',
                borderRadius: '50%',
                backgroundColor: 'var(--primary)',
                boxShadow: '0 0 8px var(--primary)',
                animation: 'pulse-glow 2s infinite'
              }} />
              <Code size={14} /> Ultimate Freelance & Project Store
            </span>
          </div>

          <h1 className="hero-title" style={{
            fontSize: '3rem',
            lineHeight: 1.15,
            fontFamily: 'var(--font-title)',
            fontWeight: 800,
            textAlign: 'left'
          }}>
            We Turn Ideas Into <br className="hero-title-br" />
            <span className="text-gradient">Stunning Realities</span>
          </h1>

          <div className="hero-typewriter">
            <span>Expert Creators for&nbsp;</span>
            <span className="text-gradient-cyan" style={{ fontWeight: 700 }}>
              {words[index].substring(0, subIndex)}
            </span>
            <span style={{
              color: 'var(--primary)',
              opacity: blink ? 1 : 0,
              marginLeft: '2px',
              fontWeight: 800
            }}>|</span>
          </div>

          {/* Mobile-only 3D visual insertion */}
          <div className="hero-3d-mobile-wrapper">
            <Hero3D />
          </div>

          <p className="hero-description" style={{
            color: 'var(--text-secondary)',
            fontSize: '1rem',
            textAlign: 'left',
            maxWidth: '650px',
            lineHeight: '1.7'
          }}>
            Elevate your digital presence and ace your projects with our premium solutions. From high-performance web applications and result-driven marketing to fully documented academic projects, we deliver excellence from start to finish.
          </p>

          {/* Buttons placed side-by-side in one line */}
          <div className="hero-buttons">
            <button 
              onClick={() => handleCTA('projects')}
              className="btn btn-primary hero-btn-primary"
            >
              Browse Project Store <ArrowRight size={16} />
            </button>
            <button 
              onClick={() => handleCTA('contact')}
              className="btn btn-secondary hero-btn-secondary"
            >
              Request Custom Work
            </button>
          </div>

          {/* App Quick Stats Chips */}
          <div className="hero-stats-chips">
            <div className="stat-chip">
              <Zap size={14} color="var(--primary)" />
              <span>100+ Projects</span>
            </div>
            <div className="stat-chip">
              <ShieldCheck size={14} color="var(--secondary)" />
              <span>IEEE Reports</span>
            </div>
            <div className="stat-chip">
              <Star size={14} color="#ffd700" />
              <span>4.9/5 Rating</span>
            </div>
          </div>
        </div>

        {/* Right Side 3D Canvas Container (Laptop/Desktop View) */}
        <div className="hero-3d-container" style={{ display: 'flex', justifyContent: 'center', width: '100%', alignItems: 'center' }}>
          <Hero3D />
        </div>

      </div>

      <style>{`
        .hero-left-column {
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
          align-items: flex-start;
          text-align: left;
        }
        .hero-badge-wrapper {
          display: inline-flex;
        }
        .hero-typewriter {
          font-size: 1.25rem;
          color: var(--text-secondary);
          font-weight: 500;
          text-align: left;
          min-height: 2.5rem;
          display: flex;
          align-items: center;
          flex-wrap: wrap;
        }
        .hero-buttons {
          display: flex;
          gap: 1rem;
          margin-top: 0.5rem;
          flex-wrap: nowrap;
          width: 100%;
        }
        .hero-3d-mobile-wrapper {
          display: none;
          width: 100%;
        }
        .hero-stats-chips {
          display: flex;
          gap: 0.8rem;
          margin-top: 0.8rem;
          flex-wrap: wrap;
        }
        .stat-chip {
          display: flex;
          align-items: center;
          gap: 0.4rem;
          background: rgba(255, 255, 255, 0.03);
          border: 1px solid rgba(255, 255, 255, 0.08);
          padding: 0.4rem 0.85rem;
          border-radius: 20px;
          font-size: 0.82rem;
          color: var(--text-secondary);
          backdrop-filter: blur(10px);
        }

        /* Laptop / Desktop View (min-width: 993px): 100% untouched */
        @media (min-width: 993px) {
          .hero-3d-container {
            display: flex !important;
          }
          .hero-3d-mobile-wrapper {
            display: none !important;
          }
        }

        /* Mobile & Tablet View (max-width: 992px) */
        @media (max-width: 992px) {
          .hero-grid {
            grid-template-columns: 1fr !important;
            gap: 1.5rem !important;
          }
          .hero-left-column {
            align-items: center !important;
            text-align: center !important;
            width: 100%;
          }
          .hero-badge-wrapper {
            display: flex !important;
            justify-content: center !important;
            width: 100% !important;
            margin: 0 auto !important;
          }
          .hero-title {
            text-align: center !important;
            font-size: clamp(2.1rem, 6.5vw, 2.7rem) !important;
          }
          .hero-description,
          .hero-typewriter {
            text-align: center !important;
            justify-content: center !important;
          }
          .hero-typewriter {
            font-size: 1.1rem !important;
            min-height: 2.2rem;
          }
          .hero-3d-container {
            display: none !important;
          }
          .hero-3d-mobile-wrapper {
            display: flex !important;
            justify-content: center;
            align-items: center;
            margin: 0.2rem 0;
          }
          .hero-buttons {
            display: flex !important;
            flex-direction: row !important;
            flex-wrap: nowrap !important;
            justify-content: center !important;
            align-items: center !important;
            gap: 0.6rem !important;
            width: 100% !important;
          }
          .hero-buttons .btn {
            flex: 1 1 0px !important;
            width: auto !important;
            max-width: 50% !important;
            padding: 0.75rem 0.4rem !important;
            font-size: clamp(0.72rem, 3vw, 0.88rem) !important;
            white-space: nowrap !important;
            justify-content: center !important;
            text-align: center !important;
          }
          .hero-stats-chips {
            justify-content: center !important;
            margin-top: 0.4rem;
          }
        }

        @media (max-width: 576px) {
          #hero {
            padding: 2.2rem 0 2rem 0 !important;
          }
          .hero-left-column {
            gap: 1.1rem !important;
          }
          .hero-title-br {
            display: none;
          }
          .hero-title {
            font-size: 2.1rem !important;
            line-height: 1.25 !important;
          }
          .hero-description {
            font-size: 0.92rem !important;
            line-height: 1.6 !important;
          }
          .stat-chip {
            font-size: 0.78rem;
            padding: 0.35rem 0.7rem;
          }
        }
      `}</style>
    </section>
  );
}
