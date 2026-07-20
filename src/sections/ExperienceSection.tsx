import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Calendar, MapPin, ChevronDown, ChevronUp } from 'lucide-react';

interface Job {
  id: string;
  company: string;
  role: string;
  duration: string;
  location: string;
  techs: string[];
  achievements: string[];
}

export const ExperienceSection: React.FC = () => {
  const experiences: Job[] = [
    {
      id: 'nextstep',
      company: 'Next Step IT',
      role: 'AI Orchestration & Governance Platform (PFE)',
      duration: '02/2026 – 05/2026',
      location: 'Tunis, Tunisia',
      techs: ['FastAPI', 'Docker', 'Kubernetes', 'Redis', 'OpenAI API', 'Cloudflare Tunnel', 'Prometheus', 'Grafana'],
      achievements: [
        'Implemented security mechanisms including intent classification, PII detection, and governance policy enforcement to secure AI interactions.',
        'Built a centralized control plane managing tenant isolation, request logging, and secure governance across various LLM services.',
        'Integrated multi-provider LLM support with dynamic model selection and runtime failovers based on cost, token speeds, and policies.',
        'Developed observability infrastructure using Prometheus/Grafana to compile telemetry logs, trace response metrics, and manage token consumption.',
        'Containerized the orchestration suite using Docker and deployed utilizing Cloudflare Tunnels for secure ingress paths.'
      ]
    },
    {
      id: 'craftschool',
      company: 'Craftschoolship',
      role: 'AI Course Generator Developer',
      duration: '07/2025 – 09/2025',
      location: 'California, US (Remote)',
      techs: ['Flask', 'Python', 'Moodle', 'Docker Networking', 'REST APIs'],
      achievements: [
        'Architected an AI-powered course content generator integrated directly with Moodle learning platforms.',
        'Developed a Flask backend providing RESTful endpoints, linked with Moodle structures via specialized Docker bridges.',
        'Created modular configuration panels and admin controls, simplifying lesson generation and syllabus configurations for educators.'
      ]
    },
    {
      id: 'riadvice',
      company: 'RIADVICE',
      role: 'AI Chatbot Developer',
      duration: '07/2025 – 09/2025',
      location: 'Tunis, Tunisia',
      techs: ['React', 'TypeScript', 'Django', 'Zulip Chat', 'OpenAI', 'OVHCloud'],
      achievements: [
        'Integrated OpenAI and OVHCloud model pipelines into a Zulip team messaging chatbot, improving response routing.',
        'Designed fuzzy search indexing and automatic model dispatch rules to route client queries, lowering error margins.',
        'Created a management dashboard using React and TypeScript, communicating with Django backend pipelines to trace chat usage.'
      ]
    },
    {
      id: 'zeuslabs',
      company: 'Zeus Labs',
      role: 'Backend Intern',
      duration: '11/2025 – 01/2026',
      location: 'Delaware, US (Remote)',
      techs: ['REST APIs', 'Python', 'Endpoint Testing', 'Postman'],
      achievements: [
        'Tested, validated, and optimized REST API endpoints to improve backend response reliability and performance standards.',
        'Collaborated with engineering teams to identify bottleneck structures, report bug cycles, and run postman regression testing scripts.'
      ]
    }
  ];

  const [expandedId, setExpandedId] = useState<string | null>('nextstep');

  const toggleExpand = (id: string) => {
    setExpandedId(expandedId === id ? null : id);
  };

  return (
    <section id="experience" className="section-padding" style={{ position: 'relative' }}>
      <div className="container">
        
        {/* Header */}
        <div className="section-title-wrap">
          <h2 className="section-title text-gradient">Professional History</h2>
          <p className="section-subtitle">
            A track record of engineering real-world AI applications, scalable microservices, and DevOps frameworks.
          </p>
        </div>

        {/* Timeline List */}
        <div style={{ maxWidth: '800px', margin: '40px auto 0 auto', display: 'flex', flexDirection: 'column', gap: '20px' }}>
          {experiences.map((job, idx) => {
            const isExpanded = expandedId === job.id;
            return (
              <motion.div
                key={job.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="glass-card"
                style={{
                  borderLeft: isExpanded ? '4px solid var(--secondary)' : '1px solid var(--border-color)',
                  transition: 'border 0.3s ease'
                }}
              >
                {/* Header Row */}
                <div 
                  onClick={() => toggleExpand(job.id)}
                  style={{
                    padding: '24px',
                    cursor: 'pointer',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    userSelect: 'none'
                  }}
                >
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
                      <h3 style={{ fontSize: '1.15rem', fontWeight: 700, color: 'var(--text-primary)' }}>{job.role}</h3>
                      <span style={{ fontSize: '0.75rem', background: 'var(--primary-glow)', border: '1px solid var(--primary-light)40', color: 'var(--primary-light)', padding: '2px 8px', borderRadius: '4px', fontWeight: 600 }}>
                        {job.company}
                      </span>
                    </div>
                    
                    <div style={{ display: 'flex', gap: '16px', fontSize: '0.75rem', color: 'var(--text-secondary)', marginTop: '4px' }}>
                      <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                        <Calendar size={12} />
                        {job.duration}
                      </span>
                      <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                        <MapPin size={12} />
                        {job.location}
                      </span>
                    </div>
                  </div>

                  <div>
                    {isExpanded ? (
                      <ChevronUp size={20} style={{ color: 'var(--text-secondary)' }} />
                    ) : (
                      <ChevronDown size={20} style={{ color: 'var(--text-secondary)' }} />
                    )}
                  </div>
                </div>

                {/* Expanded Details */}
                <AnimatePresence initial={false}>
                  {isExpanded && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: 'easeInOut' }}
                      style={{ overflow: 'hidden' }}
                    >
                      <div style={{ padding: '0 24px 24px 24px', borderTop: '1px solid rgba(255,255,255,0.03)', paddingTop: '16px' }}>
                        
                        {/* Achievements Bullet List */}
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginBottom: '20px' }}>
                          <span style={{ fontSize: '0.75rem', fontWeight: 800, color: 'var(--secondary-light)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Key Accomplishments</span>
                          <ul style={{ display: 'flex', flexDirection: 'column', gap: '8px', paddingLeft: '18px', margin: 0 }}>
                            {job.achievements.map((ach, aIdx) => (
                              <li key={aIdx} style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: '1.5' }}>
                                {ach}
                              </li>
                            ))}
                          </ul>
                        </div>

                        {/* Tech Tags */}
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                          <span style={{ fontSize: '0.75rem', fontWeight: 800, color: 'var(--primary-light)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Technologies Deployed</span>
                          <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                            {job.techs.map((t, tIdx) => (
                              <span
                                key={tIdx}
                                style={{
                                  fontSize: '0.65rem',
                                  background: 'rgba(255,255,255,0.02)',
                                  border: '1px solid rgba(255,255,255,0.05)',
                                  color: 'var(--text-primary)',
                                  padding: '3px 8px',
                                  borderRadius: '6px'
                                }}
                              >
                                {t}
                              </span>
                            ))}
                          </div>
                        </div>

                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
