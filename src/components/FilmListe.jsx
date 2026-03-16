import FilmKort from './FilmKort'

function FilmListe({ movies }) {
    if (movies.length === 0) {
        return <p>Ingen filmer funnet.</p>
    }

    return (
        <section>
            <ul>
                {movies.map((movie) => (
                    <li key={movie.imdbID}>
                        <FilmKort movie={movie} />
                    </li>
                ))}
            </ul>
        </section >
    )
}

export default FilmListe