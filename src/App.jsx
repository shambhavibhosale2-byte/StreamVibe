import { useState } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import ShowRow from './components/ShowRow'
import GenreFilter from './components/GenreFilter'
import ShowModal from './components/ShowModal'
import shows from './data/shows'
import './App.css'

function App() {
  const [selectedGenre, setSelectedGenre] = useState('All')
  const [selectedShow, setSelectedShow] = useState(null)
  const [watchlist, setWatchlist] = useState([])

  const toggleWatchlist = (show) => {
    setWatchlist((previous) =>
      previous.includes(show.id)
        ? previous.filter((id) => id !== show.id)
        : [...previous, show.id]
    )
  }

  const isInWatchlist = (showId) => {
    return watchlist.includes(showId)
  }

  const watchlistShows = shows.filter(
    (show) => watchlist.includes(show.id)
  )

  const filteredShows =
    selectedGenre === 'All'
      ? shows
      : shows.filter((show) => show.genre === selectedGenre)

  const trendingShows = shows.filter(
    (show) => show.rating >= 8.5
  )

  const comedyShows = shows.filter(
    (show) => show.genre === 'Comedy'
  )

  const dramaShows = shows.filter(
    (show) => show.genre === 'Drama'
  )

  return (
    <div className="app">
      <Navbar watchlistCount={watchlist.length} />

      <main id="home">
        <Hero />

        <section id="watchlist" className="watchlist-section">
          {watchlistShows.length > 0 ? (
            <ShowRow
              title="My Watchlist"
              shows={watchlistShows}
              onShowClick={setSelectedShow}
              onToggleWatchlist={toggleWatchlist}
              isInWatchlist={isInWatchlist}
            />
          ) : (
            <div className="empty-watchlist">
              <h2>My Watchlist</h2>
              <p>Your watchlist is currently empty.</p>
              <p>Add your favourite shows to watch later.</p>
            </div>
          )}
        </section>

        <GenreFilter
          selectedGenre={selectedGenre}
          setSelectedGenre={setSelectedGenre}
        />

        <ShowRow
          title={`${selectedGenre} Shows`}
          shows={filteredShows}
          id="browse"
          onShowClick={setSelectedShow}
          onToggleWatchlist={toggleWatchlist}
          isInWatchlist={isInWatchlist}
        />

        <ShowRow
          title="Trending Now"
          shows={trendingShows}
          id="trending"
          onShowClick={setSelectedShow}
          onToggleWatchlist={toggleWatchlist}
          isInWatchlist={isInWatchlist}
        />

        <ShowRow
          title="Comedy Shows"
          shows={comedyShows}
          id="comedy"
          onShowClick={setSelectedShow}
          onToggleWatchlist={toggleWatchlist}
          isInWatchlist={isInWatchlist}
        />

        <ShowRow
          title="Drama Shows"
          shows={dramaShows}
          id="drama"
          onShowClick={setSelectedShow}
          onToggleWatchlist={toggleWatchlist}
          isInWatchlist={isInWatchlist}
        />

        <ShowRow
          title="Explore All Shows"
          shows={shows}
          id="all-shows"
          onShowClick={setSelectedShow}
          onToggleWatchlist={toggleWatchlist}
          isInWatchlist={isInWatchlist}
        />

        <ShowModal
          show={selectedShow}
          onClose={() => setSelectedShow(null)}
          onToggleWatchlist={toggleWatchlist}
          isInWatchlist={isInWatchlist}
        />
      </main>

      <footer className="footer">
        <p>© 2026 StreamVibe. All rights reserved.</p>
        <p>Developed by Shambhavi Bhosale</p>
        <p>SkillMe React Frontend Internship</p>
        <p>
          Show posters sourced from TVMaze.
          Sample video sourced from MDN.
        </p>
        <p>
          Educational project — not a commercial streaming service.
        </p>
      </footer>
    </div>
  )
}

export default App