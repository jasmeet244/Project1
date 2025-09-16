import React, { useRef } from "react";
import Card from "./Card";
import "./CardManagement.css";

function CardManagement({ title, movies = [] }) {
  const rowRef = useRef(null);

  const scroll = (direction) => {
    if (rowRef.current) {
      const { scrollLeft, clientWidth } = rowRef.current;
      const scrollAmount =
        direction === "left"
          ? scrollLeft - clientWidth
          : scrollLeft + clientWidth;

      rowRef.current.scrollTo({ left: scrollAmount, behavior: "smooth" });
    }
  };

  // Don’t render empty rows
  if (!movies || movies.length === 0) return null;

  return (
    <div className="card-row">
      <h2 className="row-title">{title}</h2>
      <div className="row-wrapper">
        <button className="scroll-btn left" onClick={() => scroll("left")}>
          &#10094;
        </button>
        <div className="cards-container" ref={rowRef}>
          {movies.map((movie) => (
            <Card key={movie.id || movie._id} movie={movie} />
          ))}
        </div>
        <button className="scroll-btn right" onClick={() => scroll("right")}>
          &#10095;
        </button>
      </div>
    </div>
  );
}

export default CardManagement;
