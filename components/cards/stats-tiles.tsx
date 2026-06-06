'use client';

import { motion, useSpring } from 'framer-motion';
import { useEffect, useState } from 'react';
import { getIcon } from '@/lib/icons';
import { fadeUpItem } from '@/lib/animations';

interface StatDef {
  label: string;
  value: string;
  suffix: string;
  rawNum: number;
  change: string;
  positive: boolean;
  iconName: string;
  mesh: string;
  glow: string;
  ring: string;
}

const STATS: StatDef[] = [
  {
    label: 'Learning Hours',
    value: '128',
    suffix: ' hrs',
    rawNum: 128,
    change: '+12%',
    positive: true,
    iconName: 'Clock',
    mesh: 'mesh-1',
    glow: 'hover:glow-blue',
    ring: 'group-hover:border-glow-blue/25',
  },
  {
    label: 'Completed Lessons',
    value: '342',
    suffix: '',
    rawNum: 342,
    change: '+24',
    positive: true,
    iconName: 'CheckCircle2',
    mesh: 'mesh-1',
    glow: 'hover:glow-emerald',
    ring: 'group-hover:border-glow-emerald/25',
  },
  {
    label: 'Current Rank',
    value: 'Top 12',
    suffix: '%',
    rawNum: 12,
    change: '+3%',
    positive: true,
    iconName: 'Award',
    mesh: 'mesh-2',
    glow: 'hover:glow-amber',
    ring: 'group-hover:border-glow-amber/25',
  },
  {
    label: 'Weekly Growth',
    value: '+18',
    suffix: '%',
    rawNum: 18,
    change: 'vs last week',
    positive: true,
    iconName: 'ArrowUpRight',
    mesh: 'mesh-1',
    glow: 'hover:glow-cyan',
    ring: 'group-hover:border-glow-cyan/25',
  },
];

function Counter({ target, suffix, prefix }: { target: number; suffix: string; prefix: string }) {
  const spring = useSpring(0, { stiffness: 80, damping: 30 });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    spring.set(target);
    const unsub = spring.on('change', v => setDisplay(Math.round(v)));
    return unsub;
  }, [target, spring]);

  return (
    <span className="text-[22px] font-semibold text-white/90 leading-none">
      {prefix}{display}{suffix}
    </span>
  );
}

function StatTile({ stat }: { stat: StatDef }) {
  const Icon = getIcon(stat.iconName);
  const prefix = stat.value.startsWith('+') ? '+' : stat.value.startsWith('Top ') ? 'Top ' : '';

  return (
    <motion.div
      variants={fadeUpItem}
      whileHover={{ scale: 1.02, transition: { type: 'spring', stiffness: 300, damping: 20 } }}
      className={`relative rounded-2xl overflow-hidden glass-card group transition-shadow ${stat.glow}`}
    >
      <div className={`absolute inset-0 ${stat.mesh} opacity-50`} />
      <div className={`absolute inset-0 rounded-2xl border border-white/[0.055] ${stat.ring} transition-colors`} />

      <div className="relative z-10 p-5">
        <div className="flex items-start justify-between mb-3">
          <Icon size={15} className="text-white/30" />
          <span className={`text-[10px] font-medium px-1.5 py-0.5 rounded-md ${stat.positive ? 'bg-glow-emerald/10 text-glow-emerald' : 'bg-glow-rose/10 text-glow-rose'}`}>
            {stat.change}
          </span>
        </div>
        <Counter target={stat.rawNum} suffix={stat.suffix} prefix={prefix} />
        <p className="text-[11px] text-white/35 mt-1.5">{stat.label}</p>
      </div>
    </motion.div>
  );
}

export function StatsGrid() {
  return (
    <>
      {STATS.map((s) => (
        <StatTile key={s.label} stat={s} />
      ))}
    </>
  );
}
