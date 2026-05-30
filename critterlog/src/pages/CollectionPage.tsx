import { useState } from 'react'
import { Link } from 'react-router-dom'
import { lineArtByScreen } from '../data/mock'
import { BackgroundLineArt, StatusBar, TabBar } from '../components/Layout'
import { chunkRows, filterCollection, useApp, type SeasonFilter } from '../context/AppContext'

const seasons: SeasonFilter[] = ['all', 'Spring', 'Summer', 'Fall', 'Winter']

export default function CollectionPage() {
  const { collection, allTimeFinds } = useApp()
  const [activeSeason, setActiveSeason] = useState<SeasonFilter>('all')

  const filtered = filterCollection(collection, activeSeason)
  const seasonCount =
    activeSeason === 'all'
      ? collection.filter((item) => item.season === 'Spring').length
      : filtered.length

  const cells: (typeof collection[number] | null)[] = [...filtered, null]
  const rows = chunkRows(cells, 2)

  return (
    <div className="page">
      <BackgroundLineArt items={lineArtByScreen.collection} />
      <div className="page-content page-scroll">
        <StatusBar />
        <div className="collection-header">
          <div className="collection-title display">My Collection</div>
          <div className="collection-sub">
            {allTimeFinds} critters · Pacific Northwest
          </div>
        </div>
        <div className="filter-row">
          {seasons.map((season) => {
            const label = season === 'all' ? 'All' : season
            const active =
              season === 'all' ? activeSeason === 'all' : activeSeason === season
            return (
              <button
                key={season}
                type="button"
                className={`filter-chip${active ? (season === 'all' ? ' dark-active' : ' active') : ''}`}
                onClick={() => setActiveSeason(season)}
              >
                {label}
              </button>
            )
          })}
        </div>
        <div className="season-label">
          {activeSeason === 'all' ? 'Spring 2026' : `${activeSeason} 2026`} · {seasonCount} finds
        </div>
        {filtered.length === 0 ? (
          <div className="empty-collection">
            <p>No finds for this season yet.</p>
            <Link to="/identify" className="primary-btn inline">
              Identify a critter
            </Link>
          </div>
        ) : (
          rows.map((row, rowIndex) => (
            <div className="grid-row" key={rowIndex}>
              {row.map((critter) =>
                critter ? (
                  <Link key={critter.id} to={`/critter/${critter.id}`} className="grid-card">
                    <img src={critter.customPhoto ?? critter.image} alt="" className="grid-photo" />
                    <div className="grid-name">{critter.name.split(' ')[0]}</div>
                    <div className="grid-date">{critter.date}</div>
                  </Link>
                ) : (
                  <Link key="add" to="/identify" className="grid-card">
                    <div className="grid-photo add">
                      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#888" strokeWidth="2" aria-hidden>
                        <circle cx="12" cy="12" r="10" />
                        <path d="M12 8v8M8 12h8" />
                      </svg>
                    </div>
                    <div className="grid-name">Add new</div>
                    <div className="grid-date">Identify</div>
                  </Link>
                ),
              )}
            </div>
          ))
        )}
      </div>
      <TabBar />
    </div>
  )
}
