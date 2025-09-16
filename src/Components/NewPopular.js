import React, { useEffect, useState } from "react";
import { fetchMoviesByCategory } from "../api/tmdb"; // remove getImagePath
import Card from "./Card"; // adjust path
import "./NewPopular.css";

function SectionRow({ title, category, isLargeRow = false }) {
  const [items, setItems] = useState([]);

  useEffect(() => {
    async function loadData() {
      const data = await fetchMoviesByCategory(category);
      setItems(data.results || []);
    }
    loadData();
  }, [category]);

  return (
    <div className="section-row">
      <h2>{title}</h2>
      <div className="row-posters">
        {items.map((item) => (
          <Card key={item.id} movie={item} isLarge={isLargeRow} />
        ))}
      </div>
    </div>
  );
}

export default function NewPopular() {
  return (
    <div className="new-popular-page">
      <SectionRow title="New Releases" category="now_playing" isLargeRow />
      <SectionRow title="Popular Movies" category="popular" />
    </div>
  );
}
