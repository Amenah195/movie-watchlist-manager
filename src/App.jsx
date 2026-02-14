
import { useState } from 'react'
import './App.css'
import AddMovieForm from './components/AddMovieForm';
import FilterControls from './components/FilterControls';
import MovieList from './components/MovieList';
import Summary from './components/Summary';

function App() {
  const [movies, setMovies] = useState([]);
  const [title, setTitle] = useState("");
  const [gener, setGener] = useState("Action");
  const [filter, setFilter] = useState("All");

  //add movies

  function handleAdd(e) {
    e.preventDefault();
    if (!title.trim()) return;

    const newMovie = {
      id: crypto.randomUUID(),
      title: title,
      gener: gener,
      watched: false,
    };
    setMovies([...movies, newMovie]);
    setTitle("");
  }

  //toggle

  function handleToggle(id) {
    setMovies(
      movies.map((movie) =>
        movie.id === id ? { ...movie, watched: !movie.watched } : movie
      )
    );
  }


  //delete
  function handleDelete(id) {
    setMovies(movies.filter((movie) => movie.id !== id));
  }

  //derived state

  const filteredMovies = movies.filter((movie) => {
    if (filter === "Watched") return movie.watched;
    if (filter === "Unwatched") return !movie.watched;

    return true;
  });

  const totalMovies = movies.length;
  const watchedCount = movies.filter((m) =>
    m.watched).length;
  const unwatchedCount = movies.filter((m) =>
    !m.watched).length;



  return (
    <div className='app-container'>
      <h1 className='title'>🎬Movie Watchlist</h1>

      <AddMovieForm
        title={title}
        setTitle={setTitle}
        gener={gener}
        setGener={setGener}
        handleAdd={handleAdd}
      >
      </AddMovieForm>

      <FilterControls setFilter={setFilter}></FilterControls>


      <MovieList
        movies={filteredMovies}
        handleToggle={handleToggle}
        handleDelete={handleDelete}
      >
      </MovieList>

      <Summary
        total={totalMovies}
        watched={watchedCount}
        unwatched={unwatchedCount}
      >
      </Summary>





      {totalMovies > 0 && watchedCount === totalMovies && (
        <p>🎉You watched everything!</p>
      )}

    </div>

  );

}

export default App;
