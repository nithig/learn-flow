'use client';

import { motion } from 'framer-motion';
import { fadeUpItem } from '@/lib/animations';
import { getIcon } from '@/lib/icons';
import type { Course } from '@/types';

const ACCENT = [
  {
    mesh: 'mesh-1',
    icon: 'bg-glow-blue/10 border-glow-blue/15',
    bar: 'from-glow-blue to-glow-cyan',
    ring: 'group-hover:border-glow-blue/30',
    glow: 'hover:glow-blue',
  },
  {
    mesh: 'mesh-2',
    icon: 'bg-glow-amber/10 border-glow-amber/15',
    bar: 'from-glow-amber to-yellow-400',
    ring: 'group-hover:border-glow-amber/30',
    glow: 'hover:glow-amber',
  },
  {
    mesh: 'mesh-1',
    icon: 'bg-glow-emerald/10 border-glow-emerald/15',
    bar: 'from-glow-emerald to-teal-400',
    ring: 'group-hover:border-glow-emerald/30',
    glow: 'hover:glow-emerald',
  },
  {
    mesh: 'mesh-3',
    icon: 'bg-glow-rose/10 border-glow-rose/15',
    bar: 'from-glow-rose to-pink-400',
    ring: 'group-hover:border-glow-rose/30',
    glow: 'hover:glow-rose',
  },
];

export function CourseTile({ course, index }: { course: Course; index: number }) {
  const a = ACCENT[index % ACCENT.length];
  const Icon = getIcon(course.icon_name);

  return (
    <motion.div
      variants={fadeUpItem}
      whileHover={{ scale: 1.02, transition: { type: 'spring', stiffness: 300, damping: 20 } }}
      className={`relative rounded-2xl overflow-hidden glass-card group transition-shadow ${a.glow}`}
      aria-label={`${course.title}: ${course.progress}% complete`}
    >
      <div className={`absolute inset-0 ${a.mesh} opacity-60`} />
      <div className={`absolute inset-0 rounded-2xl border border-white/[0.055] ${a.ring} transition-colors`} />

      <div className="relative z-10 p-5">
        <div className="flex items-start justify-between mb-4">
          <div className={`w-10 h-10 rounded-xl ${a.icon} border flex items-center justify-center`}>
            <Icon size={18} className="text-white/80" />
          </div>
          <span className="text-[12px] font-semibold text-white/55">{course.progress}%</span>
        </div>

        <h3 className="text-[13px] font-medium text-white/85 leading-snug mb-3 line-clamp-2">
          {course.title}
        </h3>

        <div className="w-full h-1.5 rounded-full bg-white/[0.06] overflow-hidden">
          <motion.div
            className={`h-full w-full rounded-full bg-gradient-to-r ${a.bar} will-change-transform`}
            style={{ transformOrigin: 'left center' }}
            initial={{ scaleX: 0 }}
            animate={{ scaleX: course.progress / 100 }}
            transition={{ duration: 1, delay: 0.3 + index * 0.05, ease: 'easeOut' }}
          />
        </div>

        <div className="flex items-center justify-between mt-2">
          <div className="h-1 rounded-full bg-white/[0.03]" style={{ width: `${100 - course.progress}%` }} />
          <span className="text-[10px] text-white/30 ml-2">
            {course.progress < 50 ? 'In progress' : course.progress < 90 ? 'Almost there' : 'Nearly done'}
          </span>
        </div>
      </div>
    </motion.div>
  );
}
