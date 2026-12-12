import CastList from "./components/CastList";
import Header from "./components/Header";
import MovieInfo from "./components/MovieInfo";
import Synopsis from "./components/Synopsis";
import ReviewList from "./components/ReviewList";
import Recommend from "./components/RecommendedMovies";
import { useState, useEffect } from "react";
import type { Movie, LoadStatus } from "./types";

function App() {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [status, setStatus] = useState<LoadStatus>("loading");

  async function loadMovies() {
    setStatus("loading");
    try {
      const response = await fetch("/api/movies.json");
      if (!response.ok) {
        throw new Error("오류가 났어요!");
      }
      const data: Movie[] = await response.json();

      setMovies(data);
      setStatus("success");
    } catch {
      setStatus("error");
    }
  }

  useEffect(() => {
    loadMovies();
  }, []);

  if (status === "loading") {
    return <p>영화를 불러오는 중...</p>;
  } else if (status === "error") {
    return (
      <div>
        <p>영화를 불러오지 못했습니다. 다시 시도 할까요?</p>
        <button type="button" onClick={loadMovies} className="bg-blue-400">
          다시 시도
        </button>
      </div>
    );
  }

  return (
    <div className="bg-blue-950">
      <Header />
      <MovieInfo />
      <Synopsis />
      <CastList />
      <ReviewList />
      <Recommend />
    </div>
  );
}

export default App;
