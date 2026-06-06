'use client';

import { motion } from 'framer-motion';
import { AlertCircle, RotateCcw } from 'lucide-react';

export default function ErrorPage({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="min-h-screen bg-[#09090B] flex items-center justify-center p-6">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ type: 'spring', stiffness: 280, damping: 24 }}
        className="w-full max-w-md glass-card rounded-2xl p-8 text-center border border-white/[0.055]"
      >
        <div className="w-12 h-12 rounded-2xl bg-glow-rose/10 border border-glow-rose/15 flex items-center justify-center mx-auto mb-5">
          <AlertCircle size={22} className="text-glow-rose" />
        </div>

        <h2 className="text-[17px] font-semibold text-white/90 mb-2">
          Something went wrong
        </h2>
        <p className="text-[13px] text-white/40 leading-relaxed mb-7">
          We couldn&apos;t load your dashboard data. This is likely a temporary issue — please try again.
        </p>

        <button
          onClick={reset}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white/[0.06] hover:bg-white/[0.1] text-white/80 hover:text-white text-[13px] font-medium transition-colors border border-white/[0.08] focus-ring"
        >
          <RotateCcw size={14} />
          Try again
        </button>

        {process.env.NODE_ENV === 'development' && error.message && (
          <p className="mt-5 text-[11px] text-white/20 font-mono break-all">{error.message}</p>
        )}
      </motion.div>
    </div>
  );
}
