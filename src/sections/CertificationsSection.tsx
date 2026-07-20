import React from 'react';
import { motion } from 'framer-motion';
import { Award, Cloud, Cpu, Server } from 'lucide-react';

interface Certificate {
  title: string;
  issuer: string;
  date: string;
  icon: React.ReactNode;
  id: string;
}

export const CertificationsSection: React.FC = () => {
  const certs: Certificate[] = [
    {
      id: 'ckad',
      title: 'Certified Kubernetes Application Developer (CKAD)',
      issuer: 'Cloud Native Computing Foundation (CNCF)',
      date: 'Earned 2026',
      icon: <Cpu size={24} style={{ color: 'var(--secondary)' }} />
    },
    {
      id: 'aws',
      title: 'AWS Certified Solutions Architect – Associate',
      issuer: 'Amazon Web Services',
      date: 'Earned 2025',
      icon: <Cloud size={24} style={{ color: 'var(--primary-light)' }} />
    },
    {
      id: 'tf',
      title: 'HashiCorp Certified: Terraform Associate',
      issuer: 'HashiCorp',
      date: 'Earned 2025',
      icon: <Server size={24} style={{ color: '#a855f7' }} />
    },
    {
      id: 'db',
      title: 'Redis Certified Developer',
      issuer: 'Redis Labs',
      date: 'Earned 2025',
      icon: <Award size={24} style={{ color: '#ef4444' }} />
    }
  ];

  return (
    <section id="certifications" className="section-padding" style={{ position: 'relative' }}>
      <div className="container">
        
        {/* Header */}
        <div className="section-title-wrap">
          <h2 className="section-title text-gradient-cyan">Professional Accreditations</h2>
          <p className="section-subtitle">
            Validating technical capabilities in Cloud architecture, container operations, and infrastructure-as-code deployments.
          </p>
        </div>

        {/* Grid layout */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '20px', marginTop: '30px' }}>
          {certs.map((cert, idx) => (
            <motion.div
              key={cert.id}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.1 }}
              className="glass-card"
              style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '16px', justifyContent: 'space-between', cursor: 'pointer' }}
              whileHover={{ y: -5 }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <div style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.05)', borderRadius: '8px', padding: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  {cert.icon}
                </div>
                <span style={{ fontSize: '0.65rem', color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>{cert.id.toUpperCase()} NODE</span>
              </div>

              <div>
                <h3 style={{ fontSize: '0.95rem', fontWeight: 700, color: 'var(--text-primary)', lineHeight: '1.4', marginBottom: '6px' }}>{cert.title}</h3>
                <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>{cert.issuer}</p>
              </div>

              <div style={{ borderTop: '1px solid rgba(255,255,255,0.04)', paddingTop: '12px', display: 'flex', justifyContent: 'space-between', fontSize: '0.7rem', color: 'var(--text-muted)' }}>
                <span>Credential Verified</span>
                <span>{cert.date}</span>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};
