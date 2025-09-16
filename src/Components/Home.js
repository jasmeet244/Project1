// Home.js
import React, { useEffect, useState } from "react";
import Banner from "./Banner";
import CardManagement from "./CardManagement";
import {
  fetchTrending,
  fetchMoviesByCategory,
} from "../api/tmdb";

function Home() {
  const [trending, setTrending] = useState([]);
  const [topRated, setTopRated] = useState([]);
  const [actionMovies, setActionMovies] = useState([]);
  const [comedyMovies, setComedyMovies] = useState([]);
  const [horrorMovies, setHorrorMovies] = useState([]);
  

  useEffect(() => {
    async function loadData() {
      // Trending
      const trendingData = await fetchTrending("movie", "week");
      setTrending(trendingData.results || []);

      // Top Rated
      const topRatedData = await fetchMoviesByCategory("top_rated");
      setTopRated(topRatedData.results || []);

      // Action (for now using popular — ideally switch to genre API)
      const actionData = await fetchMoviesByCategory("popular", 1);
      setActionMovies(actionData.results || []);

      // Comedy (upcoming as placeholder)
      const comedyData = await fetchMoviesByCategory("upcoming", 1);
      setComedyMovies(comedyData.results || []);

      // Horror (now_playing as placeholder)
      const horrorData = await fetchMoviesByCategory("now_playing", 1);
      setHorrorMovies(horrorData.results || []);

      
    }
    loadData();
  }, []);

  return (
    <div style={{ backgroundColor: "#141414" }}>
      <Banner />

      <CardManagement title="Trending Now" movies={trending} rowType="trending" />
      <CardManagement title="Top Rated" movies={topRated} rowType="top" />
      <CardManagement title="Action Movies" movies={actionMovies} rowType="action" />
      <CardManagement title="Comedy Movies" movies={comedyMovies} rowType="comedy" />
      <CardManagement title="Horror Movies" movies={horrorMovies} rowType="horror" />
      
    </div>
  );
}

export default Home;
