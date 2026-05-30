import { Link } from 'react-router-dom'
import { feedPosts, lineArtByScreen } from '../data/mock'
import { BackgroundLineArt, StatusBar, TabBar } from '../components/Layout'
import { useApp } from '../context/AppContext'

export default function FeedPage() {
  const { isLiked, toggleLike, getPostLikeCount, showToast } = useApp()

  return (
    <div className="page">
      <BackgroundLineArt items={lineArtByScreen.feed} />
      <div className="page-content page-scroll">
        <StatusBar />
        <div className="feed-header">
          <div className="stack-title display">Feed</div>
          <Link to="/leaderboard" className="leaderboard-btn">Leaderboard</Link>
        </div>
        {feedPosts.map((post) => (
          <article key={post.id} className="feed-card">
            <Link
              to="/leaderboard"
              className="feed-user-row feed-user-link"
              state={{ highlight: post.userId }}
            >
              <div className="feed-avatar" style={{ background: post.avatarColor }}>
                {post.initial}
              </div>
              <div>
                <div className="feed-user-name">{post.user}</div>
                <div className="feed-user-meta">
                  {post.time} · {post.place}
                </div>
              </div>
            </Link>
            {post.critterId ? (
              <Link to={`/critter/${post.critterId}`}>
                <img src={post.image} alt="" className="feed-photo" />
              </Link>
            ) : (
              <img src={post.image} alt="" className="feed-photo" />
            )}
            {post.critterId ? (
              <Link to={`/critter/${post.critterId}`} className="feed-species feed-species-link">
                {post.species}
              </Link>
            ) : (
              <div className="feed-species">{post.species}</div>
            )}
            <div className="feed-caption">{post.caption}</div>
            <div className="feed-actions">
              <button
                type="button"
                className={`feed-action-btn${isLiked(post.id) ? ' liked' : ''}`}
                onClick={() => toggleLike(post.id)}
              >
                {isLiked(post.id) ? '♥' : '♡'} {getPostLikeCount(post)}
              </button>
              <button
                type="button"
                className="feed-action-btn"
                onClick={() => showToast('Comments coming soon')}
              >
                💬 {post.comments}
              </button>
            </div>
          </article>
        ))}
      </div>
      <TabBar />
    </div>
  )
}
