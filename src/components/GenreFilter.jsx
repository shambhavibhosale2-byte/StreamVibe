function GenreFilter({ selectedGenre, setSelectedGenre }) {
  const genres = [
    'All',
    'Drama',
    'Comedy',
    'Sci-Fi',
    'Fantasy',
    'Thriller'
  ]

  return (
    <section className="genre-filter">
      <h2>Browse by Genre</h2>

      <div className="genre-buttons">
        {genres.map((genre) => (
          <button
            key={genre}
            type="button"
            className={`genre-btn ${
              selectedGenre === genre ? 'active' : ''
            }`}
            onClick={() => setSelectedGenre(genre)}
            aria-pressed={selectedGenre === genre}
          >
            {genre}
          </button>
        ))}
      </div>
    </section>
  )
}

export default GenreFilter