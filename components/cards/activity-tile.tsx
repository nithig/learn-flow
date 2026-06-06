'use client';

import { motion } from 'framer-motion';
import { useState, useMemo } from 'react';
import { fadeUpItem } from '@/lib/animations';

interface Day {
  date: string;
  count: number;
  label: string;
}

const MONTH_NAMES = [
  'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
  'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec',
];

/**
 * Parse "YYYY-MM-DD" directly instead of relying on toLocaleDateString,
 * which uses the runtime's local timezone and produces different output
 * on the server (UTC) vs. the client (any tz) — causing hydration mismatches.
 */
function formatLabel(dateStr: string): string {
  const parts = dateStr.split('-');
  const month = parseInt(parts[1], 10) - 1;
  const day = parseInt(parts[2], 10);
  return `${MONTH_NAMES[month]} ${day}`;
}

/**
 * Deterministic pseudo-random count from a date string.
 * Uses djb2 hash so server and client always produce identical values.
 */
function countFromDate(dateStr: string): number {
  let h = 5381;
  for (let i = 0; i < dateStr.length; i++) {
    h = ((h << 5) + h) ^ dateStr.charCodeAt(i);
    h = h >>> 0; // keep as unsigned 32-bit
  }
  const bucket = h % 100;
  if (bucket < 35) return 0;
  if (bucket < 55) return 1;
  if (bucket < 72) return 2;
  if (bucket < 86) return 3;
  return 4;
}

/**
 * Generate 84 days of activity ending on a fixed anchor date.
 * Using a fixed anchor (not `new Date()`) is the safest way to guarantee
 * identical output on server and client regardless of when each runs.
 */
function generateActivity(): Day[] {
  const days: Day[] = [];
  // Fixed anchor: always end on 2026-06-06 so data never shifts
  const ANCHOR = '2026-06-06';
  const [ay, am, ad] = ANCHOR.split('-').map(Number);
  const anchorMs = Date.UTC(ay, am - 1, ad);

  for (let i = 83; i >= 0; i--) {
    const ms = anchorMs - i * 86_400_000;
    const d = new Date(ms);
    const dateStr = [
      d.getUTCFullYear(),
      String(d.getUTCMonth() + 1).padStart(2, '0'),
      String(d.getUTCDate()).padStart(2, '0'),
    ].join('-');

    days.push({
      date: dateStr,
      count: countFromDate(dateStr),
      label: formatLabel(dateStr),
    });
  }
  return days;
}

function cellClass(count: number): string {
  if (count === 0) return 'bg-white/[0.04] hover:bg-white/[0.08]';
  if (count === 1) return 'bg-glow-blue/20 hover:bg-glow-blue/30';
  if (count === 2) return 'bg-glow-blue/40 hover:bg-glow-blue/50';
  if (count === 3) return 'bg-glow-blue/60 hover:bg-glow-blue/70';
  return 'bg-glow-blue/80 hover:bg-glow-blue/90';
}

export function ActivityTile() {
  const [hovered, setHovered] = useState<Day | null>(null);
  const data = useMemo(() => generateActivity(), []);

  const weeks: Day[][] = [];
  for (let i = 0; i < data.length; i += 7) {
    weeks.push(data.slice(i, i + 7));
  }

  const totalSessions = data.reduce((s, d) => s + d.count, 0);

  return (
    <motion.div
      variants={fadeUpItem}
      whileHover={{ scale: 1.01, transition: { type: 'spring', stiffness: 300, damping: 20 } }}
      className="relative col-span-full md:col-span-1 lg:col-span-2 rounded-2xl overflow-hidden glass-card group"
      aria-label="Learning activity heatmap"
    >
      <div className="absolute inset-0 mesh-1 opacity-40" />
      <div className="absolute inset-0 rounded-2xl border border-white/[0.055] group-hover:border-glow-blue/15 transition-colors" />

      <div className="relative z-10 p-5">
        <div className="flex items-start justify-between mb-4">
          <div>
            <h3 className="text-[13px] font-medium text-white/85">Learning Activity</h3>
            <p className="text-[11px] text-white/35 mt-0.5">Last 12 weeks</p>
          </div>
          <div className="text-right">
            <p className="text-[13px] font-semibold text-white/75">{totalSessions}</p>
            <p className="text-[10px] text-white/35">total sessions</p>
          </div>
        </div>

        <div
          className="flex gap-[3px] overflow-x-auto scrollbar-hide"
          role="grid"
          aria-label="Daily learning activity"
        >
          {weeks.map((week, wi) => (
            <div key={wi} className="flex flex-col gap-[3px] shrink-0" role="row">
              {week.map((day) => (
                <motion.button
                  key={day.date}
                  role="gridcell"
                  aria-label={`${day.count} session${day.count !== 1 ? 's' : ''} on ${day.label}`}
                  initial={{ opacity: 0, scale: 0.5 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: wi * 0.015, duration: 0.2 }}
                  onMouseEnter={() => setHovered(day)}
                  onMouseLeave={() => setHovered(null)}
                  className={`w-[11px] h-[11px] rounded-sm transition-colors ${cellClass(day.count)}`}
                />
              ))}
            </div>
          ))}
        </div>

        <div className="mt-3 h-5">
          {hovered ? (
            <motion.p
              initial={{ opacity: 0, y: 3 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-[11px] text-white/50"
            >
              <span className="text-white/80 font-medium">{hovered.count}</span>
              {' '}session{hovered.count !== 1 ? 's' : ''} on{' '}
              <span className="text-white/60">{hovered.label}</span>
            </motion.p>
          ) : (
            <div className="flex items-center gap-3">
              <span className="text-[10px] text-white/25">Less</span>
              {[0, 1, 2, 3, 4].map((lvl) => (
                <div key={lvl} className={`w-[9px] h-[9px] rounded-sm ${cellClass(lvl)}`} />
              ))}
              <span className="text-[10px] text-white/25">More</span>
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
}
