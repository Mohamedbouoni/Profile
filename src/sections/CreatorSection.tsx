import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Eye, Play, ExternalLink } from 'lucide-react';
import { YoutubeIcon as Youtube } from '../components/BrandIcons';

export const CreatorSection: React.FC = () => {
  const [subscriberCount, setSubscriberCount] = useState(165000);

  // Animated subscriber counter effect
  useEffect(() => {
    const end = 172840;
    const duration = 2000; // ms
    const increment = (end - subscriberCount) / (duration / 16); // 60fps
    
    let current = subscriberCount;
    const timer = setInterval(() => {
      current += increment;
      if (current >= end) {
        setSubscriberCount(end);
        clearInterval(timer);
      } else {
        setSubscriberCount(Math.floor(current));
      }
    }, 16);

    return () => clearInterval(timer);
  }, []);

  const videos = [
    {
      title: 'Building a production-grade LLM Gateway with FastAPI & Redis',
      duration: '18:42',
      views: '45K views',
      published: '2 weeks ago',
      category: 'AI Infrastructure'
    },
    {
      title: 'Kubernetes Cluster Setup for Python WebSockets and State Syncing',
      duration: '24:15',
      views: '62K views',
      published: '1 month ago',
      category: 'DevOps'
    },
    {
      title: 'Kong Gateway vs NGINX: Routing API traffic in 2026',
      duration: '15:10',
      views: '38K views',
      published: '2 months ago',
      category: 'Backend'
    }
  ];

  return (
    <section id="creator" className="section-padding" style={{ position: 'relative' }}>
      <div className="container">
        
        {/* Header */}
        <div className="section-title-wrap">
          <h2 className="section-title text-gradient-purple">Tech Content Creator</h2>
          <p className="section-subtitle">
            Sharing systems architecture guides, developer setups, and cloud deep-dives.
          </p>
        </div>

        {/* Channels Stats Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '20px', marginBottom: '40px' }}>
          
          {/* Sub Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="glass-card"
            style={{ padding: '24px', display: 'flex', alignItems: 'center', gap: '20px', borderLeft: '4px solid #ef4444' }}
          >
            <div style={{ background: 'rgba(239,68,68,0.08)', borderRadius: '12px', padding: '14px', color: '#ef4444' }}>
              <Youtube size={32} />
            </div>
            <div>
              <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>YouTube Subscribers</span>
              <h3 style={{ fontSize: '1.8rem', fontWeight: 800, color: 'var(--text-primary)', fontFamily: 'var(--font-mono)', marginTop: '4px' }}>
                {subscriberCount.toLocaleString()}+
              </h3>
            </div>
          </motion.div>

          {/* Views Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="glass-card"
            style={{ padding: '24px', display: 'flex', alignItems: 'center', gap: '20px', borderLeft: '4px solid var(--secondary)' }}
          >
            <div style={{ background: 'rgba(6,182,212,0.08)', borderRadius: '12px', padding: '14px', color: 'var(--secondary)' }}>
              <Eye size={32} />
            </div>
            <div>
              <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Total Channel Views</span>
              <h3 style={{ fontSize: '1.8rem', fontWeight: 800, color: 'var(--text-primary)', fontFamily: 'var(--font-mono)', marginTop: '4px' }}>
                60M+
              </h3>
            </div>
          </motion.div>

          {/* Video Count Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="glass-card"
            style={{ padding: '24px', display: 'flex', alignItems: 'center', gap: '20px', borderLeft: '4px solid var(--primary-light)' }}
          >
            <div style={{ background: 'rgba(129,140,248,0.08)', borderRadius: '12px', padding: '14px', color: 'var(--primary-light)' }}>
              <Play size={32} />
            </div>
            <div>
              <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Tutorials Uploaded</span>
              <h3 style={{ fontSize: '1.8rem', fontWeight: 800, color: 'var(--text-primary)', fontFamily: 'var(--font-mono)', marginTop: '4px' }}>
                120+
              </h3>
            </div>
          </motion.div>

        </div>

        {/* Video Upload Grid */}
        <div>
          <h3 style={{ fontSize: '1.2rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '16px' }}>Latest Tech Deep-Dives</h3>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '20px' }}>
            {videos.map((vid, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="glass-card video-card"
                style={{ padding: '20px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', minHeight: '180px', cursor: 'pointer' }}
              >
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
                    <span style={{ fontSize: '0.65rem', background: 'rgba(255,255,255,0.04)', color: 'var(--text-secondary)', padding: '2px 8px', borderRadius: '4px', border: '1px solid rgba(255,255,255,0.05)' }}>
                      {vid.category}
                    </span>
                    <span style={{ fontSize: '0.65rem', color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>{vid.duration}</span>
                  </div>
                  
                  <h4 style={{ fontSize: '0.9rem', fontWeight: 600, color: 'var(--text-primary)', lineHeight: '1.4' }}>
                    {vid.title}
                  </h4>
                </div>

                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid rgba(255,255,255,0.04)', paddingTop: '12px', marginTop: '12px' }}>
                  <div style={{ display: 'flex', gap: '8px', fontSize: '0.7rem', color: 'var(--text-muted)' }}>
                    <span>{vid.views}</span>
                    <span>•</span>
                    <span>{vid.published}</span>
                  </div>
                  <span style={{ color: '#ef4444', display: 'flex', alignItems: 'center', gap: '4px', fontSize: '0.75rem', fontWeight: 600 }}>
                    Watch <ExternalLink size={10} />
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

      </div>

      <style dangerouslySetInnerHTML={{__html: `
        .video-card:hover {
          border-color: #ef4444 !important;
          box-shadow: 0 10px 30px rgba(239,68,68,0.05) !important;
        }
      `}} />
    </section>
  );
};
