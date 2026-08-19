import { MessageCircle, Phone, Instagram, Mail, MapPin } from 'lucide-react'
import Logo from './Logo'
import { navLinks } from '../data/content'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="section-pad bg-steel pb-8 pt-16">
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-10 md:grid-cols-[1.3fr_1fr_1fr]">
          <div>
            <a href="#home" className="flex items-center gap-2.5">
              <Logo />
              <span className="font-display text-lg tracking-wide text-smoke">
                PRIME <span className="text-amber">AUTO</span>
              </span>
            </a>
            <p className="mt-4 max-w-xs text-sm text-ash">
              Honest repairs, inspected cars, and a workshop that's been part of
              Barzeh since 2011.
            </p>
            <div className="mt-5 flex items-center gap-4">
              <a href="https://wa.me/963900000000" aria-label="WhatsApp" className="text-ash hover:text-amber">
                <MessageCircle size={18} />
              </a>
              <a href="https://instagram.com/primeauto.dmg" aria-label="Instagram" className="text-ash hover:text-amber">
                <Instagram size={18} />
              </a>
              <a href="mailto:hello@primeauto-dmg.com" aria-label="Email" className="text-ash hover:text-amber">
                <Mail size={18} />
              </a>
            </div>
          </div>

          <div>
            <p className="font-mono text-xs uppercase tracking-[0.15em] text-smoke">Navigate</p>
            <ul className="mt-4 space-y-2.5">
              {navLinks.map((l) => (
                <li key={l.id}>
                  <a href={l.href} className="text-sm text-ash hover:text-amber">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="font-mono text-xs uppercase tracking-[0.15em] text-smoke">Contact</p>
            <ul className="mt-4 space-y-3 text-sm text-ash">
              <li className="flex items-start gap-2.5">
                <Phone size={15} className="mt-0.5 shrink-0 text-amber" />
                +963 900 000 000
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin size={15} className="mt-0.5 shrink-0 text-amber" />
                Al-Wehda Street, Barzeh, Damascus, Syria
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-ash sm:flex-row">
          <p>© {year} Prime Auto Workshop. All rights reserved.</p>
          <p className="font-mono uppercase tracking-[0.1em]">Barzeh · Damascus</p>
        </div>
      </div>
    </footer>
  )
}
