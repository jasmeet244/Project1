import React, { useEffect, useState } from "react"
import { fetchTrending, getImagePath } from "../api/tmdb"
import "./Banner.css"


function Banner () {
  const [movie, setMovie] = useState(null)

  useEffect(() => {
    async function loadBanner() {
      const data = await fetchTrending("movie", "week")
      if (data.results?.length) {
        const randomMovie = 
        data.results[Math.floor(Math.random() * data.results.length)]
        setMovie(randomMovie)
      }
    }
    loadBanner()
  }, [])

  if (!movie) return <div className="banner"> Loading...</div>

  const backdrop = getImagePath(movie.backdrop_path || movie.poster_path, "original")

  return (
    <header
  className="banner"
  style={{
    backgroundImage: `url(${backdrop})`,
  }}
>
  <div className="banner__contents">
    <h1 className="banner__title">{movie.title || movie.name}</h1>
    <p className="banner__description">{movie.overview}</p>
    <div className="banner__buttons">
      <button className="banner__button">Play</button>
      <button className="banner__button">More Info</button>
    </div>
  </div>
</header>

  )

}

export default Banner 