import { useEffect, useRef, useState, useCallback, useMemo } from 'react';

import { motion, useSpring, useMotionValue } from 'framer-motion';

import type { SectionId } from '../hooks/useActiveSection';

interface PuffballProps {
  activeSection: SectionId;
  scrollDirection: 'up' | 'down';
  scrollVelocity: number;
}

// Pre-compute tuft positions to avoid undefined values on render
function generateTufts() {
  return Array.from({ length: 10 }, (_, i) => {
    const angle = (i / 10) * Math.PI * 2;
    const r = 18;
    const baseR = 5 + (i % 3) * 1.5;

    return {
      angle,
      cx: 24 + Math.cos(angle) * r,
      cy: 24 + Math.sin(angle) * r,
      r: baseR,
      expandCx: 24 + Math.cos(angle) * (r + 1.5),
      expandCy: 24 + Math.sin(angle) * (r + 1.5),
      expandR: baseR + 1,
      duration: 2 + i * 0.3,
      delay: i * 0.15,
    };
  });
}

export function Puffball({
  activeSection,
  scrollDirection,
  scrollVelocity,
}: PuffballProps) {
  const x = useMotionValue(
    typeof window !== 'undefined' ? window.innerWidth - 80 : 800
  );

  const y = useMotionValue(
    typeof window !== 'undefined' ? window.innerHeight / 2 : 400
  );

  const springX = useSpring(x, { stiffness: 50, damping: 20 });
  const springY = useSpring(y, { stiffness: 50, damping: 20 });

  const [eyeOffset, setEyeOffset] = useState({ x: 0, y: 0 });
  const [squish, setSquish] = useState({ scaleX: 1, scaleY: 1 });
  const [blinking, setBlinking] = useState(false);

  // FIX: initialize the ref with null
  const wanderRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const targetRef = useRef({
    x: typeof window !== 'undefined' ? window.innerWidth - 80 : 800,
    y: typeof window !== 'undefined' ? window.innerHeight / 2 : 400,
  });

  // Memoize tuft data so it's stable across renders
  const tufts = useMemo(() => generateTufts(), []);

  // Blink interval
  useEffect(() => {
    const blinkInterval = setInterval(() => {
      setBlinking(true);
      setTimeout(() => setBlinking(false), 150);
    }, 3000 + Math.random() * 4000);

    return () => clearInterval(blinkInterval);
  }, []);

  // Mouse tracking for eyes
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const dx = e.clientX - targetRef.current.x;
      const dy = e.clientY - targetRef.current.y;
      const dist = Math.sqrt(dx * dx + dy * dy);
      const maxOffset = 3;

      if (dist > 0) {
        setEyeOffset({
          x: (dx / dist) * Math.min(maxOffset, dist / 50),
          y: (dy / dist) * Math.min(maxOffset, dist / 50),
        });
      }
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });

    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  // Section-based positioning & wandering
  const getSectionBehavior = useCallback(() => {
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const margin = 60;

    const behaviors: Record<
      SectionId,
      { baseX: number; baseY: number; wanderRange: number }
    > = {
      hero: {
        baseX: vw - margin - 20,
        baseY: vh * 0.6,
        wanderRange: 40,
      },
      about: {
        baseX: vw - margin,
        baseY: vh * 0.45,
        wanderRange: 30,
      },
      projects: {
        baseX: margin + 10,
        baseY: vh * 0.5,
        wanderRange: 25,
      },
      experience: {
        baseX: vw - margin,
        baseY: vh * 0.5,
        wanderRange: 30,
      },
      skills: {
        baseX: vw / 2,
        baseY: vh * 0.85,
        wanderRange: 60,
      },
      contact: {
        baseX: vw - margin - 20,
        baseY: vh * 0.55,
        wanderRange: 35,
      },
    };

    return behaviors[activeSection] || behaviors.hero;
  }, [activeSection]);

  useEffect(() => {
    const behavior = getSectionBehavior();

    targetRef.current = {
      x: behavior.baseX,
      y: behavior.baseY,
    };

    x.set(behavior.baseX);
    y.set(behavior.baseY);

    if (wanderRef.current) {
      clearInterval(wanderRef.current);
    }

    wanderRef.current = setInterval(() => {
      const b = getSectionBehavior();

      const offsetX = (Math.random() - 0.5) * b.wanderRange * 2;
      const offsetY = (Math.random() - 0.5) * b.wanderRange * 2;

      const newX = Math.max(
        30,
        Math.min(window.innerWidth - 30, b.baseX + offsetX)
      );

      const newY = Math.max(
        30,
        Math.min(window.innerHeight - 30, b.baseY + offsetY)
      );

      targetRef.current = {
        x: newX,
        y: newY,
      };

      x.set(newX);
      y.set(newY);
    }, 2500 + Math.random() * 2000);

    return () => {
      if (wanderRef.current) {
        clearInterval(wanderRef.current);
      }
    };
  }, [activeSection, getSectionBehavior, x, y]);

  // Scroll-based squish
  useEffect(() => {
    const clampedVelocity = Math.min(scrollVelocity / 1000, 1);

    if (scrollDirection === 'down') {
      setSquish({
        scaleX: 1 + clampedVelocity * 0.15,
        scaleY: 1 - clampedVelocity * 0.1,
      });
    } else {
      setSquish({
        scaleX: 1 - clampedVelocity * 0.08,
        scaleY: 1 + clampedVelocity * 0.12,
      });
    }

    const timeout = setTimeout(
      () => setSquish({ scaleX: 1, scaleY: 1 }),
      200
    );

    return () => clearTimeout(timeout);
  }, [scrollDirection, scrollVelocity]);

  // Determine mood based on section
  const mood = useMemo(() => {
    switch (activeSection) {
      case 'hero':
        return 'happy';
      case 'projects':
        return 'curious';
      case 'contact':
        return 'excited';
      default:
        return 'neutral';
    }
  }, [activeSection]);

  return (
    <motion.div
      className="puffball"
      style={{
        x: springX,
        y: springY,
      }}
    >
      <motion.svg
        width="48"
        height="48"
        viewBox="0 0 48 48"
        animate={{
          scaleX: squish.scaleX,
          scaleY: squish.scaleY,
          rotate: mood === 'excited' ? [0, -5, 5, -5, 0] : 0,
        }}
        transition={
          mood === 'excited'
            ? { duration: 0.8, repeat: Infinity, ease: 'easeInOut' }
            : { duration: 0.3 }
        }
      >
        {/* Fur tufts - pre-computed values to avoid undefined SVG attributes */}
        {tufts.map((tuft, i) => (
          <motion.circle
            key={`tuft-${i}`}
            cx={tuft.cx}
            cy={tuft.cy}
            r={tuft.r}
            fill="#FF8C42"
            animate={{
              r: [tuft.r, tuft.expandR, tuft.r],
              cx: [tuft.cx, tuft.expandCx, tuft.cx],
              cy: [tuft.cy, tuft.expandCy, tuft.cy],
            }}
            transition={{
              duration: tuft.duration,
              repeat: Infinity,
              ease: 'easeInOut',
              delay: tuft.delay,
            }}
          />
        ))}

        {/* Main body */}
        <circle cx="24" cy="24" r="15" fill="#FF8C42" />
        <circle cx="24" cy="24" r="12" fill="#FFB07A" opacity="0.4" />

        {/* Eyes */}
        <g transform={`translate(${eyeOffset.x}, ${eyeOffset.y})`}>
          {blinking ? (
            <>
              <line
                x1="18"
                y1="22"
                x2="22"
                y2="22"
                stroke="#2a1a0a"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
              <line
                x1="26"
                y1="22"
                x2="30"
                y2="22"
                stroke="#2a1a0a"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
            </>
          ) : (
            <>
              <circle
                cx="20"
                cy="22"
                r={mood === 'curious' ? 2.5 : 2}
                fill="#2a1a0a"
              />
              <circle
                cx="28"
                cy="22"
                r={mood === 'curious' ? 2.5 : 2}
                fill="#2a1a0a"
              />

              {/* Eye shine */}
              <circle cx="21" cy="21" r="0.8" fill="white" />
              <circle cx="29" cy="21" r="0.8" fill="white" />
            </>
          )}
        </g>

        {/* Mouth */}
        {mood === 'excited' ? (
          <ellipse cx="24" cy="28" rx="3" ry="2" fill="#c46a30" />
        ) : mood === 'curious' ? (
          <circle cx="24" cy="28" r="1.5" fill="#c46a30" />
        ) : (
          <path
            d="M22 27 Q24 29 26 27"
            stroke="#c46a30"
            strokeWidth="1.2"
            fill="none"
            strokeLinecap="round"
          />
        )}

        {/* Blush marks */}
        <circle
          cx="17"
          cy="26"
          r="2.5"
          fill="#ff6b35"
          opacity="0.2"
        />
        <circle
          cx="31"
          cy="26"
          r="2.5"
          fill="#ff6b35"
          opacity="0.2"
        />
      </motion.svg>

      {/* Shadow */}
      <motion.div
        className="puffball-shadow"
        animate={{
          scaleX: [1, 1.1, 1],
          opacity: [0.15, 0.1, 0.15],
        }}
        transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
      />
    </motion.div>
  );
}
