import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'

interface Particle {
  id: number
  x: number
  delay: number
  duration: number
  size: number
}

function Particles() {
  const [particles] = useState<Particle[]>(() =>
    Array.from({ length: 24 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      delay: Math.random() * 10,
      duration: 10 + Math.random() * 14,
      size: 1 + Math.random() * 2.5,
    }))
  )

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {particles.map((p) => (
        <motion.div
          key={p.id}
          className="absolute rounded-full bg-[#d4af37]"
          style={{
            left: `${p.x}%`,
            bottom: '-4px',
            width: `${p.size}px`,
            height: `${p.size}px`,
          }}
          animate={{
            y: [0, -900],
            opacity: [0, 0.5, 0.5, 0],
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Infinity,
            ease: 'linear',
            times: [0, 0.1, 0.9, 1],
          }}
        />
      ))}
    </div>
  )
}

const titleVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.06, delayChildren: 0.3 },
  },
}

const letterVariants = {
  hidden: { y: '120%', opacity: 0 },
  visible: {
    y: '0%',
    opacity: 1,
    transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] },
  },
}

const TITLE = 'VERZUZ'

export default function Hero() {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden"
    >
      {/* Ambient blobs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div
          className="absolute rounded-full"
          style={{
            top: '20%',
            left: '15%',
            width: '480px',
            height: '480px',
            background: 'radial-gradient(circle, rgba(212,175,55,0.06) 0%, transparent 70%)',
            filter: 'blur(40px)',
          }}
        />
        <div
          className="absolute rounded-full"
          style={{
            bottom: '20%',
            right: '15%',
            width: '420px',
            height: '420px',
            background: 'radial-gradient(circle, rgba(139,0,0,0.07) 0%, transparent 70%)',
            filter: 'blur(40px)',
          }}
        />
        <div
          className="absolute rounded-full"
          style={{
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            width: '700px',
            height: '700px',
            background: 'radial-gradient(circle, rgba(212,175,55,0.025) 0%, transparent 70%)',
            filter: 'blur(60px)',
          }}
        />
      </div>

      {/* Floating particles */}
      {mounted && <Particles />}

      {/* Grid texture */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.015]"
        style={{
          backgroundImage:
            'linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)',
          backgroundSize: '80px 80px',
        }}
      />

      {/* Main content */}
      <div className="relative z-10 text-center px-4 sm:px-6">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="inline-flex items-center gap-2 glass-gold rounded-full px-5 py-2 mb-10"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-[#d4af37] animate-pulse" />
          <span className="text-[#d4af37] text-xs font-semibold tracking-[0.3em] uppercase">
            2020 — 2022
          </span>
          <span className="w-1.5 h-1.5 rounded-full bg-[#d4af37] animate-pulse" />
        </motion.div>

        {/* Animated letter-by-letter title */}
        <div className="overflow-hidden mb-2">
          <motion.h1
            variants={titleVariants}
            initial="hidden"
            animate="visible"
            className="flex justify-center"
            style={{
              fontSize: 'clamp(5rem, 18vw, 14rem)',
              fontWeight: 900,
              lineHeight: 1,
              letterSpacing: '-0.02em',
            }}
          >
            {TITLE.split('').map((char, i) => (
              <motion.span
                key={i}
                variants={letterVariants}
                className="text-gradient-gold inline-block"
              >
                {char}
              </motion.span>
            ))}
          </motion.h1>
        </div>

        {/* Gold divider line */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 1, delay: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="h-px max-w-xs mx-auto my-8"
          style={{
            background: 'linear-gradient(90deg, transparent, #d4af37, transparent)',
          }}
        />

        {/* Tagline */}
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1.1 }}
          className="text-white/50 text-base md:text-xl font-light tracking-[0.25em] uppercase mb-3"
        >
          43 battles. 2+ years. 1 culture.
        </motion.p>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 1.3 }}
          className="text-white/25 text-xs tracking-widest"
        >
          Created by Timbaland &amp; Swizz Beatz · NAACP Image Award 2021
        </motion.p>

        {/* Stat pills */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1.5 }}
          className="flex flex-wrap justify-center gap-3 mt-12"
        >
          {[
            { v: '43', l: 'Total Matchups' },
            { v: '6M+', l: 'Peak Viewers' },
            { v: '1.8M', l: 'Jeezy vs Gucci' },
            { v: '1.4M', l: 'Brandy vs Monica' },
          ].map(({ v, l }) => (
            <div key={l} className="glass rounded-xl px-4 py-2.5 text-center min-w-[90px]">
              <div className="text-[#d4af37] font-black text-lg leading-none">{v}</div>
              <div className="text-white/35 text-[10px] mt-1 tracking-wider uppercase">{l}</div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.2 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-white/25 text-[10px] tracking-[0.4em] uppercase">Scroll</span>
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
          className="w-px h-10"
          style={{
            background: 'linear-gradient(to bottom, rgba(212,175,55,0.5), transparent)',
          }}
        />
      </motion.div>
    </section>
  )
}
