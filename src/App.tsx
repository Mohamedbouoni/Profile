import { useState, useEffect } from 'react';
import { HeroSection } from './sections/HeroSection';
import { AboutSection } from './sections/AboutSection';
import { SkillsSection } from './sections/SkillsSection';
import { ExperienceSection } from './sections/ExperienceSection';
import { ProjectsSection } from './sections/ProjectsSection';
import { CreatorSection } from './sections/CreatorSection';
import { TestimonialsSection } from './sections/TestimonialsSection';
import { CertificationsSection } from './sections/CertificationsSection';
import { BlogSection } from './sections/BlogSection';
import { ContactSection } from './sections/ContactSection';
import { Download, Sparkles } from 'lucide-react';

export default function App() {
  const [loading, setLoading] = useState(true);
  const [cursorPos, setCursorPos] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  // Trigger fake high-tech loading screen
  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1500);
    return () => clearTimeout(timer);
  }, []);

  // Track mouse movements for custom cursor
  useEffect(() => {
    const updateCursor = (e: MouseEvent) => {
      setCursorPos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', updateCursor);
    return () => window.removeEventListener('mousemove', updateCursor);
  }, []);

  // Track hover status over clickable items
  useEffect(() => {
    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (
        target.tagName === 'BUTTON' || 
        target.tagName === 'A' || 
        target.closest('a') || 
        target.closest('button') ||
        target.classList.contains('node-group') ||
        target.closest('.project-row')
      ) {
        setIsHovering(true);
      } else {
        setIsHovering(false);
      }
    };
    window.addEventListener('mouseover', handleMouseOver);
    return () => window.removeEventListener('mouseover', handleMouseOver);
  }, []);

  // Track scrolling active sections
  useEffect(() => {
    const sections = ['home', 'about', 'skills', 'experience', 'projects', 'creator', 'contact'];
    const handleScroll = () => {
      const scrollPos = window.scrollY + 200;
      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const offsetTop = el.offsetTop;
          const offsetHeight = el.offsetHeight;
          if (scrollPos >= offsetTop && scrollPos < offsetTop + offsetHeight) {
            setActiveSection(section);
            break;
          }
        }
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  if (loading) {
    return (
      <div style={{
        position: 'fixed',
        inset: 0,
        backgroundColor: '#08090d',
        zIndex: 99999,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '20px',
        fontFamily: 'var(--font-mono)'
      }}>
        {/* Glowing loader */}
        <div style={{
          width: '50px',
          height: '50px',
          borderRadius: '50%',
          border: '2px solid rgba(6, 182, 212, 0.1)',
          borderTopColor: 'var(--secondary)',
          animation: 'spin-loader 1s linear infinite',
          boxShadow: '0 0 15px var(--secondary-glow)'
        }} />
        
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '6px' }}>
          <span style={{ fontSize: '0.8rem', color: 'var(--secondary-light)', fontWeight: 600, letterSpacing: '0.15em' }}>
            INITIALIZING CORE PROFILE...
          </span>
          <span style={{ fontSize: '0.65rem', color: 'var(--text-muted)' }}>
            establishing secure sockets connection
          </span>
        </div>

        <style dangerouslySetInnerHTML={{__html: `
          @keyframes spin-loader {
            to { transform: rotate(360deg); }
          }
        `}} />
      </div>
    );
  }

  return (
    <>
      {/* Custom Cursor Followers */}
      <div 
        className={`custom-cursor ${isHovering ? 'hovering' : ''}`}
        style={{ left: `${cursorPos.x}px`, top: `${cursorPos.y}px` }}
      />
      <div 
        className="custom-cursor-inner"
        style={{ left: `${cursorPos.x}px`, top: `${cursorPos.y}px` }}
      />

      {/* Global Background Elements */}
      <div className="aurora-container">
        <div className="aurora aurora-1" />
        <div className="aurora aurora-2" />
        <div className="aurora aurora-3" />
      </div>
      <div className="noise-overlay" />

      {/* Navigation Header */}
      <nav style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        height: '70px',
        background: 'rgba(5, 6, 10, 0.65)',
        backdropFilter: 'blur(16px)',
        WebkitBackdropFilter: 'blur(16px)',
        borderBottom: '1px solid var(--border-color)',
        zIndex: 1000,
        display: 'flex',
        alignItems: 'center'
      }}>
        <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          
          {/* Logo */}
          <div 
            onClick={() => scrollToSection('home')}
            style={{ fontSize: '1.25rem', fontWeight: 800, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '6px' }}
          >
            <span style={{ background: 'linear-gradient(135deg, var(--secondary) 0%, var(--primary) 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text', fontSize: '1.4rem' }}>
              MB
            </span>
            <span style={{ fontSize: '0.65rem', color: 'var(--text-muted)', fontFamily: 'var(--font-mono)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '4px', padding: '1px 4px' }}>
              v2.6
            </span>
          </div>

          {/* Navigation Links */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '30px' }} className="nav-links">
            <button 
              onClick={() => scrollToSection('home')} 
              style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: '0.85rem', fontWeight: 500, color: activeSection === 'home' ? 'var(--secondary-light)' : 'var(--text-secondary)', transition: 'var(--transition-fast)' }}
            >
              Home
            </button>
            <button 
              onClick={() => scrollToSection('about')} 
              style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: '0.85rem', fontWeight: 500, color: activeSection === 'about' ? 'var(--secondary-light)' : 'var(--text-secondary)', transition: 'var(--transition-fast)' }}
            >
              About
            </button>
            <button 
              onClick={() => scrollToSection('skills')} 
              style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: '0.85rem', fontWeight: 500, color: activeSection === 'skills' ? 'var(--secondary-light)' : 'var(--text-secondary)', transition: 'var(--transition-fast)' }}
            >
              Skills
            </button>
            <button 
              onClick={() => scrollToSection('experience')} 
              style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: '0.85rem', fontWeight: 500, color: activeSection === 'experience' ? 'var(--secondary-light)' : 'var(--text-secondary)', transition: 'var(--transition-fast)' }}
            >
              Experience
            </button>
            <button 
              onClick={() => scrollToSection('projects')} 
              style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: '0.85rem', fontWeight: 500, color: activeSection === 'projects' ? 'var(--secondary-light)' : 'var(--text-secondary)', transition: 'var(--transition-fast)' }}
            >
              Projects
            </button>
            <button 
              onClick={() => scrollToSection('contact')} 
              style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: '0.85rem', fontWeight: 500, color: activeSection === 'contact' ? 'var(--secondary-light)' : 'var(--text-secondary)', transition: 'var(--transition-fast)' }}
            >
              Contact
            </button>
          </div>

          {/* Action CTA */}
          <div>
            <a href="/cv_resume.pdf" download="Mohamed_Bouaouni_Resume.pdf" className="outline-btn" style={{ padding: '8px 16px', fontSize: '0.8rem', gap: '6px' }}>
              Download CV <Download size={12} />
            </a>
          </div>

        </div>
      </nav>

      {/* Main Layout Sections */}
      <main style={{ position: 'relative', zIndex: 1 }}>
        <HeroSection onScrollToSection={scrollToSection} />
        <AboutSection />
        <SkillsSection />
        <ExperienceSection />
        <ProjectsSection />
        <CreatorSection />
        <TestimonialsSection />
        <CertificationsSection />
        <BlogSection />
        <ContactSection />
      </main>

      {/* Footer */}
      <footer style={{
        padding: '30px 0',
        background: 'rgba(5, 5, 8, 0.8)',
        borderTop: '1px solid var(--border-color)',
        textAlign: 'center',
        fontSize: '0.75rem',
        color: 'var(--text-muted)'
      }}>
        <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '14px' }}>
          <span>© 2026 Mohamed Bouaouni. All Rights Reserved.</span>
          <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
            Built with React, Vite & Framer Motion <Sparkles size={10} style={{ color: 'var(--secondary)' }} />
          </span>
        </div>
      </footer>

      {/* Media query overrides for mobile navigation */}
      <style dangerouslySetInnerHTML={{__html: `
        @media (max-width: 768px) {
          .nav-links {
            display: none !important;
          }
        }
      `}} />
    </>
  );
}
