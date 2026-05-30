import { useMemo, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { leaderboard, lineArtByScreen } from '../data/mock'
import { BackgroundLineArt, StatusBar } from '../components/Layout'
import { useApp, type LeaderboardFilter } from '../context/AppContext'

const filters: { id: LeaderboardFilter; label: string }[] = [
  { id: 'season', label: 'This Season' },
  { id: 'allTime', label: 'All Time' },
  { id: 'friends', label: 'Friends' },
]

export default function LeaderboardPage() {
  const navigate = useNavigate()
  const location = useLocation()
  const { showToast } = useApp()
  const [activeFilter, setActiveFilter] = useState<LeaderboardFilter>('season')
  const highlightId = (location.state as { highlight?: string } | null)?.highlight

  const rows = useMemo(() => {
    if (activeFilter === 'allTime') {
      return leaderboard.map((row) => ({ ...row, finds: row.finds + 26 }))
    }
    if (activeFilter === 'friends') {
      return leaderboard.filter((row) => row.you || row.rank <= 2)
    }
    return leaderboard
  }, [activeFilter])

  const podiumSource = rows.length >= 3 ? rows : leaderboard
  const podium = [
    { ...podiumSource[1], height: 120, block: '#F4F4F0', order: 0, large: false },
    { ...podiumSource[0], height: 160, block: '#FFD500', order: 1, large: true },
    { ...podiumSource[2], height: 96, block: '#E8F0E4', order: 2, large: false },
  ].sort((a, b) => a.order - b.order)

  const handleRowClick = (name: string, you?: boolean) => {
    if (you) {
      navigate('/profile')
      return
    }
    showToast(`${name}'s profile coming soon`)
  }

  return (
    <div className="page">
      <BackgroundLineArt items={lineArtByScreen.leaderboard} />
      <div className="page-content page-scroll no-tab">
        <StatusBar />
        <div className="stack-header">
          <button type="button" className="back-btn" aria-label="Back" onClick={() => navigate(-1)}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#1A1A1A" strokeWidth="2" aria-hidden>
              <path d="M15 18l-6-6 6-6" />
            </svg>
          </button>
          <div className="stack-title display">Leaderboard</div>
        </div>
        <div className="filter-row">
          {filters.map((filter) => (
            <button
              key={filter.id}
              type="button"
              className={`filter-chip${activeFilter === filter.id ? ' active' : ''}`}
              onClick={() => setActiveFilter(filter.id)}
            >
              {filter.label}
            </button>
          ))}
        </div>
        <div className="podium">
          {podium.map((person) => (
            <button
              type="button"
              className="podium-item podium-item-btn"
              key={person.rank}
              onClick={() => handleRowClick(person.name, person.you)}
            >
              <div
                className={`podium-avatar${person.large ? ' large' : ''}`}
                style={{ background: person.avatarColor }}
              >
                {person.initial}
              </div>
              <div style={{ fontWeight: 600 }}>{person.name}</div>
              <div style={{ fontSize: 13, color: 'var(--muted)', marginBottom: 8 }}>{person.finds} finds</div>
              <div className="podium-block" style={{ height: person.height, background: person.block }}>
                {person.rank}
              </div>
            </button>
          ))}
        </div>
        <div className="season-label">Full rankings · Spring 2026</div>
        {rows.map((row) => (
          <button
            type="button"
            key={row.rank}
            className={`rank-row-item rank-row-btn${row.highlight ? ' highlight' : ''}${
              highlightId && (row.name.toLowerCase() === highlightId || (highlightId === 'mom' && row.name === 'Mom'))
                ? ' focused'
                : ''
            }`}
            onClick={() => handleRowClick(row.name, row.you)}
          >
            <div className="rank-num">{row.rank}</div>
            <div className="friend-avatar" style={{ background: row.avatarColor, width: 40, height: 40 }}>
              {row.initial}
            </div>
            <div className="friend-meta">
              <div className="friend-name">{row.name}</div>
              <div className="friend-sub">{row.location}</div>
            </div>
            <div className="rank-score">{row.finds}</div>
          </button>
        ))}
        <Link to="/feed" className="leaderboard-feed-link">
          See what friends are finding →
        </Link>
      </div>
    </div>
  )
}
