import MovieCard from './MovieCard'

function MovieList({ movies }) {
  if (movies.length === 0) {
    return <p className="no-results">No movies found. Try a different search.</p>
  }
  return (
    <section className="movie-container">
      {movies.map((movie) => (
        <MovieCard key={movie.imdbID} movie={movie} />
      ))}
    </section>
  )
}

export default MovieList