import React from 'react';

interface Testimonial {
  text: string;
  name: string;
  role: string;
  company: string;
}

export const TestimonialsSection: React.FC = () => {
  const testimonials: Testimonial[] = [
    {
      text: "Mohamed's work on our AI control plane was stellar. He integrated model fallbacks and PII detection with minimal latency impact, ensuring compliance and reliability.",
      name: "Anis K.",
      role: "Lead Architect",
      company: "Next Step IT"
    },
    {
      text: "The Moodle plugin built by Mohamed runs perfectly inside our container setups. His knowledge of Docker bridges made integration smooth.",
      name: "Dr. Sarah Miller",
      role: "Director of eLearning",
      company: "Craftschoolship"
    },
    {
      text: "Mohamed is a dedicated backend specialist. His attention to WebSockets efficiency and Redis session stores dramatically increased Zulip chat sync stability.",
      name: "Slim R.",
      role: "Engineering Manager",
      company: "RIADVICE"
    },
    {
      text: "Exceptional testing compliance. The Postman automated validation suites Mohamed configured caught edge-cases early, saving deployment cycles.",
      name: "Marcus V.",
      role: "Senior QA Analyst",
      company: "Zeus Labs"
    }
  ];

  // Double testimonials to feed infinite marquee flow
  const marqueeItems = [...testimonials, ...testimonials];

  return (
    <section id="testimonials" className="section-padding" style={{ overflow: 'hidden', position: 'relative' }}>
      <div className="container">
        
        {/* Header */}
        <div className="section-title-wrap">
          <h2 className="section-title text-gradient">Peer Testimonials</h2>
          <p className="section-subtitle">
            Feedback and recommendations from engineering managers, clients, and partners.
          </p>
        </div>

      </div>

      {/* Infinite slider container */}
      <div className="marquee-container" style={{ marginTop: '20px' }}>
        <div className="marquee-content" style={{ display: 'flex', gap: '20px' }}>
          {marqueeItems.map((test, idx) => (
            <div
              key={idx}
              className="glass-card"
              style={{
                width: '320px',
                flexShrink: 0,
                padding: '24px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                minHeight: '200px'
              }}
            >
              <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', fontStyle: 'italic', lineHeight: '1.5', marginBottom: '16px' }}>
                "{test.text}"
              </p>
              
              <div style={{ borderTop: '1px solid rgba(255,255,255,0.04)', paddingTop: '12px' }}>
                <span style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--text-primary)', display: 'block' }}>{test.name}</span>
                <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>
                  {test.role} at <span style={{ color: 'var(--secondary)' }}>{test.company}</span>
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
