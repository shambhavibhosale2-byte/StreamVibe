import { useState } from 'react'

function SearchBar({
  onSearch,
  onClear,
  searching,
  initialQuery = ''
}) {
  const [query, setQuery] = useState(initialQuery)

  const handleSubmit = (event) => {
    event.preventDefault()

    if (query.trim()) {
      onSearch(query.trim())
    }
  }

  const handleClear = () => {
    setQuery('')
    onClear()
  }

  return (
    <section className="search-section">
      <h2>Discover Your Next Favourite Show</h2>

      <p>
        Explore TV shows from around the world.
      </p>

      <form
        className="search-form"
        onSubmit={handleSubmit}
      >
        <input
          type="search"
          className="search-input"
          placeholder="Search for TV shows..."
          aria-label="Search TV shows"
          value={query}
          onChange={(event) =>
            setQuery(event.target.value)
          }
        />

        <button
          type="submit"
          className="search-btn"
          disabled={searching || !query.trim()}
        >
          {searching ? 'Searching...' : 'Search'}
        </button>

        <button
          type="button"
          className="clear-search-btn"
          onClick={handleClear}
        >
          Clear
        </button>
      </form>
    </section>
  )
}

export default SearchBar