import { motion } from 'framer-motion'
import { useCountUp } from '../hooks/useCountUp'
import { stats } from '../data/content'

const fadeUp = {
  hidden: { opacity: 0, y: 32 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
}

function StatBlock({ value, suffix, label }: { value: number; suffix: string; label: string }) {
  const { ref, value: current } = useCountUp(value)
  return (
    <div className="border-l border-white/10 pl-4">
      <span ref={ref} className="font-mono text-3xl font-semibold text-amber sm:text-4xl">
        {current}
        {suffix}
      </span>
      <p className="mt-1 text-xs uppercase tracking-[0.15em] text-ash">{label}</p>
    </div>
  )
}

export default function AboutUs() {
  return (
    <section id="about" className="section-pad bg-gray-100 py-24 md:py-32">
      <div className="mx-auto grid max-w-6xl gap-14 lg:grid-cols-2 lg:items-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="relative"
        >
          <div className="overflow-hidden rounded-2xl border border-white/10">
            <img
              src="https://images.pexels.com/photos/6870298/pexels-photo-6870298.jpeg?auto=compress&cs=tinysrgb&w=1200"
              alt="Prime Auto technician inspecting an engine in the Barzeh workshop"
              className="h-[420px] w-full object-cover md:h-[480px]"
              loading="lazy"
            />
          </div>
          <div className="absolute -bottom-6 -right-6 hidden rounded-xl border border-white/10 bg-gray-200 px-6 py-4 shadow-island sm:block">
            <p className="font-display text-3xl text-amber">14+</p>
            <p className="font-mono text-[11px] uppercase tracking-[0.15em] text-ash">Years on Al-Wehda St.</p>
          </div>
        </motion.div>

        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-100px' }}
        >
          <p className="eyebrow mb-4">About The Workshop</p>
          <h2 className="text-3xl leading-tight text-steel sm:text-4xl lg:text-5xl">
            A Family Garage That Grew Into Damascus's Trusted Name
          </h2>
          <p className="mt-6 text-steel">
            Prime Auto opened in Barzeh in 2011 as a two-bay garage run by a father and
            his apprentice son. What started as oil changes and honest advice slowly
            became the workshop neighbors send their neighbors to — for diagnostics,
            full-body restorations, and the occasional dream car brought back to life.
          </p>
          <p className="mt-4 text-steel">
            Today the same family still runs the floor, only now alongside a dozen
            certified technicians and a small fleet of inspected, road-ready cars.
            The tools changed. The obsession with getting it right never did.
          </p>

          <div className="mt-10 grid grid-cols-2 gap-6 sm:grid-cols-4">
            {stats.map((s) => (
              <StatBlock key={s.id} value={s.value} suffix={s.suffix} label={s.label} />
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
