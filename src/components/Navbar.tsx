import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, Wrench } from 'lucide-react'
import Logo from './Logo'
import { navLinks } from '../data/content'
import { useScrollDirection } from '../hooks/useScrollDirection'

export default function Navbar() {
  const { hidden, scrolled } = useScrollDirection()
  const [open, setOpen] = useState(false)

  return (
    <motion.header
      initial={{ y: -120, opacity: 0 }}
      animate={{ y: hidden ? -140 : 0, opacity: 1 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-x-0 top-4 z-50 flex justify-center px-4"
    >
      <nav
        className={`flex w-full max-w-5xl items-center justify-between rounded-2xl border border-white/10 px-4 py-3 shadow-island backdrop-blur-xl transition-colors md:px-6 ${
          scrolled ? 'bg-asphalt/85' : 'bg-asphalt/60'
        }`}
      >
        <a href="#home" className="flex items-center gap-2.5">
          <Logo />
          <span className="font-display text-lg tracking-wide text-smoke">
            PRIME <span className="text-amber">AUTO</span>
          </span>
        </a>

        <ul className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <li key={link.id}>
              <a
                href={link.href}
                className="font-mono text-xs uppercase tracking-[0.15em] text-ash transition-colors hover:text-amber"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <a
          href="#contact"
          className="hidden items-center gap-2 rounded-full bg-amber px-5 py-2.5 font-mono text-xs font-semibold uppercase tracking-[0.15em] text-asphalt transition-transform hover:scale-105 md:inline-flex"
        >
          <Wrench size={14} strokeWidth={2.5} />
          Book Service
        </a>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle navigation menu"
          className="text-smoke md:hidden"
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.2 }}
            className="absolute top-[72px] w-full max-w-5xl rounded-2xl border border-white/10 bg-asphalt/95 p-4 shadow-island backdrop-blur-xl md:hidden"
          >
            <ul className="flex flex-col gap-1">
              {navLinks.map((link) => (
                <li key={link.id}>
                  <a
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="block rounded-lg px-3 py-3 font-mono text-sm uppercase tracking-[0.1em] text-ash hover:bg-white/5 hover:text-amber"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li className="pt-1">
                <a
                  href="#contact"
                  onClick={() => setOpen(false)}
                  className="block rounded-lg bg-amber px-3 py-3 text-center font-mono text-sm font-semibold uppercase tracking-[0.1em] text-asphalt"
                >
                  Book Service
                </a>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  )
}
