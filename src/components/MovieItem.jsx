export default function MovieItem({ movie, handleToggle, handleDelete }) {
    return (

        <div>
            <div className="info">
                <h3>{movie.title}</h3>
                <p>Genre:{movie.gener}</p>
                <p>Status:{movie.watched ? " 🟢Watched" : " 🔴Unwatched"}</p>

            </div>

            <div className="toggle-delete">
                <button onClick={() => handleToggle(movie.id)} className="btns">Toggle</button>
                <button onClick={() => handleDelete(movie.id)} className="btns">Delete</button>
            </div>


        </div >
    )
}