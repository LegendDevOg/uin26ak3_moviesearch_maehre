import { Link } from 'react-router-dom'

function FilmKort({ movie }) {
    const slug = movie.Title.toLowerCase().replace(/\s+/g, '-')

    return (
        <article>
            <Link to={`/${slug}`} state={{ imdbID: movie.imdbID }}>
                {movie.Poster !== "N/A" ? (
                    <img className="img-poster" src={movie.Poster} alt={movie.Title} />
                ) : (
                    <p>Ingen bilde tilgjengelig</p>
                )}
                <h4>{movie.Title}</h4>
                <p>{movie.Year}</p>
            </Link>
        </article>
    )
}

export default FilmKort