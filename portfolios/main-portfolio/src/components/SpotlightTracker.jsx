import React, { useEffect, useRef } from 'react';

export function SpotlightTracker({ children }) {
  const trackerRef = useRef(null);

  useEffect(() => {
    let raf = 0;
    let lastX = 0;
    let lastY = 0;

    const apply = () => {
      raf = 0;
      const x = (lastX / window.innerWidth - 0.5) * 2;
      const y = (lastY / window.innerHeight - 0.5) * 2;
      document.documentElement.style.setProperty('--x', x.toFixed(3));
      document.documentElement.style.setProperty('--y', y.toFixed(3));
    };

    const handleMouseMove = (e) => {
      lastX = e.clientX;
      lastY = e.clientY;
      if (!raf) raf = window.requestAnimationFrame(apply);
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => {
      if (raf) window.cancelAnimationFrame(raf);
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  return (
    <div ref={trackerRef} className="spotlight-tracker-wrapper" style={{ width: '100%', minHeight: '100vh' }}>
      {children}
    </div>
  );
}
