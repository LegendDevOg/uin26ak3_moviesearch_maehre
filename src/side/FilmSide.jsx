import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { getMovieById } from '../api/omdb'

function FilmSide() {
    const location = useLocation()
    const [filmData, setFilmData] = useState(null)

    useEffect(() => {
        async function fetchMovie() {
            const imdbID = location.state?.imdbID
            if (imdbID) {
                const data = await getMovieById(imdbID)
                setFilmData(data)
            }
        }
        fetchMovie()
    }, [location.state])

    if (!filmData) {
        return <p>Laster film...</p>
    }

    return (
        <article>
            <nav>
                <Link to="/">Tilbake</Link>
            </nav>
            <header>
                <h1>{filmData.Title}</h1>
            </header>
            <section>
                {filmData.Poster !== "N/A" && (
                    <img className="img-poster" src={filmData.Poster} alt={filmData.Title} />
                )}
                <p>År: {filmData.Year}</p>
                <p>Sjanger: {filmData.Genre}</p>
                <p>Regissør: {filmData.Director}</p>
                <p>Skuespillere: {filmData.Actors}</p>
                <p>Handling: {filmData.Plot}</p>
                <p>IMDb Rating: {filmData.imdbRating}</p>
            </section>
        </article>
    )
}

export default FilmSide