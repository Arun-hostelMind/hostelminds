import React from 'react';
import { Terminal, Globe, MessageSquare, Mail, Heart } from 'lucide-react';

export default function Footer() {
  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer style={{
      background: 'var(--bg-dark-accent)',
      borderTop: '1px solid var(--border-color)',
      padding: '4rem 0 2rem 0',
      position: 'relative',
      zIndex: 10
    }}>
      <div className="container" data-aos="fade-up">
        
        {/* Footer Top Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: '1.5fr 1fr 1.2fr',
          gap: '3rem',
          marginBottom: '3rem',
          textAlign: 'left'
        }} className="footer-grid">
          
          {/* Col 1: Brand Info */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '1.2rem' }}>
              <div style={{
                background: 'linear-gradient(135deg, var(--primary) 0%, var(--secondary) 100%)',
                padding: '0.4rem',
                borderRadius: '8px',
                display: 'flex',
                alignItems: 'center'
              }}>
                <Terminal size={18} color="#050515" strokeWidth={2.5} />
              </div>
              <span style={{ fontSize: '1.2rem', fontWeight: 800, fontFamily: 'var(--font-title)' }}>
                Hostel<span className="text-gradient-cyan">minds</span>
              </span>
            </div>
            
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', lineHeight: '1.6', marginBottom: '1.5rem' }}>
              We build premier custom applications, design result-oriented digital marketing blueprints, and provide end-to-end support for academic mini and main projects.
            </p>

            {/* Social icons */}
            <div style={{ display: 'flex', gap: '1rem' }}>
              <a href="https://wa.me/919207613433" target="_blank" rel="noopener noreferrer" style={socialIconStyle}>
                <MessageSquare size={16} />
              </a>
              <a href="mailto:support@hostelminds.com" style={socialIconStyle}>
                <Mail size={16} />
              </a>
              <a href="https://github.com" target="_blank" rel="noopener noreferrer" style={socialIconStyle}>
                <Globe size={16} />
              </a>
            </div>
          </div>

          {/* Col 2: Navigation Links */}
          <div>
            <h4 style={{ fontSize: '1.05rem', marginBottom: '1.2rem', borderBottom: '1px solid rgba(255,255,255,0.05)', paddingBottom: '0.5rem' }}>
              Quick Navigation
            </h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              {['Hero', 'Services', 'Projects', 'FAQs', 'Contact'].map((sec) => (
                <li key={sec}>
                  <button 
                    onClick={() => scrollToSection(sec.toLowerCase())}
                    style={{
                      background: 'transparent',
                      border: 'none',
                      color: 'var(--text-secondary)',
                      fontSize: '0.9rem',
                      cursor: 'pointer',
                      transition: 'var(--transition-fast)'
                    }}
                    onMouseEnter={(e) => e.target.style.color = 'var(--primary)'}
                    onMouseLeave={(e) => e.target.style.color = 'var(--text-secondary)'}
                  >
                    {sec === 'Hero' ? 'Home' : sec === 'Projects' ? 'Project Store' : sec}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Academic Disclaimer */}
          <div>
            <h4 style={{ fontSize: '1.05rem', marginBottom: '1.2rem', borderBottom: '1px solid rgba(255,255,255,0.05)', paddingBottom: '0.5rem' }}>
              Guidelines & Support
            </h4>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.82rem', lineHeight: '1.6', marginBottom: '1rem' }}>
              <strong>Academic Notice:</strong> All prebuilt academic projects and templates are provided strictly for research, reference, and educational purposes. We highly encourage students to customize their final versions.
            </p>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.82rem', lineHeight: '1.6' }}>
              Full documentation support, circuit setups, and environment installation calls are guaranteed for each purchase.
            </p>
          </div>

        </div>

        {/* Footer Bottom Rights */}
        <div style={{
          borderTop: '1px solid rgba(255, 255, 255, 0.05)',
          paddingTop: '2rem',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '1rem'
        }} className="footer-bottom">
          <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>
            © {new Date().getFullYear()} Hostelminds. All rights reserved. Built with precision and care.
          </p>
          <p style={{ 
            color: 'var(--text-muted)', 
            fontSize: '0.85rem',
            display: 'flex',
            alignItems: 'center',
            gap: '0.3rem' 
          }}>
            Made with <Heart size={14} color="var(--accent-pink)" fill="var(--accent-pink)" /> for Students & Businesses.
          </p>
        </div>

      </div>

      <style>{`
        @media (max-width: 768px) {
          .footer-grid {
            grid-template-columns: 1fr !important;
            gap: 2.5rem !important;
          }
          .footer-bottom {
            flex-direction: column !important;
            text-align: center;
          }
        }
      `}</style>
    </footer>
  );
}

const socialIconStyle = {
  background: 'rgba(255, 255, 255, 0.03)',
  border: '1px solid var(--border-color)',
  padding: '0.6rem',
  borderRadius: '8px',
  color: 'var(--text-secondary)',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  cursor: 'pointer',
  transition: 'var(--transition-fast)'
};
