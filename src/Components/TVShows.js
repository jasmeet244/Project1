import React, { useEffect, useState } from "react";
import { fetchTrending, fetchMoviesByCategory } from "../api/tmdb"; // adjust path if needed
import Card from "./Card"; // make sure path is correct
import "./TVShows.css";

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

export default function TvShows() {
  return (
    <div className="tvshows">
      <Row
        title="Trending TV Shows"
        fetchFunction={() => fetchTrending("tv")}
        isLargeRow
      />
      <Row
        title="Popular TV Shows"
        fetchFunction={() => fetchMoviesByCategory("popular")}
      />
      <Row
        title="Top Rated TV Shows"
        fetchFunction={() => fetchMoviesByCategory("top_rated")}
      />
      <Row
        title="Now Airing"
        fetchFunction={() => fetchMoviesByCategory("now_playing")}
      />
      <Row
        title="Airing Today"
        fetchFunction={() => fetchMoviesByCategory("on_the_air")}
      />
    </div>
  );
}
