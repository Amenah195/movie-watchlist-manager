export default function FilterControls({ setFilter }) {
    return (
        <div className="btn-container">
            <button onClick={() => setFilter("All")} className="btns">All</button>
            <button onClick={() => setFilter("Watched")} className="btns">Watched</button>
            <button onClick={() => setFilter("Unwatched")} className="btns">Unwatched</button>
        </div>
    )
}