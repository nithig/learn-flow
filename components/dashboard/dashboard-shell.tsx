'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  LayoutDashboard,
  GraduationCap,
  TrendingUp,
  BarChart3,
  Settings,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import type { ReactNode } from 'react';

const NAV_ITEMS = [
  { label: 'Dashboard',  href: '/',          Icon: LayoutDashboard },
  { label: 'Courses',    href: '/courses',    Icon: GraduationCap },
  { label: 'Progress',   href: '/progress',   Icon: TrendingUp },
  { label: 'Analytics',  href: '/analytics',  Icon: BarChart3 },
  { label: 'Settings',   href: '/settings',   Icon: Settings },
];

// Ambient background — fixed, pointer-events none, aria-hidden.
// Keeps ambient glows from interfering with content while staying on GPU.
function AmbientBackground() {
  return (
    <div
      className="fixed inset-0 z-0 pointer-events-none overflow-hidden"
      aria-hidden="true"
    >
      <div className="absolute -top-32 left-1/4 w-[600px] h-[600px] rounded-full bg-glow-blue/[0.05] blur-[140px]" />
      <div className="absolute top-1/2 -right-20 w-[500px] h-[500px] rounded-full bg-glow-cyan/[0.04] blur-[120px]" />
      <div className="absolute -bottom-20 left-1/3 w-[400px] h-[400px] rounded-full bg-glow-blue/[0.03] blur-[100px]" />
    </div>
  );
}

// Noise overlay — 2% opacity grain for premium surface texture.
function NoiseOverlay() {
  return (
    <div
      className="fixed inset-0 z-[9999] pointer-events-none"
      aria-hidden="true"
      style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 512 512' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.75' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
        opacity: 0.025,
      }}
    />
  );
}

export function DashboardShell({ children }: { children: ReactNode }) {
  const [collapsed, setCollapsed] = useState(false);
  const pathname = usePathname();
  const sidebarWidth = collapsed ? 72 : 240;

  return (
    <>
      <AmbientBackground />
      <NoiseOverlay />

      {/*
       * Flex row layout — sidebar is in-flow (not fixed), sticky within the row.
       * This means the main content naturally occupies the remaining space as the
       * sidebar's width animates, with ZERO margin/padding animation on <main>.
       */}
      <div className="relative z-10 hidden md:flex min-h-screen">
        {/* ── Desktop Sidebar ── */}
        <motion.nav
          animate={{ width: sidebarWidth }}
          transition={{ type: 'spring', stiffness: 300, damping: 30 }}
          className="shrink-0 sticky top-0 h-screen glass border-r border-white/[0.055] overflow-hidden flex flex-col z-40"
          aria-label="Primary navigation"
        >
          {/* Brand */}
          <div className="flex items-center justify-between px-4 h-14 border-b border-white/[0.055]">
            <AnimatePresence mode="wait">
              {!collapsed && (
                <motion.div
                  key="brand"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.15 }}
                  className="flex items-center gap-2"
                >
                  <div
                    className="w-6 h-6 rounded-md bg-gradient-to-br from-glow-blue to-glow-cyan flex items-center justify-center"
                    aria-hidden="true"
                  >
                    <span className="text-[10px] font-bold text-white">LF</span>
                  </div>
                  <span className="text-sm font-semibold tracking-tight text-white/90 whitespace-nowrap">
                    LearnFlow
                  </span>
                </motion.div>
              )}
            </AnimatePresence>
            <button
              onClick={() => setCollapsed(v => !v)}
              className="p-1.5 rounded-lg text-white/40 hover:text-white/80 hover:bg-white/[0.06] transition-colors focus-ring shrink-0"
              aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
              aria-expanded={!collapsed}
            >
              {collapsed ? <ChevronRight size={15} /> : <ChevronLeft size={15} />}
            </button>
          </div>

          {/* Nav links */}
          <nav className="flex-1 py-3 px-2 space-y-0.5" aria-label="Main menu">
            {NAV_ITEMS.map(({ label, href, Icon }) => {
              const active = pathname === href;
              return (
                <Link
                  key={href}
                  href={href}
                  className="relative flex items-center gap-3 px-3 py-2.5 rounded-xl group focus-ring"
                  aria-current={active ? 'page' : undefined}
                >
                  {active && (
                    <motion.div
                      layoutId="sidebar-pill"
                      className="absolute inset-0 bg-white/[0.075] rounded-xl"
                      transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                    />
                  )}
                  <span className="relative z-10 shrink-0" aria-hidden="true">
                    <Icon
                      size={17}
                      className={
                        active
                          ? 'text-glow-blue'
                          : 'text-white/35 group-hover:text-white/70 transition-colors'
                      }
                    />
                  </span>
                  <AnimatePresence mode="wait">
                    {!collapsed && (
                      <motion.span
                        key="label"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.12 }}
                        className={`relative z-10 text-[13px] whitespace-nowrap ${
                          active
                            ? 'text-white font-medium'
                            : 'text-white/45 group-hover:text-white/80 transition-colors'
                        }`}
                      >
                        {label}
                      </motion.span>
                    )}
                  </AnimatePresence>
                </Link>
              );
            })}
          </nav>

          {/* User */}
          <div className="p-3 border-t border-white/[0.055]">
            <div className="flex items-center gap-3">
              <div
                className="w-8 h-8 rounded-full bg-gradient-to-br from-glow-blue to-glow-cyan flex items-center justify-center text-xs font-bold text-white shrink-0"
                aria-hidden="true"
              >
                N
              </div>
              <AnimatePresence mode="wait">
                {!collapsed && (
                  <motion.div
                    key="user"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.12 }}
                  >
                    <p className="text-[13px] font-medium text-white/85 leading-none mb-0.5">Nithish</p>
                    <p className="text-[11px] text-white/35">Pro Learner</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </motion.nav>

        {/* ── Main ── naturally fills remaining flex space; no margin animation ── */}
        <main className="flex-1 min-h-screen overflow-y-auto">
          <div className="max-w-[1400px] mx-auto px-6 py-7">{children}</div>
        </main>
      </div>

      {/* ── Mobile layout ── */}
      <div className="relative z-10 md:hidden min-h-screen pb-24">
        <main className="px-4 py-5">{children}</main>
      </div>

      {/* ── Mobile Bottom Nav ── */}
      <nav
        className="md:hidden fixed bottom-0 inset-x-0 z-50 glass border-t border-white/[0.055]"
        aria-label="Mobile navigation"
      >
        <div className="flex items-center justify-around px-2 py-1.5">
          {NAV_ITEMS.map(({ label, href, Icon }) => {
            const active = pathname === href;
            return (
              <Link
                key={href}
                href={href}
                className="relative flex flex-col items-center gap-1 px-3 py-1.5 rounded-lg focus-ring min-w-[44px] min-h-[44px] justify-center"
                aria-current={active ? 'page' : undefined}
              >
                {active && (
                  <motion.div
                    layoutId="mobile-pill"
                    className="absolute -top-px left-1/2 -translate-x-1/2 h-0.5 w-6 rounded-full bg-glow-blue"
                    transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                  />
                )}
                <Icon
                  size={19}
                  className={active ? 'text-glow-blue' : 'text-white/35'}
                  aria-hidden="true"
                />
                <span className={`text-[10px] ${active ? 'text-white/80 font-medium' : 'text-white/35'}`}>
                  {label}
                </span>
              </Link>
            );
          })}
        </div>
      </nav>
    </>
  );
}
