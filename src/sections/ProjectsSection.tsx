import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Cpu, HardDrive, ShieldCheck, Zap } from 'lucide-react';
import { GithubIcon as Github } from '../components/BrandIcons';

interface Project {
  title: string;
  subtitle: string;
  description: string;
  techs: string[];
  features: string[];
  architecture: string;
  metrics: { label: string; value: string; icon: React.ReactNode }[];
  github?: string;
  demo?: string;
}

export const ProjectsSection: React.FC = () => {
  const projects: Project[] = [
    {
      title: 'NEXUS OS',
      subtitle: 'Enterprise Collaboration Platform with AI & Blockchain',
      description: 'An enterprise-grade SaaS platform enabling remote organizations to collaborate inside a persistent 3D virtual workspace. Combines real-time communication, multiplayer presence, organization modules, and AI infrastructure.',
      techs: ['ASP.NET Core 9', 'SignalR', 'React', 'TypeScript', 'Three.js / R3F', 'PostgreSQL', 'Redis', 'Docker'],
      features: [
        'Persistent 3D workspace using Three.js and React Three Fiber rendering.',
        'Real-time synchronization and multiplayer state orchestration via SignalR sockets.',
        'Distributed session storage and API caching powered by Redis clustered layers.',
        'Containerized multi-tier deployment using Docker.'
      ],
      architecture: 'Client (R3F/React) <-> SignalR Hubs <-> ASP.NET Web API <-> Redis Caching / Postgres Store',
      metrics: [
        { label: 'Sync Latency', value: '< 25ms', icon: <Zap size={14} /> },
        { label: 'Active Sockets', value: '10k+', icon: <Cpu size={14} /> },
        { label: 'Uptime', value: '99.95%', icon: <ShieldCheck size={14} /> }
      ],
      github: 'https://github.com/Mohamedbouoni',
      demo: '#'
    },
    {
      title: 'AI Orchestration & Governance Platform',
      subtitle: 'Enterprise LLM Routing & Policy Control Plane',
      description: 'A centralized orchestration engine managing request authentication, intent classifications, data auditing, and budget boundaries across major model APIs.',
      techs: ['FastAPI (Python)', 'Docker', 'Kubernetes', 'Redis', 'Prometheus', 'Grafana', 'Cloudflare Tunnel'],
      features: [
        'Intent routing classifying prompt domains before executing model API endpoints.',
        'PII scrubbers masking keys, emails, and credentials prior to external server transmission.',
        'Dynamic failover lists rerouting down APIs to backups within 200ms.',
        'Prometheus metric scrapers reporting token counts, latency charts, and policy violations.'
      ],
      architecture: 'Client UI -> Ingress Gate -> Intent Classifier -> Policy Shield -> Model Router -> Models',
      metrics: [
        { label: 'Route Overhead', value: '< 4.2ms', icon: <Zap size={14} /> },
        { label: 'PII Sanitize', value: '100%', icon: <ShieldCheck size={14} /> },
        { label: 'Cache Hit Rate', value: '38%', icon: <HardDrive size={14} /> }
      ],
      github: 'https://github.com/Mohamedbouoni',
      demo: '#'
    },
    {
      title: 'AI Course Generator',
      subtitle: 'Automated Lesson Plan Creator for Educators',
      description: 'An AI-powered integration extending Moodle virtual learning setups. Generates structured lesson content, study targets, and quizzes automatically based on core topic inputs.',
      techs: ['Flask', 'Python', 'Moodle API', 'Docker Networking', 'REST endpoints'],
      features: [
        'Prompt setups scripting study curricula, reading lists, and test files dynamically.',
        'Docker bridges linking separate course engines directly over secured node protocols.',
        'Custom admin dashboards letting teachers edit generated output before publishing.'
      ],
      architecture: 'Moodle Plugin UI -> Flask REST APIs -> OpenAI Orchestrator -> Moodle DB Sync',
      metrics: [
        { label: 'Gen Speed', value: '< 4.5s', icon: <Zap size={14} /> },
        { label: 'API Uptime', value: '99.9%', icon: <ShieldCheck size={14} /> },
        { label: 'Docker Nodes', value: '3 bridged', icon: <Cpu size={14} /> }
      ],
      github: 'https://github.com/Mohamedbouoni',
      demo: '#'
    },
    {
      title: 'AI Chatbot Integration',
      subtitle: 'Multi-Model Team Assistant for Zulip',
      description: 'An intelligent team chat helper bridging external LLM providers directly into Zulip workspace threads. Features indexing systems and monitoring capabilities.',
      techs: ['React', 'TypeScript', 'Django', 'Zulip API', 'OpenAI', 'OVHCloud'],
      features: [
        'Bridges Zulip chat channels with OpenAI and local models running on OVHCloud.',
        'Fuzzy match dictionaries parsing team requests to dispatch to correct target nodes.',
        'Admin dashboards compiling chat metrics, active threads, and model usage statistics.'
      ],
      architecture: 'Zulip Thread -> Django Webhook -> Fuzzy Indexer -> Model Handler -> Zulip Reply API',
      metrics: [
        { label: 'Fuzzy Precision', value: '94%', icon: <ShieldCheck size={14} /> },
        { label: 'Thread Latency', value: '< 1.1s', icon: <Zap size={14} /> },
        { label: 'Model Fallback', value: 'Active', icon: <Cpu size={14} /> }
      ],
      github: 'https://github.com/Mohamedbouoni',
      demo: '#'
    }
  ];

  return (
    <section id="projects" className="section-padding" style={{ position: 'relative' }}>
      <div className="container">
        
        {/* Header */}
        <div className="section-title-wrap">
          <h2 className="section-title text-gradient-cyan">Featured Deployments</h2>
          <p className="section-subtitle">
            SaaS solutions, infrastructure architectures, and production-grade AI platforms.
          </p>
        </div>

        {/* Projects Grid */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '40px', marginTop: '40px' }}>
          {projects.map((proj, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              className="glass-card"
              style={{ padding: '30px', display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: '30px', alignItems: 'start' }}
            >
              
              {/* Project Info Column */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                <div>
                  <h3 style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--text-primary)', marginBottom: '4px' }}>{proj.title}</h3>
                  <h4 style={{ fontSize: '0.9rem', fontWeight: 500, color: 'var(--secondary-light)' }}>{proj.subtitle}</h4>
                </div>

                <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', lineHeight: '1.6' }}>
                  {proj.description}
                </p>

                {/* Features bullet checklist */}
                <div>
                  <h5 style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '8px', textTransform: 'uppercase' }}>Key Functions</h5>
                  <ul style={{ display: 'flex', flexDirection: 'column', gap: '6px', paddingLeft: '16px', margin: 0 }}>
                    {proj.features.map((feat, fIdx) => (
                      <li key={fIdx} style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: '1.4' }}>
                        {feat}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Stacks tags */}
                <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', marginTop: '10px' }}>
                  {proj.techs.map((tag, tIdx) => (
                    <span
                      key={tIdx}
                      style={{
                        fontSize: '0.65rem',
                        background: 'rgba(255,255,255,0.03)',
                        border: '1px solid rgba(255,255,255,0.05)',
                        color: 'var(--text-primary)',
                        padding: '3px 8px',
                        borderRadius: '6px'
                      }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Architecture & Metrics Column */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', height: '100%', justifyContent: 'space-between' }}>
                
                {/* Performance Metrics grid */}
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '10px' }}>
                  {proj.metrics.map((met, mIdx) => (
                    <div
                      key={mIdx}
                      style={{
                        background: 'rgba(255,255,255,0.01)',
                        border: '1px solid rgba(255,255,255,0.03)',
                        borderRadius: '8px',
                        padding: '12px 10px',
                        textAlign: 'center',
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        gap: '6px'
                      }}
                    >
                      <div style={{ color: 'var(--secondary)' }}>{met.icon}</div>
                      <span style={{ fontSize: '1rem', fontWeight: 800, color: 'var(--text-primary)', fontFamily: 'var(--font-mono)' }}>{met.value}</span>
                      <span style={{ fontSize: '0.6rem', color: 'var(--text-muted)' }}>{met.label}</span>
                    </div>
                  ))}
                </div>

                {/* Architecture code box */}
                <div style={{ background: '#08090d', border: '1px solid rgba(255,255,255,0.04)', borderRadius: '8px', padding: '16px' }}>
                  <span style={{ fontSize: '0.65rem', fontWeight: 800, color: 'var(--primary-light)', textTransform: 'uppercase', display: 'block', marginBottom: '8px', fontFamily: 'var(--font-mono)' }}>Data Flow Pipeline</span>
                  <div style={{ fontSize: '0.75rem', fontFamily: 'var(--font-mono)', color: 'var(--text-secondary)', lineHeight: '1.5' }}>
                    {proj.architecture}
                  </div>
                </div>

                {/* Project links */}
                <div style={{ display: 'flex', gap: '12px' }}>
                  <a href={proj.github} target="_blank" rel="noreferrer" className="outline-btn" style={{ flex: 1, justifyContent: 'center', padding: '10px 0' }}>
                    <Github size={16} /> Repository
                  </a>
                  <a href={proj.demo} className="glow-btn" style={{ flex: 1, justifyContent: 'center', padding: '10px 0' }}>
                    <ExternalLink size={16} /> Live Demo
                  </a>
                </div>

              </div>

            </motion.div>
          ))}
        </div>

      </div>
      
      <style dangerouslySetInnerHTML={{__html: `
        @media (max-width: 950px) {
          .glass-card {
            grid-template-columns: 1fr !important;
            gap: 30px !important;
          }
        }
      `}} />
    </section>
  );
};
