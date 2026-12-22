import ShowCard from './ShowCard'

function ShowRow({
  title,
  shows,
  id,
  onShowClick,
  onToggleWatchlist,
  isInWatchlist
}) {
  return (
    <section className="show-section" id={id}>
      <div className="section-heading">
        <h2>{title}</h2>
        <span>{shows.length} Shows</span>
      </div>

      <div className="show-row">
        {shows.map((show) => (
          <ShowCard
            key={show.id}
            show={show}
            onShowClick={onShowClick}
            onToggleWatchlist={onToggleWatchlist}
            isInWatchlist={isInWatchlist}
          />
        ))}
      </div>
    </section>
  )
}

export default ShowRow