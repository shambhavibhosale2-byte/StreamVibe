import { useEffect } from 'react'

function ShowModal({
  show,
  onClose,
  onToggleWatchlist,
  isInWatchlist
}) {
  useEffect(() => {
    if (!show) return

    const handleEscape = (event) => {
      if (event.key === 'Escape') {
        onClose()
      }
    }

    window.addEventListener('keydown', handleEscape)

    return () => {
      window.removeEventListener('keydown', handleEscape)
    }
  }, [show, onClose])

  if (!show) return null

  const added = isInWatchlist(show.id)

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div
        className="show-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
        onClick={(event) => event.stopPropagation()}
      >
        <button
          className="modal-close"
          onClick={onClose}
          aria-label="Close details"
        >
          ×
        </button>

        <img
          className="modal-poster"
          src={show.poster}
          alt={show.title}
        />

        <div className="modal-content">
          <span className="modal-label">STREAMVIBE</span>

          <h2 id="modal-title">{show.title}</h2>

          <div className="modal-meta">
            <span>⭐ {show.rating}</span>
            <span>{show.year}</span>
            <span>{show.genre}</span>
            <span>HD</span>
          </div>

          <p className="modal-description">
            {show.description ||
              `Explore ${show.title}, a ${show.genre} series released in ${show.year}.`}
          </p>

          <div className="modal-actions">
            <button
              type="button"
              className={`watchlist-btn ${added ? 'added' : ''}`}
              onClick={() => onToggleWatchlist(show)}
              aria-pressed={added}
            >
              {added
                ? '✓ Remove from Watchlist'
                : '+ Add to Watchlist'}
            </button>

            <button
              className="modal-back-btn"
              onClick={onClose}
            >
              Back to Browse
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ShowModal