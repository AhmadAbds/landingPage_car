import { motion } from 'framer-motion'
import {
  ShieldCheck,
  ClipboardCheck,
  Wallet,
  Wrench,
  PackageCheck,
  PhoneCall,
  type LucideIcon,
} from 'lucide-react'
import { features } from '../data/content'

const iconMap: Record<string, LucideIcon> = {
  ShieldCheck,
  ClipboardCheck,
  Wallet,
  Wrench,
  PackageCheck,
  PhoneCall,
}

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.09 } },
}

const card = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } },
}

export default function Features() {
  return (
    <section id="features" className="section-pad bg-asphalt/100 py-24 md:py-32">
      <div className="mx-auto max-w-6xl">
        <div className="mb-14 max-w-2xl">
          <p className="eyebrow mb-4">Why Choose Prime Auto</p>
          <h2 className="text-3xl leading-tight text-smoke sm:text-4xl lg:text-5xl">
            Every Deal Comes With The Details Handled
          </h2>
        </div>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-100px' }}
          className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
        >
          {features.map((f) => {
            const Icon = iconMap[f.icon]
            return (
              <motion.div
                key={f.id}
                variants={card}
                className="group rounded-2xl border border-white/10 bg-steel p-7 transition-colors hover:border-amber/40"
              >
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-amber/10 text-amber transition-colors group-hover:bg-amber group-hover:text-asphalt">
                  <Icon size={22} strokeWidth={2} />
                </div>
                <h3 className="font-display text-lg tracking-normal text-smoke normal-case">
                  {f.title}
                </h3>
                <p className="mt-2 text-sm text-ash">{f.description}</p>
              </motion.div>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}
