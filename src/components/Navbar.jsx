function Navbar() {
  return (
    <nav className="navbar">
      <div className="logo">
        Stream<span>Vibe</span>
      </div>

      <div className="nav-links">
        <a href="#home">Home</a>
        <a href="#trending">Trending</a>
        <a href="#comedy">Comedy</a>
        <a href="#drama">Drama</a>
      </div>

      <div className="nav-right">
        <span className="profile">S</span>
      </div>
    </nav>
  )
}

export default Navbar