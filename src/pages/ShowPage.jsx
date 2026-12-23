import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import {
  getShowDetails,
  formatShow
} from '../services/tvmaze'

function ShowPage({
  onToggleWatchlist,
  isInWatchlist
}) {
  const { id } = useParams()

  const [show, setShow] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [imageFailed, setImageFailed] = useState(false)

  useEffect(() => {
    let active = true

    async function loadShow() {
      setLoading(true)
      setError('')
      setImageFailed(false)

      try {
        const data = await getShowDetails(id)

        if (active) {
          setShow(formatShow(data))
        }
      } catch (err) {
        if (active) {
          setError(err.message)
        }
      } finally {
        if (active) {
          setLoading(false)
        }
      }
    }

    loadShow()

    return () => {
      active = false
    }
  }, [id])

  if (loading) {
    return (
      <div className="loading-state">
        <h2>Loading Show Details...</h2>
        <p>Fetching information from TVMaze.</p>
      </div>
    )
  }

  if (error || !show) {
    return (
      <div className="error-state">
        <h2>Unable to load show</h2>
        <p>{error || 'Show not found.'}</p>

        <Link to="/" className="modal-back-btn">
          Back to Browse
        </Link>
      </div>
    )
  }

  const added = isInWatchlist(show.id)

  return (
    <section className="show-page">
      <Link to="/" className="back-link">
        ← Back to Browse
      </Link>

      <div className="show-page-container">
        <div className="show-page-poster">
          {show.poster && !imageFailed ? (
            <img
              src={show.poster}
              alt={show.title}
              onError={() => setImageFailed(true)}
            />
          ) : (
            <div className="poster-placeholder">
              <span>🎬</span>
              <p>No poster available</p>
            </div>
          )}
        </div>

        <div className="show-page-content">
          <span className="modal-label">
            STREAMVIBE
          </span>

          <h1>{show.title}</h1>

          <div className="show-page-meta">
            <span>⭐ {show.rating}</span>
            <span>{show.year}</span>
            <span>{show.language}</span>
            <span>{show.status}</span>
          </div>

          <div className="show-page-genres">
            {show.genres.map((genre) => (
              <span key={genre}>{genre}</span>
            ))}
          </div>

          <h2>Overview</h2>

          <p className="show-page-description">
            {show.description}
          </p>

          <div className="show-page-actions">
            <button
              className={`watchlist-btn ${
                added ? 'added' : ''
              }`}
              onClick={() => onToggleWatchlist(show)}
              aria-pressed={added}
            >
              {added
                ? '✓ Remove from Watchlist'
                : '+ Add to Watchlist'}
            </button>

            {show.officialSite && (
              <a
                href={show.officialSite}
                target="_blank"
                rel="noopener noreferrer"
                className="modal-back-btn"
              >
                Official Website ↗
              </a>
            )}
          </div>

          <p className="show-page-credit">
            Show information provided by TVMaze.
          </p>
        </div>
      </div>
    </section>
  )
}

export default ShowPage