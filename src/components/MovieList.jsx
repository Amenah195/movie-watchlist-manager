import MovieItem from "./MovieItem";

export default function MovieList({ movies, handleToggle, handleDelete, }) {
    if (movies.length === 0) {
        return <p className="alert">❗There is no movie. Add one</p>
    }

    return (
        <ul>
            {movies.map((movie) => (

                <MovieItem
                    key={movie.id}
                    movie={movie}
                    handleToggle={handleToggle}
                    handleDelete={handleDelete}
                />

            ))}
        </ul>
    );
}