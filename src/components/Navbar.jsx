function Navbar({ watchlistCount = 0 }) {
  return (
    <nav className="navbar">
      <a href="#home" className="logo">
        Stream<span>Vibe</span>
      </a>

      <div className="nav-links">
        <a href="#home">Home</a>
        <a href="#trending">Trending</a>
        <a href="#comedy">Comedy</a>
        <a href="#drama">Drama</a>

        <a href="#watchlist" className="nav-watchlist">
          My Watchlist
          <span className="watchlist-count">
            {watchlistCount}
          </span>
        </a>
      </div>

      <div className="profile">S</div>
    </nav>
  )
}

export default Navbar