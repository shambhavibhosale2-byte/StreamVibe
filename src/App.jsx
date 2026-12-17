import './App.css'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import ShowRow from './components/ShowRow'
import shows from './data/shows'

function App() {
  const trending = shows.filter(
    (show) => show.rating >= 8.5
  )

  const comedy = shows.filter(
    (show) => show.genre === 'Comedy'
  )

  const drama = shows.filter(
    (show) => show.genre === 'Drama'
  )

  return (
    <div>
      <Navbar />

      <main id="home">
        <Hero />

        <ShowRow
          id="trending"
          title="Trending Now"
          shows={trending}
        />

        <ShowRow
          id="comedy"
          title="Comedy Picks"
          shows={comedy}
        />

        <ShowRow
          id="drama"
          title="Popular Dramas"
          shows={drama}
        />

        <ShowRow
          id="all-shows"
          title="Explore All Shows"
          shows={shows}
        />
      </main>
    </div>
  )
}

export default App