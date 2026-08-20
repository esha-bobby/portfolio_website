import { useState, useEffect } from 'react';

export function useScrollProgress() {
  const [progress, setProgress] = useState(0);
  const [scrollY, setScrollY] = useState(0);
  const [direction, setDirection] = useState<'up' | 'down'>('down');
  const [velocity, setVelocity] = useState(0);

  useEffect(() => {
    let lastScrollY = window.scrollY;
    let lastTime = Date.now();
    let ticking = false;

    const handleScroll = () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          const currentScrollY = window.scrollY;
          const currentTime = Date.now();
          const maxScroll = document.documentElement.scrollHeight - window.innerHeight;

          setProgress(maxScroll > 0 ? currentScrollY / maxScroll : 0);
          setScrollY(currentScrollY);
          setDirection(currentScrollY > lastScrollY ? 'down' : 'up');

          const dt = (currentTime - lastTime) / 1000;
          if (dt > 0) {
            setVelocity(Math.abs(currentScrollY - lastScrollY) / dt);
          }

          lastScrollY = currentScrollY;
          lastTime = currentTime;
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return { progress, scrollY, direction, velocity };
}
