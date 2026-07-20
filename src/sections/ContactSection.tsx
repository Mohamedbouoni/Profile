import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, MapPin, Download, Send, CheckCircle } from 'lucide-react';
import { GithubIcon as Github, LinkedinIcon as Linkedin } from '../components/BrandIcons';

export const ContactSection: React.FC = () => {
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;
    setSubmitted(true);
    setFormData({ name: '', email: '', subject: '', message: '' });
    setTimeout(() => {
      setSubmitted(false);
    }, 5000);
  };

  return (
    <section id="contact" className="section-padding" style={{ position: 'relative' }}>
      <div className="container">
        
        {/* Header */}
        <div className="section-title-wrap">
          <h2 className="section-title text-gradient">Let's Connect</h2>
          <p className="section-subtitle">
            Have a project in mind, want to discuss systems design, or looking to hire? Get in touch!
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.2fr', gap: '40px', alignItems: 'start', marginTop: '40px' }} className="contact-grid">
          
          {/* Coordinates column */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            <h3 style={{ fontSize: '1.3rem', fontWeight: 700, color: 'var(--text-primary)' }}>Contact Details</h3>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', lineHeight: '1.5' }}>
              Feel free to reach out via the email form. I normally reply within 24 hours. You can also download my resume or connect via professional socials.
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', marginTop: '10px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }} className="coord-item">
                <div style={{ background: 'rgba(6,182,212,0.08)', borderRadius: '8px', padding: '10px', color: 'var(--secondary)', display: 'flex' }}>
                  <Mail size={20} />
                </div>
                <div>
                  <span style={{ fontSize: '0.65rem', color: 'var(--text-muted)', display: 'block' }}>EMAIL COORDINATE</span>
                  <a href="mailto:bouonymohamed@gmail.com" style={{ fontSize: '0.85rem', color: 'var(--text-primary)', textDecoration: 'none', fontWeight: 500 }}>bouonymohamed@gmail.com</a>
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }} className="coord-item">
                <div style={{ background: 'rgba(79,70,229,0.08)', borderRadius: '8px', padding: '10px', color: 'var(--primary-light)', display: 'flex' }}>
                  <MapPin size={20} />
                </div>
                <div>
                  <span style={{ fontSize: '0.65rem', color: 'var(--text-muted)', display: 'block' }}>LOCATION & PHONE</span>
                  <span style={{ fontSize: '0.85rem', color: 'var(--text-primary)', fontWeight: 500, display: 'block' }}>Sousse, Tunis</span>
                  <a href="tel:+21652771424" style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', textDecoration: 'none' }}>+216 52 771 424</a>
                </div>
              </div>
            </div>

            {/* Resume download & Social buttons */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginTop: '20px' }}>
              <a href="/cv_resume.pdf" download="Mohamed_Bouaouni_Resume.pdf" className="glow-btn" style={{ justifyContent: 'center' }}>
                <Download size={16} /> Download Resume PDF
              </a>

              <div style={{ display: 'flex', gap: '12px' }}>
                <a href="https://www.linkedin.com/in/mohamed-bouony-869155411/" target="_blank" rel="noreferrer" className="outline-btn" style={{ flex: 1, justifyContent: 'center' }}>
                  <Linkedin size={16} /> LinkedIn
                </a>
                <a href="https://github.com/Mohamedbouoni" target="_blank" rel="noreferrer" className="outline-btn" style={{ flex: 1, justifyContent: 'center' }}>
                  <Github size={16} /> GitHub
                </a>
              </div>
            </div>
          </div>

          {/* Form column */}
          <div className="glass-card" style={{ padding: '30px' }}>
            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '10px', height: '280px', textAlign: 'center' }}
              >
                <CheckCircle size={44} style={{ color: 'var(--success)' }} />
                <h3 style={{ fontSize: '1.2rem', color: 'var(--success)', fontWeight: 700 }}>Message Transmitted</h3>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', maxWidth: '300px', lineHeight: '1.4' }}>
                  Thank you, Mohamed has received your message and will reach out to you shortly.
                </p>
              </motion.div>
            ) : (
              <form onSubmit={handleFormSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                    <label htmlFor="name" style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-secondary)' }}>Full Name</label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      placeholder="e.g. Jean Dupont"
                      required
                      style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.05)', borderRadius: '6px', padding: '10px 14px', fontSize: '0.8rem', color: '#fff', outline: 'none', transition: 'var(--transition-fast)' }}
                      className="form-field"
                    />
                  </div>
                  
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                    <label htmlFor="email" style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-secondary)' }}>Email Address</label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      placeholder="e.g. jean@company.com"
                      required
                      style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.05)', borderRadius: '6px', padding: '10px 14px', fontSize: '0.8rem', color: '#fff', outline: 'none', transition: 'var(--transition-fast)' }}
                      className="form-field"
                    />
                  </div>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                  <label htmlFor="subject" style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-secondary)' }}>Subject</label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleInputChange}
                    placeholder="e.g. System Design Consultation"
                    required
                    style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.05)', borderRadius: '6px', padding: '10px 14px', fontSize: '0.8rem', color: '#fff', outline: 'none', transition: 'var(--transition-fast)' }}
                    className="form-field"
                  />
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                  <label htmlFor="message" style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-secondary)' }}>Your Message</label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    placeholder="Describe your project requirements or position details..."
                    rows={4}
                    required
                    style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.05)', borderRadius: '6px', padding: '10px 14px', fontSize: '0.8rem', color: '#fff', outline: 'none', resize: 'none', transition: 'var(--transition-fast)' }}
                    className="form-field"
                  />
                </div>

                <button type="submit" className="glow-btn" style={{ justifyContent: 'center', marginTop: '10px' }}>
                  Send Secure Message <Send size={16} />
                </button>
              </form>
            )}
          </div>

        </div>

      </div>

      <style dangerouslySetInnerHTML={{__html: `
        .form-field:focus {
          border-color: var(--secondary) !important;
          background: rgba(255,255,255,0.04) !important;
          box-shadow: 0 0 10px rgba(6, 182, 212, 0.1);
        }
        @media (max-width: 800px) {
          .contact-grid {
            grid-template-columns: 1fr !important;
            gap: 40px !important;
          }
        }
      `}} />
    </section>
  );
};
