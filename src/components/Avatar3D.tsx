import React, { useState, useRef, MouseEvent } from 'react';

export const Avatar3D: React.FC = () => {
  const [rotate, setRotate] = useState({ x: 0, y: 0 });
  const [glowStyle, setGlowStyle] = useState<React.CSSProperties>({ opacity: 0 });
  const cardRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const card = cardRef.current;
    const rect = card.getBoundingClientRect();
    
    // Mouse coordinates relative to card center
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    
    // Max rotation angles (degrees)
    const maxRotate = 15;
    const rotateX = -(y / (rect.height / 2)) * maxRotate;
    const rotateY = (x / (rect.width / 2)) * maxRotate;
    
    setRotate({ x: rotateX, y: rotateY });
    
    // Position of the radial glow
    const glowX = e.clientX - rect.left;
    const glowY = e.clientY - rect.top;
    
    setGlowStyle({
      opacity: 1,
      background: `radial-gradient(circle 120px at ${glowX}px ${glowY}px, rgba(6, 182, 212, 0.25), transparent 80%)`
    });
  };

  const handleMouseLeave = () => {
    setRotate({ x: 0, y: 0 });
    setGlowStyle({ opacity: 0 });
  };

  const cardStyle: React.CSSProperties = {
    transform: `perspective(800px) rotateX(${rotate.x}deg) rotateY(${rotate.y}deg)`,
    transition: rotate.x === 0 && rotate.y === 0 ? 'all 0.5s ease' : 'none',
    position: 'relative',
    width: '260px',
    height: '260px',
    borderRadius: '50%',
    padding: '8px',
    background: 'linear-gradient(135deg, rgba(79, 70, 229, 0.3) 0%, rgba(6, 182, 212, 0.3) 100%)',
    boxShadow: '0 10px 30px rgba(0, 0, 0, 0.5), 0 0 30px rgba(79, 70, 229, 0.25)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    cursor: 'pointer',
    overflow: 'hidden'
  };

  const innerStyle: React.CSSProperties = {
    width: '100%',
    height: '100%',
    borderRadius: '50%',
    overflow: 'hidden',
    border: '2px solid rgba(255, 255, 255, 0.1)',
    position: 'relative',
    backgroundColor: '#0c0d12',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center'
  };

  const imageStyle: React.CSSProperties = {
    width: '105%',
    height: '105%',
    objectFit: 'cover',
    transform: `translate(${-rotate.y / 2}px, ${rotate.x / 2}px) scale(1.05)`,
    transition: rotate.x === 0 && rotate.y === 0 ? 'all 0.5s ease' : 'none'
  };

  const glowOverlayStyle: React.CSSProperties = {
    position: 'absolute',
    inset: 0,
    borderRadius: '50%',
    pointerEvents: 'none',
    zIndex: 2,
    mixBlendMode: 'screen',
    transition: 'opacity 0.2s ease',
    ...glowStyle
  };

  return (
    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', position: 'relative' }}>
      {/* Outer Rotating Cyber Ring */}
      <div className="cyber-ring" style={{
        position: 'absolute',
        width: '290px',
        height: '290px',
        borderRadius: '50%',
        border: '1.5px dashed rgba(6, 182, 212, 0.3)',
        animation: 'spin-clockwise 25s linear infinite',
        pointerEvents: 'none'
      }}></div>
      
      <div className="cyber-ring-inner" style={{
        position: 'absolute',
        width: '276px',
        height: '276px',
        borderRadius: '50%',
        border: '1px solid rgba(79, 70, 229, 0.2)',
        animation: 'spin-counter 15s linear infinite',
        pointerEvents: 'none'
      }}></div>

      <div 
        ref={cardRef} 
        style={cardStyle} 
        onMouseMove={handleMouseMove} 
        onMouseLeave={handleMouseLeave}
      >
        <div style={innerStyle}>
          <img 
            src="/photo.png" 
            alt="Mohamed Bouaouni" 
            style={imageStyle} 
          />
          <div style={glowOverlayStyle} />
        </div>
      </div>

      <style dangerouslySetInnerHTML={{__html: `
        @keyframes spin-clockwise {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes spin-counter {
          from { transform: rotate(0deg); }
          to { transform: rotate(-360deg); }
        }
      `}} />
    </div>
  );
};
