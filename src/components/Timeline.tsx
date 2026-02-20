import { motion } from 'framer-motion'
import { matchups, eras } from '../data/matchups'
import MatchupCard from './MatchupCard'
import EraDivider from './EraDivider'

const eraMatchups = {
  quarantine: matchups.filter((m) => m.era === 'quarantine'),
  'in-studio': matchups.filter((m) => m.era === 'in-studio'),
  season2: matchups.filter((m) => m.era === 'season2'),
  season3: matchups.filter((m) => m.era === 'season3'),
}

export default function Timeline() {
  return (
    <section id="timeline" className="relative">
      {/* Section header */}
      <div className="py-24 max-w-7xl mx-auto px-4 sm:px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="text-[#d4af37]/40 text-[10px] tracking-[0.5em] uppercase font-semibold mb-4">
            The Complete History
          </div>
          <h2 className="font-black tracking-tighter text-white" style={{ fontSize: 'clamp(2.5rem, 6vw, 4.5rem)' }}>
            All{' '}
            <span className="text-gradient-gold">44+</span>{' '}
            Matchups
          </h2>
          <p className="text-white/30 text-sm md:text-base mt-4 max-w-xl mx-auto leading-relaxed">
            From the first Instagram Live battle to sold-out arena shows — every episode, ranked and remembered.
          </p>
        </motion.div>
      </div>

      {/* Eras */}
      {eras.map((era) => {
        const cards = eraMatchups[era.id as keyof typeof eraMatchups] ?? []
        return (
          <div key={era.id}>
            <EraDivider era={era} />
            <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                {cards.map((matchup, i) => (
                  <MatchupCard key={matchup.id} matchup={matchup} index={i} />
                ))}
              </div>
            </div>
          </div>
        )
      })}
    </section>
  )
}
