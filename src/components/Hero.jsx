import shows from '../data/shows'
function Hero() {
  return (
    <section className="hero">
      <div className="hero-content">
        <span className="featured-label">
          STREAMVIBE • FEATURED
        </span>

        <h1>Stranger Things</h1>

        <div className="hero-meta">
          <span>★ 8.7</span>
          <span>2016</span>
          <span>Sci-Fi</span>
          <span className="hd-badge">HD</span>
        </div>

        <p>
          When a young boy vanishes, a small town uncovers
          a mystery involving secret experiments,
          supernatural forces and a strange little girl.
        </p>

        <a href="#preview" className="play-button">
          ▶ Watch Sample Preview
        </a>
      </div>

      <div className="hero-video" id="preview">
        <video
          controls
          preload="metadata"
          poster={shows[0].poster}
        >
          <source src="/trailer.mp4" type="video/mp4" />
          Your browser does not support video playback.
        </video>
        <p>Sample video demonstration</p>
      </div>
    </section>
  )
}

export default Hero