import React, { useState } from 'react'

import SearchBar   from './components/SearchBar.jsx'
import MovieCard   from './components/MovieCard.jsx'
import MovieDetail from './components/MovieDetail.jsx'

const API_KEY = 'f28eabc0'

function App() {

  const [movieList,setMovieList]= useState([])
  const [selectedMovie,setSelectedMovie] = useState(null)
  const [error,setError]= useState('')
  const [searched,setSearched]= useState(false)

  const searchMovies = (title) => {

    setError('')
    setMovieList([])
    setSelectedMovie(null)
    setSearched(true)

    fetch(`https://www.omdbapi.com/?s=${title}&apikey=${API_KEY}`)
      .then((res) => res.json())
      .then((data) => {

        if (data.Response === 'True') {
          setMovieList(data.Search)
        } else {
          setError('Movie not found! Please try another title.')
        }

      })
      .catch(() => {
        setError('Something went wrong. Please try again.')
      })
  }


  const getMovieDetails = (imdbID) => {

    setError('')

    fetch(`https://www.omdbapi.com/?i=${imdbID}&apikey=${API_KEY}`)
      .then((res) => res.json())
      .then((data) => {

        if (data.Response === 'True') {
          setSelectedMovie(data)
        } else {
          setError('Could not load movie details.')
        }

      })
      .catch(() => {
        setError('Something went wrong. Please try again.')
      })
  }


  const goBack = () => {
    setSelectedMovie(null)
  }

  return (
    <div className="bg-dark text-white min-vh-100 py-4">
      <div className="container">

        <h1 className="text-center text-danger mb-3">
          Movie Search App
        </h1>
        <SearchBar onSearch={searchMovies} />
        {error && (
          <div className="alert alert-danger text-center">
          {error}
          </div>
        )}
        {selectedMovie && (
          <MovieDetail movie={selectedMovie} onBack={goBack} />
        )}
        {!selectedMovie && movieList.length > 0 && (
          <div>
            <p className="text-center text-secondary mb-3">
              Found {movieList.length} movies
            </p>
            <div className="row row-cols-1 row-cols-md-4 g-4">
              {movieList.map((movie) => (
                <div className="col" key={movie.imdbID}>
                  <MovieCard
                    movie={movie}
                    onSelectMovie={getMovieDetails}
                  />
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default App