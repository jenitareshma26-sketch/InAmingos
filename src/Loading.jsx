import { motion } from 'framer-motion';

export default function Loading({ progress = 0 }) {
  return (
    <div role="status" aria-busy="true" className="fixed inset-0 z-50 flex items-center justify-center bg-white">
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mx-auto max-w-xl px-6 text-center">
        <div className="inline-flex items-center justify-center rounded-3xl bg-forest-900 p-4 text-white shadow-lg">
          <div className="text-2xl font-bold">IA</div>
        </div>
        <h1 className="mt-6 text-3xl font-semibold text-ink">InAmigos Foundation</h1>
        <p className="mt-2 text-sm text-slate-600">Uniting minds for meaningful change — loading the latest updates.</p>

        <div className="mt-6 w-full rounded-3xl border border-slate-200 bg-slate-100 p-1">
          <div
            className="h-3 rounded-2xl bg-forest-600 transition-all"
            style={{ width: `${Math.round(progress)}%` }}
            aria-hidden
          />
        </div>

        <div className="mt-3 text-xs text-slate-500">Loading assets — {Math.round(progress)}%</div>
      </motion.div>
    </div>
  );
}
