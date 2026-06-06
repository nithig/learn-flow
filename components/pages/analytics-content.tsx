'use client';

import { motion } from 'framer-motion';
import { staggerContainer, fadeUpItem } from '@/lib/animations';
import { Clock, BarChart3, Flame, Award, ArrowUpRight, TrendingUp } from 'lucide-react';

const SUBJECT_TIME = [
  { subject: 'Advanced React Patterns',    hours: 38, color: 'from-glow-blue to-glow-cyan',    pct: 100 },
  { subject: 'TypeScript Mastery',         hours: 28, color: 'from-glow-amber to-yellow-400',  pct: 74 },
  { subject: 'Next.js Architecture',       hours: 35, color: 'from-glow-rose to-pink-400',     pct: 92 },
  { subject: 'System Design Fundamentals', hours: 17, color: 'from-glow-emerald to-teal-400',  pct: 45 },
];

const WEEKLY_PERF = [
  { week: 'W1', score: 62 },
  { week: 'W2', score: 74 },
  { week: 'W3', score: 69 },
  { week: 'W4', score: 83 },
];

export function AnalyticsContent() {
  return (
    <motion.div
      variants={staggerContainer}
      initial="hidden"
      animate="show"
      className="space-y-6"
    >
      {/* Header */}
      <motion.header variants={fadeUpItem}>
        <h1 className="text-2xl font-semibold tracking-tight text-white/90">Analytics</h1>
        <p className="text-[13px] text-white/40 mt-1">Insights into your learning patterns</p>
      </motion.header>

      {/* Top-level metrics */}
      <motion.section
        variants={fadeUpItem}
        className="grid grid-cols-2 lg:grid-cols-4 gap-3"
        aria-label="Key metrics"
      >
        {[
          { label: 'Total hours',    value: '128',    change: '+12%', icon: Clock,        color: 'text-glow-blue',    badge: 'text-glow-emerald bg-glow-emerald/10' },
          { label: 'Sessions',       value: '342',    change: '+24',  icon: BarChart3,    color: 'text-glow-cyan',    badge: 'text-glow-emerald bg-glow-emerald/10' },
          { label: 'Current rank',   value: 'Top 12%',change: '+3%',  icon: Award,        color: 'text-glow-amber',   badge: 'text-glow-emerald bg-glow-emerald/10' },
          { label: 'Weekly growth',  value: '+18%',   change: 'vs last week', icon: ArrowUpRight, color: 'text-glow-rose', badge: 'text-glow-blue bg-glow-blue/10' },
        ].map(({ label, value, change, icon: Icon, color, badge }) => (
          <div key={label} className="glass-card rounded-2xl p-4 border border-white/[0.055]">
            <div className="flex items-start justify-between mb-3">
              <Icon size={14} className={color} aria-hidden="true" />
              <span className={`text-[10px] font-medium px-1.5 py-0.5 rounded-md ${badge}`}>{change}</span>
            </div>
            <p className="text-xl font-semibold text-white/85">{value}</p>
            <p className="text-[11px] text-white/35 mt-0.5">{label}</p>
          </div>
        ))}
      </motion.section>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Time by subject */}
        <motion.section
          variants={fadeUpItem}
          className="glass-card rounded-2xl border border-white/[0.055] p-5"
          aria-label="Study time by subject"
        >
          <h2 className="text-[13px] font-medium text-white/85 mb-5">Time by Subject</h2>
          <div className="space-y-4">
            {SUBJECT_TIME.map(({ subject, hours, color, pct }) => (
              <div key={subject}>
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-[12px] text-white/60 truncate pr-2">{subject}</span>
                  <span className="text-[11px] font-semibold text-white/55 shrink-0">{hours}h</span>
                </div>
                <div className="h-1.5 w-full rounded-full bg-white/[0.06] overflow-hidden">
                  <motion.div
                    className={`h-full w-full rounded-full bg-gradient-to-r ${color} will-change-transform`}
                    style={{ transformOrigin: 'left center' }}
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: pct / 100 }}
                    transition={{ duration: 0.9, ease: 'easeOut' }}
                  />
                </div>
              </div>
            ))}
          </div>
        </motion.section>

        {/* Performance trend */}
        <motion.section
          variants={fadeUpItem}
          className="glass-card rounded-2xl border border-white/[0.055] p-5"
          aria-label="Weekly performance trend"
        >
          <div className="flex items-start justify-between mb-5">
            <h2 className="text-[13px] font-medium text-white/85">Performance Trend</h2>
            <span className="text-[11px] text-glow-emerald bg-glow-emerald/10 px-2 py-0.5 rounded-full">
              +21 pts
            </span>
          </div>

          <div className="flex items-end gap-3 h-28" role="img" aria-label="Weekly performance scores">
            {WEEKLY_PERF.map(({ week, score }, i) => (
              <div key={week} className="flex-1 flex flex-col items-center gap-1.5">
                <span className="text-[10px] text-white/40">{score}</span>
                <div className="w-full rounded-lg bg-white/[0.04] overflow-hidden flex items-end" style={{ height: '80px' }}>
                  <motion.div
                    className="w-full rounded-lg bg-gradient-to-t from-glow-blue to-glow-cyan"
                    style={{ transformOrigin: 'bottom' }}
                    initial={{ scaleY: 0 }}
                    animate={{ scaleY: score / 100 }}
                    transition={{ duration: 0.8, delay: i * 0.08, ease: 'easeOut' }}
                  />
                </div>
                <span className="text-[10px] text-white/30">{week}</span>
              </div>
            ))}
          </div>

          <div className="mt-4 pt-4 border-t border-white/[0.055] flex items-center gap-2">
            <TrendingUp size={13} className="text-glow-emerald" />
            <span className="text-[12px] text-white/50">Improving 5.7 pts/week on average</span>
          </div>
        </motion.section>
      </div>

      {/* Learning insights */}
      <motion.section
        variants={fadeUpItem}
        className="glass-card rounded-2xl border border-white/[0.055] p-5"
        aria-label="Learning insights"
      >
        <h2 className="text-[13px] font-medium text-white/85 mb-4">Insights</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {[
            {
              icon: Flame,
              color: 'text-glow-amber bg-glow-amber/10 border-glow-amber/15',
              title: 'Best day',
              body: 'Thursday — you average 4.0 hours and retain most.',
            },
            {
              icon: Clock,
              color: 'text-glow-blue bg-glow-blue/10 border-glow-blue/15',
              title: 'Peak time',
              body: 'Evenings 7–10 PM. Most of your deep work happens then.',
            },
            {
              icon: Award,
              color: 'text-glow-emerald bg-glow-emerald/10 border-glow-emerald/15',
              title: 'Strongest subject',
              body: 'Advanced React — 72% complete, 38h invested.',
            },
          ].map(({ icon: Icon, color, title, body }) => (
            <div key={title} className="rounded-xl bg-white/[0.02] border border-white/[0.055] p-4">
              <div className={`w-8 h-8 rounded-lg ${color} border flex items-center justify-center mb-3`}>
                <Icon size={14} aria-hidden="true" />
              </div>
              <p className="text-[13px] font-medium text-white/80 mb-1">{title}</p>
              <p className="text-[11px] text-white/40 leading-relaxed">{body}</p>
            </div>
          ))}
        </div>
      </motion.section>
    </motion.div>
  );
}
