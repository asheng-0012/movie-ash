import React from 'react'

function MovieCard({ movie, onSelectMovie }) {

  return (
    <div
      className="card bg-dark text-white"
      style={{ cursor: 'pointer' }}
      onClick={() => onSelectMovie(movie.imdbID)}
    >

      <img
        src={movie.Poster !== 'N/A'
          ? movie.Poster
          : 'https://via.placeholder.com/100x150?text=No+Image'}
        className="card-img-top"
        alt={movie.Title}
        style={{ height: '280px', objectFit: 'cover' }}
      />

      <div className="card-body">
        <h6 className="card-title">{movie.Title}</h6>
        <p className="card-text mb-1">{movie.Year}</p>
        <p className="card-text mb-1">{movie.Type}</p>
        <p className="text-danger mt-2">Click for details →</p>
      </div>

    </div>
  )
}

export default MovieCard