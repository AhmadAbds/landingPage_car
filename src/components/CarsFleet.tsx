import { motion } from 'framer-motion'
import { Gauge, Fuel, Calendar, Settings2 } from 'lucide-react'
import { cars } from '../data/cars'

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
}

const card = {
  hidden: { opacity: 0, y: 32 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] } },
}

export default function CarsFleet() {
  return (
    <section id="fleet" className="section-pad bg-gray-100 py-24 md:py-32">
      <div className="mx-auto max-w-6xl">
        <div className="mb-14 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="eyebrow mb-4">Cars Fleet</p>
            <h2 className="text-3xl leading-tight text-steel sm:text-4xl lg:text-5xl">
              Inspected, Reconditioned, Ready To Drive
            </h2>
          </div>
          <p className="max-w-sm text-sm text-gray-500">
            Every listing below passed our 120-point inspection in-house before it
            was priced. Visit the workshop for a test drive.
          </p>
        </div>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-100px' }}
          className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          {cars.map((car) => (
            <motion.article
              key={car.id}
              variants={card}
              className="group overflow-hidden rounded-2xl border border-white/10 bg-white transition-colors  hover:border-amber/40"
            >
              <div className="relative h-56 overflow-hidden">
                <img
                  src={car.image}
                  alt={car.name}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <span className="absolute left-4 top-4 rounded-full text-white px-3 py-1 font-mono text-[11px] uppercase tracking-[0.1em] bg-amber backdrop-blur">
                  {car.category}
                </span>
              </div>

              <div className="p-6">
                <div className="flex items-start justify-between gap-3">
                  <h3 className="font-display text-xl tracking-normal text-asphalt normal-case">
                    {car.name}
                  </h3>
                  <span className="whitespace-nowrap font-mono text-lg font-semibold text-amber">
                    {car.price}
                  </span>
                </div>

                <p className="mt-3 text-sm text-ash">{car.description}</p>

                <dl className="mt-5 grid grid-cols-2 gap-3 border-t border-white/10 pt-5 text-xs text-ash">
                  <div className="flex items-center gap-2">
                    <Calendar size={14} className="text-amber" />
                    <span>{car.year}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Gauge size={14} className="text-amber" />
                    <span>{car.mileage}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Settings2 size={14} className="text-amber" />
                    <span>{car.transmission}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Fuel size={14} className="text-amber" />
                    <span>{car.fuel}</span>
                  </div>
                </dl>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
