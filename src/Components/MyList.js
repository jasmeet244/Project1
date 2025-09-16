import React, { useEffect, useState } from "react";
import { getImagePath } from "../api/tmdb"; // or just use the base URL
import "./MyList.css";

export default function MyList() {
  const [myList, setMyList] = useState([]);

  useEffect(() => {
    const list = JSON.parse(localStorage.getItem("myList")) || [];
    setMyList(list);
  }, []);

  return (
    <div className="my-list-page">
      <h1>My List</h1>
      {myList.length === 0 ? (
        <p>Your list is empty. Add some movies or TV shows!</p>
      ) : (
        <div className="my-list-posters">
          {myList.map((item) => (
            <div key={item.id} className="row-poster-container">
              <img
                className="row-poster row-large"
                src={getImagePath(item.poster_path)}
                alt={item.title || item.name}
              />
              <div className="row-overlay">
                <strong>{item.title || item.name}</strong>
                {item.release_date && <span> ({item.release_date.slice(0, 4)})</span>}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
