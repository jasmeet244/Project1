import React, { useEffect, useState } from "react";
import Card from "./Card";
import "./Row.css";

function Row({ title, fetchFunction, isLargeRow }) {
  const [movies, setMovies] = useState([]);

  useEffect(() => {
    async function loadData() {
      const data = await fetchFunction();
      setMovies(data.results || []);
    }
    loadData();
  }, [fetchFunction]);

  return (
    <div className="row">
      <h2>{title}</h2>
      <div className="row-posters">
        {movies.map((movie) => (
          <Card key={movie.id} movie={movie} isLarge={isLargeRow} />
        ))}
      </div>
    </div>
  );
}

export default Row;
