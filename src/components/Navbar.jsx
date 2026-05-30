import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { navLinks } from '../data';

function IconShield() {
  return (
    <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5" aria-hidden="true">
      <path d="M12 3 19 6v6c0 4.9-3.3 8.9-7 11-3.7-2.1-7-6.1-7-11V6l7-3Z" stroke="currentColor" strokeWidth="1.6" />
      <path d="m9.2 11.5 1.9 1.9 3.8-4.2" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function Navbar({ open, setOpen }) {
  return (
    <header className="sticky top-0 z-50 border-b border-white/40 bg-white/70 backdrop-blur-xl">
      <div className="section-shell flex h-20 items-center justify-between gap-4">
        <a href="#top" className="group inline-flex items-center gap-3 focus-ring rounded-full px-2 py-1">
          <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-forest-900 text-sm font-bold text-white shadow-lg shadow-forest-900/20">
            IA
          </span>
          <span className="leading-tight">
            <span className="block text-sm font-semibold uppercase tracking-[0.22em] text-slate-500">InAmigos</span>
            <span className="block text-sm text-slate-700">Uniting Minds For Change</span>
          </span>
        </a>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary navigation">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="focus-ring rounded-full px-4 py-2 text-sm font-medium text-slate-700 transition hover:bg-forest-50 hover:text-forest-900"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <a
            href="https://rzp.io/l/kWQ87HP"
            target="_blank"
            rel="noreferrer"
            className="focus-ring inline-flex items-center justify-center rounded-full px-6 py-3 text-sm font-semibold transition-transform duration-300 bg-gradient-to-r from-teal-500 to-coral-500 text-white shadow-premium hover:from-teal-600 hover:to-coral-600"
          >
            Donate Now
          </a>
          <a href="#volunteer" className="focus-ring inline-flex items-center justify-center rounded-full px-6 py-3 text-sm font-semibold transition-transform duration-300 border border-slate-300 bg-white text-slate-900 hover:border-teal-300 hover:text-teal-700">
            Volunteer
          </a>
        </div>

        <button
          type="button"
          className="focus-ring inline-flex items-center justify-center rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-800 lg:hidden"
          onClick={() => setOpen((current) => !current)}
          aria-expanded={open}
          aria-controls="mobile-menu"
        >
          Menu
        </button>
      </div>

      <AnimatePresence>
        {open ? (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="border-t border-slate-200 bg-white lg:hidden"
          >
            <div className="section-shell flex flex-col gap-2 py-4">
              {navLinks.map((link) => (
                <a key={link.href} href={link.href} className="rounded-2xl px-4 py-3 text-sm font-semibold text-slate-700 hover:bg-forest-50" onClick={() => setOpen(false)}>
                  {link.label}
                </a>
              ))}
              <div className="mt-2 grid gap-3 sm:grid-cols-2">
                <a href="https://rzp.io/l/kWQ87HP" target="_blank" rel="noreferrer" className="focus-ring inline-flex items-center justify-center rounded-full px-6 py-3 text-sm font-semibold transition-transform duration-300 bg-gradient-to-r from-teal-500 to-coral-500 text-white shadow-premium hover:from-teal-600 hover:to-coral-600">
                  Donate Now
                </a>
                <a href="#volunteer" className="focus-ring inline-flex items-center justify-center rounded-full px-6 py-3 text-sm font-semibold transition-transform duration-300 border border-slate-300 bg-white text-slate-900 hover:border-teal-300 hover:text-teal-700">
                  Volunteer
                </a>
              </div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
