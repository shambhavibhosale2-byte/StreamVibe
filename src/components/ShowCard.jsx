import { useState } from 'react'

function ShowCard({
  show,
  onShowClick,
  onToggleWatchlist,
  isInWatchlist
}) {
  const [imageFailed, setImageFailed] = useState(false)
  const added = isInWatchlist(show.id)

  return (
    <article className="show-card">
      <div
        className="poster-wrapper"
        onClick={() => onShowClick(show)}
        role="button"
        tabIndex={0}
        aria-label={`View details for ${show.title}`}
        onKeyDown={(event) => {
          if (event.key === 'Enter' || event.key === ' ') {
            event.preventDefault()
            onShowClick(show)
          }
        }}
      >
        {show.poster && !imageFailed ? (
          <img
            src={show.poster}
            alt={show.title}
            loading="lazy"
            onError={() => setImageFailed(true)}
          />
        ) : (
          <div className="poster-placeholder">
            <span>🎬</span>
            <p>{show.title}</p>
            <p>No poster available</p>
          </div>
        )}

        <span className="rating-badge">
          ★ {show.rating}
        </span>

        <div className="card-overlay">
          <span>{show.genre}</span>
        </div>
      </div>

      <div className="show-info">
        <h3>{show.title}</h3>

        <p>
          {show.year} • {show.genre}
        </p>

        <button
          type="button"
          className={`watchlist-btn ${added ? 'added' : ''}`}
          onClick={() => onToggleWatchlist(show)}
          aria-pressed={added}
        >
          {added ? '✓ Added' : '+ Watchlist'}
        </button>
      </div>
    </article>
  )
}

export default ShowCard