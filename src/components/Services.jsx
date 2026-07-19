import React from 'react';
import { servicesData } from '../data/projects';
import { GraduationCap, Code2, TrendingUp, Camera, ArrowUpRight } from 'lucide-react';

const iconMap = {
  GraduationCap: GraduationCap,
  Code2: Code2,
  TrendingUp: TrendingUp,
  Camera: Camera
};

export default function Services() {
  const scrollToContact = () => {
    const el = document.getElementById('contact');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="services" style={{ position: 'relative' }}>
      <div className="container" data-aos="fade-up">
        
        {/* Section title */}
        <div className="section-title">
          <span className="badge badge-secondary" style={{ marginBottom: '1rem' }}>Our Expertise</span>
          <h2>Professional Solutions We Provide</h2>
          <p>Whether you need high-scoring student projects or search-optimized website construction, we deliver customized digital solutions.</p>
        </div>

        {/* Services Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: '2rem',
          marginTop: '3rem'
        }}>
          {servicesData.map((service) => {
            const IconComponent = iconMap[service.iconName];
            return (
              <div 
                key={service.id} 
                className="glass-card"
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  height: '100%',
                  padding: '2.2rem'
                }}
              >
                <div>
                  {/* Badge & Icon */}
                  <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    marginBottom: '1.5rem'
                  }}>
                    <div style={{
                      background: 'rgba(255, 255, 255, 0.03)',
                      border: '1px solid var(--border-color)',
                      padding: '0.8rem',
                      borderRadius: '12px',
                      color: 'var(--primary)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center'
                    }}>
                      {IconComponent && <IconComponent size={24} />}
                    </div>
                    <span className="badge badge-primary">{service.badge}</span>
                  </div>

                  {/* Title */}
                  <h3 style={{
                    fontSize: '1.4rem',
                    fontWeight: 700,
                    marginBottom: '1rem',
                    fontFamily: 'var(--font-title)'
                  }}>
                    {service.title}
                  </h3>

                  {/* Description */}
                  <p style={{
                    color: 'var(--text-secondary)',
                    fontSize: '0.95rem',
                    lineHeight: '1.6',
                    marginBottom: '1.5rem'
                  }}>
                    {service.description}
                  </p>
                </div>

                {/* Details List */}
                <div>
                  <ul style={{
                    listStyle: 'none',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '0.5rem',
                    marginBottom: '2rem',
                    borderTop: '1px solid rgba(255, 255, 255, 0.05)',
                    paddingTop: '1.2rem'
                  }}>
                    {service.details.map((detail, idx) => (
                      <li key={idx} style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.5rem',
                        fontSize: '0.88rem',
                        color: 'var(--text-primary)'
                      }}>
                        <span style={{
                          width: '6px',
                          height: '6px',
                          borderRadius: '50%',
                          backgroundColor: 'var(--secondary)'
                        }} />
                        {detail}
                      </li>
                    ))}
                  </ul>

                  {/* CTA link inside card */}
                  <button
                    onClick={scrollToContact}
                    style={{
                      background: 'transparent',
                      border: 'none',
                      color: 'var(--primary)',
                      fontSize: '0.9rem',
                      fontWeight: 600,
                      cursor: 'pointer',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.4rem',
                      transition: 'var(--transition-fast)'
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.gap = '0.7rem';
                      e.currentTarget.style.color = 'var(--text-primary)';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.gap = '0.4rem';
                      e.currentTarget.style.color = 'var(--primary)';
                    }}
                  >
                    Inquire details <ArrowUpRight size={16} />
                  </button>
                </div>

              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
