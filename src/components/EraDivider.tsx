import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import type { Era } from '../data/matchups'

interface Props {
  era: Era
}

export default function EraDivider({ era }: Props) {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  })

  const bgY = useTransform(scrollYProgress, [0, 1], ['-15%', '15%'])
  const opacity = useTransform(scrollYProgress, [0, 0.25, 0.75, 1], [0, 1, 1, 0])

  const gradientMap: Record<string, string> = {
    quarantine: 'linear-gradient(135deg, #0a0a0a 0%, #1a0c00 50%, #0a0a0a 100%)',
    'in-studio': 'linear-gradient(135deg, #0a0a0a 0%, #0d001a 50%, #0a0a0a 100%)',
    season2: 'linear-gradient(135deg, #0a0a0a 0%, #0a0014 50%, #0a0a0a 100%)',
  }

  const accentMap: Record<string, string> = {
    quarantine: '#d4af37',
    'in-studio': '#a855f7',
    season2: '#8b0000',
  }

  const accent = accentMap[era.id] ?? '#d4af37'

  return (
    <div
      ref={ref}
      className="relative h-44 md:h-56 flex items-center justify-center overflow-hidden"
      style={{ background: gradientMap[era.id] ?? '#0a0a0a' }}
    >
      {/* Top rule */}
      <div
        className="absolute top-0 left-0 right-0 h-px"
        style={{
          background: `linear-gradient(90deg, transparent, ${accent}33, transparent)`,
        }}
      />
      {/* Bottom rule */}
      <div
        className="absolute bottom-0 left-0 right-0 h-px"
        style={{
          background: `linear-gradient(90deg, transparent, ${accent}33, transparent)`,
        }}
      />

      {/* Parallax ghost text */}
      <motion.div
        style={{ y: bgY }}
        className="absolute inset-0 flex items-center justify-center pointer-events-none select-none"
      >
        <span
          className="font-black tracking-tighter whitespace-nowrap"
          style={{
            fontSize: 'clamp(4rem, 14vw, 10rem)',
            color: `${accent}08`,
          }}
        >
          {era.label}
        </span>
      </motion.div>

      {/* Content */}
      <motion.div style={{ opacity }} className="relative z-10 text-center px-4">
        <div
          className="text-[10px] tracking-[0.5em] uppercase font-semibold mb-2"
          style={{ color: `${accent}70` }}
        >
          {era.subtitle}
        </div>
        <h2
          className="font-black tracking-tight"
          style={{
            fontSize: 'clamp(1.75rem, 4vw, 3rem)',
            color: accent,
          }}
        >
          {era.label}
        </h2>
        <div className="text-white/25 text-xs tracking-[0.3em] mt-1.5 uppercase">{era.dates}</div>
      </motion.div>

      {/* Side accent lines */}
      <div
        className="absolute left-6 top-1/2 -translate-y-1/2 h-12 w-px"
        style={{ background: `linear-gradient(to bottom, transparent, ${accent}40, transparent)` }}
      />
      <div
        className="absolute right-6 top-1/2 -translate-y-1/2 h-12 w-px"
        style={{ background: `linear-gradient(to bottom, transparent, ${accent}40, transparent)` }}
      />
    </div>
  )
}
