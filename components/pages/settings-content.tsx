'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';
import { staggerContainer, fadeUpItem } from '@/lib/animations';
import { User, Bell, Moon, Target, Shield, ChevronRight } from 'lucide-react';

interface ToggleProps {
  checked: boolean;
  onChange: (v: boolean) => void;
  label: string;
}

function Toggle({ checked, onChange, label }: ToggleProps) {
  return (
    <button
      role="switch"
      aria-checked={checked}
      aria-label={label}
      onClick={() => onChange(!checked)}
      className={`relative w-9 h-5 rounded-full transition-colors focus-ring shrink-0 ${
        checked ? 'bg-glow-blue' : 'bg-white/[0.12]'
      }`}
    >
      <motion.span
        layout
        transition={{ type: 'spring', stiffness: 500, damping: 30 }}
        className="absolute top-0.5 w-4 h-4 rounded-full bg-white shadow-sm"
        style={{ left: checked ? '18px' : '2px' }}
      />
    </button>
  );
}

interface SettingRowProps {
  label: string;
  description: string;
  checked: boolean;
  onChange: (v: boolean) => void;
}

function SettingRow({ label, description, checked, onChange }: SettingRowProps) {
  return (
    <div className="flex items-center justify-between gap-4 py-3 border-b border-white/[0.055] last:border-0">
      <div>
        <p className="text-[13px] font-medium text-white/80">{label}</p>
        <p className="text-[11px] text-white/35 mt-0.5">{description}</p>
      </div>
      <Toggle checked={checked} onChange={onChange} label={label} />
    </div>
  );
}

