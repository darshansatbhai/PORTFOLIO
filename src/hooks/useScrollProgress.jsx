import { useEffect } from 'react';

export function useScrollProgress() {
  useEffect(() => {
    let raf = 0;
    const updateProgress = () => {
      raf = 0;
      const scrollY = window.scrollY;
      const height = document.documentElement.scrollHeight - window.innerHeight;
      const progress = height > 0 ? scrollY / height : 0;
      document.documentElement.style.setProperty('--progress', progress.toFixed(3));
    };
    const schedule = () => {
      if (!raf) raf = window.requestAnimationFrame(updateProgress);
    };

    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule, { passive: true });
    updateProgress();

    return () => {
      if (raf) window.cancelAnimationFrame(raf);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
    };
  }, []);
}
