import { motion } from 'framer-motion'
import { MapPin, Clock, Navigation } from 'lucide-react'

export default function Location() {
  return (
    <section id="location" className="section-pad bg-white border border-s py-24 md:py-32">
      <div className="mx-auto max-w-6xl">
        <div className="mb-14 max-w-2xl">
          <p className="eyebrow mb-4">Find The Workshop</p>
          <h2 className="text-3xl leading-tight text-asphalt sm:text-4xl lg:text-5xl">
            Parked In Barzeh, Damascus
          </h2>
        </div>

        <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr]">
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden rounded-2xl border border-white/10"
          >
            <iframe
              title="Prime Auto location in Barzeh, Damascus"
              src="https://www.google.com/maps?q=Barzeh,+Damascus,+Syria&output=embed"
              className="h-[380px] w-full  contrast-[1.1] md:h-[440px]"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col justify-between rounded-2xl border border-white/10 bg-steel/90 p-8"
          >
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <MapPin className="mt-0.5 shrink-0 text-amber" size={20} />
                <div>
                  <p className="font-display text-sm tracking-normal text-smoke normal-case">
                    Address
                  </p>
                  <p className="mt-1 text-sm text-ash">
                    Al-Wehda Street, Barzeh, Damascus, Syria
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <Clock className="mt-0.5 shrink-0 text-amber" size={20} />
                <div>
                  <p className="font-display text-sm tracking-normal text-smoke normal-case">
                    Working Hours
                  </p>
                  <p className="mt-1 text-sm text-ash">Sat – Thu · 8:00 AM – 7:00 PM</p>
                  <p className="text-sm text-ash">Friday · Emergency call-outs only</p>
                </div>
              </div>
            </div>

            <a
              href="https://www.google.com/maps?q=Barzeh,+Damascus,+Syria"
              target="_blank"
              rel="noreferrer"
              className="mt-8 inline-flex items-center justify-center gap-2 rounded-full border border-amber/40 px-6 py-3 font-mono text-xs font-semibold uppercase tracking-[0.15em] text-amber transition-colors hover:bg-amber hover:text-asphalt"
            >
              <Navigation size={14} />
              Get Directions
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
