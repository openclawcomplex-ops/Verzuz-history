export type Matchup = {
  id: number
  artist1: string
  artist2: string
  date: string
  category: string
  viewers: string | number
  viewerCount: number // numeric for counter animations
  winner: string
  era: 'quarantine' | 'in-studio' | 'season2' | 'season3'
  special?: string
}

export const matchups: Matchup[] = [
  // Season 1 - Part I: Quarantine Era
  { id: 1, artist1: 'Swizz Beatz', artist2: 'Timbaland', date: 'Mar 24, 2020', category: 'Production & Songwriting', viewers: '22K', viewerCount: 22000, winner: 'N/A', era: 'quarantine' },
  { id: 2, artist1: 'Boi-1da', artist2: 'Hit-Boy', date: 'Mar 27, 2020', category: 'Production & Songwriting', viewers: '18.6K', viewerCount: 18600, winner: 'N/A', era: 'quarantine' },
  { id: 3, artist1: 'The-Dream', artist2: 'Sean Garrett', date: 'Mar 28, 2020', category: 'Songwriting & Production', viewers: '46K', viewerCount: 46000, winner: 'N/A', era: 'quarantine' },
  { id: 4, artist1: 'Ne-Yo', artist2: 'Johnta Austin', date: 'Mar 29, 2020', category: 'Songwriting & Production', viewers: '80.3K', viewerCount: 80300, winner: 'N/A', era: 'quarantine' },
  { id: 5, artist1: 'Scott Storch', artist2: 'Mannie Fresh', date: 'Apr 1, 2020', category: 'Production & Songwriting', viewers: '145K', viewerCount: 145000, winner: 'N/A', era: 'quarantine' },
  { id: 6, artist1: 'Ryan Tedder', artist2: 'Benny Blanco', date: 'Apr 2, 2020', category: 'Production & Songwriting', viewers: '12K', viewerCount: 12000, winner: 'N/A', era: 'quarantine' },
  { id: 7, artist1: 'T-Pain', artist2: 'Lil Jon', date: 'Apr 4, 2020', category: 'Production & Songwriting', viewers: '270K', viewerCount: 270000, winner: 'N/A', era: 'quarantine' },
  { id: 8, artist1: 'RZA', artist2: 'DJ Premier', date: 'Apr 11, 2020', category: 'Production & Songwriting', viewers: '150K', viewerCount: 150000, winner: 'DJ Premier (14-9-2)', era: 'quarantine' },
  { id: 9, artist1: 'Teddy Riley', artist2: 'Babyface', date: 'Apr 18/20, 2020', category: 'Production/Songwriting/Vocals', viewers: '500K (rematch)', viewerCount: 500000, winner: 'Babyface (13-10-2)', era: 'quarantine', special: 'The legendary tech-fail rematch' },
  { id: 10, artist1: 'Erykah Badu', artist2: 'Jill Scott', date: 'May 9, 2020', category: 'Vocal Production/Songwriting', viewers: '700K', viewerCount: 700000, winner: 'Erykah Badu (11-9-4)', era: 'quarantine' },
  { id: 11, artist1: 'Nelly', artist2: 'Ludacris', date: 'May 16, 2020', category: 'Vocal Production/Songwriting', viewers: '500K', viewerCount: 500000, winner: 'Ludacris (12-9-4)', era: 'quarantine' },
  { id: 12, artist1: 'Bounty Killer', artist2: 'Beenie Man', date: 'May 23, 2020', category: 'Vocal Production/Songwriting', viewers: '500K', viewerCount: 500000, winner: 'Beenie Man (13-10-3)', era: 'quarantine' },
  { id: 13, artist1: '112', artist2: 'Jagged Edge', date: 'May 25, 2020', category: 'Vocal Production/Songwriting', viewers: '262K', viewerCount: 262000, winner: '112 (13-9-3)', era: 'quarantine' },
  // Season 1 - Part II: Live In-Studio Era
  { id: 14, artist1: 'Kirk Franklin', artist2: 'Fred Hammond', date: 'May 31, 2020', category: 'Gospel', viewers: '276K', viewerCount: 276000, winner: 'No Judgments', era: 'in-studio', special: 'THE HEALING Gospel Special' },
  { id: 15, artist1: 'Alicia Keys', artist2: 'John Legend', date: 'Jun 19, 2020', category: 'R&B/Soul', viewers: '154K', viewerCount: 154000, winner: 'No Judgments', era: 'in-studio', special: 'JUNETEENTH Special' },
  { id: 16, artist1: 'Fabolous', artist2: 'Jadakiss', date: 'Jun 29, 2020', category: 'Hip Hop', viewers: '387K', viewerCount: 387000, winner: 'Jadakiss (15-9-2)', era: 'in-studio' },
  { id: 17, artist1: 'DMX', artist2: 'Snoop Dogg', date: 'Jul 22, 2020', category: 'Hip Hop', viewers: '525K', viewerCount: 525000, winner: 'DMX (12-10-4)', era: 'in-studio' },
  { id: 18, artist1: 'Rick Ross', artist2: '2 Chainz', date: 'Aug 6, 2020', category: 'Hip Hop', viewers: '215K', viewerCount: 215000, winner: 'Rick Ross (11-10-4)', era: 'in-studio' },
  { id: 19, artist1: 'Brandy', artist2: 'Monica', date: 'Aug 31, 2020', category: 'Pop/R&B', viewers: '1.4M', viewerCount: 1400000, winner: 'Brandy (12-7-5)', era: 'in-studio', special: 'First to break 1M concurrent viewers' },
  { id: 20, artist1: 'Gladys Knight', artist2: 'Patti LaBelle', date: 'Sep 13, 2020', category: 'R&B/Soul', viewers: '600K', viewerCount: 600000, winner: 'DRAW (7-7-5)', era: 'in-studio', special: 'First & only Billboard DRAW' },
  // Season 2
  { id: 21, artist1: 'Jeezy', artist2: 'Gucci Mane', date: 'Nov 19, 2020', category: 'Hip Hop', viewers: '1.8M', viewerCount: 1800000, winner: 'Jeezy (12-9-5)', era: 'season2', special: 'Ended a 15-year beef, "Icy" performed together' },
  { id: 22, artist1: 'E-40', artist2: 'Too Short', date: 'Dec 19, 2020', category: 'Hip Hop', viewers: '271K', viewerCount: 271000, winner: 'E-40 (11-10-5)', era: 'season2', special: 'LEGENDS OF THE BAY' },
  { id: 23, artist1: 'Ashanti', artist2: 'Keyshia Cole', date: 'Jan 21, 2021', category: 'R&B', viewers: '6M+ total', viewerCount: 1200000, winner: 'Ashanti (12-10-3)', era: 'season2', special: 'Most watched — 6M+ total viewers' },
  { id: 24, artist1: "D'Angelo", artist2: '& Friends', date: 'Feb 27, 2021', category: 'R&B/Neo Soul', viewers: '130K', viewerCount: 130000, winner: 'Solo Concert', era: 'season2', special: 'Apollo Theater' },
  { id: 25, artist1: 'Raekwon', artist2: 'Ghostface Killah', date: 'Mar 20, 2021', category: 'Hip Hop', viewers: '104K', viewerCount: 104000, winner: 'DRAW (12-12-1)', era: 'season2' },
  { id: 26, artist1: 'Earth, Wind & Fire', artist2: 'The Isley Brothers', date: 'Apr 4, 2021', category: 'R&B/Soul', viewers: '465K', viewerCount: 465000, winner: 'The Isley Brothers (16-10-4)', era: 'season2', special: 'Hosted by Steve Harvey' },
  { id: 27, artist1: 'Redman', artist2: 'Method Man', date: 'Apr 20, 2021', category: 'Hip Hop', viewers: '175K', viewerCount: 175000, winner: 'No Competition', era: 'season2', special: 'HOW HIGH 420 SPECIAL' },
  { id: 28, artist1: 'SWV', artist2: 'Xscape', date: 'May 8, 2021', category: 'R&B', viewers: '460K', viewerCount: 460000, winner: 'SWV (13-11)', era: 'season2' },
  { id: 29, artist1: 'Swizz Beatz', artist2: 'Timbaland', date: 'May 30, 2021', category: 'Production & Songwriting', viewers: '460K', viewerCount: 460000, winner: 'Timbaland (13-10-3)', era: 'season2', special: 'REMATCH — Club LIV, Miami' },
  { id: 30, artist1: 'Eve', artist2: 'Trina', date: 'Jun 16, 2021', category: 'Hip Hop', viewers: '335K', viewerCount: 335000, winner: 'Trina (12-10-3)', era: 'season2', special: '1st FEMALE RAP VERZUZ' },
  { id: 31, artist1: 'Bow Wow', artist2: 'Soulja Boy', date: 'Jun 26, 2021', category: 'Hip Hop', viewers: '705K', viewerCount: 705000, winner: 'Soulja Boy (11-9-2)', era: 'season2' },
  { id: 32, artist1: 'Keith Sweat', artist2: 'Bobby Brown', date: 'Jul 1, 2021', category: 'R&B', viewers: '400K', viewerCount: 400000, winner: 'Bobby Brown (15-10)', era: 'season2', special: 'ESSENCE Special' },
  { id: 33, artist1: 'The Lox', artist2: 'Dipset', date: 'Aug 3, 2021', category: 'Hip Hop', viewers: '645K', viewerCount: 645000, winner: 'N/A', era: 'season2', special: 'Electric night at MSG Hulu Theater' },
  { id: 34, artist1: 'Fat Joe', artist2: 'Ja Rule', date: 'Sep 14, 2021', category: 'Hip Hop', viewers: '400K', viewerCount: 400000, winner: 'N/A', era: 'season2', special: 'MSG Hulu Theater' },
  { id: 35, artist1: 'KRS-One', artist2: 'Big Daddy Kane', date: 'Oct 17, 2021', category: 'Hip Hop', viewers: '140K', viewerCount: 140000, winner: 'N/A', era: 'season2', special: 'Barclays Center' },
  { id: 36, artist1: 'Chaka Khan', artist2: 'Stephanie Mills', date: 'Nov 18, 2021', category: 'R&B/Soul', viewers: '65K', viewerCount: 65000, winner: 'N/A', era: 'season2', special: 'NIGHT FOR THE QUEENS' },
  { id: 37, artist1: 'Bone Thugs-N-Harmony', artist2: 'Three 6 Mafia', date: 'Dec 2, 2021', category: 'Hip Hop', viewers: 'TBD', viewerCount: 0, winner: 'N/A', era: 'season2' },
  { id: 38, artist1: 'Anthony Hamilton', artist2: 'Musiq Soulchild', date: 'Feb 15, 2022', category: 'R&B/Soul', viewers: 'TBD', viewerCount: 0, winner: 'N/A', era: 'season2', special: "VALENTINE'S DAY" },
  { id: 39, artist1: 'Mary Mary', artist2: 'BeBe & CeCe Winans', date: 'Apr 17, 2022', category: 'Gospel', viewers: 'TBD', viewerCount: 0, winner: 'N/A', era: 'season2', special: 'EASTER Gospel' },
  { id: 40, artist1: 'Cypress Hill', artist2: 'Onyx', date: 'May 14, 2022', category: 'Hip Hop', viewers: 'TBD', viewerCount: 0, winner: 'N/A', era: 'season2' },
  { id: 41, artist1: '8Ball & MJG', artist2: 'UGK', date: 'May 26, 2022', category: 'Hip Hop', viewers: 'TBD', viewerCount: 0, winner: 'N/A', era: 'season2' },
  { id: 42, artist1: 'Omarion vs Mario + Bobby V & Ray J', artist2: 'Sammie & Pleasure P', date: 'Jun 23, 2022', category: 'R&B', viewers: '500K', viewerCount: 500000, winner: 'N/A', era: 'season2', special: 'NIGHT OF R&B' },
  { id: 43, artist1: 'Luny Tunes', artist2: 'DJ Nelson', date: 'Jul 17, 2022', category: 'Latin', viewers: 'N/A', viewerCount: 0, winner: 'N/A', era: 'season2', special: 'SALUTE TO LATIN PRODUCERS' },
  // Season 3: The Return (2025)
  { id: 44, artist1: 'TBD', artist2: 'TBD', date: 'Oct 2025', category: 'TBD', viewers: 'TBD', viewerCount: 0, winner: 'TBD', era: 'season3', special: 'THE RETURN — Season 3 Premiere' },
]

