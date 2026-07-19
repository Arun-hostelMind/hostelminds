import React, { useState } from 'react';
import { Send, PhoneCall, Mail, MessageSquare, MapPin, CheckCircle, Sparkles } from 'lucide-react';

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: 'academic',
    budget: '₹2k - ₹5k',
    details: ''
  });

  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const servicesLookup = {
    academic: 'Student Mini/Main Project',
    clientdev: 'Custom Software / Client Dev',
    digitalmarketing: 'Digital Marketing & SEO',
    socialmedia: 'Social Media Handling & Graphic Design'
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.details) {
      setError('Please fill in all required fields (Name, Email, and Project Details).');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  const getWhatsAppSubmitLink = () => {
    const phone = "919207613433"; // Placeholder number
    const text = encodeURIComponent(
      `Hello! I would like to request a custom quote.\n\n*Client Details:*\n- Name: ${formData.name}\n- Email: ${formData.email}\n- Phone: ${formData.phone || 'N/A'}\n- Requested Service: ${servicesLookup[formData.service]}\n- Budget Range: ${formData.budget}\n\n*Project Details:*\n${formData.details}`
    );
    return `https://wa.me/${phone}?text=${text}`;
  };

  const getEmailSubmitLink = () => {
    const email = "freelancer@example.com"; // Placeholder email
    const subject = encodeURIComponent(`Inquiry: Custom Project Quote - ${formData.name}`);
    const body = encodeURIComponent(
      `Hello Hostelminds Team,\n\nI want to request a custom quotation for my requirements:\n\nName: ${formData.name}\nEmail: ${formData.email}\nPhone: ${formData.phone || 'N/A'}\nService Required: ${servicesLookup[formData.service]}\nEstimated Budget: ${formData.budget}\n\nProject Details:\n${formData.details}\n\nBest regards.`
    );
    return `mailto:${email}?subject=${subject}&body=${body}`;
  };

  const resetForm = () => {
    setFormData({
      name: '',
      email: '',
      phone: '',
      service: 'academic',
      budget: '₹2k - ₹5k',
      details: ''
    });
    setSubmitted(false);
  };

  return (
    <section id="contact" style={{ position: 'relative', borderTop: '1px solid rgba(255, 255, 255, 0.05)' }}>
      {/* Glow ball */}
      <div style={{
        position: 'absolute',
        top: '10%',
        right: '-5%',
        width: '300px',
        height: '300px',
        background: 'radial-gradient(circle, var(--secondary-glow) 0%, transparent 60%)',
        zIndex: 1,
        pointerEvents: 'none'
      }} />

      <div className="container" data-aos="fade-up" style={{ position: 'relative', zIndex: 2 }}>
        
        {/* Section title */}
        <div className="section-title">
          <span className="badge badge-secondary" style={{ marginBottom: '1rem' }}>Get in Touch</span>
          <h2>Let's Build Something Great Together</h2>
          <p>Have custom requirements for an IoT project, full-stack website, digital marketing strategy, or social calendar? Share details below.</p>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1.3fr',
          gap: '3rem',
          marginTop: '2rem'
        }} className="contact-grid">
          
          {/* Left Column: Direct Info */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            <div className="glass-card" style={{ padding: '2rem', height: '100%' }}>
              <h3 style={{ fontSize: '1.4rem', marginBottom: '1.5rem' }} className="text-gradient-cyan">
                Contact Details
              </h3>
              
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.8rem' }}>
                <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', textAlign: 'left' }}>
                  <div style={{
                    color: 'var(--primary)',
                    background: 'rgba(0, 242, 254, 0.08)',
                    padding: '0.6rem',
                    borderRadius: '10px'
                  }}>
                    <PhoneCall size={20} />
                  </div>
                  <div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Call / WhatsApp</div>
                    <div style={{ fontSize: '1.05rem', fontWeight: 600 }}>+91 92076 13433</div>
                  </div>
                </div>

                <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', textAlign: 'left' }}>
                  <div style={{
                    color: 'var(--secondary)',
                    background: 'rgba(157, 78, 223, 0.08)',
                    padding: '0.6rem',
                    borderRadius: '10px'
                  }}>
                    <Mail size={20} />
                  </div>
                  <div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Email Address</div>
                    <div style={{ fontSize: '1.05rem', fontWeight: 600 }}>support@hostelminds.com</div>
                  </div>
                </div>

                <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', textAlign: 'left' }}>
                  <div style={{
                    color: 'var(--accent-pink)',
                    background: 'rgba(255, 0, 127, 0.08)',
                    padding: '0.6rem',
                    borderRadius: '10px'
                  }}>
                    <MapPin size={20} />
                  </div>
                  <div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Location</div>
                    <div style={{ fontSize: '1.05rem', fontWeight: 600 }}>Thrissur, Kerala</div>
                  </div>
                </div>
              </div>

              {/* Extra Lead Info */}
              <div style={{
                marginTop: '3rem',
                borderTop: '1px solid var(--border-color)',
                paddingTop: '1.5rem',
                textAlign: 'left'
              }}>
                <h4 style={{ fontSize: '1rem', marginBottom: '0.8rem', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                  <Sparkles size={16} color="var(--primary)" /> Seamless Process
                </h4>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', lineHeight: '1.5' }}>
                  1. Form Submission & Custom Requirements Analysis.<br />
                  2. Pricing & Delivery Timeline proposal.<br />
                  3. Development phase + Weekly status updates.<br />
                  4. Demonstration and final delivery with support.
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Form Panel */}
          <div>
            <div className="glass-card" style={{ padding: '2.5rem' }}>
              {!submitted ? (
                <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem', textAlign: 'left' }}>
                  
                  {error && (
                    <div style={{
                      backgroundColor: 'rgba(255, 0, 0, 0.1)',
                      border: '1px solid rgba(255, 0, 0, 0.2)',
                      color: '#ff8888',
                      padding: '0.8rem 1rem',
                      borderRadius: '8px',
                      fontSize: '0.9rem'
                    }}>
                      {error}
                    </div>
                  )}

                  {/* Name field */}
                  <div>
                    <label style={{ display: 'block', marginBottom: '0.4rem', fontSize: '0.88rem', fontWeight: 500 }}>
                      Full Name <span style={{ color: 'var(--accent-pink)' }}>*</span>
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      placeholder="Enter your name"
                      style={inputStyle}
                      required
                    />
                  </div>

                  {/* Email & Phone side-by-side */}
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }} className="form-row">
                    <div>
                      <label style={{ display: 'block', marginBottom: '0.4rem', fontSize: '0.88rem', fontWeight: 500 }}>
                        Email Address <span style={{ color: 'var(--accent-pink)' }}>*</span>
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        placeholder="you@example.com"
                        style={inputStyle}
                        required
                      />
                    </div>
                    <div>
                      <label style={{ display: 'block', marginBottom: '0.4rem', fontSize: '0.88rem', fontWeight: 500 }}>
                        Phone Number (WhatsApp)
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleInputChange}
                        placeholder="+91 92076-XXXXX"
                        style={inputStyle}
                      />
                    </div>
                  </div>

                  {/* Service & Budget selection */}
                  <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: '1rem' }} className="form-row">
                    <div>
                      <label style={{ display: 'block', marginBottom: '0.4rem', fontSize: '0.88rem', fontWeight: 500 }}>
                        Select Service Category
                      </label>
                      <select
                        name="service"
                        value={formData.service}
                        onChange={handleInputChange}
                        style={selectStyle}
                      >
                        <option value="academic">Academic Mini/Main Project</option>
                        <option value="clientdev">Client Custom App Dev</option>
                        <option value="digitalmarketing">Digital Marketing / SEO</option>
                        <option value="socialmedia">Social Media Handling</option>
                      </select>
                    </div>
                    <div>
                      <label style={{ display: 'block', marginBottom: '0.4rem', fontSize: '0.88rem', fontWeight: 500 }}>
                        Approximate Budget
                      </label>
                      <select
                        name="budget"
                        value={formData.budget}
                        onChange={handleInputChange}
                        style={selectStyle}
                      >
                        <option value="₹2k - ₹5k">₹2k - ₹5k (Mini Project)</option>
                        <option value="₹5k - ₹15k">₹5k - ₹15k (Main / Medium)</option>
                        <option value="₹15k - ₹30k">₹15k - ₹30k (Large Projects)</option>
                        <option value="₹30k+">₹30k+ (Client Apps / Marketing)</option>
                      </select>
                    </div>
                  </div>

                  {/* Details / Brief */}
                  <div>
                    <label style={{ display: 'block', marginBottom: '0.4rem', fontSize: '0.88rem', fontWeight: 500 }}>
                      Project Requirements / Brief <span style={{ color: 'var(--accent-pink)' }}>*</span>
                    </label>
                    <textarea
                      name="details"
                      rows="4"
                      value={formData.details}
                      onChange={handleInputChange}
                      placeholder="Briefly describe your project requirements, technology preferences, deadlines, etc."
                      style={textareaStyle}
                      required
                    ></textarea>
                  </div>

                  {/* Submit button */}
                  <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '0.5rem' }}>
                    <Send size={16} /> Submit Requirement Brief
                  </button>

                </form>
              ) : (
                /* Success Screen */
                <div style={{ textAlign: 'center', padding: '1rem 0' }}>
                  <div style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    background: 'rgba(0, 242, 254, 0.1)',
                    color: 'var(--primary)',
                    padding: '1rem',
                    borderRadius: '50%',
                    marginBottom: '1.5rem'
                  }}>
                    <CheckCircle size={40} />
                  </div>
                  
                  <h3 style={{ fontSize: '1.6rem', marginBottom: '0.8rem' }}>Form Validated Successfully!</h3>
                  <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', marginBottom: '2rem', lineHeight: '1.6' }}>
                    Thank you, <strong>{formData.name}</strong>. Your custom inquiry details are formatted. 
                    Choose a route below to instantly send this brief to our developers.
                  </p>

                  <div style={{
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '1rem'
                  }}>
                    <a
                      href={getWhatsAppSubmitLink()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-primary"
                      style={{ textDecoration: 'none', justifyContent: 'center' }}
                    >
                      <MessageSquare size={16} /> Send via WhatsApp (Fastest)
                    </a>
                    
                    <a
                      href={getEmailSubmitLink()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-secondary"
                      style={{ textDecoration: 'none', justifyContent: 'center' }}
                    >
                      <Mail size={16} /> Send via Direct Email
                    </a>

                    <button 
                      onClick={resetForm}
                      style={{
                        background: 'transparent',
                        border: 'none',
                        color: 'var(--text-muted)',
                        fontSize: '0.85rem',
                        cursor: 'pointer',
                        textDecoration: 'underline',
                        marginTop: '1rem'
                      }}
                    >
                      Modify Form Details
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>

        </div>

      </div>

      <style>{`
        @media (max-width: 992px) {
          .contact-grid {
            grid-template-columns: 1fr !important;
            gap: 2rem !important;
          }
        }
        @media (max-width: 576px) {
          .form-row {
            grid-template-columns: 1fr !important;
            gap: 1.2rem !important;
          }
        }
      `}</style>
    </section>
  );
}

// Inline input styles
const inputStyle = {
  width: '100%',
  padding: '0.75rem 1rem',
  borderRadius: '10px',
  background: 'rgba(5, 5, 20, 0.6)',
  border: '1px solid var(--border-color)',
  color: '#fff',
  fontSize: '0.9rem',
  outline: 'none',
  transition: 'var(--transition-fast)'
};

const selectStyle = {
  ...inputStyle,
  cursor: 'pointer',
  appearance: 'none',
  backgroundImage: `url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='24' height='24' viewBox='0 0 24 24' fill='none' stroke='white' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'><polyline points='6 9 12 15 18 9'></polyline></svg>")`,
  backgroundRepeat: 'no-repeat',
  backgroundPosition: 'right 1rem center',
  backgroundSize: '1.2em'
};

const textareaStyle = {
  ...inputStyle,
  resize: 'vertical',
  fontFamily: 'inherit'
};