export function SettingsContent() {
  const [notifications, setNotifications] = useState({
    dailyReminder: true,
    streakAlert: true,
    weeklyDigest: false,
    milestones: true,
  });

  const [prefs, setPrefs] = useState({
    reducedMotion: false,
    compactMode: false,
  });

  function setNotif(key: keyof typeof notifications, val: boolean) {
    setNotifications(p => ({ ...p, [key]: val }));
  }

  function setPref(key: keyof typeof prefs, val: boolean) {
    setPrefs(p => ({ ...p, [key]: val }));
  }

  return (
    <motion.div
      variants={staggerContainer}
      initial="hidden"
      animate="show"
      className="space-y-6 max-w-2xl"
    >
      {/* Header */}
      <motion.header variants={fadeUpItem}>
        <h1 className="text-2xl font-semibold tracking-tight text-white/90">Settings</h1>
        <p className="text-[13px] text-white/40 mt-1">Manage your profile and preferences</p>
      </motion.header>

      {/* Profile */}
      <motion.section
        variants={fadeUpItem}
        className="glass-card rounded-2xl border border-white/[0.055] p-5"
        aria-label="Profile settings"
      >
        <div className="flex items-center gap-3 mb-5">
          <User size={14} className="text-glow-blue" aria-hidden="true" />
          <h2 className="text-[13px] font-semibold text-white/85">Profile</h2>
        </div>

        <div className="flex items-center gap-4 mb-5">
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-glow-blue to-glow-cyan flex items-center justify-center text-xl font-bold text-white shrink-0">
            N
          </div>
          <div>
            <p className="text-[15px] font-semibold text-white/90">Nithish</p>
            <p className="text-[12px] text-white/40">nithish@example.com</p>
            <p className="text-[11px] text-glow-blue mt-1">Pro Learner · Member since Jan 2025</p>
          </div>
        </div>

        <div className="space-y-3">
          {[
            { label: 'Display name', value: 'Nithish' },
            { label: 'Email',        value: 'nithish@example.com' },
            { label: 'Bio',          value: 'Full-stack developer focused on modern web tech' },
          ].map(({ label, value }) => (
            <div key={label}>
              <label className="block text-[11px] text-white/35 mb-1">{label}</label>
              <div className="flex items-center justify-between px-3 py-2.5 rounded-xl bg-white/[0.03] border border-white/[0.07]">
                <span className="text-[13px] text-white/60">{value}</span>
                <ChevronRight size={13} className="text-white/20" aria-hidden="true" />
              </div>
            </div>
          ))}
        </div>
      </motion.section>

      {/* Learning preferences */}
      <motion.section
        variants={fadeUpItem}
        className="glass-card rounded-2xl border border-white/[0.055] p-5"
        aria-label="Learning preferences"
      >
        <div className="flex items-center gap-3 mb-5">
          <Target size={14} className="text-glow-emerald" aria-hidden="true" />
          <h2 className="text-[13px] font-semibold text-white/85">Learning Preferences</h2>
        </div>

        <div className="space-y-4">
          <div>
            <label className="block text-[12px] text-white/55 mb-2">Daily goal</label>
            <div className="flex items-center gap-2">
              {[1, 2, 3, 4].map(h => (
                <button
                  key={h}
                  className={`flex-1 py-2 rounded-xl text-[12px] font-medium transition-colors border ${
                    h === 3
                      ? 'bg-glow-blue/15 text-glow-blue border-glow-blue/25'
                      : 'bg-white/[0.03] text-white/40 border-white/[0.07] hover:bg-white/[0.06]'
                  }`}
                >
                  {h}h
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-[12px] text-white/55 mb-2">Preferred study time</label>
            <div className="flex items-center gap-2">
              {['Morning', 'Afternoon', 'Evening'].map(t => (
                <button
                  key={t}
                  className={`flex-1 py-2 rounded-xl text-[12px] font-medium transition-colors border ${
                    t === 'Evening'
                      ? 'bg-glow-cyan/15 text-glow-cyan border-glow-cyan/25'
                      : 'bg-white/[0.03] text-white/40 border-white/[0.07] hover:bg-white/[0.06]'
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>
        </div>
      </motion.section>

      {/* Notifications */}
      <motion.section
        variants={fadeUpItem}
        className="glass-card rounded-2xl border border-white/[0.055] p-5"
        aria-label="Notification settings"
      >
        <div className="flex items-center gap-3 mb-4">
          <Bell size={14} className="text-glow-amber" aria-hidden="true" />
          <h2 className="text-[13px] font-semibold text-white/85">Notifications</h2>
        </div>

        <SettingRow
          label="Daily reminder"
          description="Get a nudge if you haven't studied yet"
          checked={notifications.dailyReminder}
          onChange={v => setNotif('dailyReminder', v)}
        />
        <SettingRow
          label="Streak alerts"
          description="Warning before your streak breaks"
          checked={notifications.streakAlert}
          onChange={v => setNotif('streakAlert', v)}
        />
        <SettingRow
          label="Weekly digest"
          description="Summary of your progress every Sunday"
          checked={notifications.weeklyDigest}
          onChange={v => setNotif('weeklyDigest', v)}
        />
        <SettingRow
          label="Milestones"
          description="Celebrate course completions"
          checked={notifications.milestones}
          onChange={v => setNotif('milestones', v)}
        />
      </motion.section>

      {/* Display */}
      <motion.section
        variants={fadeUpItem}
        className="glass-card rounded-2xl border border-white/[0.055] p-5"
        aria-label="Display settings"
      >
        <div className="flex items-center gap-3 mb-4">
          <Moon size={14} className="text-glow-cyan" aria-hidden="true" />
          <h2 className="text-[13px] font-semibold text-white/85">Display</h2>
        </div>

        <SettingRow
          label="Reduce motion"
          description="Limit animations for accessibility"
          checked={prefs.reducedMotion}
          onChange={v => setPref('reducedMotion', v)}
        />
        <SettingRow
          label="Compact mode"
          description="Denser layout with smaller cards"
          checked={prefs.compactMode}
          onChange={v => setPref('compactMode', v)}
        />

        <div className="mt-3 flex items-center gap-3 p-3 rounded-xl bg-white/[0.02] border border-white/[0.055]">
          <div className="w-4 h-4 rounded-full bg-[#09090B] border border-white/20" />
          <span className="text-[12px] text-white/55">Dark mode — always on</span>
          <span className="ml-auto text-[10px] text-glow-blue bg-glow-blue/10 px-2 py-0.5 rounded-full">Active</span>
        </div>
      </motion.section>

      {/* Danger zone */}
      <motion.section
        variants={fadeUpItem}
        className="glass-card rounded-2xl border border-glow-rose/15 p-5"
        aria-label="Account management"
      >
        <div className="flex items-center gap-3 mb-4">
          <Shield size={14} className="text-glow-rose" aria-hidden="true" />
          <h2 className="text-[13px] font-semibold text-white/85">Account</h2>
        </div>
        <button className="text-[12px] text-glow-rose hover:text-glow-rose/80 transition-colors focus-ring rounded px-1">
          Delete account
        </button>
      </motion.section>
    </motion.div>
  );
}
