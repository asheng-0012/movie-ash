import React, { useState } from 'react'

function SearchBar({ onSearch }) {

  const [inputValue, setInputValue] = useState('')

  const handleSearch = () => {
    if (inputValue.trim() === '') {
      alert('Please enter a movie name!')
      return
    }
    onSearch(inputValue)
  }

  return (
    <div className="d-flex justify-content-center my-4">

      <input
        type="text"
        className="form-control w-50"
        placeholder="Search for a movie..."
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
      />

      <button
        className="btn btn-danger ms-2"
        onClick={handleSearch}
      >
        <i className="fa-solid fa-magnifying-glass"></i>
      </button>

    </div>
  )
}

export default SearchBar