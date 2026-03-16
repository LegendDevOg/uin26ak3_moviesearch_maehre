import { useState } from 'react'

function Sokebar({ onSearch }) {
    const [query, setQuery] = useState('')

    function handleChange(e) {
        const value = e.target.value
        setQuery(value)
        if (value.length >= 3) {
            onSearch(value)
        }
    }

    return (
        <search>
            <label htmlFor="movie-search">Søk etter film: </label>
            <input
                id="movie-search"
                type="search"
                value={query}
                onChange={handleChange}
                placeholder="Skriv minst 3 tegn..."
            />
        </search>
    )
}

export default Sokebar