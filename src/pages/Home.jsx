import { useEffect, useRef, useState } from 'react'
import MovieList from '../components/movieList'


function Home() {
  const [movies, setMovies] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const searchRef = useRef()

  const fetchMovies = async (query) => {
    try {
      setLoading(true)
      setError('')

      const res = await fetch(
        `https://www.omdbapi.com/?apikey=29899b5e&s=${encodeURIComponent(query)}`,
      )
      const data = await res.json()

      if (data.Response === 'False') {
        setMovies([])
        setError(data.Error || 'No movies found')
        return
      }

      const detailedMovies = await Promise.all(
        (data.Search || []).map(async (movie) => {
          const detailRes = await fetch(
            `https://www.omdbapi.com/?apikey=29899b5e&i=${movie.imdbID}&plot=full`,
          )
          return detailRes.json()
        }),
      )

      setMovies(detailedMovies.filter((movie) => movie.Response !== 'False'))
    } catch {
      setMovies([])
      setError('Something went wrong while fetching movies.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchMovies('avengers')
  }, [])

  const handleSubmit = (e) => {
    e.preventDefault()
    const query = searchRef.current.value.trim()
    if (query) {
      fetchMovies(query)
    }
  }

  return (
    <div>
      <section className="hero">
        <span className="hero-chip">Trending Now</span>
        <h2>Explore Movies</h2>
        <p>Discover trending, popular and latest movies in one place.</p>
        <form onSubmit={handleSubmit} className="search-form">
          <input ref={searchRef} type="text" placeholder="Search movies..." className="search-box" />
          <button type="submit" className="search-btn">Search</button>
        </form>
      </section>

      <h2 className="section-title">Trending Movies</h2>
      {error ? <p className="no-results">{error}</p> : null}
      {loading ? <p className="loading">Loading movies...</p> : <MovieList movies={movies} />}
    </div>
  )
}

export default Home