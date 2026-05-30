export type Critter = {
  id: string
  name: string
  scientificName: string
  image: string
  date: string
  location: string
  season: string
  region: string
  fact: string
  wingspan?: string
  diet?: string
  status?: string
  notes?: string
  match?: number
}

export type FeedPost = {
  id: string
  user: string
  initial: string
  avatarColor: string
  time: string
  place: string
  species: string
  caption: string
  image: string
  likes: number
  comments: number
  critterId?: string
  userId?: string
}

export type Friend = {
  id: string
  name: string
  initial: string
  avatarColor: string
  finds: number
  location: string
  rank: number
}

export const critters: Critter[] = [
  {
    id: 'monarch',
    name: 'Monarch Butterfly',
    scientificName: 'Danaus plexippus',
    image: '/assets/monarch-butterfly.png',
    date: 'May 29',
    location: 'Backyard garden',
    season: 'Spring',
    region: 'Pacific Northwest',
    fact: "Monarchs migrate up to 3,000 miles each fall. They're one of the few insects that make a two-way migration.",
    wingspan: '3.5–4 in',
    diet: 'Nectar',
    status: 'At risk',
    notes: '"Resting on the milkweed near the fence. Bright orange wings with crisp black veins."',
  },
  {
    id: 'ladybug',
    name: 'Ladybug',
    scientificName: 'Coccinella septempunctata',
    image: '/assets/ladybug.png',
    date: 'May 28',
    location: 'Rose bush',
    season: 'Spring',
    region: 'Pacific Northwest',
    fact: 'Ladybugs can eat up to 5,000 aphids in their lifetime.',
    wingspan: '0.3–0.4 in',
    diet: 'Aphids',
    status: 'Common',
  },
  {
    id: 'honeybee',
    name: 'Honeybee',
    scientificName: 'Apis mellifera',
    image: '/assets/honeybee.png',
    date: 'May 25',
    location: 'Lavender patch',
    season: 'Spring',
    region: 'Pacific Northwest',
    fact: 'A single bee colony can pollinate up to 300 million flowers in a season.',
    diet: 'Nectar & pollen',
    status: 'Common',
  },
  {
    id: 'swallowtail',
    name: 'Swallowtail',
    scientificName: 'Papilio rutulus',
    image: '/assets/tiger-swallowtail.png',
    date: 'May 22',
    location: 'Trail meadow',
    season: 'Spring',
    region: 'Pacific Northwest',
    fact: 'Tiger swallowtails are among the largest butterflies in North America.',
    wingspan: '3–4 in',
    diet: 'Nectar',
    status: 'Common',
  },
  {
    id: 'mantis',
    name: 'Praying Mantis',
    scientificName: 'Mantis religiosa',
    image: '/assets/praying-mantis.png',
    date: 'May 18',
    location: 'Front yard',
    season: 'Spring',
    region: 'Pacific Northwest',
    fact: 'Praying mantises can turn their heads 180 degrees to scan for prey.',
    diet: 'Insects',
    status: 'Common',
  },
]

export const identifyResult: Critter = {
  id: 'tiger-swallowtail',
  name: 'Western Tiger Swallowtail',
  scientificName: 'Papilio rutulus',
  image: '/assets/tiger-swallowtail.png',
  date: 'Today',
  location: 'Camera',
  season: 'Late Spring',
  region: 'Pacific NW',
  fact: 'Western tiger swallowtails are common across the Pacific Northwest in late spring.',
  match: 94,
}

export const feedPosts: FeedPost[] = [
  {
    id: '1',
    user: 'Mom',
    initial: 'M',
    avatarColor: '#E8F0E4',
    time: '2 hours ago',
    place: 'Seattle, WA',
    species: 'Seven-spotted Ladybug',
    caption: 'Found a whole colony on the roses! #47 for her this season.',
    image: '/assets/ladybug.png',
    likes: 12,
    comments: 3,
    critterId: 'ladybug',
    userId: 'mom',
  },
  {
    id: '2',
    user: 'Jake',
    initial: 'J',
    avatarColor: '#FFF3C4',
    time: 'Yesterday',
    place: 'Bend, OR',
    species: 'Painted Lady Butterfly',
    caption: 'Huge one on the trail today. Never seen wings that big before.',
    image: '/assets/painted-lady.png',
    likes: 8,
    comments: 1,
    critterId: 'painted-lady',
    userId: 'jake',
  },
]

