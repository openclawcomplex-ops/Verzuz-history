import { motion } from 'framer-motion'
import type { Matchup } from '../data/matchups'

interface Props {
  matchup: Matchup
  index: number
}

function WinnerTag({ winner }: { winner: string }) {
  if (winner === 'N/A') return null

  let color = 'rgba(134,239,172,0.8)'
  let bg = 'rgba(22,101,52,0.2)'
  let border = 'rgba(134,239,172,0.15)'

  if (winner === 'No Judgments' || winner === 'Solo Concert' || winner === 'No Competition') {
    color = 'rgba(192,132,252,0.8)'
    bg = 'rgba(88,28,135,0.2)'
    border = 'rgba(192,132,252,0.15)'
  } else if (winner.startsWith('DRAW')) {
    color = '#d4af37'
    bg = 'rgba(212,175,55,0.1)'
    border = 'rgba(212,175,55,0.2)'
  }

  return (
    <span
      className="text-[10px] font-medium truncate max-w-[120px] rounded-full px-2 py-0.5"
      style={{ color, background: bg, border: `1px solid ${border}` }}
      title={winner}
    >
      {winner}
    </span>
  )
}

export default function MatchupCard({ matchup, index }: Props) {
  const isHighlight = matchup.viewerCount >= 1000000 || !!matchup.special

  return (
    <motion.div
      initial={{ opacity: 0, y: 36 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px 0px' }}
      transition={{
        duration: 0.55,
        delay: (index % 4) * 0.07,
        ease: [0.16, 1, 0.3, 1],
      }}
      whileHover={{ y: -3 }}
      className={`group relative rounded-2xl overflow-hidden transition-all duration-300 cursor-default ${
        isHighlight
          ? 'glass-gold border border-[#d4af37]/15 hover:border-[#d4af37]/35'
          : 'glass border border-white/5 hover:border-white/15'
      }`}
    >
      {/* Hover glow overlay */}
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl pointer-events-none"
        style={{
          background: isHighlight
            ? 'radial-gradient(circle at 50% 0%, rgba(212,175,55,0.06) 0%, transparent 70%)'
            : 'radial-gradient(circle at 50% 0%, rgba(255,255,255,0.02) 0%, transparent 70%)',
        }}
      />

      {/* Card number (background) */}
      <div className="absolute top-2 left-3 font-black text-5xl leading-none select-none pointer-events-none text-white/[0.04]">
        {String(matchup.id).padStart(2, '0')}
      </div>

      {/* Special badge */}
      {matchup.special && (
        <div className="absolute top-3 right-3 z-10">
          <span className="bg-[#d4af37]/10 text-[#d4af37] text-[9px] tracking-[0.2em] uppercase px-2 py-0.5 rounded-full border border-[#d4af37]/20">
            ★
          </span>
        </div>
      )}

      <div className="relative p-4 md:p-5 pt-7">
        {/* Meta row */}
        <div className="flex items-center gap-1.5 mb-4 flex-wrap">
          <span className="text-white/25 text-[10px] tracking-wider">{matchup.date}</span>
          <span className="w-0.5 h-0.5 rounded-full bg-white/15" />
          <span className="text-[#d4af37]/55 text-[10px] tracking-wider font-medium">
            {matchup.category}
          </span>
        </div>

        {/* VS layout */}
        <div className="grid items-center gap-2 mb-4" style={{ gridTemplateColumns: '1fr auto 1fr' }}>
          <div className="text-right">
            <p className="text-white font-bold text-sm leading-tight line-clamp-2">
              {matchup.artist1}
            </p>
          </div>

          <div className="flex-shrink-0">
            <div
              className="vs-pulse w-9 h-9 rounded-full flex items-center justify-center font-black text-[10px] text-white shadow-lg"
              style={{
                background: 'linear-gradient(160deg, #8b0000, #cc2200)',
                boxShadow: '0 0 16px rgba(139,0,0,0.4)',
              }}
            >
              VS
            </div>
          </div>

          <div className="text-left">
            <p className="text-white font-bold text-sm leading-tight line-clamp-2">
              {matchup.artist2}
            </p>
          </div>
        </div>

        {/* Bottom row */}
        <div className="flex items-center justify-between pt-3 border-t border-white/[0.06]">
          <div className="flex items-center gap-1.5">
            <span className="text-[#d4af37] font-bold text-sm leading-none">
              {typeof matchup.viewers === 'string' ? matchup.viewers : `${matchup.viewers}K`}
            </span>
            <span className="text-white/20 text-[10px]">viewers</span>
          </div>
          <WinnerTag winner={matchup.winner} />
        </div>

        {/* Special note */}
        {matchup.special && (
          <p className="mt-2.5 text-[#d4af37]/45 text-[11px] italic leading-snug line-clamp-2">
            {matchup.special}
          </p>
        )}
      </div>
    </motion.div>
  )
}
