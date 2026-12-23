import { useState, useEffect, useRef } from 'react'
import {
  Routes,
  Route,
  useNavigate,
  useLocation,
  Link
} from 'react-router-dom'

import Navbar from './components/Navbar'
import Hero from './components/Hero'
import ShowRow from './components/ShowRow'
import GenreFilter from './components/GenreFilter'
import SearchBar from './components/SearchBar'
import ShowPage from './pages/ShowPage'

import {
  getShows,
  searchShows,
  formatShow
} from './services/tvmaze'

import './App.css'

function App() {
  const navigate = useNavigate()
  const location = useLocation()

  const [shows, setShows] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [selectedGenre, setSelectedGenre] = useState('All')
  const [watchlist, setWatchlist] = useState([])

  const [searchQuery, setSearchQuery] = useState('')
  const [searchResults, setSearchResults] = useState([])
  const [searching, setSearching] = useState(false)
  const [searchError, setSearchError] = useState('')

  const searchRequest = useRef(0)

  useEffect(() => {
    if (location.hash) {
      const section = document.getElementById(
        location.hash.slice(1)
      )

      section?.scrollIntoView({ behavior: 'smooth' })
    } else {
      window.scrollTo(0, 0)
    }
  }, [location.pathname, location.hash, loading])

  useEffect(() => {
    let active = true

    async function loadShows() {
      try {
        const data = await getShows()

        if (active) {
          setShows(data.map(formatShow))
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

    loadShows()

    return () => {
      active = false
    }
  }, [])

  const handleSearch = async (query) => {
    const requestId = ++searchRequest.current

    setSearchQuery(query)
    setSearching(true)
    setSearchError('')
    setSearchResults([])

    try {
      const results = await searchShows(query)

      if (requestId === searchRequest.current) {
        setSearchResults(results.map(formatShow))
      }
    } catch (err) {
      if (requestId === searchRequest.current) {
        setSearchError(err.message)
      }
    } finally {
      if (requestId === searchRequest.current) {
        setSearching(false)
      }
    }
  }

  const handleClearSearch = () => {
    searchRequest.current += 1
    setSearchQuery('')
    setSearchResults([])
    setSearchError('')
    setSearching(false)
  }

  const toggleWatchlist = (show) => {
    setWatchlist((previous) =>
      previous.some((item) => item.id === show.id)
        ? previous.filter((item) => item.id !== show.id)
        : [...previous, show]
    )
  }

  const isInWatchlist = (showId) => {
    return watchlist.some((show) => show.id === showId)
  }

  const apiGenre =
    selectedGenre === 'Sci-Fi'
      ? 'Science-Fiction'
      : selectedGenre

  const filteredShows =
    selectedGenre === 'All'
      ? shows
      : shows.filter((show) =>
          show.genres.includes(apiGenre)
        )

  const trendingShows = shows.filter(
    (show) => Number(show.rating) >= 8.5
  )

  const comedyShows = shows.filter(
    (show) => show.genres.includes('Comedy')
  )

  const dramaShows = shows.filter(
    (show) => show.genres.includes('Drama')
  )

  const rowProps = {
    onShowClick: (show) => navigate(`/show/${show.id}`),
    onToggleWatchlist: toggleWatchlist,
    isInWatchlist
  }

  return (
    <div className="app">
      <Navbar watchlistCount={watchlist.length} />

      <Routes>
        <Route
          path="/"
          element={
            <main id="home">
              <Hero />

              <SearchBar
                key={searchQuery}
                onSearch={handleSearch}
                onClear={handleClearSearch}
                searching={searching}
                initialQuery={searchQuery}
              />

              {searchQuery && (
                <section id="search-results">
                  {searching ? (
                    <div className="loading-state">
                      <h2>Searching TV Shows...</h2>
                      <p>Finding matching shows.</p>
                    </div>
                  ) : searchError ? (
                    <div className="error-state">
                      <h2>Search failed</h2>
                      <p>{searchError}</p>

                      <button
                        className="modal-back-btn"
                        onClick={() =>
                          handleSearch(searchQuery)
                        }
                      >
                        Try Again
                      </button>
                    </div>
                  ) : searchResults.length > 0 ? (
                    <ShowRow
                      title={`Search Results for "${searchQuery}"`}
                      shows={searchResults}
                      {...rowProps}
                    />
                  ) : (
                    <div className="empty-watchlist">
                      <h2>No results found</h2>
                      <p>Try searching for another show.</p>
                    </div>
                  )}
                </section>
              )}

              <section
                id="watchlist"
                className="watchlist-section"
              >
                {watchlist.length > 0 ? (
                  <ShowRow
                    title="My Watchlist"
                    shows={watchlist}
                    {...rowProps}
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

              {loading ? (
                <div className="loading-state">
                  <h2>Loading TV Shows...</h2>
                  <p>Fetching the catalogue from TVMaze.</p>
                </div>
              ) : error ? (
                <div className="error-state">
                  <h2>Unable to load shows</h2>
                  <p>{error}</p>

                  <button
                    className="modal-back-btn"
                    onClick={() => window.location.reload()}
                  >
                    Try Again
                  </button>
                </div>
              ) : shows.length === 0 ? (
                <div className="empty-watchlist">
                  <h2>No shows available</h2>
                </div>
              ) : (
                <>
                  {filteredShows.length > 0 ? (
                    <ShowRow
                      title={`${selectedGenre} Shows`}
                      shows={filteredShows}
                      id="browse"
                      {...rowProps}
                    />
                  ) : (
                    <div className="empty-watchlist">
                      <p>No shows found for this genre.</p>
                    </div>
                  )}

                  <ShowRow
                    title="Top Rated Shows"
                    shows={trendingShows}
                    id="trending"
                    {...rowProps}
                  />

                  <ShowRow
                    title="Comedy Shows"
                    shows={comedyShows}
                    id="comedy"
                    {...rowProps}
                  />

                  <ShowRow
                    title="Drama Shows"
                    shows={dramaShows}
                    id="drama"
                    {...rowProps}
                  />

                  <ShowRow
                    title="Explore All Shows"
                    shows={shows}
                    id="all-shows"
                    {...rowProps}
                  />
                </>
              )}
            </main>
          }
        />

        <Route
          path="/show/:id"
          element={
            <main>
              <ShowPage
                onToggleWatchlist={toggleWatchlist}
                isInWatchlist={isInWatchlist}
              />
            </main>
          }
        />

        <Route
          path="*"
          element={
            <main>
              <div className="error-state">
                <h2>404 — Page Not Found</h2>
                <p>The requested page does not exist.</p>

                <Link to="/" className="modal-back-btn">
                  Return to Home
                </Link>
              </div>
            </main>
          }
        />
      </Routes>

      <footer className="footer">
        <p>© 2026 StreamVibe.</p>
        <p>Developed by Shambhavi Bhosale</p>
        <p>SkillMe React Frontend Internship</p>

        <p>
          TV show data and images provided by{' '}
          <a
            href="https://www.tvmaze.com/"
            target="_blank"
            rel="noreferrer"
          >
            TVMaze
          </a>.
        </p>

        <p>Sample video sourced from MDN.</p>
        <p>
          Educational project — not a commercial streaming service.
        </p>
      </footer>
    </div>
  )
}

export default App