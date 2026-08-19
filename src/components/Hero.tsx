import { motion } from 'framer-motion'
import { ArrowRight, PlayCircle } from 'lucide-react'

const container = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.12, delayChildren: 0.15 },
  },
}

const item = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
}

export default function Hero() {
  return (
    <section id="home" className="relative flex min-h-[100svh] items-center overflow-hidden bg-blue-300">
      <video
        className="absolute inset-0 h-full w-full object-cover opacity-60"
        autoPlay
        muted
        loop
        playsInline
        poster="https://images.pexels.com/photos/31192019/pexels-photo-31192019.jpeg?auto=compress&cs=tinysrgb&w=1600"
      >
        {/* Source: Pexels (Taryn Elliott) — royalty-free, no attribution required.
            Swap this src for a locally hosted file in production for reliability. */}
        <source src="https://www.pexels.com/download/video/5309351/" type="video/mp4" />
      </video>

      <div className="absolute inset-0 bg-gradient-to-t from-asphalt via-asphalt/70 to-asphalt/30" />
      <div className="absolute inset-0 bg-gradient-to-r from-asphalt/90 via-asphalt/20 to-transparent" />

      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="section-pad relative z-10 w-full pt-28 md:pt-20"
      >
        <motion.p variants={item} className="eyebrow mb-5">
          Prime Auto · Barzeh, Damascus
        </motion.p>

        <motion.h1
          variants={item}
          className="max-w-3xl text-5xl leading-[0.95] text-smoke sm:text-6xl lg:text-7xl"
        >
          Built By Hands
          <br />
          That Know <span className="text-amber">Engines.</span>
        </motion.h1>

        <motion.p variants={item} className="mt-6 max-w-xl font-body text-base text-ash sm:text-lg">
          Damascus's trusted workshop for honest repairs, full restorations, and a
          hand-picked fleet worth driving home. No guesswork, no shortcuts.
        </motion.p>

        <motion.div variants={item} className="mt-10 flex flex-wrap items-center gap-5">
          <a
            href="#fleet"
            className="group inline-flex items-center gap-2 rounded-full bg-amber px-7 py-4 font-mono text-sm font-semibold uppercase tracking-[0.15em] text-asphalt transition-transform hover:scale-105"
          >
            View The Fleet
            <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
          </a>
          <a
            href="#about"
            className="inline-flex items-center gap-2 font-mono text-sm uppercase tracking-[0.15em] text-smoke/90 transition-colors hover:text-amber"
          >
            <PlayCircle size={20} />
            Our Story
          </a>
        </motion.div>
      </motion.div>

    {/*   <div className="hazard-divider absolute inset-x-0 bottom-0 z-10" /> */}
    </section>
  )
}
