'use client';

import { motion } from 'framer-motion';
import { staggerContainer, fadeUpItem } from '@/lib/animations';
import { getIcon } from '@/lib/icons';
import { BookOpen, Clock, Trophy, ChevronRight, Search } from 'lucide-react';
import type { Course } from '@/types';

const COURSE_META: Record<string, { duration: string; lessons: number; lastStudied: string }> = {
  'Advanced React Patterns':      { duration: '12h 30m', lessons: 48, lastStudied: '2h ago' },
  'TypeScript Mastery':           { duration: '9h 15m',  lessons: 36, lastStudied: 'Yesterday' },
  'System Design Fundamentals':   { duration: '15h 0m',  lessons: 60, lastStudied: '3 days ago' },
  'Next.js Architecture':         { duration: '8h 45m',  lessons: 32, lastStudied: '1h ago' },
};

const ACCENT = [
  { mesh: 'mesh-1', bar: 'from-glow-blue to-glow-cyan',    icon: 'text-glow-blue',    ring: 'hover:border-glow-blue/30',    btn: 'bg-glow-blue/10 text-glow-blue hover:bg-glow-blue/20' },
  { mesh: 'mesh-2', bar: 'from-glow-amber to-yellow-400',  icon: 'text-glow-amber',   ring: 'hover:border-glow-amber/30',   btn: 'bg-glow-amber/10 text-glow-amber hover:bg-glow-amber/20' },
  { mesh: 'mesh-1', bar: 'from-glow-emerald to-teal-400',  icon: 'text-glow-emerald', ring: 'hover:border-glow-emerald/30', btn: 'bg-glow-emerald/10 text-glow-emerald hover:bg-glow-emerald/20' },
  { mesh: 'mesh-3', bar: 'from-glow-rose to-pink-400',     icon: 'text-glow-rose',    ring: 'hover:border-glow-rose/30',    btn: 'bg-glow-rose/10 text-glow-rose hover:bg-glow-rose/20' },
];

function statusLabel(progress: number): { text: string; color: string } {
  if (progress === 0)  return { text: 'Not started', color: 'text-white/30 bg-white/[0.04]' };
  if (progress < 50)   return { text: 'In progress', color: 'text-glow-blue bg-glow-blue/10' };
  if (progress < 100)  return { text: 'Almost done', color: 'text-glow-emerald bg-glow-emerald/10' };
  return { text: 'Completed', color: 'text-glow-amber bg-glow-amber/10' };
}

export function CoursesContent({ courses }: { courses: Course[] }) {
  const enrolled = courses.length;
  const avgProgress = enrolled > 0
    ? Math.round(courses.reduce((s, c) => s + c.progress, 0) / enrolled)
    : 0;
  const completed = courses.filter(c => c.progress === 100).length;

  return (
    <motion.div
      variants={staggerContainer}
      initial="hidden"
      animate="show"
      className="space-y-6"
    >
      {/* Page header */}
      <motion.header variants={fadeUpItem} className="flex items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-white/90">Your Courses</h1>
          <p className="text-[13px] text-white/40 mt-1">Continue where you left off</p>
        </div>
        <div className="flex items-center gap-2 px-3 py-2 rounded-xl glass border border-white/[0.055] text-white/35">
          <Search size={14} />
          <span className="text-[12px]">Search courses…</span>
        </div>
      </motion.header>

      {/* Summary stats */}
      <motion.section
        variants={fadeUpItem}
        className="grid grid-cols-3 gap-3"
        aria-label="Course summary"
      >
        {[
          { label: 'Enrolled',     value: enrolled,          icon: BookOpen },
          { label: 'Avg progress', value: `${avgProgress}%`, icon: Trophy },
          { label: 'Completed',    value: completed,         icon: Clock },
        ].map(({ label, value, icon: Icon }) => (
          <div key={label} className="glass-card rounded-2xl p-4 border border-white/[0.055]">
            <Icon size={14} className="text-white/30 mb-2" aria-hidden="true" />
            <p className="text-xl font-semibold text-white/85">{value}</p>
            <p className="text-[11px] text-white/35 mt-0.5">{label}</p>
          </div>
        ))}
      </motion.section>

      {/* Course cards */}
      <section aria-label="Course list">
        <h2 className="sr-only">Course list</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {courses.map((course, i) => {
            const a = ACCENT[i % ACCENT.length];
            const Icon = getIcon(course.icon_name);
            const meta = COURSE_META[course.title] ?? { duration: '—', lessons: 0, lastStudied: '—' };
            const { text: statusText, color: statusColor } = statusLabel(course.progress);

            return (
              <motion.article
                key={course.id}
                variants={fadeUpItem}
                whileHover={{ scale: 1.01, transition: { type: 'spring', stiffness: 300, damping: 20 } }}
                className={`relative rounded-2xl overflow-hidden glass-card group border border-white/[0.055] ${a.ring} transition-colors`}
                aria-label={`${course.title} — ${course.progress}% complete`}
              >
                <div className={`absolute inset-0 ${a.mesh} opacity-50`} />

                <div className="relative z-10 p-5">
                  <div className="flex items-start justify-between gap-3 mb-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-white/[0.06] border border-white/[0.08] flex items-center justify-center shrink-0">
                        <Icon size={18} className={a.icon} aria-hidden="true" />
                      </div>
                      <div>
                        <h3 className="text-[14px] font-semibold text-white/90 leading-snug">{course.title}</h3>
                        <p className="text-[11px] text-white/35 mt-0.5">Last: {meta.lastStudied}</p>
                      </div>
                    </div>
                    <span className={`shrink-0 text-[10px] font-medium px-2 py-0.5 rounded-full ${statusColor}`}>
                      {statusText}
                    </span>
                  </div>

                  <div className="flex items-center gap-4 mb-4">
                    <span className="text-[11px] text-white/35">{meta.lessons} lessons</span>
                    <span className="text-[11px] text-white/35">{meta.duration}</span>
                  </div>

                  <div className="mb-4">
                    <div className="flex items-center justify-between mb-1.5">
                      <span className="text-[11px] text-white/40">Progress</span>
                      <span className="text-[12px] font-semibold text-white/75">{course.progress}%</span>
                    </div>
                    <div className="h-1.5 w-full rounded-full bg-white/[0.06] overflow-hidden">
                      <motion.div
                        className={`h-full w-full rounded-full bg-gradient-to-r ${a.bar} will-change-transform`}
                        style={{ transformOrigin: 'left center' }}
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: course.progress / 100 }}
                        transition={{ duration: 1, delay: 0.2 + i * 0.06, ease: 'easeOut' }}
                      />
                    </div>
                  </div>

                  <button
                    className={`w-full flex items-center justify-center gap-2 py-2 rounded-xl text-[12px] font-medium transition-colors ${a.btn}`}
                    aria-label={`Continue ${course.title}`}
                  >
                    {course.progress === 0 ? 'Start course' : 'Continue learning'}
                    <ChevronRight size={14} aria-hidden="true" />
                  </button>
                </div>
              </motion.article>
            );
          })}
        </div>
      </section>
    </motion.div>
  );
}
