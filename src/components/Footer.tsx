import { motion } from 'framer-motion'

export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-white/[0.05] py-16">
      {/* Top gradient */}
      <div
        className="absolute top-0 left-0 right-0 h-px"
        style={{
          background: 'linear-gradient(90deg, transparent, rgba(212,175,55,0.25), transparent)',
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          {/* Logo */}
          <div
            className="font-black text-gradient-gold tracking-widest mb-4 select-none"
            style={{ fontSize: 'clamp(2rem, 5vw, 3rem)' }}
          >
            VERZUZ
          </div>

          {/* Divider */}
          <div
            className="h-px w-24 mx-auto mb-6"
            style={{
              background: 'linear-gradient(90deg, transparent, rgba(212,175,55,0.4), transparent)',
            }}
          />

          <p className="text-white/25 text-sm max-w-sm mx-auto leading-relaxed mb-6">
            A celebration of music, culture, and legacy. Born from a pandemic, built for a generation.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 text-white/15 text-xs tracking-widest uppercase">
            <span>Created by Timbaland & Swizz Beatz</span>
            <span className="w-0.5 h-0.5 rounded-full bg-[#d4af37]/30" />
            <span>43 Battles</span>
            <span className="w-0.5 h-0.5 rounded-full bg-[#d4af37]/30" />
            <span>2020 – 2022</span>
            <span className="w-0.5 h-0.5 rounded-full bg-[#d4af37]/30" />
            <span>NAACP Award 2021</span>
          </div>
        </motion.div>
      </div>
    </footer>
  )
}
