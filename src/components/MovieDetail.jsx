import React from 'react'

function MovieDetail({ movie, onBack }) {

  return (
    <div className="container mt-3">


      <button className="btn btn-danger mb-4" onClick={onBack}>
        <i className="fa-solid fa-arrow-left"></i>
      </button>

      <div className="row">

        <div className="col-md-4">
          <img src={movie.Poster !=='N/A'? movie.Poster:'https://via.placeholder.com/250x370?text=No+Poster'} alt={movie.Title} className="img-fluid rounded"/>
        </div>
        <div className="col-md-8">
          <h2 className="text-danger">{movie.Title}</h2>
          <table className="table table-dark table-bordered mt-3">
            <tbody>
              <tr>
                <td><strong>Released</strong></td>
                <td>{movie.Year}</td>
              </tr>
              <tr>
                <td><strong>Rating</strong></td>
                <td>{movie.imdbRating} / 10</td>
              </tr>
              <tr>
                <td><strong>Genre</strong></td>
                <td>{movie.Genre}</td>
              </tr>
              <tr>
                <td><strong>Duration</strong></td>
                <td>{movie.Runtime}</td>
              </tr>
              <tr>
                <td><strong>Director</strong></td>
                <td>{movie.Director}</td>
              </tr>

              <tr>
                <td><strong>Actors</strong></td>
                <td>{movie.Actors}</td>
              </tr>

            </tbody>
          </table>
          <div className="alert alert-secondary">
            <strong>Plot Summary:</strong>
            <p className="mt-2">{movie.Plot}</p>
          </div>

        </div>
      </div>
    </div>
  )
}

export default MovieDetail