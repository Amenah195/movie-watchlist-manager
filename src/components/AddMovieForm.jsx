export default function AddMovieForm({ title, setTitle, gener, setGener, handleAdd }) {

    return (
        <div>
            <form onSubmit={handleAdd} className="form">
                <input
                    className="input"
                    type="text"
                    placeholder="Movie Title"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                />


                <select value={gener} onChange={(e) => setGener(e.target.value)} className="select">
                    <option>Action</option>
                    <option>Drama</option>
                    <option>Comedy</option>
                    <option>Horror</option>
                </select>

                <button type="submit" className="btn">Add Movie</button>

            </form>

        </div>
    );
}