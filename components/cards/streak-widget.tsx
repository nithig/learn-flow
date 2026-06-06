'use client';

import { motion } from 'framer-motion';
import { Flame, Zap } from 'lucide-react';
import { fadeUpItem } from '@/lib/animations';

const DAY_LABELS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

export function StreakWidget({ streak }: { streak: number }) {
  const today = new Date().getDay(); // 0=Sun
  const mondayBased = today === 0 ? 6 : today - 1; // Mon=0 … Sun=6

  return (
    <motion.div
      variants={fadeUpItem}
      whileHover={{ scale: 1.02, transition: { type: 'spring', stiffness: 300, damping: 20 } }}
      className="relative rounded-2xl overflow-hidden glass-card group transition-shadow hover:glow-amber"
    >
      <div className="absolute inset-0 mesh-2 opacity-50" />
      <div className="absolute inset-0 rounded-2xl border border-white/[0.055] group-hover:border-glow-amber/25 transition-colors" />

      <div className="relative z-10 p-5">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <Flame size={14} className="text-glow-amber" />
            <h3 className="text-[13px] font-medium text-white/85">Learning Streak</h3>
          </div>
          <div className="flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-glow-amber/10 border border-glow-amber/15">
            <Zap size={10} className="text-glow-amber" />
            <span className="text-[11px] font-semibold text-glow-amber">{streak}d</span>
          </div>
        </div>

        <div className="flex items-center justify-between gap-1.5">
          {DAY_LABELS.map((day, i) => {
            const active = i <= mondayBased;
            return (
              <div key={day} className="flex flex-col items-center gap-1.5 flex-1">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: i * 0.06, type: 'spring', stiffness: 300, damping: 20 }}
                  className={`w-full aspect-square max-w-[36px] rounded-xl flex items-center justify-center border ${
                    active
                      ? 'bg-glow-amber/15 border-glow-amber/25'
                      : 'bg-white/[0.03] border-white/[0.06]'
                  }`}
                >
                  {active ? (
                    <Flame size={13} className="text-glow-amber" />
                  ) : (
                    <span className="text-[9px] text-white/20">{day[0]}</span>
                  )}
                </motion.div>
                <span className="text-[9px] text-white/25">{day}</span>
              </div>
            );
          })}
        </div>

        <div className="mt-4 pt-3 border-t border-white/[0.055] flex items-center justify-between">
          <span className="text-[11px] text-white/35">Keep it going!</span>
          <span className="text-[12px] font-semibold text-white/70">{streak} day{streak !== 1 ? 's' : ''}</span>
        </div>
      </div>
    </motion.div>
  );
}
