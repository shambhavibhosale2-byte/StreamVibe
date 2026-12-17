function ShowCard({ show }) {
  return (
    <article className="show-card">
      <div className="poster-wrapper">
        <img
          src={show.poster}
          alt={show.title}
          loading="lazy"
        />

        <span className="rating-badge">
          ★ {show.rating}
        </span>

        <div className="card-overlay">
          {show.genre}
        </div>
      </div>

      <div className="show-info">
        <h3>{show.title}</h3>
        <p>{show.year} • {show.genre}</p>
      </div>
    </article>
  )
}

export default ShowCard