export type Era = {
  id: string
  label: string
  subtitle: string
  dates: string
  gradient: string
  textColor: string
}

export const eras: Era[] = [
  {
    id: 'quarantine',
    label: 'Quarantine Era',
    subtitle: 'Season 1 · Part I',
    dates: 'March – May 2020',
    gradient: 'from-[#0a0a0a] via-[#1a0a00] to-[#0a0a0a]',
    textColor: 'text-[#d4af37]',
  },
  {
    id: 'in-studio',
    label: 'Live In-Studio Era',
    subtitle: 'Season 1 · Part II',
    dates: 'May – September 2020',
    gradient: 'from-[#0a0a0a] via-[#0d001a] to-[#0a0a0a]',
    textColor: 'text-purple-400',
  },
  {
    id: 'season2',
    label: 'Season 2',
    subtitle: 'The Arena Years',
    dates: 'November 2020 – July 2022',
    gradient: 'from-[#0a0a0a] via-[#0a0014] to-[#0a0a0a]',
    textColor: 'text-[#8b0000]',
  },
  {
    id: 'season3',
    label: 'Season 3',
    subtitle: 'The Return',
    dates: 'October 2025 – Present',
    gradient: 'from-[#0a0a0a] via-[#001a0a] to-[#0a0a0a]',
    textColor: 'text-emerald-400',
  },
]

