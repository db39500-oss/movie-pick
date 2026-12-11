// 1. 영화 데이터 가져오기
import { movies } from "../data/movies";

// 2. 영화 재생시간 함수 가져오기
import { runningtime } from "../utils/movie";

export default function RecommendedMovies() {
  // 3. 추천 영화 3편 가져오기
  const recommended = movies.slice(1);

  return (
    <section className="mt-12">
      <h2 className="mb-5 text-2xl font-bold text-white">추천 영화</h2>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
        {/* 추천 영화 1 */}
        <div className="rounded-xl border border-slate-700 bg-slate-800 p-5">
          {/* 4. 영화 포스터 */}
          <img
            src={recommended[0].poster}
            alt={recommended[0].title}
            className="mb-4 h-64 w-full rounded-lg object-cover"
          />

          {/* 5. 영화 제목 */}
          <h3 className="text-lg font-bold text-white">
            {recommended[0].title}
          </h3>

          {/* 6. 장르와 재생시간 */}
          <p className="mt-2 text-sm text-slate-400">
            {recommended[0].genre} · {runningtime(recommended[0])}
          </p>
        </div>

        {/* 추천 영화 2 */}
        <div className="rounded-xl border border-slate-700 bg-slate-800 p-5">
          <img
            src={recommended[1].poster}
            alt={recommended[1].title}
            className="mb-4 h-64 w-full rounded-lg object-cover"
          />

          <h3 className="text-lg font-bold text-white">
            {recommended[1].title}
          </h3>

          <p className="mt-2 text-sm text-slate-400">
            {recommended[1].genre} · {runningtime(recommended[1])}
          </p>
        </div>

        {/* 추천 영화 3 */}
        <div className="rounded-xl border border-slate-700 bg-slate-800 p-5">
          <img
            src={recommended[2].poster}
            alt={recommended[2].title}
            className="mb-4 h-64 w-full rounded-lg object-cover"
          />

          <h3 className="text-lg font-bold text-white">
            {recommended[2].title}
          </h3>

          <p className="mt-2 text-sm text-slate-400">
            {recommended[2].genre} · {runningtime(recommended[2])}
          </p>
        </div>
      </div>
    </section>
  );
}
