'use client';

import { motion } from 'framer-motion';
import { Flame, Calendar } from 'lucide-react';
import { fadeUpItem } from '@/lib/animations';
import { useMemo } from 'react';

interface HeroTileProps {
  streak: number;
  dailyProgress: number;
}

const MESSAGES = [
  'Consistency beats intensity. Keep showing up.',
  'Every lesson brings you closer to mastery.',
  'Small steps daily lead to remarkable results.',
  'Your future self is grateful for today\'s effort.',
];

function Particle({ delay, x }: { delay: number; x: string }) {
  return (
    <motion.div
      className="absolute w-1 h-1 rounded-full bg-glow-blue/40"
      style={{ left: x, bottom: '-4px' }}
      animate={{ y: [0, -120, -160], opacity: [0, 0.7, 0] }}
      transition={{ duration: 4, delay, repeat: Infinity, ease: 'easeOut' }}
    />
  );
}

export function HeroTile({ streak, dailyProgress }: HeroTileProps) {
  const today = new Date().toLocaleDateString('en-US', {
    weekday: 'long', month: 'long', day: 'numeric',
  });
  const message = MESSAGES[new Date().getDate() % MESSAGES.length];

  const particles = useMemo(
    () => [
      { delay: 0,   x: '15%' },
      { delay: 0.7, x: '30%' },
      { delay: 1.3, x: '50%' },
      { delay: 0.4, x: '65%' },
      { delay: 1.8, x: '80%' },
      { delay: 1.0, x: '22%' },
    ],
    []
  );

  return (
    <motion.div
      variants={fadeUpItem}
      whileHover={{ scale: 1.01, transition: { type: 'spring', stiffness: 300, damping: 20 } }}
      className="relative col-span-full lg:col-span-3 rounded-2xl overflow-hidden glass-card group"
      role="banner"
      aria-label="Welcome section"
    >
      {/* Backgrounds */}
      <div className="absolute inset-0 mesh-1 opacity-70" />
      <div className="absolute inset-0 bg-gradient-to-br from-glow-blue/8 via-transparent to-glow-cyan/5" />

      {/* Animated ring glow */}
      <motion.div
        className="absolute -inset-px rounded-2xl border border-glow-blue/0 group-hover:border-glow-blue/20"
        transition={{ duration: 0.3 }}
      />

      {/* Particles */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {particles.map((p, i) => (
          <Particle key={i} delay={p.delay} x={p.x} />
        ))}
      </div>

      <div className="relative z-10 p-7 min-h-[200px] flex flex-col justify-between">
        <header className="flex items-start justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <Calendar size={13} className="text-white/35" aria-hidden="true" />
              <time className="text-[12px] text-white/40 tracking-wide">{today}</time>
            </div>
            <h1 className="text-[26px] font-semibold leading-tight tracking-tight text-white/90">
              Welcome back,{' '}
              <span className="text-glow-blue">Nithish</span>
            </h1>
            <p className="text-[13px] text-white/40 mt-1.5 max-w-sm">{message}</p>
          </div>

          <motion.div
            animate={{ rotate: [0, 8, -8, 0] }}
            transition={{ duration: 2.5, repeat: Infinity, repeatDelay: 4 }}
            className="shrink-0"
            aria-hidden="true"
          >
            <Flame size={24} className="text-glow-amber" />
          </motion.div>
        </header>

        <div className="flex items-center gap-6 mt-5">
          {/* Streak */}
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-glow-amber/10 border border-glow-amber/20 flex items-center justify-center">
              <Flame size={16} className="text-glow-amber" />
            </div>
            <div>
              <p className="text-lg font-semibold text-white/90 leading-none">{streak}</p>
              <p className="text-[11px] text-white/35 mt-0.5">day streak</p>
            </div>
          </div>

          <div className="h-8 w-px bg-white/[0.07]" />

          {/* Daily progress */}
          <div className="flex-1 max-w-[200px]">
            <div className="flex items-center justify-between mb-1.5">
              <span className="text-[11px] text-white/40">Daily goal</span>
              <span className="text-[12px] font-medium text-white/75">{dailyProgress}%</span>
            </div>
            <div className="h-1.5 rounded-full bg-white/[0.06] overflow-hidden">
              <motion.div
                className="h-full w-full rounded-full bg-gradient-to-r from-glow-blue to-glow-cyan will-change-transform"
                style={{ transformOrigin: 'left center' }}
                initial={{ scaleX: 0 }}
                animate={{ scaleX: dailyProgress / 100 }}
                transition={{ duration: 1.2, ease: 'easeOut', delay: 0.4 }}
              />
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
