import { useRef, useState, useEffect } from 'react'
import { motion, useInView } from 'framer-motion'
import { stats } from '../data/matchups'

function useAnimatedCounter(target: number, duration: number, active: boolean) {
  const [count, setCount] = useState(0)

  useEffect(() => {
    if (!active) return
    let raf: number
    const start = performance.now()

    function step(now: number) {
      const elapsed = now - start
      const progress = Math.min(elapsed / duration, 1)
      // Ease out cubic
      const eased = 1 - Math.pow(1 - progress, 3)
      const current = eased * target
      setCount(current)
      if (progress < 1) {
        raf = requestAnimationFrame(step)
      }
    }

    raf = requestAnimationFrame(step)
    return () => cancelAnimationFrame(raf)
  }, [target, duration, active])

  return count
}

interface StatItem {
  label: string
  value: number
  suffix: string
  note?: string
}

function StatCard({ stat, index }: { stat: StatItem; index: number }) {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-50px 0px' })
  const count = useAnimatedCounter(stat.value, 1800, inView)

  const display = stat.value % 1 !== 0
    ? count.toFixed(1)
    : Math.round(count).toString()

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40, scale: 0.94 }}
      animate={inView ? { opacity: 1, y: 0, scale: 1 } : {}}
      transition={{ duration: 0.65, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
      className="group glass-gold rounded-2xl p-6 md:p-8 text-center relative overflow-hidden"
    >
      {/* Hover shimmer */}
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none rounded-2xl"
        style={{
          background: 'linear-gradient(135deg, rgba(212,175,55,0.05) 0%, transparent 60%)',
        }}
      />
      <div className="relative">
        <div
          className="font-black text-gradient-gold leading-none mb-2"
          style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)' }}
        >
          {display}{stat.suffix}
        </div>
        <div className="text-white/50 text-xs tracking-[0.25em] uppercase font-medium">
          {stat.label}
        </div>
        {stat.note && (
          <div className="text-[#d4af37]/35 text-[10px] mt-2 tracking-wider">{stat.note}</div>
        )}
      </div>
    </motion.div>
  )
}

export default function Stats() {
  return (
    <section id="stats" className="py-24 relative overflow-hidden">
      {/* Background tint */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'linear-gradient(to bottom, #0a0a0a, #0d0900, #0a0a0a)',
        }}
      />

      {/* Ambient glow */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] rounded-full pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse, rgba(212,175,55,0.04) 0%, transparent 70%)',
          filter: 'blur(40px)',
        }}
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="text-[#d4af37]/40 text-[10px] tracking-[0.5em] uppercase font-semibold mb-4">
            By the Numbers
          </div>
          <h2
            className="font-black tracking-tighter text-white"
            style={{ fontSize: 'clamp(2.5rem, 6vw, 4.5rem)' }}
          >
            The <span className="text-gradient-gold">Stats</span>
          </h2>
        </motion.div>

        {/* Counter grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-5 mb-6">
          {stats.map((stat, i) => (
            <StatCard key={stat.label} stat={stat} index={i} />
          ))}
        </div>

        {/* Trivia strip */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="glass rounded-2xl p-6 md:p-8"
        >
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 text-center">
            <div className="md:border-r border-white/5">
              <div
                className="font-black text-2xl md:text-3xl mb-1"
                style={{ color: '#d4af37' }}
              >
                NAACP
              </div>
              <div className="text-white/50 text-sm leading-snug">
                Image Award · Outstanding Variety Series
              </div>
              <div className="text-white/20 text-xs mt-1.5 tracking-wider">2021</div>
            </div>

            <div className="md:border-r border-white/5">
              <div className="font-black text-2xl md:text-3xl text-white mb-1">
                1<span className="text-[#d4af37]">st</span> Female Rap
              </div>
              <div className="text-white/50 text-sm leading-snug">Eve vs Trina</div>
              <div className="text-white/20 text-xs mt-1.5 tracking-wider">June 2021</div>
            </div>

            <div>
              <div className="font-black text-2xl md:text-3xl text-white mb-1">
                Only <span className="text-[#d4af37]">DRAW</span>
              </div>
              <div className="text-white/50 text-sm leading-snug">
                Billboard-judged · Gladys Knight vs Patti LaBelle
              </div>
              <div className="text-white/20 text-xs mt-1.5 tracking-wider">September 2020</div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
