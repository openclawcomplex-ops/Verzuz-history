import { motion } from 'framer-motion'
import { notableMoments } from '../data/matchups'

type Moment = (typeof notableMoments)[number]

function MomentCard({ moment, index }: { moment: Moment; index: number }) {
  const isGold = moment.color === 'gold'

  return (
    <motion.div
      initial={{ opacity: 0, y: 44 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px 0px' }}
      transition={{
        duration: 0.6,
        delay: (index % 3) * 0.1,
        ease: [0.16, 1, 0.3, 1],
      }}
      whileHover={{ y: -4 }}
      className={`group relative rounded-2xl overflow-hidden p-6 md:p-8 transition-all duration-300 ${
        isGold
          ? 'glass-gold border border-[#d4af37]/12 hover:border-[#d4af37]/30'
          : 'glass border border-white/5 hover:border-[#8b0000]/30'
      }`}
    >
      {/* Top accent bar */}
      <div
        className="absolute top-0 left-0 right-0 h-px"
        style={{
          background: isGold
            ? 'linear-gradient(90deg, transparent, rgba(212,175,55,0.5), transparent)'
            : 'linear-gradient(90deg, transparent, rgba(139,0,0,0.5), transparent)',
        }}
      />

      {/* Hover glow */}
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none rounded-2xl"
        style={{
          background: isGold
            ? 'radial-gradient(circle at 50% 0%, rgba(212,175,55,0.05) 0%, transparent 70%)'
            : 'radial-gradient(circle at 50% 0%, rgba(139,0,0,0.07) 0%, transparent 70%)',
        }}
      />

      <div className="relative">
        {/* Icon */}
        <div className="text-3xl mb-5">{moment.icon}</div>

        {/* Matchup label */}
        <div
          className="text-[10px] font-semibold tracking-[0.3em] uppercase mb-2"
          style={{ color: isGold ? 'rgba(212,175,55,0.55)' : 'rgba(139,0,0,0.75)' }}
        >
          {moment.matchup}
        </div>

        {/* Title */}
        <h3 className="text-white font-bold text-lg md:text-xl leading-snug mb-4">
          {moment.title}
        </h3>

        {/* Description */}
        <p className="text-white/45 text-sm leading-relaxed">{moment.description}</p>
      </div>
    </motion.div>
  )
}

export default function NotableMoments() {
  return (
    <section id="moments" className="py-24 relative overflow-hidden">
      {/* Ambient */}
      <div
        className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse, rgba(139,0,0,0.04) 0%, transparent 70%)',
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
            The Memories
          </div>
          <h2
            className="font-black tracking-tighter text-white"
            style={{ fontSize: 'clamp(2.5rem, 6vw, 4.5rem)' }}
          >
            Notable <span className="text-gradient-gold">Moments</span>
          </h2>
          <p className="text-white/30 text-sm md:text-base mt-4 max-w-lg mx-auto leading-relaxed">
            The battles that stopped the internet, ended beefs, and defined an era.
          </p>
        </motion.div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {notableMoments.map((moment, i) => (
            <MomentCard key={moment.id} moment={moment} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
