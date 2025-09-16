import React from "react";
import "./Card.css";

function Card({ movie, isLarge }) {
  const handleAddToList = () => {
    const myList = JSON.parse(localStorage.getItem("myList")) || [];
    if (!myList.find((m) => m.id === movie.id)) {
      myList.push(movie);
      localStorage.setItem("myList", JSON.stringify(myList));
      alert(`${movie.title || movie.name} added to My List!`);
    } else {
      alert(`${movie.title || movie.name} is already in My List.`);
    }
  };

  return (
    <div className={`row-poster-container ${isLarge ? "card-large" : "card-normal"}`}>
      <img
        src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
        alt={movie.title || movie.name}
        className="row-poster"
      />
      <div className="row-overlay">
        <strong>{movie.title || movie.name}</strong>
        {movie.release_date && <span> ({movie.release_date.slice(0, 4)})</span>}
      </div>
      <button className="add-to-list-btn" onClick={handleAddToList}>
        My List
      </button>
    </div>
  );
}

export default Card;
