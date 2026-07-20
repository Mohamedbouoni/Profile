import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, Clock, ArrowRight } from 'lucide-react';

interface Article {
  title: string;
  excerpt: string;
  date: string;
  readTime: string;
  tag: string;
  link: string;
}

export const BlogSection: React.FC = () => {
  const articles: Article[] = [
    {
      title: 'How to Build an LLM Gateway with FastAPI and PII Sanitization',
      excerpt: 'Learn how to intercept LLM requests at the gateway level, evaluate user intents, and run regex/named-entity recognition scrubbers to block leakages.',
      date: 'June 12, 2026',
      readTime: '8 min read',
      tag: 'AI Security',
      link: '#'
    },
    {
      title: 'Scaling WebSockets Streams on Kubernetes using Redis pub/sub',
      excerpt: 'An architectural deep-dive on sync models. Maintain persistent connection states across container replicas while routing response chunks.',
      date: 'May 28, 2026',
      readTime: '12 min read',
      tag: 'Infrastructure',
      link: '#'
    },
    {
      title: 'Cost-optimal LLM Routing: Dynamic Model Selections',
      excerpt: 'How to build dynamic fallback routers. Select GPT-4o for complex tasks and cascade down to Gemini Flash or Ollama to lower budget usage.',
      date: 'April 05, 2026',
      readTime: '6 min read',
      tag: 'AI Engineering',
      link: '#'
    }
  ];

  return (
    <section id="blog" className="section-padding" style={{ position: 'relative' }}>
      <div className="container">
        
        {/* Header */}
        <div className="section-title-wrap">
          <h2 className="section-title text-gradient-purple">Technical Publications</h2>
          <p className="section-subtitle">
            Sharing guides on API pipelines, container structures, and prompt orchestration mechanisms.
          </p>
        </div>

        {/* Grid layout */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '20px', marginTop: '30px' }}>
          {articles.map((art, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.15 }}
              className="glass-card article-item"
              style={{ padding: '24px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', minHeight: '220px', cursor: 'pointer' }}
            >
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                  <span style={{ fontSize: '0.65rem', background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.05)', color: 'var(--secondary-light)', padding: '2px 8px', borderRadius: '4px' }}>
                    {art.tag}
                  </span>
                  
                  <div style={{ display: 'flex', gap: '8px', fontSize: '0.65rem', color: 'var(--text-muted)' }}>
                    <span style={{ display: 'flex', alignItems: 'center', gap: '2px' }}><Calendar size={10} /> {art.date}</span>
                  </div>
                </div>

                <h3 style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--text-primary)', lineHeight: '1.4', marginBottom: '8px' }}>
                  {art.title}
                </h3>
                
                <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', lineHeight: '1.5' }}>
                  {art.excerpt}
                </p>
              </div>

              <div style={{ borderTop: '1px solid rgba(255,255,255,0.04)', paddingTop: '12px', marginTop: '16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontSize: '0.65rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '4px' }}>
                  <Clock size={10} /> {art.readTime}
                </span>
                
                <span style={{ fontSize: '0.75rem', color: 'var(--secondary)', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '4px' }} className="read-more-text">
                  Read Article <ArrowRight size={12} />
                </span>
              </div>
            </motion.div>
          ))}
        </div>

      </div>

      <style dangerouslySetInnerHTML={{__html: `
        .article-item:hover {
          border-color: var(--secondary) !important;
        }
        .article-item:hover .read-more-text {
          color: var(--secondary-light) !important;
          gap: 8px !important;
        }
        .read-more-text {
          transition: all 0.3s ease;
        }
      `}} />
    </section>
  );
};
