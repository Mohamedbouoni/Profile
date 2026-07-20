import React from 'react';
import { motion } from 'framer-motion';
import { Shield, Cpu, Zap, Heart } from 'lucide-react';

export const AboutSection: React.FC = () => {
  const timelineEvents = [
    {
      year: '2023',
      title: 'The Foundation',
      description: 'Began Bachelor of Computer Science studies. Focused heavily on systems programming, core database structures, and backend patterns.'
    },
    {
      year: '2025',
      title: 'Pivoting to AI Systems',
      description: 'Developed AI-powered integrations (Zulip chatbot, automated course content generators) using Python, Redis, and early LLM APIs.'
    },
    {
      year: '2026',
      title: 'AI Governance & Orchestration',
      description: 'Built a multi-provider LLM gateway featuring intent classification, PII auditing, dynamic model routing, and Kubernetes auto-scaling (PFE Next Step IT).'
    },
    {
      year: 'Present',
      title: 'Building the Future: Nexus OS',
      description: 'Architecting a multiplayer enterprise collaboration workspace combining real-time communication sockets (SignalR), 3D graphics (Three.js/R3F), and agentic backends.'
    }
  ];

  const values = [
    {
      icon: <Shield size={24} style={{ color: 'var(--secondary)' }} />,
      title: 'Observability & Security First',
      desc: 'AI systems must have audit trails. PII detection, budget tracking, and real-time logging are non-negotiable.'
    },
    {
      icon: <Cpu size={24} style={{ color: 'var(--primary-light)' }} />,
      title: 'Architectural Pragmatism',
      desc: 'Selecting the right model for the right task. Dynamic fallback routing keeps response rates high and token costs low.'
    },
    {
      icon: <Zap size={24} style={{ color: '#f59e0b' }} />,
      title: 'Sub-Millisecond Execution',
      desc: 'Clean interfaces require fast pipes. Optimized DB indices, memory caching (Redis), and asynchronous event loops (FastAPI).'
    },
    {
      icon: <Heart size={24} style={{ color: '#ef4444' }} />,
      title: 'Developer Experience (DX)',
      desc: 'Building clean APIs and automated pipelines (Docker/CI) that make systems simple to run, test, and scale.'
    }
  ];

  return (
    <section id="about" className="section-padding" style={{ position: 'relative' }}>
      <div className="container">
        
        {/* Header */}
        <div className="section-title-wrap">
          <h2 className="section-title text-gradient">My Journey & Philosophy</h2>
          <p className="section-subtitle">
            A software engineer dedicated to building reliable infrastructures for AI systems.
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: '50px', alignItems: 'start', marginTop: '40px' }} className="about-grid">
          
          {/* Timeline side */}
          <div>
            <h3 style={{ fontSize: '1.4rem', fontWeight: 600, marginBottom: '24px', color: 'var(--text-primary)' }}>Professional Timeline</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '24px', position: 'relative', paddingLeft: '20px' }}>
              <div style={{ position: 'absolute', left: '4px', top: '5px', bottom: '5px', width: '2px', background: 'linear-gradient(180deg, var(--secondary) 0%, var(--primary) 50%, rgba(255,255,255,0.02) 100%)' }} />
              
              {timelineEvents.map((evt, idx) => (
                <motion.div 
                  key={idx}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.15 }}
                  style={{ position: 'relative' }}
                >
                  {/* Timeline point */}
                  <div style={{
                    position: 'absolute',
                    left: '-23px',
                    top: '4px',
                    width: '8px',
                    height: '8px',
                    borderRadius: '50%',
                    backgroundColor: idx === 0 ? 'var(--secondary)' : 'var(--primary-light)',
                    boxShadow: `0 0 8px ${idx === 0 ? 'var(--secondary)' : 'var(--primary-light)'}`
                  }} />

                  <div className="glass-card" style={{ padding: '18px', borderLeft: '3px solid var(--secondary)' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
                      <span style={{ fontSize: '0.75rem', fontWeight: 800, color: 'var(--secondary)', fontFamily: 'var(--font-mono)' }}>{evt.year}</span>
                      <h4 style={{ fontSize: '0.95rem', fontWeight: 600, color: 'var(--text-primary)' }}>{evt.title}</h4>
                    </div>
                    <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: '1.4' }}>{evt.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Philosophy / Values side */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            <h3 style={{ fontSize: '1.4rem', fontWeight: 600, marginBottom: '4px', color: 'var(--text-primary)' }}>Engineering Values</h3>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '14px', lineHeight: '1.5' }}>
              I focus on the intersection of AI modeling and robust systems engineering. To me, intelligence is only as useful as the pipes that deliver it.
            </p>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '16px' }}>
              {values.map((v, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  className="glass-card"
                  style={{ display: 'flex', gap: '16px', padding: '16px' }}
                >
                  <div style={{ flexShrink: 0 }}>
                    {v.icon}
                  </div>
                  <div>
                    <h4 style={{ fontSize: '0.95rem', fontWeight: 600, color: 'var(--text-primary)', marginBottom: '4px' }}>{v.title}</h4>
                    <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: '1.4' }}>{v.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

        </div>

      </div>

      <style dangerouslySetInnerHTML={{__html: `
        @media (max-width: 900px) {
          .about-grid {
            grid-template-columns: 1fr !important;
            gap: 40px !important;
          }
        }
      `}} />
    </section>
  );
};
