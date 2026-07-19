import React, { useState } from 'react';
import { projectsData } from '../data/projects';
import { Search, ShoppingBag, ExternalLink, X, MessageSquare, Terminal, BadgeHelp, CheckCircle2 } from 'lucide-react';

export default function ProjectStore() {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeProjectModal, setActiveProjectModal] = useState(null);

  // Filter logic
  const filteredProjects = projectsData.filter((project) => {
    const matchesCategory = selectedCategory === 'all' || project.category === selectedCategory;
    const matchesSearch = project.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          project.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          project.techStack.some(tech => tech.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  const generateWhatsAppLink = (project) => {
    const phoneNumber = "919207613433"; // Placeholder: user can modify this number easily
    const text = encodeURIComponent(
      `Hello! I am interested in purchasing/inquiring about the project:\n\n*${project.title}*\nType: ${project.type}\nPrice: ${project.price}\n\nPlease share details regarding the setup and delivery process.`
    );
    return `https://wa.me/${phoneNumber}?text=${text}`;
  };

  const categories = [
    { id: 'all', label: 'All Projects' },
    { id: 'webdev', label: 'Web Dev' },
    { id: 'python-ai', label: 'Python & AI/ML' },
    { id: 'iot-android', label: 'IoT & Android' }
  ];

  return (
    <section id="projects" style={{ position: 'relative', borderTop: '1px solid rgba(255, 255, 255, 0.05)' }}>
      {/* Background glow bubble */}
      <div style={{
        position: 'absolute',
        bottom: '10%',
        left: '-5%',
        width: '300px',
        height: '300px',
        background: 'radial-gradient(circle, var(--primary-glow) 0%, transparent 60%)',
        zIndex: 1,
        pointerEvents: 'none'
      }} />

      <div className="container" data-aos="fade-up" style={{ position: 'relative', zIndex: 2 }}>
        
        {/* Section title */}
        <div className="section-title">
          <span className="badge badge-primary" style={{ marginBottom: '1rem' }}>Project Catalog</span>
          <h2>Ready-Made Academic & Client Projects</h2>
          <p>Explore our prebuilt projects. Complete with source code, report documents, database design, and installation support.</p>
        </div>

        {/* Filter and Search Bar controls */}
        <div style={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '1.5rem',
          marginBottom: '3rem',
          background: 'rgba(255, 255, 255, 0.02)',
          border: '1px solid var(--border-color)',
          borderRadius: '16px',
          padding: '1.2rem 2rem'
        }} className="controls-panel">
          
          {/* Tabs */}
          <div style={{
            display: 'flex',
            gap: '0.5rem',
            overflowX: 'auto',
            paddingBottom: '0.2rem'
          }} className="tabs-container">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                style={{
                  padding: '0.6rem 1.2rem',
                  borderRadius: '10px',
                  fontSize: '0.9rem',
                  fontWeight: 600,
                  cursor: 'pointer',
                  border: '1px solid transparent',
                  transition: 'var(--transition-fast)',
                  whiteSpace: 'nowrap',
                  background: selectedCategory === cat.id ? 'var(--primary)' : 'rgba(255,255,255,0.03)',
                  color: selectedCategory === cat.id ? 'var(--bg-dark)' : 'var(--text-secondary)'
                }}
                onMouseEnter={(e) => {
                  if (selectedCategory !== cat.id) {
                    e.target.style.background = 'rgba(255,255,255,0.08)';
                    e.target.style.color = '#fff';
                  }
                }}
                onMouseLeave={(e) => {
                  if (selectedCategory !== cat.id) {
                    e.target.style.background = 'rgba(255,255,255,0.03)';
                    e.target.style.color = 'var(--text-secondary)';
                  }
                }}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Search Box */}
          <div style={{
            position: 'relative',
            width: '100%',
            maxWidth: '320px'
          }} className="search-container">
            <Search size={18} style={{
              position: 'absolute',
              left: '1rem',
              top: '50%',
              transform: 'translateY(-50%)',
              color: 'var(--text-muted)'
            }} />
            <input
              type="text"
              placeholder="Search tech stack, keyword..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              style={{
                width: '100%',
                padding: '0.7rem 1rem 0.7rem 2.8rem',
                borderRadius: '10px',
                background: 'rgba(5, 5, 20, 0.6)',
                border: '1px solid var(--border-color)',
                color: '#fff',
                fontSize: '0.9rem',
                outline: 'none',
                transition: 'var(--transition-fast)'
              }}
              onFocus={(e) => e.target.style.borderColor = 'var(--primary)'}
              onBlur={(e) => e.target.style.borderColor = 'var(--border-color)'}
            />
          </div>
        </div>

        {/* Projects Grid Display */}
        {filteredProjects.length > 0 ? (
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))',
            gap: '2rem'
          }}>
            {filteredProjects.map((project) => (
              <div 
                key={project.id} 
                className="glass-card" 
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  height: '100%',
                  padding: '2rem'
                }}
              >
                <div>
                  {/* Card Header Type & Price */}
                  <div style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    marginBottom: '1rem'
                  }}>
                    <span className="badge badge-secondary">{project.type}</span>
                    <span style={{
                      fontFamily: 'var(--font-title)',
                      fontSize: '1.25rem',
                      fontWeight: 800,
                      color: 'var(--primary)'
                    }}>{project.price}</span>
                  </div>

                  {/* Title */}
                  <h3 style={{
                    fontSize: '1.25rem',
                    marginBottom: '0.8rem',
                    lineHeight: '1.3'
                  }}>
                    {project.title}
                  </h3>

                  {/* Description snippet */}
                  <p style={{
                    fontSize: '0.9rem',
                    color: 'var(--text-secondary)',
                    lineHeight: '1.6',
                    marginBottom: '1.5rem'
                  }}>
                    {project.description.slice(0, 120)}...
                  </p>

                  {/* Tech stack labels */}
                  <div style={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    gap: '0.4rem',
                    marginBottom: '2rem'
                  }}>
                    {project.techStack.map((tech, idx) => (
                      <span 
                        key={idx} 
                        style={{
                          fontSize: '0.75rem',
                          background: 'rgba(255, 255, 255, 0.03)',
                          border: '1px solid rgba(255, 255, 255, 0.05)',
                          padding: '0.2rem 0.5rem',
                          borderRadius: '6px',
                          color: '#fff'
                        }}
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Card Action Buttons */}
                <div style={{
                  display: 'flex',
                  gap: '1rem',
                  borderTop: '1px solid rgba(255,255,255,0.05)',
                  paddingTop: '1.2rem'
                }}>
                  <button 
                    onClick={() => setActiveProjectModal(project)}
                    className="btn btn-secondary" 
                    style={{ flex: 1, padding: '0.6rem 0', fontSize: '0.88rem' }}
                  >
                    View Details
                  </button>
                  <a 
                    href={generateWhatsAppLink(project)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-primary" 
                    style={{ 
                      flex: 1, 
                      padding: '0.6rem 0', 
                      fontSize: '0.88rem',
                      display: 'inline-flex',
                      textDecoration: 'none'
                    }}
                  >
                    <ShoppingBag size={14} /> Buy Now
                  </a>
                </div>

              </div>
            ))}
          </div>
        ) : (
          <div style={{
            textAlign: 'center',
            padding: '4rem 2rem',
            background: 'var(--bg-card)',
            border: '1px solid var(--border-color)',
            borderRadius: '20px'
          }}>
            <BadgeHelp size={40} style={{ color: 'var(--text-muted)', marginBottom: '1rem' }} />
            <h3 style={{ fontSize: '1.4rem', marginBottom: '0.5rem' }}>No projects found</h3>
            <p style={{ color: 'var(--text-secondary)' }}>Try adjusting your search filters or typing another keyword.</p>
          </div>
        )}

      </div>

      {/* Dynamic Project Details Modal (Glassmorphism Overlay) */}
      {activeProjectModal && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          backgroundColor: 'rgba(3, 3, 15, 0.75)',
          backdropFilter: 'blur(10px)',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          zIndex: 9999,
          padding: '1.5rem'
        }}>
          <div className="glass-card" style={{
            maxWidth: '650px',
            width: '100%',
            position: 'relative',
            maxHeight: '90vh',
            overflowY: 'auto',
            boxShadow: '0 20px 50px rgba(0, 242, 254, 0.25)',
            border: '1px solid rgba(0, 242, 254, 0.25)'
          }}>
            {/* Close Button */}
            <button 
              onClick={() => setActiveProjectModal(null)}
              style={{
                position: 'absolute',
                top: '1.2rem',
                right: '1.2rem',
                background: 'rgba(255,255,255,0.05)',
                border: 'none',
                borderRadius: '50%',
                color: '#fff',
                padding: '0.4rem',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}
            >
              <X size={20} />
            </button>

            {/* Modal Header */}
            <span className="badge badge-secondary" style={{ marginBottom: '0.8rem' }}>{activeProjectModal.type}</span>
            <h2 style={{ fontSize: '1.8rem', lineHeight: '1.2', marginBottom: '1rem', paddingRight: '2rem' }}>
              {activeProjectModal.title}
            </h2>

            {/* Price Banner */}
            <div style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              background: 'rgba(0, 242, 254, 0.05)',
              border: '1px solid rgba(0, 242, 254, 0.1)',
              padding: '1rem 1.5rem',
              borderRadius: '12px',
              marginBottom: '1.5rem'
            }}>
              <div>
                <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', textTransform: 'uppercase' }}>Price Estimation</span>
                <div style={{ fontSize: '1.6rem', fontWeight: 800, color: 'var(--primary)' }}>{activeProjectModal.price}</div>
              </div>
              <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', textAlign: 'right' }}>
                Includes source code,<br />report template & guide
              </span>
            </div>

            {/* Content Details */}
            <div style={{ marginBottom: '1.5rem' }}>
              <h4 style={{ fontSize: '1.05rem', marginBottom: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                <Terminal size={16} className="text-gradient-cyan" /> Project Overview
              </h4>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem', lineHeight: '1.6' }}>
                {activeProjectModal.description}
              </p>
            </div>

            {/* Tech Stack */}
            <div style={{ marginBottom: '1.5rem' }}>
              <h4 style={{ fontSize: '1.05rem', marginBottom: '0.6rem' }}>Technologies Used</h4>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                {activeProjectModal.techStack.map((tech, idx) => (
                  <span 
                    key={idx} 
                    style={{
                      fontSize: '0.8rem',
                      background: 'rgba(157, 78, 223, 0.1)',
                      border: '1px solid rgba(157, 78, 223, 0.2)',
                      padding: '0.3rem 0.6rem',
                      borderRadius: '8px',
                      color: '#fff'
                    }}
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* What you get */}
            <div style={{ marginBottom: '2rem' }}>
              <h4 style={{ fontSize: '1.05rem', marginBottom: '0.8rem' }}>What is Included:</h4>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                {activeProjectModal.features.map((feat, idx) => (
                  <li key={idx} style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.6rem',
                    fontSize: '0.9rem',
                    color: 'var(--text-secondary)'
                  }}>
                    <CheckCircle2 size={16} color="var(--primary)" />
                    {feat}
                  </li>
                ))}
              </ul>
            </div>

            {/* Modal Actions */}
            <div style={{
              display: 'flex',
              gap: '1rem',
              borderTop: '1px solid var(--border-color)',
              paddingTop: '1.5rem'
            }}>
              <button 
                onClick={() => {
                  alert("Live preview runs on our local development framework. Full hosting configurations are in the package delivery documentation.");
                }}
                className="btn btn-secondary" 
                style={{ flex: 1, display: 'inline-flex', gap: '0.4rem', justifyContent: 'center' }}
              >
                <ExternalLink size={16} /> Live Demo
              </button>
              <a 
                href={generateWhatsAppLink(activeProjectModal)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary" 
                style={{ 
                  flex: 1.3, 
                  display: 'inline-flex', 
                  gap: '0.5rem', 
                  justifyContent: 'center',
                  textDecoration: 'none'
                }}
              >
                <MessageSquare size={16} /> Order / Inquire (WhatsApp)
              </a>
            </div>

          </div>
        </div>
      )}

      <style>{`
        @media (max-width: 576px) {
          .controls-panel {
            padding: 1rem !important;
          }
          .tabs-container {
            width: 100%;
          }
          .search-container {
            max-width: 100% !important;
          }
        }
      `}</style>
    </section>
  );
}
