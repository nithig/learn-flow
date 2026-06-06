'use client';

import { motion } from 'framer-motion';
import { staggerContainer, fadeUpItem } from '@/lib/animations';
import { Flame, Target, BookOpen, TrendingUp, CheckCircle2 } from 'lucide-react';

const WEEK_DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
const WEEKLY_HOURS = [2.5, 3.0, 1.5, 4.0, 2.0, 0.5, 3.5];

const MILESTONES = [
  { label: 'Completed Advanced React Patterns Ch. 5', date: 'Jun 5', done: true },
  { label: 'Reached 50% on TypeScript Mastery',       date: 'Jun 3', done: true },
  { label: 'Finished System Design Module 1',         date: 'Jun 1', done: true },
  { label: 'Complete Next.js Architecture course',    date: 'Goal',  done: false },
  { label: 'Achieve Top 10% ranking',                 date: 'Goal',  done: false },
];

const MONTHLY_GOALS = [
  { month: 'Mar', target: 20, achieved: 18 },
  { month: 'Apr', target: 22, achieved: 25 },
  { month: 'May', target: 25, achieved: 22 },
  { month: 'Jun', target: 28, achieved: 14 },
];

export function ProgressContent() {
  const totalHours = WEEKLY_HOURS.reduce((s, h) => s + h, 0);
  const maxHours = Math.max(...WEEKLY_HOURS);

  return (
    <motion.div
      variants={staggerContainer}
      initial="hidden"
      animate="show"
      className="space-y-6"
    >
      {/* Header */}
      <motion.header variants={fadeUpItem}>
        <h1 className="text-2xl font-semibold tracking-tight text-white/90">Learning Progress</h1>
        <p className="text-[13px] text-white/40 mt-1">Track your weekly goals and milestones</p>
      </motion.header>

      {/* Quick stats row */}
      <motion.section
        variants={fadeUpItem}
        className="grid grid-cols-2 md:grid-cols-4 gap-3"
        aria-label="Progress statistics"
      >
        {[
          { label: 'This week',    value: `${totalHours}h`, icon: Target,       color: 'text-glow-blue' },
          { label: 'Daily avg',    value: '2.4h',           icon: TrendingUp,   color: 'text-glow-cyan' },
          { label: 'Streak',       value: '14 days',        icon: Flame,        color: 'text-glow-amber' },
          { label: 'Milestones',   value: '3 done',         icon: CheckCircle2, color: 'text-glow-emerald' },
        ].map(({ label, value, icon: Icon, color }) => (
          <div key={label} className="glass-card rounded-2xl p-4 border border-white/[0.055]">
            <Icon size={14} className={`${color} mb-2`} aria-hidden="true" />
            <p className="text-xl font-semibold text-white/85">{value}</p>
            <p className="text-[11px] text-white/35 mt-0.5">{label}</p>
          </div>
        ))}
      </motion.section>

      {/* Weekly hours breakdown */}
      <motion.section
        variants={fadeUpItem}
        className="glass-card rounded-2xl border border-white/[0.055] p-5"
        aria-label="Weekly study hours"
      >
        <div className="absolute inset-0 mesh-1 opacity-30 rounded-2xl pointer-events-none" />
        <div className="relative z-10">
          <div className="flex items-start justify-between mb-5">
            <div>
              <h2 className="text-[13px] font-medium text-white/85">Weekly Study Hours</h2>
              <p className="text-[11px] text-white/35 mt-0.5">Current week · {totalHours}h total</p>
            </div>
            <span className="text-[11px] text-glow-blue bg-glow-blue/10 px-2 py-0.5 rounded-full">
              +14% vs last week
            </span>
          </div>

          <div className="flex items-end gap-2 h-28" role="img" aria-label="Bar chart of study hours per day">
            {WEEK_DAYS.map((day, i) => {
              const hours = WEEKLY_HOURS[i];
              const heightPct = (hours / maxHours) * 100;
              const today = new Date().getDay(); // 0=Sun
              const mondayBased = today === 0 ? 6 : today - 1;
              const isPast = i <= mondayBased;

              return (
                <div key={day} className="flex-1 flex flex-col items-center gap-1.5">
                  <span className="text-[9px] text-white/40">{hours}h</span>
                  <div className="w-full rounded-md bg-white/[0.04] flex items-end overflow-hidden" style={{ height: '80px' }}>
                    <motion.div
                      className={`w-full rounded-md ${isPast ? 'bg-gradient-to-t from-glow-blue to-glow-cyan' : 'bg-white/[0.06]'}`}
                      style={{ transformOrigin: 'bottom' }}
                      initial={{ scaleY: 0 }}
                      animate={{ scaleY: isPast ? heightPct / 100 : 0.1 }}
                      transition={{ duration: 0.8, delay: i * 0.06, ease: 'easeOut' }}
                    />
                  </div>
                  <span className="text-[9px] text-white/35">{day}</span>
                </div>
              );
            })}
          </div>
        </div>
      </motion.section>

      {/* Monthly goals + Milestones side-by-side */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Monthly completion */}
        <motion.section
          variants={fadeUpItem}
          className="glass-card rounded-2xl border border-white/[0.055] p-5"
          aria-label="Monthly completion goals"
        >
          <h2 className="text-[13px] font-medium text-white/85 mb-4">Monthly Goals</h2>
          <div className="space-y-3">
            {MONTHLY_GOALS.map(({ month, target, achieved }) => {
              const pct = Math.min((achieved / target) * 100, 100);
              const over = achieved > target;
              return (
                <div key={month}>
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-[12px] text-white/55">{month}</span>
                    <span className={`text-[11px] font-medium ${over ? 'text-glow-emerald' : 'text-white/45'}`}>
                      {achieved}h / {target}h
                    </span>
                  </div>
                  <div className="h-1.5 w-full rounded-full bg-white/[0.06] overflow-hidden">
                    <motion.div
                      className={`h-full w-full rounded-full will-change-transform ${over ? 'bg-gradient-to-r from-glow-emerald to-teal-400' : 'bg-gradient-to-r from-glow-blue to-glow-cyan'}`}
                      style={{ transformOrigin: 'left center' }}
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: pct / 100 }}
                      transition={{ duration: 0.9, ease: 'easeOut' }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </motion.section>

        {/* Milestones */}
        <motion.section
          variants={fadeUpItem}
          className="glass-card rounded-2xl border border-white/[0.055] p-5"
          aria-label="Learning milestones"
        >
          <h2 className="text-[13px] font-medium text-white/85 mb-4">Milestones</h2>
          <ol className="space-y-3">
            {MILESTONES.map(({ label, date, done }) => (
              <li key={label} className="flex items-start gap-3">
                <div className={`mt-0.5 w-4 h-4 rounded-full shrink-0 flex items-center justify-center border ${done ? 'bg-glow-emerald/15 border-glow-emerald/30' : 'bg-white/[0.03] border-white/[0.1]'}`}>
                  {done && <CheckCircle2 size={9} className="text-glow-emerald" />}
                </div>
                <div className="flex-1 min-w-0">
                  <p className={`text-[12px] leading-snug ${done ? 'text-white/70' : 'text-white/40'}`}>{label}</p>
                  <p className="text-[10px] text-white/25 mt-0.5">{date}</p>
                </div>
              </li>
            ))}
          </ol>
        </motion.section>
      </div>
    </motion.div>
  );
}
