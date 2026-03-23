import React, { useState } from 'react'
import "./SearchBar.css"

const SearchBar = ({ onUserSearch }) => {
  const [coin, setCoin] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    onUserSearch(coin)
  }

  const handleChange = (e) => {
    e.preventDefault()
    setCoin(e.target.value)
  }

  return (
    <div className="field-wrapper">
      <form className="search-bar" onSubmit={handleSubmit}>
        <input
          type="text"
          value={coin}
          placeholder="Search Coin..."
          onChange={handleChange}
        />
        <button type="submit">Submit</button>
      </form>
    </div>
  )
}

export default SearchBar
