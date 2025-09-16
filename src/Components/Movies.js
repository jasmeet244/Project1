import React, { useEffect, useState } from "react";
import { fetchTrending, fetchMoviesByCategory } from "../api/tmdb"; // remove getImagePath
import Card from "./Card"; // adjust path
import "./Movies.css";

function Row({ title, fetchFunction, isLargeRow = false }) {
  const [items, setItems] = useState([]);

  useEffect(() => {
    async function loadData() {
      const data = await fetchFunction();
      setItems(data.results || []);
    }
    loadData();
  }, [fetchFunction]);

  return (
    <div className="row">
      <h2>{title}</h2>
      <div className="row-posters">
        {items.map((item) => (
          <Card key={item.id} movie={item} isLarge={isLargeRow} />
        ))}
      </div>
    </div>
  );
}

export default function Movies() {
  return (
    <div className="movies">
      <Row
        title="Trending Movies"
        fetchFunction={() => fetchTrending("movie")}
        isLargeRow
      />
      <Row
        title="Popular Movies"
        fetchFunction={() => fetchMoviesByCategory("popular")}
      />
      <Row
        title="Top Rated Movies"
        fetchFunction={() => fetchMoviesByCategory("top_rated")}
      />
      <Row
        title="Now Playing"
        fetchFunction={() => fetchMoviesByCategory("now_playing")}
      />
      <Row
        title="Upcoming Movies"
        fetchFunction={() => fetchMoviesByCategory("upcoming")}
      />
    </div>
  );
}
