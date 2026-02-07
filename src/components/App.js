import React, { useEffect, useState } from "react";
import "./../styles/App.css";

const App = () => {
  const [movie, setMovie] = useState({});
  const [text, setText] = useState("");
  const [query, setQuery] = useState("");
  const [error,setError] = useState(null)
  const [loading, setLoading] = useState(true)

  const API_URL = `https://www.omdbapi.com/?apikey=99eb9fd1&t=${query}`;

  function fetchMovie() {
    fetch(API_URL)
      .then(res => res.json())
      .then(data =>( console.log(data), data.Response === "False"?setError(data.Error):(setMovie(data),setError(""))))
      .catch((err) => setError(err.Error)).finally(setLoading(false))
  }

  useEffect(() => {
    fetchMovie();
  }, [query]);

  function handleClick() {
    setQuery(text);
  }


  return (
    <div>
       <h1>Search Movie</h1>
      <input
        value={text}
        onChange={(e) => setText(e.target.value)}
        type="text"
      />
      <button onClick={handleClick}>Search</button>

      {!loading && !error && <div>
        <ul>
          <li>
            {`${movie.Title} (${movie.Year})`}
          </li>
            <img src={movie.Poster}/>
        </ul>

        </div>}
      {error && <div>
        <p>{error}</p>
        </div>}
      
      
    </div>
  );
};

export default App;
