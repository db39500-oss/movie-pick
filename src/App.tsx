import CastList from "./components/CastList";
import Header from "./components/Header";
import MovieInfo from "./components/MovieInfo";
import Synopsis from "./components/Synopsis";
import ReviewList from "./components/ReviewList";
import Recommend from "./components/RecommendedMovies";

function App() {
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
