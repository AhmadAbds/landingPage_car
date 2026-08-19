import { motion } from 'framer-motion'
import { MessageCircle, Phone, Instagram, Mail, type LucideIcon, ArrowUpRight } from 'lucide-react'
import { socials } from '../data/content'

const iconMap: Record<string, LucideIcon> = {
  MessageCircle,
  Phone,
  Instagram,
  Mail,
}

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
}

const card = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } },
}

export default function ContactUs() {
  return (
    <section id="contact" className="section-pad bg-smoke py-24 md:py-32">
      <div className="mx-auto max-w-6xl">
        <div className="mb-14 max-w-2xl">
          <p className="eyebrow mb-4">Get In Touch</p>
          <h2 className="text-3xl leading-tight text-steel  sm:text-4xl lg:text-5xl">
            Skip The Form. Reach Us Directly.
          </h2>
          <p className="mt-4 text-ash">
            No booking system, no back-and-forth emails — pick whichever channel is
            fastest for you and someone from the workshop will reply in person.
          </p>
        </div>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-100px' }}
          className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4"
        >
          {socials.map((s) => {
            const Icon = iconMap[s.icon]
            return (
              <motion.a
                key={s.id}
                href={s.href}
                target={s.href.startsWith('http') ? '_blank' : undefined}
                rel="noreferrer"
                variants={card}
                className={`group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br ${s.accent} bg-asphalt p-6 transition-colors hover:border-amber/40`}
              >
                <div className="flex items-center justify-between">
                  <Icon size={26} className="text-amber" strokeWidth={2} />
                  <ArrowUpRight
                    size={18}
                    className="text-ash transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-amber"
                  />
                </div>
                <div className="mt-8">
                  <p className="font-display text-base tracking-normal text-smoke normal-case">
                    {s.label}
                  </p>
                  <p className="mt-1 font-mono text-xs text-ash">{s.handle}</p>
                </div>
              </motion.a>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}
