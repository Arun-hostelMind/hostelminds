import React, { useState } from 'react';
import { faqsData } from '../data/projects';
import { ChevronDown, ChevronUp, HelpCircle } from 'lucide-react';

export default function FAQs() {
  const [activeIndex, setActiveIndex] = useState(null);

  const toggleFAQ = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section id="faqs" style={{ position: 'relative', borderTop: '1px solid rgba(255, 255, 255, 0.05)' }}>
      <div className="container" data-aos="fade-up">
        
        {/* Section title */}
        <div className="section-title">
          <span className="badge badge-primary" style={{ marginBottom: '1rem' }}>Questions</span>
          <h2>Frequently Asked Questions</h2>
          <p>Got doubts about project support, deliverables, or code setup? Find your answers here.</p>
        </div>

        {/* FAQ List */}
        <div style={{
          maxWidth: '800px',
          margin: '0 auto',
          display: 'flex',
          flexDirection: 'column',
          gap: '1rem',
          textAlign: 'left'
        }}>
          {faqsData.map((faq, idx) => {
            const isOpen = activeIndex === idx;
            return (
              <div 
                key={idx} 
                className="glass-card" 
                style={{
                  padding: '1.5rem 2rem',
                  borderRadius: '16px',
                  cursor: 'pointer',
                  border: isOpen ? '1px solid var(--border-color-hover)' : '1px solid var(--border-color)',
                  boxShadow: isOpen ? '0 8px 24px rgba(0, 242, 254, 0.06)' : 'none'
                }}
                onClick={() => toggleFAQ(idx)}
              >
                {/* FAQ Header (Question) */}
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '1rem'
                }}>
                  <h3 style={{
                    fontSize: '1.1rem',
                    fontWeight: 600,
                    fontFamily: 'var(--font-title)',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.8rem',
                    color: isOpen ? 'var(--primary)' : 'var(--text-primary)',
                    transition: 'var(--transition-fast)'
                  }}>
                    <HelpCircle size={18} style={{ flexShrink: 0 }} />
                    {faq.question}
                  </h3>
                  <div style={{
                    color: isOpen ? 'var(--primary)' : 'var(--text-muted)',
                    transition: 'var(--transition-fast)'
                  }}>
                    {isOpen ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
                  </div>
                </div>

                {/* FAQ Body (Answer) */}
                <div style={{
                  maxHeight: isOpen ? '200px' : '0',
                  opacity: isOpen ? 1 : 0,
                  overflow: 'hidden',
                  transition: 'max-height 0.4s ease, opacity 0.3s ease, margin-top 0.3s ease',
                  marginTop: isOpen ? '1rem' : '0'
                }}>
                  <p style={{
                    color: 'var(--text-secondary)',
                    fontSize: '0.95rem',
                    lineHeight: '1.6',
                    borderTop: '1px solid rgba(255,255,255,0.05)',
                    paddingTop: '1rem'
                  }}>
                    {faq.answer}
                  </p>
                </div>

              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
