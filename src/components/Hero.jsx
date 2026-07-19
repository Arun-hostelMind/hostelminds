import React, { useState, useEffect } from 'react';
import { ArrowRight, Code, GraduationCap, CheckCircle, ShieldAlert } from 'lucide-react';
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
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="hero" style={{
      minHeight: '85vh',
      display: 'flex',
      alignItems: 'center',
      padding: '4rem 0',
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
        
        {/* Left Side text */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          <div style={{ display: 'inline-flex', alignSelf: 'flex-start' }}>
            <span className="badge badge-primary" style={{ display: 'flex', gap: '0.4rem', fontSize: '0.8rem', padding: '0.4rem 1rem' }}>
              <Code size={14} /> Ultimate Freelance & Project Store
            </span>
          </div>

          <h1 style={{
            fontSize: '3rem',
            lineHeight: 1.15,
            fontFamily: 'var(--font-title)',
            fontWeight: 800,
            textAlign: 'left'
          }}>
            We Turn Ideas Into <br />
            <span className="text-gradient">Stunning Realities</span>
          </h1>

          <div style={{
            fontSize: '1.25rem',
            color: 'var(--text-secondary)',
            fontWeight: 500,
            textAlign: 'left',
            minHeight: '2.5rem',
            display: 'flex',
            alignItems: 'center'
          }}>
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

          <p style={{
            color: 'var(--text-secondary)',
            fontSize: '1rem',
            textAlign: 'left',
            maxWidth: '650px',
            lineHeight: '1.7'
          }}>
            Elevate your digital presence and ace your projects with our premium solutions. From high-performance web applications and result-driven marketing to fully documented academic projects, we deliver excellence from start to finish.
          </p>

          <div style={{
            display: 'flex',
            gap: '1.2rem',
            marginTop: '1rem',
            flexWrap: 'wrap'
          }}>
            <button 
              onClick={() => handleCTA('projects')}
              className="btn btn-primary"
            >
              Browse Project Store <ArrowRight size={18} />
            </button>
            <button 
              onClick={() => handleCTA('contact')}
              className="btn btn-secondary"
            >
              Request Custom Work
            </button>
          </div>
        </div>

        {/* Right Side Glass Card Display */}
        <div style={{ display: 'flex', justifyContent: 'center', width: '100%', alignItems: 'center' }}>
          <Hero3D />
        </div>

      </div>

      <style>{`
        @media (max-width: 992px) {
          .hero-grid {
            grid-template-columns: 1fr !important;
            text-align: center;
            gap: 3rem !important;
          }
          .hero-grid h1 {
            text-align: center !important;
            font-size: 2.8rem !important;
          }
          .hero-grid p {
            margin: 0 auto !important;
            text-align: center !important;
          }
          .hero-grid div {
            align-items: center !important;
            text-align: center !important;
          }
          .hero-grid span {
            align-self: center !important;
          }
        }
      `}</style>
    </section>
  );
}
