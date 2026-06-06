'use client';

import { motion } from 'framer-motion';
import { staggerContainer } from '@/lib/animations';
import { HeroTile } from '@/components/cards/hero-tile';
import { CourseTile } from '@/components/cards/course-tile';
import { ActivityTile } from '@/components/cards/activity-tile';
import { StatsGrid } from '@/components/cards/stats-tiles';
import { StreakWidget } from '@/components/cards/streak-widget';
import type { Course } from '@/types';

export function DashboardContent({ courses }: { courses: Course[] }) {
  return (
    <motion.div
      variants={staggerContainer}
      initial="hidden"
      animate="show"
      className="space-y-4"
    >
      {/*
       * Row 1 — Bento hero row:
       * [  Hero card  (3 cols)  ] [ Streak (1 col) ]
       */}
      <section
        aria-label="Overview"
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4"
      >
        <HeroTile streak={14} dailyProgress={68} />
        <StreakWidget streak={14} />
      </section>

      {/*
       * Row 2 — Course cards:
       * 4 equal tiles on large screens, 2-col on tablet, 1-col on mobile
       */}
      <section aria-label="Your courses">
        <h2 className="sr-only">Your courses</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {courses.map((c, i) => (
            <CourseTile key={c.id} course={c} index={i} />
          ))}
        </div>
      </section>

      {/*
       * Row 3 — Activity + Stats:
       * [  Activity (2 cols, 2 rows)  ] [ Stat 1 ] [ Stat 2 ]
       *                                  [ Stat 3 ] [ Stat 4 ]
       *
       * The outer grid is 4 cols. Activity is col-span-2. Stats sub-grid
       * fills the remaining 2 cols across both rows via a nested 2-col grid.
       */}
      <section aria-label="Activity and statistics">
        <h2 className="sr-only">Activity and statistics</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 items-start">
          <ActivityTile />
          <div className="md:col-span-2 grid grid-cols-2 gap-4">
            <StatsGrid />
          </div>
        </div>
      </section>
    </motion.div>
  );
}
