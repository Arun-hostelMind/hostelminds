import React, { useEffect, useState, useRef } from 'react';

export default function CustomCursor() {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const idleTimeout = useRef(null);

  useEffect(() => {
    const updatePosition = (e) => {
      setPosition({ x: e.clientX, y: e.clientY });
      setIsVisible(true);
      
      // Reset idle timeout
      if (idleTimeout.current) clearTimeout(idleTimeout.current);
      idleTimeout.current = setTimeout(() => {
        setIsVisible(false);
      }, 2000); // Hide after 2 seconds of inactivity
    };

    const handleMouseOver = (e) => {
      if (
        e.target.tagName.toLowerCase() === 'button' ||
        e.target.tagName.toLowerCase() === 'a' ||
        e.target.closest('button') ||
        e.target.closest('a')
      ) {
        setIsHovering(true);
      } else {
        setIsHovering(false);
      }
    };

    const handleScroll = () => {
      setIsVisible(false);
    };
    
    const handleMouseLeave = () => {
      setIsVisible(false);
    };
    
    const handleMouseEnter = () => {
      setIsVisible(true);
    };

    window.addEventListener('mousemove', updatePosition);
    window.addEventListener('mouseover', handleMouseOver);
    window.addEventListener('scroll', handleScroll, { passive: true });
    document.addEventListener('mouseleave', handleMouseLeave);
    document.addEventListener('mouseenter', handleMouseEnter);

    return () => {
      window.removeEventListener('mousemove', updatePosition);
      window.removeEventListener('mouseover', handleMouseOver);
      window.removeEventListener('scroll', handleScroll);
      document.removeEventListener('mouseleave', handleMouseLeave);
      document.removeEventListener('mouseenter', handleMouseEnter);
      if (idleTimeout.current) clearTimeout(idleTimeout.current);
    };
  }, []);

  return (
    <>
      <style>{`
        body {
          cursor: none; /* Hide default cursor */
        }
        @media (max-width: 768px) {
          body {
            cursor: auto; /* Show default cursor on mobile */
          }
          .custom-cursor-element {
            display: none !important; /* Hide custom cursor on mobile */
          }
        }
      `}</style>
      
      {/* Main tiny dot */}
      <div 
        className="custom-cursor-element"
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '8px',
          height: '8px',
          backgroundColor: 'var(--primary)',
          borderRadius: '50%',
          pointerEvents: 'none',
          zIndex: 9999,
          opacity: isVisible ? 1 : 0,
          transform: `translate(${position.x - 4}px, ${position.y - 4}px)`,
          transition: 'opacity 0.3s ease, background-color 0.2s ease',
          boxShadow: '0 0 10px var(--primary)'
        }}
      />
      
      {/* Outer glowing ring / aura */}
      <div 
        className="custom-cursor-element"
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: isHovering ? '50px' : '30px',
          height: isHovering ? '50px' : '30px',
          border: '1px solid var(--primary)',
          backgroundColor: isHovering ? 'rgba(0, 242, 254, 0.1)' : 'transparent',
          borderRadius: '50%',
          pointerEvents: 'none',
          zIndex: 9998,
          opacity: isVisible ? 1 : 0,
          transform: `translate(${position.x - (isHovering ? 25 : 15)}px, ${position.y - (isHovering ? 25 : 15)}px)`,
          transition: 'opacity 0.3s ease, transform 0.1s ease-out, width 0.2s ease, height 0.2s ease, background-color 0.2s ease',
        }}
      />
    </>
  );
}
