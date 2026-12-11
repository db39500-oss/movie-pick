import { movies } from "../data/movies";
import { avg_rate } from "../utils/movie";

export default function ReviewList() {
  const mainMovie = movies[0];
  const average = avg_rate(mainMovie.review);

  return (
    <section id="reviews" className="mt-12">
      <h2 className="text-2xl font-bold text-white mb-5">관람객 리뷰</h2>
      <div className="mb-5">
        <p className="text-sm text-slate-400">
          관람객 평점 : {average.toFixed(1)} / 5
        </p>
      </div>

      <div className="grid grid-cols-1 w-full gap-4 md:grid-cols-3">
        {/* 리뷰 카드 1 */}
        <div className="rounded-xl border border-slate-700 bg-slate-800 p-5">
          <div className="flex justify-between text-sm text-slate-400">
            <span>{mainMovie.review[0].author}</span>
            <span>{mainMovie.review[0].date}</span>
          </div>

          <p className="mt-3 text-white">{mainMovie.review[0].context}</p>

          <p className="mt-2 text-amber-400">
            ✨ {mainMovie.review[0].rate} / 5
          </p>
        </div>

        {/* 리뷰 카드 2 */}
        <div className="rounded-xl border border-slate-700 bg-slate-800 p-5">
          <div className="flex justify-between text-sm text-slate-400">
            <span>{mainMovie.review[1].author}</span>
            <span>{mainMovie.review[1].date}</span>
          </div>

          <p className="mt-3 text-white">{mainMovie.review[1].context}</p>

          <p className="mt-2 text-amber-400">
            ✨ {mainMovie.review[1].rate} / 5
          </p>
        </div>

        {/* 리뷰 카드 3 */}
        <div className="rounded-xl border border-slate-700 bg-slate-800 p-5">
          <div className="flex justify-between text-sm text-slate-400">
            <span>{mainMovie.review[2].author}</span>
            <span>{mainMovie.review[2].date}</span>
          </div>

          <p className="mt-3 text-white">{mainMovie.review[2].context}</p>

          <p className="mt-2 text-amber-400">
            ✨ {mainMovie.review[2].rate} / 5
          </p>
        </div>
      </div>
    </section>
  );
}
