import { useEffect, useState } from 'react'
import { getDefaultMovies, searchMovies } from '../api/omdb'
import FilmListe from '../components/FilmListe'
import Sokebar from '../components/Sokebar'

function HjemmeSide() {
    const [movies, setMovies] = useState([])

    useEffect(() => {
        async function fetchDefault() {
            const results = await getDefaultMovies()
            setMovies(results)
        }
        fetchDefault()
    }, [])

    async function handleSearch(query) {
        const results = await searchMovies(query)
        setMovies(results)
    }

    return (
        <section>
            <header>
                <h1>Filmsøk</h1>
            </header>
            <Sokebar onSearch={handleSearch} />
            <FilmListe movies={movies} />
        </section>
    )
}

export default HjemmeSide