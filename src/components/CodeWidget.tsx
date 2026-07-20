import React, { useState } from 'react';

export const CodeWidget: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'developer' | 'interests'>('developer');

  const developerCode = `const developer = {
  name: "Mohamed Bouaouni",
  role: "Software Engineer",
  focus: ["AI Systems", "Backend", "DevOps"],
  loves: ["Building", "Learning", "Solving"],
  currently: "Building scalable AI products"
};`;

  const interestsCode = `const interests = {
  tech: ["Multi-Agent Orchestration", "LLM Routing"],
  infra: ["GitOps", "Kubernetes Operator Patterns"],
  hobbies: ["Cybersecurity CTFs", "Creator Tech"],
  location: "Sousse, Tunis (UTC+1)"
};`;

  const renderHighlightedCode = (code: string) => {
    return code.split('\n').map((line, idx) => {
      // Very basic syntax highlighter for rendering
      let processed = line;
      
      // Keywords
      processed = processed.replace(/(const|let|var)\b/g, '<span style="color:#f472b6">$1</span>');
      // Values/Strings
      processed = processed.replace(/(["'])(.*?)(["'])/g, '<span style="color:#34d399">$1$2$3</span>');
      // Numbers
      processed = processed.replace(/\b(\d+)\b/g, '<span style="color:#fbbf24">$1</span>');
      // Keys
      processed = processed.replace(/\b(\w+)(?=\s*:)/g, '<span style="color:#60a5fa">$1</span>');
      // Comments
      processed = processed.replace(/(\/\/.*)/g, '<span style="color:#6b7280">$1</span>');

      return (
        <div key={idx} style={{ display: 'flex', fontSize: '0.8rem', lineHeight: '1.6', fontFamily: 'var(--font-mono)' }}>
          <span style={{ width: '24px', color: '#4b5563', userSelect: 'none', textAlign: 'right', paddingRight: '8px', fontSize: '0.75rem' }}>{idx + 1}</span>
          <span dangerouslySetInnerHTML={{ __html: processed }} />
        </div>
      );
    });
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', background: '#08090d', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.04)', overflow: 'hidden' }}>
      {/* Window Title Bar */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: '#0e1017', padding: '10px 14px', borderBottom: '1px solid rgba(255,255,255,0.03)' }}>
        <div style={{ display: 'flex', gap: '6px' }}>
          <div style={{ width: '10px', height: '10px', borderRadius: '50%', backgroundColor: '#ef4444' }} />
          <div style={{ width: '10px', height: '10px', borderRadius: '50%', backgroundColor: '#eab308' }} />
          <div style={{ width: '10px', height: '10px', borderRadius: '50%', backgroundColor: '#22c55e' }} />
        </div>
        
        {/* Tabs */}
        <div style={{ display: 'flex', gap: '8px' }}>
          <button 
            onClick={() => setActiveTab('developer')}
            style={{
              background: activeTab === 'developer' ? 'rgba(255,255,255,0.05)' : 'transparent',
              border: 'none',
              color: activeTab === 'developer' ? 'var(--text-primary)' : 'var(--text-muted)',
              fontSize: '0.75rem',
              padding: '3px 10px',
              borderRadius: '4px',
              cursor: 'pointer',
              fontWeight: 500,
              fontFamily: 'var(--font-heading)',
              transition: 'all 0.2s'
            }}
          >
            About Me
          </button>
          <button 
            onClick={() => setActiveTab('interests')}
            style={{
              background: activeTab === 'interests' ? 'rgba(255,255,255,0.05)' : 'transparent',
              border: 'none',
              color: activeTab === 'interests' ? 'var(--text-primary)' : 'var(--text-muted)',
              fontSize: '0.75rem',
              padding: '3px 10px',
              borderRadius: '4px',
              cursor: 'pointer',
              fontWeight: 500,
              fontFamily: 'var(--font-heading)',
              transition: 'all 0.2s'
            }}
          >
            Interests
          </button>
        </div>

        <span style={{ fontSize: '0.65rem', color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>typescript</span>
      </div>

      {/* Code Editor Body */}
      <div style={{ flex: 1, padding: '16px', overflowY: 'auto', backgroundColor: '#07080b', minHeight: '140px' }}>
        {activeTab === 'developer' ? renderHighlightedCode(developerCode) : renderHighlightedCode(interestsCode)}
      </div>

      <div style={{ padding: '6px 14px', background: '#0e1017', borderTop: '1px solid rgba(255,255,255,0.03)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <span style={{ fontSize: '0.65rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '4px' }}>
          <span style={{ width: '5px', height: '5px', borderRadius: '50%', backgroundColor: '#22c55e' }} />
          Status: Ready
        </span>
        <span style={{ fontSize: '0.65rem', color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>UTF-8  LF  Tab: 2</span>
      </div>
    </div>
  );
};
