import { useLocation, useNavigate, useParams } from 'react-router-dom'
import { critters, lineArtByScreen } from '../data/mock'
import { BackgroundLineArt, StatusBar } from '../components/Layout'
import { useApp, type SavedCritter } from '../context/AppContext'

export default function CritterDetailPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const location = useLocation()
  const { getCritter, showToast, shareStub } = useApp()

  const statePhoto = (location.state as { photo?: string } | null)?.photo
  const critter: SavedCritter = (id ? getCritter(id) : undefined) ?? {
    ...critters[0],
    savedAt: critters[0].date,
  }
  const photo = statePhoto ?? critter.customPhoto ?? critter.image

  return (
    <div className="page">
      <BackgroundLineArt items={lineArtByScreen.detail} />
      <div className="page-content page-scroll no-tab">
        <StatusBar />
        <div className="stack-header between">
          <button type="button" className="back-btn" aria-label="Back" onClick={() => navigate(-1)}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#1A1A1A" strokeWidth="2" aria-hidden>
              <path d="M15 18l-6-6 6-6" />
            </svg>
          </button>
          <div className="nav-actions">
            <button
              type="button"
              className="icon-circle"
              aria-label="Share"
              onClick={() => shareStub(critter.name)}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#1A1A1A" strokeWidth="2" aria-hidden>
                <path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8" />
                <polyline points="16 6 12 2 8 6" />
                <line x1="12" y1="2" x2="12" y2="15" />
              </svg>
            </button>
            <button
              type="button"
              className="icon-circle"
              aria-label="More"
              onClick={() => showToast('Edit or delete coming soon')}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="#1A1A1A" aria-hidden>
                <circle cx="5" cy="12" r="1.5" />
                <circle cx="12" cy="12" r="1.5" />
                <circle cx="19" cy="12" r="1.5" />
              </svg>
            </button>
          </div>
        </div>
        <div className="detail-hero-wrap">
          <div className="detail-hero">
            <img src={photo} alt={critter.name} />
            <span className="season-chip detail-season">{critter.season}</span>
          </div>
        </div>
        <div className="detail-title-block">
          <div className="detail-title display">{critter.name}</div>
          <div className="detail-scientific">{critter.scientificName}</div>
        </div>
        <div className="meta-row">
          <span className="meta-chip">{critter.date} · {critter.savedAt === 'Today' ? 'Just now' : 'Field log'}</span>
          <span className="meta-chip">{critter.location}</span>
          <span className="meta-chip">{critter.region}</span>
        </div>
        <div className="fact-section">
          <div className="fact-label">Did you know?</div>
          <div className="fact-copy">{critter.fact}</div>
        </div>
        <div className="fact-cards">
          <div className="fact-card">
            <div className="fact-card-label">Wingspan</div>
            <div className="fact-card-value display">{critter.wingspan ?? '—'}</div>
          </div>
          <div className="fact-card">
            <div className="fact-card-label">Diet</div>
            <div className="fact-card-value display">{critter.diet ?? '—'}</div>
          </div>
          <div className="fact-card highlight">
            <div className="fact-card-label">Status</div>
            <div className="fact-card-value display">{critter.status ?? '—'}</div>
          </div>
        </div>
        {critter.notes ? (
          <>
            <div className="fact-section">
              <div className="fact-label">Your notes</div>
            </div>
            <div className="notes-card">{critter.notes}</div>
          </>
        ) : null}
        <div style={{ height: 24 }} />
      </div>
    </div>
  )
}