export const notableMoments = [
  {
    id: 1,
    title: 'The Tech-Fail That Broke the Internet',
    matchup: 'Teddy Riley vs Babyface',
    description: "Teddy Riley's audio kept cutting out. The internet lost its mind. The rematch two days later drew 500K — proving that chaos breeds culture.",
    icon: '🎙️',
    color: 'gold',
  },
  {
    id: 2,
    title: 'First to Break 1 Million',
    matchup: 'Brandy vs Monica',
    description: "1.4M concurrent viewers. Years of 'catfight' rumors dissolved into sisterhood. Kamala Harris dropped by to urge people to vote. History.",
    icon: '👑',
    color: 'gold',
  },
  {
    id: 3,
    title: 'The Beef Ender',
    matchup: 'Jeezy vs Gucci Mane',
    description: "15 years of war. 1.8M viewers watched \"Icy\" performed together for the first time. Hip-hop held its breath — and exhaled.",
    icon: '🤝',
    color: 'red',
  },
  {
    id: 4,
    title: 'Most Watched of All Time',
    matchup: 'Ashanti vs Keyshia Cole',
    description: '6M+ total viewers. The most-watched Verzuz ever. Two queens of the 2000s R&B era united a generation.',
    icon: '🏆',
    color: 'gold',
  },
  {
    id: 5,
    title: "Hip-Hop's Holy Draw",
    matchup: 'Gladys Knight vs Patti LaBelle',
    description: 'The only official Billboard-judged DRAW in Verzuz history. 7-7-5. Two legends too great to separate.',
    icon: '⚖️',
    color: 'red',
  },
  {
    id: 6,
    title: 'MSG Electricity',
    matchup: 'The Lox vs Dipset',
    description: 'The night the Internet went insane. An electric battle at MSG Hulu Theater that fans still talk about years later.',
    icon: '⚡',
    color: 'red',
  },
]

export const stats = [
  { label: 'Total Matchups', value: 44, suffix: '+' },
  { label: 'Peak Viewers', value: 6, suffix: 'M+', note: 'Ashanti vs Keyshia Cole' },
  { label: 'First to 1M', value: 1.4, suffix: 'M', note: 'Brandy vs Monica' },
  { label: 'Years of Verzuz', value: 5, suffix: '+' },
]
