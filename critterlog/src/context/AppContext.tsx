import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import { critters, identifyResult, type Critter, type FeedPost } from '../data/mock'

export type SavedCritter = Critter & {
  customPhoto?: string
  savedAt: string
}

type SeasonFilter = 'all' | 'Spring' | 'Summer' | 'Fall' | 'Winter'
type LeaderboardFilter = 'season' | 'allTime' | 'friends'

type AppContextValue = {
  collection: SavedCritter[]
  addToCollection: (critter: Critter, customPhoto?: string) => SavedCritter
  getCritter: (id: string) => SavedCritter | undefined
  seasonFinds: number
  allTimeFinds: number
  seasonCounts: Record<string, number>
  likedPosts: Set<string>
  toggleLike: (postId: string) => void
  isLiked: (postId: string) => boolean
  getPostLikeCount: (post: FeedPost) => number
  toast: string | null
  showToast: (message: string) => void
  shareStub: (label: string) => void
}

const AppContext = createContext<AppContextValue | null>(null)

const extraCritters: Record<string, Critter> = {
  'tiger-swallowtail': identifyResult,
  'painted-lady': {
    id: 'painted-lady',
    name: 'Painted Lady Butterfly',
    scientificName: 'Vanessa cardui',
    image: '/assets/painted-lady.png',
    date: 'Yesterday',
    location: 'Bend, OR',
    season: 'Spring',
    region: 'Pacific Northwest',
    fact: 'Painted ladies migrate long distances and can be found on every continent except Antarctica.',
    wingspan: '2–2.9 in',
    diet: 'Nectar',
    status: 'Common',
  },
}

function toSavedCritter(critter: Critter): SavedCritter {
  return { ...critter, savedAt: critter.date }
}

export function AppProvider({ children }: { children: ReactNode }) {
  const [collection, setCollection] = useState<SavedCritter[]>(() => critters.map(toSavedCritter))
  const [likedPosts, setLikedPosts] = useState<Set<string>>(() => new Set())
  const [toast, setToast] = useState<string | null>(null)

  const showToast = useCallback((message: string) => {
    setToast(message)
    window.setTimeout(() => setToast(null), 2400)
  }, [])

  const shareStub = useCallback(
    (label: string) => {
      const url = window.location.href
      if (navigator.share) {
        void navigator.share({ title: 'CritterLog', text: label, url }).catch(() => {
          showToast('Share cancelled')
        })
        return
      }
      if (navigator.clipboard?.writeText) {
        void navigator.clipboard.writeText(url).then(() => showToast(`${label} link copied`))
        return
      }
      showToast(`${label} ready to share`)
    },
    [showToast],
  )

  const getCritter = useCallback(
    (id: string) => {
      const saved = collection.find((item) => item.id === id)
      if (saved) return saved
      const extra = extraCritters[id]
      return extra ? toSavedCritter(extra) : undefined
    },
    [collection],
  )

  const addToCollection = useCallback((critter: Critter, customPhoto?: string) => {
    const entry: SavedCritter = {
      ...critter,
      image: customPhoto ?? critter.image,
      customPhoto,
      savedAt: 'Today',
      date: 'Today',
    }

    setCollection((prev) => {
      const existing = prev.findIndex((item) => item.id === critter.id)
      if (existing >= 0) {
        const next = [...prev]
        next[existing] = entry
        return next
      }
      return [entry, ...prev]
    })

    return entry
  }, [])

  const toggleLike = useCallback((postId: string) => {
    setLikedPosts((prev) => {
      const next = new Set(prev)
      if (next.has(postId)) next.delete(postId)
      else next.add(postId)
      return next
    })
  }, [])

  const isLiked = useCallback((postId: string) => likedPosts.has(postId), [likedPosts])

  const getPostLikeCount = useCallback(
    (post: FeedPost) => post.likes + (likedPosts.has(post.id) ? 1 : 0),
    [likedPosts],
  )

  const seasonFinds = useMemo(
    () => collection.filter((item) => item.season === 'Spring').length,
    [collection],
  )

  const allTimeFinds = collection.length

  const seasonCounts = useMemo(() => {
    const counts: Record<string, number> = { Summer: 0, Fall: 0, Winter: 0, Spring: 0 }
    for (const item of collection) {
      counts[item.season] = (counts[item.season] ?? 0) + 1
    }
    return counts
  }, [collection])

  const value = useMemo(
    () => ({
      collection,
      addToCollection,
      getCritter,
      seasonFinds,
      allTimeFinds,
      seasonCounts,
      likedPosts,
      toggleLike,
      isLiked,
      getPostLikeCount,
      toast,
      showToast,
      shareStub,
    }),
    [
      collection,
      addToCollection,
      getCritter,
      seasonFinds,
      allTimeFinds,
      seasonCounts,
      likedPosts,
      toggleLike,
      isLiked,
      getPostLikeCount,
      toast,
      showToast,
      shareStub,
    ],
  )

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}

export function useApp() {
  const ctx = useContext(AppContext)
  if (!ctx) throw new Error('useApp must be used within AppProvider')
  return ctx
}

export type { SeasonFilter, LeaderboardFilter }

export function filterCollection(items: SavedCritter[], season: SeasonFilter) {
  if (season === 'all') return items
  return items.filter((item) => item.season === season)
}

export function chunkRows<T>(items: T[], size: number): T[][] {
  const rows: T[][] = []
  for (let i = 0; i < items.length; i += size) {
    rows.push(items.slice(i, i + size))
  }
  return rows
}