export const friends: Friend[] = [
  {
    id: 'mom',
    name: 'Mom',
    initial: 'M',
    avatarColor: '#E8F0E4',
    finds: 47,
    location: 'Seattle',
    rank: 1,
  },
  {
    id: 'jake',
    name: 'Jake',
    initial: 'J',
    avatarColor: '#FFF3C4',
    finds: 52,
    location: 'Bend',
    rank: 2,
  },
]

export const leaderboard = [
  { rank: 1, name: 'Mom', initial: 'M', avatarColor: '#FFD500', location: 'Seattle, WA', finds: 22, highlight: true },
  { rank: 2, name: 'Jake', initial: 'J', avatarColor: '#F4F4F0', location: 'Bend, OR', finds: 18, highlight: false },
  { rank: 3, name: 'You', initial: 'N', avatarColor: '#E8F0E4', location: 'Portland, OR', finds: 12, highlight: false, you: true },
  { rank: 4, name: 'Sarah', initial: 'S', avatarColor: '#F4F4F0', location: 'Eugene, OR', finds: 9, highlight: false },
]

export const seasonBars = [
  { label: 'Summer', value: 18, color: '#2D5016', max: 18 },
  { label: 'Fall', value: 14, color: '#C4A035', max: 18 },
  { label: 'Winter', value: 3, color: '#8B9DAF', max: 18 },
]

export type LineArtSpec = {
  src: string
  top?: string
  right?: string
  bottom?: string
  left?: string
  width: string
  rotate: string
}

export const lineArtByScreen: Record<string, LineArtSpec[]> = {
  home: [
    { src: '/assets/line-art-ladybug.png', top: '130px', left: '10px', width: '180px', rotate: '-16deg' },
    { src: '/assets/line-art-ant.png', bottom: '100px', right: '15px', width: '170px', rotate: '28deg' },
  ],
  collection: [
    { src: '/assets/line-art-ladybug.png', bottom: '120px', left: '8px', width: '185px', rotate: '-12deg' },
    { src: '/assets/line-art-ant.png', top: '300px', right: '12px', width: '165px', rotate: '35deg' },
  ],
  feed: [
    { src: '/assets/line-art-ant.png', top: '125px', left: '6px', width: '145px', rotate: '20deg' },
    { src: '/assets/line-art-ladybug.png', top: '535px', left: '6px', width: '155px', rotate: '-18deg' },
  ],
  profile: [
    { src: '/assets/line-art-butterfly.png', top: '360px', left: '15px', width: '190px', rotate: '14deg' },
    { src: '/assets/line-art-ant.png', bottom: '180px', right: '8px', width: '170px', rotate: '-25deg' },
  ],
  detail: [
    { src: '/assets/line-art-butterfly.png', bottom: '30px', right: '5px', width: '200px', rotate: '12deg' },
    { src: '/assets/line-art-ladybug.png', top: '90px', left: '8px', width: '170px', rotate: '-22deg' },
  ],
  identify: [
    { src: '/assets/line-art-butterfly.png', top: '70px', right: '0', width: '220px', rotate: '18deg' },
    { src: '/assets/line-art-ant.png', bottom: '200px', left: '0', width: '180px', rotate: '-30deg' },
  ],
  leaderboard: [
    { src: '/assets/line-art-ladybug.png', top: '380px', right: '10px', width: '180px', rotate: '8deg' },
    { src: '/assets/line-art-butterfly.png', bottom: '50px', left: '5px', width: '165px', rotate: '-20deg' },
  ],
}
