import { Link } from 'react-router-dom'
import { friends, lineArtByScreen } from '../data/mock'
import { BackgroundLineArt, StatusBar, TabBar } from '../components/Layout'
import { useApp } from '../context/AppContext'

const seasonMeta = [
  { label: 'Summer', color: '#2D5016', max: 18 },
  { label: 'Fall', color: '#C4A035', max: 18 },
  { label: 'Winter', color: '#8B9DAF', max: 18 },
  { label: 'Spring', color: '#2D5016', max: 18 },
]

export default function ProfilePage() {
  const { allTimeFinds, seasonFinds, seasonCounts, showToast, shareStub } = useApp()

  return (
    <div className="page">
      <BackgroundLineArt items={lineArtByScreen.profile} />
      <div className="page-content page-scroll">
        <StatusBar />
        <div className="profile-hero">
          <img src="/assets/nate-profile.png" alt="Nate" className="profile-avatar" />
          <div className="profile-name display">Nate</div>
          <div className="profile-bio">Portland, OR · Field naturalist since 2024</div>
          <div className="profile-stats">
            <Link to="/collection" className="profile-stat profile-stat-link">
              <div className="profile-stat-value">{allTimeFinds}</div>
              <div className="profile-stat-label">Finds</div>
            </Link>
            <div className="profile-divider" />
            <Link to="/feed" className="profile-stat profile-stat-link">
              <div className="profile-stat-value">12</div>
              <div className="profile-stat-label">Friends</div>
            </Link>
            <div className="profile-divider" />
            <Link to="/leaderboard" className="profile-stat profile-stat-link">
              <div className="profile-stat-value moss">#3</div>
              <div className="profile-stat-label">Rank</div>
            </Link>
          </div>
        </div>
        <div className="profile-actions">
          <button type="button" className="btn-ink" onClick={() => showToast('Edit profile coming soon')}>
            Edit Profile
          </button>
          <button type="button" className="btn-surface" onClick={() => shareStub('Profile')}>
            Share Profile
          </button>
        </div>
        <div className="section-header">
          <div className="season-label" style={{ padding: 0 }}>Finds by season</div>
          <Link to="/collection" className="section-link">{seasonFinds} this season</Link>
        </div>
        {seasonMeta.map((bar) => (
          <div className="bar-row" key={bar.label}>
            <div className="bar-label">{bar.label}</div>
            <div className="bar-track">
              <div
                className="bar-fill"
                style={{
                  width: `${Math.min((seasonCounts[bar.label] ?? 0) / bar.max, 1) * 100}%`,
                  background: bar.color,
                }}
              />
            </div>
            <div className="bar-value">{seasonCounts[bar.label] ?? 0}</div>
          </div>
        ))}
        <div className="section-header" style={{ marginTop: 16 }}>
          <div className="section-title">Friends</div>
          <button type="button" className="section-link-btn" onClick={() => showToast('Friend invite sent')}>
            Add friend
          </button>
        </div>
        {friends.map((friend) => (
          <Link
            key={friend.id}
            to="/leaderboard"
            className="friend-row friend-row-link"
            state={{ highlight: friend.id }}
          >
            <div className="friend-avatar" style={{ background: friend.avatarColor }}>
              {friend.initial}
            </div>
            <div className="friend-meta">
              <div className="friend-name">{friend.name}</div>
              <div className="friend-sub">
                {friend.finds} finds · {friend.location}
              </div>
            </div>
            <span className={`rank-badge${friend.rank === 1 ? ' gold' : ''}`}>#{friend.rank}</span>
          </Link>
        ))}
      </div>
      <TabBar />
    </div>
  )
}
