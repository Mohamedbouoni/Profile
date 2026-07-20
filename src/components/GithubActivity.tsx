import React from 'react';

export const GithubActivity: React.FC = () => {
  // Generate mock contribution calendar grid (6 months, weeks)
  const columns = 24; // 24 weeks
  const rows = 7; // 7 days/week
  
  // Custom contribution levels (0 = none, 1-3 = low to high commits)
  const grid: number[][] = Array.from({ length: columns }, (_, colIdx) =>
    Array.from({ length: rows }, (_, rowIdx) => {
      // Create some beautiful wave-like activity patterns
      const rand = Math.sin(colIdx * 0.5) * Math.cos(rowIdx * 0.7) + Math.random() * 0.5;
      if (rand < 0) return 0;
      if (rand < 0.4) return 1;
      if (rand < 0.8) return 2;
      return 3;
    })
  );

  const getColor = (level: number) => {
    switch (level) {
      case 3: return '#10b981'; // bright green
      case 2: return '#059669'; // medium green
      case 1: return '#065f46'; // dark green
      default: return '#111827'; // empty / very dark gray
    }
  };

  const languages = [
    { name: 'Python', percent: 42, color: 'var(--secondary)' },
    { name: 'TypeScript', percent: 28, color: 'var(--primary-light)' },
    { name: 'JavaScript', percent: 15, color: '#f59e0b' },
    { name: 'Go', percent: 8, color: '#00add8' },
    { name: 'Other', percent: 7, color: 'var(--text-muted)' }
  ];

  return (
    <div style={{ padding: '16px', display: 'flex', flexDirection: 'column', height: '100%', justifyContent: 'space-between' }}>
      <div>
        <h3 style={{ fontSize: '1.1rem', fontWeight: 600, color: 'var(--text-primary)', marginBottom: '4px' }}>GitHub Activity</h3>
        <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', marginBottom: '14px' }}>Recent contributions</p>
      </div>

      {/* Grid Wrapper */}
      <div style={{ overflowX: 'auto', paddingBottom: '6px' }}>
        <div style={{ display: 'flex', gap: '3px', minWidth: '220px' }}>
          {grid.map((col, cIdx) => (
            <div key={cIdx} style={{ display: 'flex', flexDirection: 'column', gap: '3px' }}>
              {col.map((level, rIdx) => (
                <div
                  key={rIdx}
                  style={{
                    width: '9px',
                    height: '9px',
                    backgroundColor: getColor(level),
                    borderRadius: '2px',
                    boxShadow: level > 1 ? `0 0 4px ${getColor(level)}80` : 'none',
                    transition: 'all 0.2s',
                    cursor: 'pointer'
                  }}
                  title={`${level === 0 ? 'No' : level * 3} contributions`}
                  onMouseEnter={(e) => {
                    const el = e.currentTarget;
                    el.style.transform = 'scale(1.3)';
                    el.style.zIndex = '5';
                  }}
                  onMouseLeave={(e) => {
                    const el = e.currentTarget;
                    el.style.transform = 'none';
                    el.style.zIndex = 'auto';
                  }}
                />
              ))}
            </div>
          ))}
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.65rem', color: 'var(--text-muted)', marginTop: '6px', paddingRight: '10px' }}>
          <span>Jan</span>
          <span>Feb</span>
          <span>Mar</span>
          <span>Apr</span>
          <span>May</span>
          <span>Jun</span>
        </div>
      </div>

      {/* Stats and Top Languages */}
      <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: '14px', marginTop: '10px' }}>
        {/* Language percentages */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
          <span style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-primary)' }}>Top Languages</span>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '5px' }}>
            {languages.map((lang) => (
              <div key={lang.name}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.7rem', color: 'var(--text-secondary)', marginBottom: '2px' }}>
                  <span>{lang.name}</span>
                  <span>{lang.percent}%</span>
                </div>
                <div style={{ height: '4px', background: 'rgba(255,255,255,0.05)', borderRadius: '2px', overflow: 'hidden' }}>
                  <div style={{ width: `${lang.percent}%`, height: '100%', backgroundColor: lang.color, borderRadius: '2px' }} />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Quantified Metrics */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px', background: 'rgba(255,255,255,0.01)', border: '1px solid rgba(255,255,255,0.03)', borderRadius: '8px', padding: '8px' }}>
          <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
            <span style={{ fontSize: '0.65rem', color: 'var(--text-muted)' }}>Commits</span>
            <span style={{ fontSize: '0.95rem', fontWeight: 700, color: '#10b981', fontFamily: 'var(--font-mono)' }}>1,337</span>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
            <span style={{ fontSize: '0.65rem', color: 'var(--text-muted)' }}>Repos</span>
            <span style={{ fontSize: '0.95rem', fontWeight: 700, color: 'var(--text-primary)', fontFamily: 'var(--font-mono)' }}>52</span>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
            <span style={{ fontSize: '0.65rem', color: 'var(--text-muted)' }}>Stars</span>
            <span style={{ fontSize: '0.95rem', fontWeight: 700, color: '#f59e0b', fontFamily: 'var(--font-mono)' }}>89</span>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
            <span style={{ fontSize: '0.65rem', color: 'var(--text-muted)' }}>Followers</span>
            <span style={{ fontSize: '0.95rem', fontWeight: 700, color: 'var(--secondary)', fontFamily: 'var(--font-mono)' }}>42</span>
          </div>
        </div>
      </div>
    </div>
  );
};
