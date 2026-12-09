import { movies } from "../data/movies";

export default function Synopsis() {
  const mainMovie = movies[0];

  return (
    <section id="synopsis" className="mt-12">
      <h2 className="mb-3 text-xl font-bold text-white">줄거리</h2>
      <p className="leading-7 text-slate-300">{mainMovie.plot}</p>
    </section>
  );
}
