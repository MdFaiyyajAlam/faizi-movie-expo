import { Link } from 'react-router-dom'

function MovieCard({ movie }) {
  const poster = movie.Poster && movie.Poster !== 'N/A' ? movie.Poster : 'https://placehold.co/600x900/0f172a/e2e8f0?text=No+Poster'

  return (
    <Link to={`/movie/${movie.imdbID}`} className="movie-card">
      <img src={poster} alt={movie.Title} />
      <div className="movie-info">
        <h3>{movie.Title}</h3>
        <span>⭐ {movie.imdbRating || 'N/A'}</span>
      </div>
      <div className="movie-meta">
        <small>{movie.Genre || movie.Type}</small>
        <small>{movie.Year}</small>
      </div>
    </Link>
  )
}

export default MovieCard