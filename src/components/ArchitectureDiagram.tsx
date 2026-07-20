import React, { useState } from 'react';

interface NodeInfo {
  title: string;
  desc: string;
  metrics: string;
}

const architectureDetails: Record<string, NodeInfo> = {
  user: {
    title: 'Client Web Application',
    desc: 'React SPA serving as the management dashboard and real-time interaction portal.',
    metrics: 'Active Websocket streams | HTTP/2'
  },
  frontend: {
    title: 'React Frontend',
    desc: 'Responsive user interface built with TypeScript, tracking user dashboard inputs and rendering real-time streaming tokens.',
    metrics: 'Load Time: < 0.6s | FPS: 60'
  },
  backend: {
    title: 'FastAPI Backend',
    desc: 'High-performance asynchronous API service built in Python. Handles database interactions, WebSockets connection management, and core business logic.',
    metrics: 'Response: < 15ms | Async Event Loop'
  },
  gateway: {
    title: 'AI Gateway (Kong / Custom)',
    desc: 'Central control plane managing intent classification, PII auditing, token budgeting, and governance policies before forwarding to LLM providers.',
    metrics: 'Routing Latency: < 4ms | Policy Engine'
  },
  redis: {
    title: 'Redis Cache & Session Store',
    desc: 'Distributed in-memory store for WebSockets session sync, message history, rate limiters, and dynamic routing tables.',
    metrics: 'Reads: < 1ms | Writes: < 1.2ms'
  },
  openai: {
    title: 'OpenAI API (GPT-4o/o1)',
    desc: 'Standard model vendor for complex reasoning, tool calling, and structuring datasets.',
    metrics: 'TTFT: ~120ms | Function Calling'
  },
  claude: {
    title: 'Anthropic Claude 3.5 Sonnet',
    desc: 'Model endpoint optimized for system coding, reasoning, and processing long-context text inputs.',
    metrics: 'TTFT: ~160ms | High-Accuracy Code'
  },
  gemini: {
    title: 'Google Gemini Pro / Flash',
    desc: 'API node leveraged for low-cost token throughput and massive context windows.',
    metrics: 'TTFT: ~90ms | Multimodal Processing'
  },
  ollama: {
    title: 'Local Ollama Instance (Llama3)',
    desc: 'On-premise LLM server running inside local Kubernetes clusters for cost reduction, offline mockups, and sensitive PII processing.',
    metrics: 'TTFT: ~40ms | Zero External Cost'
  },
  infra: {
    title: 'Kubernetes & Docker',
    desc: 'Orchestrating services under high loads. Automated horizontal pod autoscalers scale replicas based on queue lengths.',
    metrics: 'Replicas: Auto | Cluster Uptime: 99.99%'
  },
  monitor: {
    title: 'Monitoring & Observability',
    desc: 'Prometheus scrapers compiling telemetry logs and metrics, aggregated dynamically inside custom Grafana dashboards.',
    metrics: 'Logs Scraped: 12k/min | Alert Rules Active'
  }
};

