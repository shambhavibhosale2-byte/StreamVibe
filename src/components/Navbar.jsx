import { Link } from 'react-router-dom'

function Navbar({ watchlistCount = 0 }) {
  return (
    <nav className="navbar">
      <Link to="/" className="logo">
        Stream<span>Vibe</span>
      </Link>

      <div className="nav-links">
        <Link to="/">Home</Link>

        <Link to="/#trending">Trending</Link>

        <Link to="/#comedy">Comedy</Link>

        <Link to="/#drama">Drama</Link>

        <Link
          to="/#watchlist"
          className="nav-watchlist"
        >
          My Watchlist

          <span className="watchlist-count">
            {watchlistCount}
          </span>
        </Link>
      </div>

      <div className="profile">S</div>
    </nav>
  )
}

export default Navbar