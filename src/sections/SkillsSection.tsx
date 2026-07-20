import React from 'react';
import { motion } from 'framer-motion';
import { Cpu, Server, ShieldCheck, Database, Layout } from 'lucide-react';

interface Skill {
  name: string;
  level: number; // 0-100
}

interface SkillCategory {
  title: string;
  icon: React.ReactNode;
  skills: Skill[];
}

export const SkillsSection: React.FC = () => {
  const skillCategories: SkillCategory[] = [
    {
      title: 'AI Engineering & LLM',
      icon: <Cpu size={20} style={{ color: 'var(--secondary)' }} />,
      skills: [
        { name: 'OpenAI & Claude APIs', level: 95 },
        { name: 'Prompt Engineering', level: 90 },
        { name: 'RAG & Vector DBs', level: 85 },
        { name: 'Ollama Integration', level: 90 },
        { name: 'AI Orchestration / Routing', level: 85 }
      ]
    },
    {
      title: 'Backend Systems',
      icon: <Server size={20} style={{ color: 'var(--primary-light)' }} />,
      skills: [
        { name: 'FastAPI (Python)', level: 95 },
        { name: 'Flask / Spring Boot', level: 80 },
        { name: 'WebSockets & Streaming', level: 90 },
        { name: 'Go / Java / C#', level: 75 },
        { name: 'REST APIs & JWT Auth', level: 95 }
      ]
    },
    {
      title: 'DevOps & Cloud',
      icon: <ShieldCheck size={20} style={{ color: '#10b981' }} />,
      skills: [
        { name: 'Docker Containerization', level: 90 },
        { name: 'Kubernetes Orchestration', level: 80 },
        { name: 'Prometheus & Grafana', level: 85 },
        { name: 'Cloudflare Tunnels & NGINX', level: 85 },
        { name: 'GitHub Actions CI/CD', level: 80 }
      ]
    },
    {
      title: 'Databases & Caching',
      icon: <Database size={20} style={{ color: '#f59e0b' }} />,
      skills: [
        { name: 'Redis (caching/streams)', level: 90 },
        { name: 'PostgreSQL', level: 85 },
        { name: 'MongoDB', level: 80 },
        { name: 'MySQL', level: 80 }
      ]
    },
    {
      title: 'Frontend Development',
      icon: <Layout size={20} style={{ color: '#ec4899' }} />,
      skills: [
        { name: 'React', level: 90 },
        { name: 'TypeScript / JS', level: 85 },
        { name: 'HTML5 & CSS3', level: 90 },
        { name: 'Three.js / React Three Fiber', level: 70 }
      ]
    }
  ];

  return (
    <section id="skills" className="section-padding" style={{ position: 'relative' }}>
      {/* Background radial glow */}
      <div style={{
        position: 'absolute',
        top: '50%',
        left: '50%',
        transform: 'translate(-50%, -50%)',
        width: '500px',
        height: '500px',
        background: 'radial-gradient(circle, rgba(6,182,212,0.03) 0%, transparent 70%)',
        zIndex: -1,
        pointerEvents: 'none'
      }} />

      <div className="container">
        
        {/* Header */}
        <div className="section-title-wrap">
          <h2 className="section-title text-gradient-purple">Technical Ecosystem</h2>
          <p className="section-subtitle">
            A comprehensive overview of backend, AI gateway integration, cloud native deployment, and frontend frameworks.
          </p>
        </div>

        {/* Categories Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '20px', marginTop: '30px' }}>
          {skillCategories.map((cat, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="glass-card"
              style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '16px' }}
            >
              {/* Category Header */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', borderBottom: '1px solid rgba(255,255,255,0.05)', paddingBottom: '12px' }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', width: '36px', height: '36px', borderRadius: '8px', background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.05)' }}>
                  {cat.icon}
                </div>
                <h3 style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--text-primary)' }}>{cat.title}</h3>
              </div>

              {/* Skills Bars list */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', flex: 1 }}>
                {cat.skills.map((skill, sIdx) => (
                  <div key={sIdx} style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.75rem' }}>
                      <span style={{ color: 'var(--text-secondary)', fontWeight: 500 }}>{skill.name}</span>
                      <span style={{ color: 'var(--text-muted)', fontFamily: 'var(--font-mono)', fontSize: '0.7rem' }}>{skill.level}%</span>
                    </div>
                    {/* Progress Track */}
                    <div style={{ height: '6px', background: 'rgba(255,255,255,0.03)', borderRadius: '3px', overflow: 'hidden', position: 'relative' }}>
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, ease: 'easeOut', delay: sIdx * 0.05 }}
                        style={{
                          height: '100%',
                          background: `linear-gradient(90deg, var(--primary) 0%, var(--secondary) 100%)`,
                          borderRadius: '3px',
                          boxShadow: '0 0 8px rgba(6, 182, 212, 0.4)'
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};
