import { Link } from 'react-router-dom'
import { lineArtByScreen } from '../data/mock'
import { BackgroundLineArt, StatusBar, TabBar } from '../components/Layout'
import { useApp } from '../context/AppContext'
import '../components/components.css'

export default function HomePage() {
  const { collection, seasonFinds, allTimeFinds, showToast } = useApp()
  const recent = collection.slice(0, 3)

  return (
    <div className="page">
      <BackgroundLineArt items={lineArtByScreen.home} />
      <div className="page-content page-scroll">
        <StatusBar />
        <div className="context-bar">
          <div className="pill surface">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#2D5016" strokeWidth="2" aria-hidden>
              <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
              <circle cx="12" cy="10" r="3" />
            </svg>
            Portland, OR
          </div>
          <div className="pill chrome">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#1A1A1A" strokeWidth="2" aria-hidden>
              <circle cx="12" cy="12" r="5" />
              <path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42" />
            </svg>
            Late Spring
          </div>
        </div>
        <div className="app-header">
          <div>
            <div className="app-title display">CritterLog</div>
            <div className="app-subtitle">Field journal</div>
          </div>
          <button
            type="button"
            className="icon-btn"
            aria-label="Notifications"
            onClick={() => showToast('No new notifications')}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#1A1A1A" strokeWidth="2" aria-hidden>
              <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
              <path d="M13.73 21a2 2 0 0 1-3.46 0" />
            </svg>
          </button>
        </div>
        <div className="cta-card">
          <div className="cta-eyebrow">Spot something?</div>
          <div className="cta-title display">Identify a bug or critter</div>
          <div className="cta-copy">Snap a photo — we'll match it to your region and season.</div>
          <Link to="/identify" className="primary-btn">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#1A1A1A" strokeWidth="2" aria-hidden>
              <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z" />
              <circle cx="12" cy="13" r="4" />
            </svg>
            Open Camera
          </Link>
        </div>
        <div className="stats-row">
          <Link to="/collection" className="stat-tile surface stat-link">
            <div className="stat-value">{seasonFinds}</div>
            <div className="stat-label">This season</div>
          </Link>
          <Link to="/collection" className="stat-tile surface stat-link">
            <div className="stat-value moss">{allTimeFinds}</div>
            <div className="stat-label">All time</div>
          </Link>
          <Link to="/leaderboard" className="stat-tile chrome stat-link">
            <div className="stat-value">#3</div>
            <div className="stat-label">Friends rank</div>
          </Link>
        </div>
        <div className="section-header">
          <div className="section-title">Recent finds</div>
          <Link to="/collection" className="section-link">See all</Link>
        </div>
        {recent.map((critter, index) => (
          <Link key={critter.id} to={`/critter/${critter.id}`} className="recent-row">
            <img src={critter.customPhoto ?? critter.image} alt="" className="recent-thumb" />
            <div className="recent-meta">
              <div className="recent-name">{critter.name}</div>
              <div className="recent-sub">
                {index === 0 ? 'Yesterday' : critter.date} · {critter.location}
              </div>
            </div>
            <span className="season-chip">{critter.season}</span>
          </Link>
        ))}
      </div>
      <TabBar />
    </div>
  )
}
