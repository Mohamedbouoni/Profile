import React, { useState } from 'react';
import { 
  Mail, 
  ExternalLink, 
  ArrowRight, 
  CheckCircle, 
  MapPin, 
  Send 
} from 'lucide-react';
import { GithubIcon as Github, LinkedinIcon as Linkedin } from './BrandIcons';
import { Avatar3D } from './Avatar3D';
import { ArchitectureDiagram } from './ArchitectureDiagram';
import { GithubActivity } from './GithubActivity';
import { CodeWidget } from './CodeWidget';

interface DashboardProps {
  onScrollToSection: (sectionId: string) => void;
}

export const Dashboard: React.FC<DashboardProps> = ({ onScrollToSection }) => {
  // Experience timeline data for the experience widget
  const experienceSummary = [
    {
      company: 'Next Step IT',
      role: 'AI Orchestration & Governance Platform (PFE)',
      duration: '02/2026 – 05/2026',
      techs: ['FastAPI', 'Docker', 'Kubernetes', 'Redis', 'OpenAI']
    },
    {
      company: 'Craftschoolship',
      role: 'AI Course Generator Developer',
      duration: '07/2025 – 09/2025',
      techs: ['Flask', 'Moodle', 'Docker', 'REST API', 'Python']
    },
    {
      company: 'RIADVICE',
      role: 'AI Chatbot Developer',
      duration: '07/2025 – 09/2025',
      techs: ['React', 'TypeScript', 'Django', 'Zulip', 'OpenAI']
    },
    {
      company: 'Zeus Labs',
      role: 'Backend Intern',
      duration: '11/2025 – 01/2026',
      techs: ['REST API', 'Python', 'Testing', 'Postman']
    }
  ];

  // Projects data for the projects widget
  const featuredProjects = [
    {
      title: 'AI Orchestration Platform',
      desc: 'Enterprise AI gateway for routing, security, observability and governance.',
      techs: ['FastAPI', 'Docker', 'Kubernetes', 'Redis']
    },
    {
      title: 'AI Course Generator',
      desc: 'AI-powered Moodle plugin for automated course content generation.',
      techs: ['Flask', 'Python', 'Moodle', 'Docker']
    },
    {
      title: 'AI Chatbot',
      desc: 'Multi-provider AI chatbot with React dashboard integrated with Zulip.',
      techs: ['React', 'TypeScript', 'Django', 'Zulip']
    }
  ];

  // Skills rating data for the skills table widget
  const skillsData = {
    Backend: [
      { name: 'Python', rating: 5 },
      { name: 'FastAPI', rating: 5 },
      { name: 'Spring Boot', rating: 4 },
      { name: 'Go', rating: 3 },
      { name: '.NET', rating: 4 }
    ],
    Frontend: [
      { name: 'React', rating: 5 },
      { name: 'TypeScript', rating: 4 },
      { name: 'JavaScript', rating: 5 },
      { name: 'HTML', rating: 5 },
      { name: 'CSS', rating: 5 }
    ],
    DevOps: [
      { name: 'Docker', rating: 4 },
      { name: 'Kubernetes', rating: 3 },
      { name: 'Git', rating: 5 },
      { name: 'Prometheus', rating: 3 },
      { name: 'Grafana', rating: 3 }
    ],
    'AI / LLM': [
      { name: 'OpenAI API', rating: 5 },
      { name: 'LLM APIs', rating: 4 },
      { name: 'Prompt Engineering', rating: 5 },
      { name: 'RAG', rating: 4 },
      { name: 'Function Calling', rating: 4 }
    ],
    Databases: [
      { name: 'PostgreSQL', rating: 5 },
      { name: 'MongoDB', rating: 4 },
      { name: 'Redis', rating: 5 },
      { name: 'MySQL', rating: 4 }
    ]
  };

  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [formSubmitted, setFormSubmitted] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;
    setFormSubmitted(true);
    setFormData({ name: '', email: '', message: '' });
    setTimeout(() => {
      setFormSubmitted(false);
    }, 4000);
  };

  const renderStars = (rating: number) => {
    return (
      <div style={{ display: 'flex', gap: '3px' }}>
        {Array.from({ length: 5 }).map((_, i) => (
          <div
            key={i}
            style={{
              width: '5px',
              height: '5px',
              borderRadius: '50%',
              backgroundColor: i < rating ? 'var(--secondary)' : 'rgba(255,255,255,0.08)',
              boxShadow: i < rating ? '0 0 3px var(--secondary)' : 'none'
            }}
          />
        ))}
      </div>
    );
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', width: '100%' }}>
      
      {/* Top Section - Split Profile/Stats (Col 8) & Experience (Col 4) */}
      <div className="dashboard-grid">
        
        {/* Profile Card & Stats Widget */}
        <div className="glass-card col-8" style={{ padding: '30px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', minHeight: '400px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '20px' }}>
            {/* Left Content */}
            <div style={{ flex: '1', minWidth: '280px', display: 'flex', flexDirection: 'column', gap: '14px' }}>
              <div>
                <div className="availability-badge">
                  <span className="badge-dot" />
                  Available for work
                </div>
              </div>
              <h2 style={{ fontSize: '2.2rem', fontWeight: 700, margin: '5px 0 0 0', lineHeight: '1.2' }}>
                Hi, I'm <br />
                <span className="text-gradient" style={{ fontSize: '2.5rem', fontWeight: 800 }}>Mohamed Bouaouni</span>
              </h2>
              <h3 style={{ fontSize: '1.2rem', fontWeight: 500, color: 'var(--primary-light)' }}>
                Software Engineer
              </h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', lineHeight: '1.5', maxWidth: '420px' }}>
                Building scalable AI systems, LLM infrastructures, backend platforms, and cloud-native applications.
              </p>
              
              <div style={{ display: 'flex', gap: '12px', marginTop: '10px' }}>
                <button onClick={() => onScrollToSection('projects')} className="glow-btn">
                  View Projects
                </button>
                <button onClick={() => onScrollToSection('contact')} className="outline-btn">
                  Contact Me
                </button>
              </div>

              {/* Social Anchors */}
              <div style={{ display: 'flex', gap: '16px', marginTop: '10px' }}>
                <a href="https://github.com/Mohamedbouoni" target="_blank" rel="noreferrer" style={{ color: 'var(--text-secondary)', transition: 'var(--transition-fast)' }} className="social-icon-link">
                  <Github size={20} />
                </a>
                <a href="https://www.linkedin.com/in/mohamed-bouony-869155411/" target="_blank" rel="noreferrer" style={{ color: 'var(--text-secondary)', transition: 'var(--transition-fast)' }} className="social-icon-link">
                  <Linkedin size={20} />
                </a>
                <a href="mailto:bouonymohamed@gmail.com" style={{ color: 'var(--text-secondary)', transition: 'var(--transition-fast)' }} className="social-icon-link">
                  <Mail size={20} />
                </a>
              </div>
            </div>

            {/* Right Interactive 3D Avatar */}
            <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', flex: '0 0 280px' }}>
              <Avatar3D />
            </div>
          </div>

          {/* Bottom Statistics row */}
          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(4, 1fr)', 
            gap: '15px', 
            borderTop: '1px solid rgba(255,255,255,0.05)', 
            paddingTop: '20px', 
            marginTop: '20px' 
          }}>
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--text-primary)', fontFamily: 'var(--font-mono)' }}>2+</div>
              <div style={{ fontSize: '0.7rem', color: 'var(--text-secondary)' }}>Years Experience</div>
            </div>
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--secondary-light)', fontFamily: 'var(--font-mono)' }}>8+</div>
              <div style={{ fontSize: '0.7rem', color: 'var(--text-secondary)' }}>Projects Completed</div>
            </div>
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--primary-light)', fontFamily: 'var(--font-mono)' }}>20+</div>
              <div style={{ fontSize: '0.7rem', color: 'var(--text-secondary)' }}>Technologies</div>
            </div>
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: '1.5rem', fontWeight: 800, color: '#10b981', fontFamily: 'var(--font-mono)' }}>1000+</div>
              <div style={{ fontSize: '0.7rem', color: 'var(--text-secondary)' }}>Commits</div>
            </div>
          </div>
        </div>

        {/* Experience Timeline Widget (Col 4) */}
        <div className="glass-card col-4" style={{ padding: '24px', display: 'flex', flexDirection: 'column', height: '100%' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
            <h3 style={{ fontSize: '1.1rem', fontWeight: 600 }}>Experience</h3>
            <span onClick={() => onScrollToSection('experience')} style={{ fontSize: '0.75rem', color: 'var(--secondary-light)', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '3px' }} className="hover-underline">
              Full Journey <ArrowRight size={12} />
            </span>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', flex: '1', overflowY: 'auto', paddingRight: '4px' }}>
            {experienceSummary.map((exp, idx) => (
              <div key={idx} style={{ display: 'flex', gap: '12px', position: 'relative' }}>
                {/* Visual line connectors */}
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                  <div style={{ 
                    width: '10px', 
                    height: '10px', 
                    borderRadius: '50%', 
                    backgroundColor: idx === 0 ? 'var(--secondary-light)' : 'rgba(255,255,255,0.15)',
                    boxShadow: idx === 0 ? '0 0 8px var(--secondary)' : 'none',
                    border: '2px solid #000'
                  }} />
                  {idx !== experienceSummary.length - 1 && (
                    <div style={{ width: '1px', flex: 1, backgroundColor: 'rgba(255,255,255,0.06)', margin: '4px 0' }} />
                  )}
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '2px', paddingBottom: idx !== experienceSummary.length - 1 ? '10px' : '0' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', flexWrap: 'wrap', gap: '5px' }}>
                    <span style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--text-primary)', lineHeight: '1.2' }}>{exp.company}</span>
                    <span style={{ fontSize: '0.65rem', color: 'var(--text-muted)' }}>{exp.duration}</span>
                  </div>
                  <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', fontWeight: 500 }}>{exp.role}</span>
                  <div style={{ display: 'flex', gap: '4px', flexWrap: 'wrap', marginTop: '4px' }}>
                    {exp.techs.slice(0, 3).map((t, i) => (
                      <span key={i} style={{ fontSize: '0.6rem', background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.05)', color: 'var(--text-secondary)', padding: '1px 5px', borderRadius: '4px' }}>{t}</span>
                    ))}
                    {exp.techs.length > 3 && (
                      <span style={{ fontSize: '0.6rem', color: 'var(--text-muted)' }}>+{exp.techs.length - 3}</span>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* Row 2 - Featured Projects, System Architecture, Skills */}
      <div className="dashboard-grid">
        
        {/* Projects Widget */}
        <div className="glass-card col-4" style={{ padding: '20px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px' }}>
              <h3 style={{ fontSize: '1rem', fontWeight: 600 }}>Featured Projects</h3>
              <span onClick={() => onScrollToSection('projects')} style={{ fontSize: '0.75rem', color: 'var(--secondary-light)', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '3px' }} className="hover-underline">
                View All <ArrowRight size={12} />
              </span>
            </div>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {featuredProjects.map((p, idx) => (
                <div 
                  key={idx} 
                  onClick={() => onScrollToSection('projects')}
                  style={{ 
                    background: 'rgba(255,255,255,0.01)', 
                    border: '1px solid rgba(255,255,255,0.03)', 
                    borderRadius: '8px', 
                    padding: '10px',
                    cursor: 'pointer',
                    transition: 'var(--transition-fast)'
                  }} 
                  className="project-row"
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-primary)' }}>{p.title}</span>
                    <ExternalLink size={10} style={{ color: 'var(--text-muted)' }} />
                  </div>
                  <p style={{ fontSize: '0.7rem', color: 'var(--text-secondary)', marginTop: '2px', lineHeight: '1.3' }}>{p.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* System Architecture SVG Widget */}
        <div className="glass-card col-4" style={{ padding: '4px', overflow: 'hidden' }}>
          <ArchitectureDiagram />
        </div>

        {/* Skills Card */}
        <div className="glass-card col-4" style={{ padding: '20px', display: 'flex', flexDirection: 'column' }}>
          <h3 style={{ fontSize: '1rem', fontWeight: 600, marginBottom: '12px' }}>Skills</h3>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', flex: 1, overflowY: 'auto' }}>
            {Object.entries(skillsData).map(([category, items]) => (
              <div key={category} style={{ display: 'grid', gridTemplateColumns: '80px 1fr', alignItems: 'center', gap: '8px' }}>
                <span style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-secondary)' }}>{category}</span>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                  {items.slice(0, 3).map((item) => (
                    <div key={item.name} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <span style={{ fontSize: '0.65rem', color: 'var(--text-primary)' }}>{item.name}</span>
                      {renderStars(item.rating)}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* Row 3 - About Me + Code, GitHub Activity, Contact Widget */}
      <div className="dashboard-grid">
        
        {/* About Me & Code Widget */}
        <div className="glass-card col-4" style={{ padding: '20px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
          <div>
            <h3 style={{ fontSize: '1rem', fontWeight: 600, marginBottom: '8px' }}>About Me</h3>
            <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', lineHeight: '1.5', marginBottom: '12px' }}>
              Full-stack engineer focused on building real-time AI systems using FastAPI, React, and LLM APIs. Experienced in streaming architectures using WebSockets, state management with Redis, and integrating LLM tool calling.
            </p>
          </div>
          <div style={{ flex: 1 }}>
            <CodeWidget />
          </div>
        </div>

        {/* GitHub Contribution widget */}
        <div className="glass-card col-4">
          <GithubActivity />
        </div>

        {/* Let's Work Together Widget */}
        <div className="glass-card col-4" style={{ padding: '20px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
          <div>
            <h3 style={{ fontSize: '1rem', fontWeight: 600, marginBottom: '10px' }}>Let's Work Together</h3>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginBottom: '14px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
                <Mail size={12} style={{ color: 'var(--secondary)' }} />
                <span>bouonymohamed@gmail.com</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
                <MapPin size={12} style={{ color: 'var(--primary-light)' }} />
                <span>Sousse, Tunis (+216 52 771 424)</span>
              </div>
            </div>

            {formSubmitted ? (
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '6px', background: 'rgba(16, 185, 129, 0.08)', border: '1px solid rgba(16, 185, 129, 0.2)', padding: '14px', borderRadius: '8px', height: '115px' }}>
                <CheckCircle size={24} style={{ color: 'var(--success)' }} />
                <span style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--success)' }}>Message Sent!</span>
                <span style={{ fontSize: '0.65rem', color: 'var(--text-secondary)', textAlign: 'center' }}>I'll get back to you shortly.</span>
              </div>
            ) : (
              <form onSubmit={handleFormSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
                  <input 
                    type="text" 
                    name="name" 
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="Name" 
                    required
                    style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.05)', borderRadius: '6px', padding: '6px 10px', fontSize: '0.75rem', color: '#fff', outline: 'none' }}
                  />
                  <input 
                    type="email" 
                    name="email" 
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="Email" 
                    required
                    style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.05)', borderRadius: '6px', padding: '6px 10px', fontSize: '0.75rem', color: '#fff', outline: 'none' }}
                  />
                </div>
                <textarea 
                  name="message" 
                  value={formData.message}
                  onChange={handleInputChange}
                  placeholder="Your Message" 
                  rows={2}
                  required
                  style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.05)', borderRadius: '6px', padding: '6px 10px', fontSize: '0.75rem', color: '#fff', outline: 'none', resize: 'none' }}
                />
                <button 
                  type="submit" 
                  className="glow-btn"
                  style={{ padding: '6px 12px', fontSize: '0.75rem', justifyContent: 'center', width: '100%', height: '30px' }}
                >
                  Send Message <Send size={10} />
                </button>
              </form>
            )}
          </div>
        </div>

      </div>

      {/* Embedded CSS rules for hover effects and scroll behaviors */}
      <style dangerouslySetInnerHTML={{__html: `
        .project-row:hover {
          background: rgba(255, 255, 255, 0.04) !important;
          border-color: var(--secondary) !important;
          transform: translateX(4px);
        }
        .social-icon-link:hover {
          color: var(--secondary-light) !important;
          transform: translateY(-2px);
        }
        .hover-underline:hover {
          text-decoration: underline;
        }
      `}} />
    </div>
  );
};
