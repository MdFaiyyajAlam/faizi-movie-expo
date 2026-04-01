import { Link, useParams } from 'react-router-dom'
import { useState, useEffect } from 'react'


function MovieDetail() {
  const { id } = useParams()
  const [movie, setMovie] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  
  useEffect(() => {
    async function getMovieDetails() {
      try {
        setLoading(true)
        setError('')
        const res = await fetch(`https://www.omdbapi.com/?apikey=29899b5e&i=${id}&plot=full`)
        const data = await res.json()
        if (data.Response === 'False') {
          setError(data.Error || 'Movie not found')
          setMovie(null)
          return
        }
        setMovie(data)
      } catch {
        setError('Failed to load movie details.')
      } finally {
        setLoading(false)
      }
    }
    getMovieDetails()
  }, [id])

  if (loading) {
    return <p className="loading">Loading movie details...</p>
  }

  if (error || !movie) {
    return (
      <section className="details-panel">
        <h3>{error || 'Movie not found'}</h3>
        <Link to="/" className="nav-link">
          ← Back to Home
        </Link>
      </section>
    )
  }

  const poster =
    movie.Poster && movie.Poster !== 'N/A'
      ? movie.Poster
      : 'https://placehold.co/600x900/0f172a/e2e8f0?text=No+Poster'

  const excludedKeys = new Set(['Title', 'Poster', 'Plot', 'Response', 'Ratings'])
  const detailEntries = Object.entries(movie).filter(([key]) => !excludedKeys.has(key))
  
  return (
    <section className="details-panel">
      <div className="details-main">
        <p className="details-label">Movie Details</p>
        <img src={poster} alt={movie.Title} className="details-poster" />
        <h3>{movie.Title}</h3>
        <p className="details-overview">{movie.Plot}</p>

        <div className="details-extra">
          <p>
            <span>Director:</span> {movie.Director}
          </p>
          <p>
            <span>Writer:</span> {movie.Writer}
          </p>
          <p>
            <span>Cast:</span> {movie.Actors}
          </p>
          <p>
            <span>Awards:</span> {movie.Awards}
          </p>
        </div>
      </div>

      <div className="details-stats">
        {detailEntries.map(([key, value]) => (
          <div key={key}>
            <small>{key}</small>
            <strong>{value || 'N/A'}</strong>
          </div>
        ))}

        {movie.Ratings?.map((rating) => (
          <div key={rating.Source}>
            <small>{rating.Source}</small>
            <strong>{rating.Value}</strong>
          </div>
        ))}
      </div>
    </section>
  )
}

export default MovieDetail