export const ArchitectureDiagram: React.FC = () => {
  const [activeNode, setActiveNode] = useState<string>('gateway');

  const node = architectureDetails[activeNode] || architectureDetails.gateway;

  return (
    <div style={{ padding: '16px', display: 'flex', flexDirection: 'column', height: '100%' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
        <h3 style={{ fontSize: '1.1rem', fontWeight: 600, color: 'var(--text-primary)' }}>System Architecture</h3>
        <span style={{ fontSize: '0.75rem', color: 'var(--secondary-light)', cursor: 'default' }}>Hover nodes to inspect</span>
      </div>

      {/* SVG Diagram Canvas */}
      <div style={{ flex: 1, minHeight: '260px', display: 'flex', justifyContent: 'center', alignItems: 'center', background: 'rgba(5, 5, 8, 0.3)', borderRadius: '12px', padding: '10px', border: '1px solid rgba(255,255,255,0.03)' }}>
        <svg viewBox="0 0 540 280" style={{ width: '100%', height: '100%', maxHeight: '250px' }}>
          <defs>
            <linearGradient id="primaryGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#4f46e5" />
              <stop offset="100%" stopColor="#818cf8" />
            </linearGradient>
            <linearGradient id="secondaryGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#06b6d4" />
              <stop offset="100%" stopColor="#22d3ee" />
            </linearGradient>
            <linearGradient id="purpleGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#7c3aed" />
              <stop offset="100%" stopColor="#a855f7" />
            </linearGradient>
            
            <filter id="shadowGlow" x="-20%" y="-20%" width="140%" height="140%">
              <feDropShadow dx="0" dy="2" stdDeviation="4" floodColor="#06b6d4" floodOpacity="0.3" />
            </filter>
          </defs>

          {/* Connection Lines (Paths) */}
          {/* User -> Frontend */}
          <path d="M 270 20 L 270 50" stroke="rgba(255,255,255,0.15)" strokeWidth="1.5" fill="none" />
          <path d="M 270 20 L 270 50" stroke="var(--secondary)" strokeWidth="1.5" fill="none" strokeDasharray="6 6" className="flow-dash" />

          {/* Frontend -> Backend */}
          <path d="M 270 80 L 270 110" stroke="rgba(255,255,255,0.15)" strokeWidth="1.5" fill="none" />
          <path d="M 270 80 L 270 110" stroke="var(--primary)" strokeWidth="1.5" fill="none" strokeDasharray="6 6" className="flow-dash-reverse" />

          {/* Backend -> Redis */}
          <path d="M 340 125 L 430 125" stroke="rgba(255,255,255,0.15)" strokeWidth="1.5" fill="none" />
          <path d="M 340 125 L 430 125" stroke="var(--accent-purple)" strokeWidth="1.5" fill="none" strokeDasharray="5 5" className="flow-dash" />

          {/* Backend -> AI Gateway */}
          <path d="M 270 140 L 270 170" stroke="rgba(255,255,255,0.15)" strokeWidth="1.5" fill="none" />
          <path d="M 270 140 L 270 170" stroke="var(--secondary)" strokeWidth="1.5" fill="none" strokeDasharray="6 6" className="flow-dash" />

          {/* AI Gateway -> LLM Nodes */}
          {/* OpenAI */}
          <path d="M 220 185 L 120 220" stroke="rgba(255,255,255,0.12)" strokeWidth="1.2" fill="none" />
          <path d="M 220 185 L 120 220" stroke="var(--secondary)" strokeWidth="1.2" fill="none" strokeDasharray="4 4" className="flow-dash" />
          
          {/* Claude */}
          <path d="M 245 195 L 220 220" stroke="rgba(255,255,255,0.12)" strokeWidth="1.2" fill="none" />
          <path d="M 245 195 L 220 220" stroke="var(--primary)" strokeWidth="1.2" fill="none" strokeDasharray="4 4" className="flow-dash" />

          {/* Gemini */}
          <path d="M 295 195 L 320 220" stroke="rgba(255,255,255,0.12)" strokeWidth="1.2" fill="none" />
          <path d="M 295 195 L 320 220" stroke="var(--primary)" strokeWidth="1.2" fill="none" strokeDasharray="4 4" className="flow-dash" />

          {/* Ollama */}
          <path d="M 320 185 L 420 220" stroke="rgba(255,255,255,0.12)" strokeWidth="1.2" fill="none" />
          <path d="M 320 185 L 420 220" stroke="var(--secondary)" strokeWidth="1.2" fill="none" strokeDasharray="4 4" className="flow-dash" />

          {/* Nodes (Interactive Rectangles & Circles) */}
          
          {/* User Node */}
          <g className="node-group" onMouseEnter={() => setActiveNode('user')}>
            <rect x="220" y="2" width="100" height="24" rx="4" fill={activeNode === 'user' ? 'url(#secondaryGrad)' : '#161722'} stroke={activeNode === 'user' ? '#fff' : 'rgba(255,255,255,0.1)'} style={{ cursor: 'pointer', transition: 'all 0.3s' }} />
            <text x="270" y="17" textAnchor="middle" fill={activeNode === 'user' ? '#000' : '#d1d5db'} fontSize="9" fontWeight="600" style={{ cursor: 'pointer', pointerEvents: 'none' }}>User</text>
          </g>

          {/* Frontend Node */}
          <g className="node-group" onMouseEnter={() => setActiveNode('frontend')}>
            <rect x="200" y="50" width="140" height="30" rx="6" fill={activeNode === 'frontend' ? 'url(#secondaryGrad)' : '#181a27'} stroke={activeNode === 'frontend' ? '#06b6d4' : 'rgba(255,255,255,0.1)'} style={{ cursor: 'pointer', transition: 'all 0.3s' }} />
            <text x="270" y="69" textAnchor="middle" fill="#fff" fontSize="10" fontWeight="500" style={{ cursor: 'pointer', pointerEvents: 'none' }}>React Frontend</text>
          </g>

          {/* Backend Node */}
          <g className="node-group" onMouseEnter={() => setActiveNode('backend')}>
            <rect x="200" y="110" width="140" height="30" rx="6" fill={activeNode === 'backend' ? 'url(#primaryGrad)' : '#181a27'} stroke={activeNode === 'backend' ? '#818cf8' : 'rgba(255,255,255,0.1)'} style={{ cursor: 'pointer', transition: 'all 0.3s' }} />
            <text x="270" y="129" textAnchor="middle" fill="#fff" fontSize="10" fontWeight="500" style={{ cursor: 'pointer', pointerEvents: 'none' }}>FastAPI Backend</text>
          </g>

          {/* Redis Node */}
          <g className="node-group" onMouseEnter={() => setActiveNode('redis')}>
            <rect x="430" y="110" width="80" height="30" rx="6" fill={activeNode === 'redis' ? 'url(#purpleGrad)' : '#1a1426'} stroke={activeNode === 'redis' ? '#a855f7' : 'rgba(168,85,247,0.2)'} style={{ cursor: 'pointer', transition: 'all 0.3s' }} />
            <text x="470" y="129" textAnchor="middle" fill="#fff" fontSize="10" fontWeight="500" style={{ cursor: 'pointer', pointerEvents: 'none' }}>Redis Cache</text>
          </g>

          {/* AI Gateway Node */}
          <g className="node-group" onMouseEnter={() => setActiveNode('gateway')}>
            <rect x="180" y="170" width="180" height="30" rx="6" fill={activeNode === 'gateway' ? 'rgba(6, 182, 212, 0.15)' : 'rgba(10, 11, 16, 0.8)'} stroke={activeNode === 'gateway' ? '#06b6d4' : 'rgba(6, 182, 212, 0.4)'} strokeWidth="1.5" style={{ cursor: 'pointer', transition: 'all 0.3s' }} filter="url(#shadowGlow)" />
            <text x="270" y="189" textAnchor="middle" fill={activeNode === 'gateway' ? '#22d3ee' : '#e5e7eb'} fontSize="10" fontWeight="700" style={{ cursor: 'pointer', pointerEvents: 'none' }}>AI Gateway / Router</text>
          </g>

          {/* Model Vendor: OpenAI */}
          <g className="node-group" onMouseEnter={() => setActiveNode('openai')}>
            <rect x="70" y="220" width="70" height="24" rx="4" fill={activeNode === 'openai' ? 'url(#secondaryGrad)' : '#10171d'} stroke={activeNode === 'openai' ? '#22d3ee' : 'rgba(255,255,255,0.08)'} style={{ cursor: 'pointer', transition: 'all 0.3s' }} />
            <text x="105" y="235" textAnchor="middle" fill={activeNode === 'openai' ? '#000' : '#9ca3af'} fontSize="9" fontWeight="500" style={{ cursor: 'pointer', pointerEvents: 'none' }}>OpenAI</text>
          </g>

          {/* Model Vendor: Claude */}
          <g className="node-group" onMouseEnter={() => setActiveNode('claude')}>
            <rect x="170" y="220" width="70" height="24" rx="4" fill={activeNode === 'claude' ? 'url(#primaryGrad)' : '#18151f'} stroke={activeNode === 'claude' ? '#818cf8' : 'rgba(255,255,255,0.08)'} style={{ cursor: 'pointer', transition: 'all 0.3s' }} />
            <text x="205" y="235" textAnchor="middle" fill={activeNode === 'claude' ? '#fff' : '#9ca3af'} fontSize="9" fontWeight="500" style={{ cursor: 'pointer', pointerEvents: 'none' }}>Claude</text>
          </g>

          {/* Model Vendor: Gemini */}
          <g className="node-group" onMouseEnter={() => setActiveNode('gemini')}>
            <rect x="270" y="220" width="70" height="24" rx="4" fill={activeNode === 'gemini' ? 'url(#primaryGrad)' : '#18151f'} stroke={activeNode === 'gemini' ? '#818cf8' : 'rgba(255,255,255,0.08)'} style={{ cursor: 'pointer', transition: 'all 0.3s' }} />
            <text x="305" y="235" textAnchor="middle" fill={activeNode === 'gemini' ? '#fff' : '#9ca3af'} fontSize="9" fontWeight="500" style={{ cursor: 'pointer', pointerEvents: 'none' }}>Gemini</text>
          </g>

          {/* Model Vendor: Ollama */}
          <g className="node-group" onMouseEnter={() => setActiveNode('ollama')}>
            <rect x="370" y="220" width="70" height="24" rx="4" fill={activeNode === 'ollama' ? 'url(#secondaryGrad)' : '#10171d'} stroke={activeNode === 'ollama' ? '#22d3ee' : 'rgba(255,255,255,0.08)'} style={{ cursor: 'pointer', transition: 'all 0.3s' }} />
            <text x="405" y="235" textAnchor="middle" fill={activeNode === 'ollama' ? '#000' : '#9ca3af'} fontSize="9" fontWeight="500" style={{ cursor: 'pointer', pointerEvents: 'none' }}>Ollama</text>
          </g>

          {/* Infrastructure Bar */}
          <g className="node-group" onMouseEnter={() => setActiveNode('infra')} transform="translate(100, 260)">
            <rect x="0" y="0" width="160" height="18" rx="4" fill={activeNode === 'infra' ? 'rgba(79, 70, 229, 0.2)' : 'rgba(255,255,255,0.02)'} stroke={activeNode === 'infra' ? 'var(--primary-light)' : 'rgba(255,255,255,0.05)'} style={{ cursor: 'pointer', transition: 'all 0.3s' }} />
            <text x="80" y="12" textAnchor="middle" fill="#6b7280" fontSize="8" style={{ cursor: 'pointer', pointerEvents: 'none' }}>Docker & Kubernetes Cluster</text>
          </g>

          {/* Monitoring Bar */}
          <g className="node-group" onMouseEnter={() => setActiveNode('monitor')} transform="translate(280, 260)">
            <rect x="0" y="0" width="160" height="18" rx="4" fill={activeNode === 'monitor' ? 'rgba(6, 182, 212, 0.2)' : 'rgba(255,255,255,0.02)'} stroke={activeNode === 'monitor' ? 'var(--secondary-light)' : 'rgba(255,255,255,0.05)'} style={{ cursor: 'pointer', transition: 'all 0.3s' }} />
            <text x="80" y="12" textAnchor="middle" fill="#6b7280" fontSize="8" style={{ cursor: 'pointer', pointerEvents: 'none' }}>Monitoring & Grafana Logging</text>
          </g>
        </svg>
      </div>

      {/* Node Details Panel */}
      <div style={{ marginTop: '14px', padding: '12px', background: 'rgba(255,255,255,0.02)', borderRadius: '8px', border: '1px solid rgba(255,255,255,0.04)', display: 'flex', flexDirection: 'column', gap: '4px', minHeight: '75px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <h4 style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--secondary-light)' }}>{node.title}</h4>
          <span style={{ fontSize: '0.7rem', color: '#10b981', background: 'rgba(16,185,129,0.08)', padding: '2px 6px', borderRadius: '4px', fontFamily: 'var(--font-mono)' }}>{node.metrics}</span>
        </div>
        <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', lineHeight: '1.4' }}>{node.desc}</p>
      </div>

      <style dangerouslySetInnerHTML={{__html: `
        @keyframes strokeDash {
          to {
            stroke-dashoffset: -20;
          }
        }
        .flow-dash {
          animation: strokeDash 1.2s linear infinite;
        }
        .flow-dash-reverse {
          animation: strokeDash 1.2s linear infinite reverse;
        }
        .node-group:hover rect {
          filter: brightness(1.2);
        }
      `}} />
    </div>
  );
};
