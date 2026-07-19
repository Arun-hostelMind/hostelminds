import React, { useState, useEffect } from 'react';
import { Menu, X, Terminal, ArrowRight, Layers, FolderGit2, HelpCircle, MessageSquare, Sparkles } from 'lucide-react';

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Lock body scroll when mobile menu is open for a native app feel
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  const toggleMenu = () => setIsOpen(!isOpen);

  const scrollToSection = (id) => {
    setIsOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const yOffset = -80;
      const y = element.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  const navItems = [
    { name: 'Services', id: 'services', icon: Layers, badge: 'Popular' },
    { name: 'Project Store', id: 'projects', icon: FolderGit2, badge: 'IEEE / CS' },
    { name: 'FAQs', id: 'faqs', icon: HelpCircle, badge: 'Help' },
  ];

  return (
    <header style={{
      position: 'sticky',
      top: 0,
      left: 0,
      width: '100%',
      zIndex: 1000,
      transition: 'all 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
      background: scrolled ? 'rgba(5, 5, 21, 0.88)' : 'rgba(5, 5, 21, 0.4)',
      backdropFilter: 'blur(16px)',
      WebkitBackdropFilter: 'blur(16px)',
      borderBottom: scrolled ? '1px solid var(--border-color)' : '1px solid rgba(255, 255, 255, 0.05)',
      padding: scrolled ? '0.8rem 0' : '1.2rem 0'
    }}>
      <div className="container" style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        width: '100%'
      }}>
        {/* Brand Logo */}
        <div 
          onClick={() => scrollToSection('hero')}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.65rem',
            cursor: 'pointer',
            userSelect: 'none'
          }}
        >
          <div style={{
            background: 'linear-gradient(135deg, var(--primary) 0%, var(--secondary) 100%)',
            padding: '0.5rem',
            borderRadius: '12px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 0 15px rgba(0, 242, 254, 0.4)',
            transition: 'transform 0.2s ease'
          }}>
            <Terminal size={22} color="#050515" strokeWidth={2.5} />
          </div>
          <span style={{
            fontSize: '1.45rem',
            fontWeight: 800,
            letterSpacing: '-0.03em',
            fontFamily: 'var(--font-title)'
          }}>
            Hostel<span className="text-gradient-cyan">minds</span>
          </span>
        </div>

        {/* Desktop Navigation (Laptop View - Unchanged & Clean) */}
        <nav className="desktop-only">
          <ul style={{
            listStyle: 'none',
            display: 'flex',
            gap: '2rem'
          }}>
            {navItems.map((item) => (
              <li key={item.name}>
                <button
                  onClick={() => scrollToSection(item.id)}
                  style={{
                    background: 'transparent',
                    border: 'none',
                    color: 'var(--text-secondary)',
                    fontSize: '0.95rem',
                    fontWeight: 500,
                    cursor: 'pointer',
                    transition: 'var(--transition-fast)',
                    padding: '0.3rem 0',
                    position: 'relative'
                  }}
                  onMouseEnter={(e) => {
                    e.target.style.color = 'var(--primary)';
                  }}
                  onMouseLeave={(e) => {
                    e.target.style.color = 'var(--text-secondary)';
                  }}
                >
                  {item.name}
                </button>
              </li>
            ))}
          </ul>
          
          <button 
            onClick={() => scrollToSection('contact')}
            className="btn btn-primary"
            style={{ padding: '0.6rem 1.4rem', fontSize: '0.9rem' }}
          >
            Get a Quote <ArrowRight size={16} />
          </button>
        </nav>

        {/* Mobile Hamburger Toggle Button (Sleek App Bar Button) */}
        <button
          onClick={toggleMenu}
          aria-label="Toggle navigation menu"
          style={{
            background: isOpen ? 'rgba(0, 242, 254, 0.15)' : 'rgba(255, 255, 255, 0.05)',
            border: isOpen ? '1px solid rgba(0, 242, 254, 0.4)' : '1px solid var(--border-color)',
            color: isOpen ? 'var(--primary)' : 'var(--text-primary)',
            cursor: 'pointer',
            padding: '0.55rem',
            borderRadius: '12px',
            alignItems: 'center',
            justifyContent: 'center',
            transition: 'all 0.25s ease'
          }}
          className="mobile-only-toggle"
        >
          {isOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile Drawer menu (App-like full overlay drawer) */}
      {isOpen && (
        <>
          {/* Backdrop overlay */}
          <div 
            onClick={() => setIsOpen(false)}
            style={{
              position: 'fixed',
              top: 0,
              left: 0,
              width: '100vw',
              height: '100vh',
              background: 'rgba(0, 0, 0, 0.65)',
              backdropFilter: 'blur(8px)',
              WebkitBackdropFilter: 'blur(8px)',
              zIndex: 998,
              animation: 'fadeIn 0.25s ease forwards'
            }}
          />

          <div 
            className="mobile-app-drawer"
            style={{
              position: 'fixed',
              top: '68px',
              left: '50%',
              transform: 'translateX(-50%)',
              width: 'calc(100% - 2rem)',
              maxWidth: '480px',
              background: 'rgba(10, 10, 30, 0.96)',
              backdropFilter: 'blur(25px)',
              WebkitBackdropFilter: 'blur(25px)',
              border: '1px solid rgba(0, 242, 254, 0.25)',
              borderRadius: '24px',
              padding: '1.75rem 1.5rem',
              display: 'flex',
              flexDirection: 'column',
              gap: '1.5rem',
              zIndex: 999,
              boxShadow: '0 20px 50px rgba(0, 0, 0, 0.8), 0 0 30px rgba(0, 242, 254, 0.15)',
              animation: 'slideDownMobile 0.3s cubic-bezier(0.16, 1, 0.3, 1) forwards'
            }}
          >
            {/* Drawer Header Badge */}
            <div style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              paddingBottom: '0.8rem',
              borderBottom: '1px solid rgba(255, 255, 255, 0.08)'
            }}>
              <span style={{
                fontSize: '0.8rem',
                textTransform: 'uppercase',
                letterSpacing: '0.08em',
                color: 'var(--text-muted)',
                fontWeight: 600,
                display: 'flex',
                alignItems: 'center',
                gap: '0.4rem'
              }}>
                <Sparkles size={14} color="var(--primary)" /> App Navigation
              </span>
              <span className="badge badge-primary" style={{ fontSize: '0.7rem' }}>
                Online & Ready
              </span>
            </div>

            {/* Mobile Nav Links list */}
            <ul style={{
              listStyle: 'none',
              display: 'flex',
              flexDirection: 'column',
              gap: '0.75rem'
            }}>
              {navItems.map((item) => {
                const ItemIcon = item.icon;
                return (
                  <li key={item.name}>
                    <button
                      onClick={() => scrollToSection(item.id)}
                      style={{
                        background: 'rgba(255, 255, 255, 0.03)',
                        border: '1px solid rgba(255, 255, 255, 0.06)',
                        borderRadius: '14px',
                        color: 'var(--text-primary)',
                        fontSize: '1rem',
                        fontWeight: 600,
                        width: '100%',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        cursor: 'pointer',
                        padding: '0.85rem 1rem',
                        transition: 'all 0.2s ease',
                        textAlign: 'left'
                      }}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                        <div style={{
                          background: 'rgba(0, 242, 254, 0.1)',
                          color: 'var(--primary)',
                          padding: '0.45rem',
                          borderRadius: '10px',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center'
                        }}>
                          <ItemIcon size={18} />
                        </div>
                        <span>{item.name}</span>
                      </div>
                      <span style={{
                        fontSize: '0.75rem',
                        color: 'var(--text-muted)',
                        background: 'rgba(255, 255, 255, 0.05)',
                        padding: '0.2rem 0.6rem',
                        borderRadius: '20px'
                      }}>
                        {item.badge}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>

            {/* Action buttons inside drawer */}
            <div style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '0.75rem',
              paddingTop: '0.5rem'
            }}>
              <button
                onClick={() => scrollToSection('contact')}
                className="btn btn-primary"
                style={{ width: '100%', padding: '0.85rem', fontSize: '0.95rem' }}
              >
                Get a Quote <ArrowRight size={18} />
              </button>
              <button
                onClick={() => scrollToSection('contact')}
                className="btn btn-secondary"
                style={{ width: '100%', padding: '0.75rem', fontSize: '0.9rem', justifyContent: 'center' }}
              >
                <MessageSquare size={16} /> Contact Support
              </button>
            </div>
          </div>
        </>
      )}

      {/* CSS overrides for responsive header */}
      <style>{`
        .desktop-only {
          display: flex !important;
          align-items: center;
          gap: 2rem;
        }
        .mobile-only-toggle {
          display: none !important;
        }
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes slideDownMobile {
          from { opacity: 0; transform: translate(-50%, -15px); }
          to { opacity: 1; transform: translate(-50%, 0); }
        }
        @media (max-width: 992px) {
          .desktop-only {
            display: none !important;
          }
          .mobile-only-toggle {
            display: flex !important;
          }
        }
      `}</style>
    </header>
  );
}
