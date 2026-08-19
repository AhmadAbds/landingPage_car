import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'

export default function Welcome() {
  return (
    <section className="relative overflow-hidden bg-asphalt py-28 md:py-36">
      <div className="absolute inset-0">
        <img
          src="https://images.pexels.com/photos/36730205/pexels-photo-36730205.jpeg?auto=compress&cs=tinysrgb&w=1800"
          alt="A warm consultation between the Prime Auto team and a visiting customer"
          className="h-full w-full object-cover opacity-25"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-asphalt via-asphalt/85 to-asphalt/60" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 32 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-100px' }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="section-pad relative z-10 mx-auto max-w-3xl text-center"
      >
        <p className="eyebrow mb-5 justify-center">You're Always Welcome</p>
        <h2 className="text-3xl leading-tight text-smoke sm:text-4xl lg:text-5xl">
          Come By, Bring Your Car, Stay For The Coffee
        </h2>
        <p className="mx-auto mt-6 max-w-xl text-ash">
          Whether it's a rattling noise you can't place or a car you've been
          dreaming about from our fleet, our bay doors in Barzeh are open. No
          appointment needed for a quick look — just directions.
        </p>
        <a
          href="#contact"
          className="group mt-10 inline-flex items-center gap-2 rounded-full bg-amber px-8 py-4 font-mono text-sm font-semibold uppercase tracking-[0.15em] text-asphalt transition-transform hover:scale-105"
        >
          Visit The Showroom
          <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
        </a>
      </motion.div>

    </section>
  )
}
