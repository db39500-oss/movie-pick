import { movies } from "../data/movies";
import { agelimit, runningtime } from "../utils/movie";

// const poster = movies[0]

export default function MovieInfo() {
  const mainMovie = movies[0];

  return (
    <section className="mx-auto mt-10 max-w-5xl px-6">
      <div className="flex items-center gap-10 rounded-2xl bg-slate-800 p-8">
        {/* 왼쪽 포스터 */}
        <img
          src={mainMovie.poster}
          className="w-64 rounded-xl object-cover shadow-lg"
          alt="오리엔트 특급살인 포스터"
        />

        {/* 오른쪽 영화 정보 */}
        <div className="flex-1">
          {/* 연령대 + 상영 상태 */}
          <div className="mb-5 flex items-center gap-2">
            <span
              className={`bg-green-500 rounded-full px-3 py-1 text-sm font-semibold text-white`}
            >
              {agelimit(mainMovie.rating)}
            </span>

            <span
              className={`${
                mainMovie.status === "상영중" ? "bg-amber-500" : "bg-red-900"
              } rounded-full px-3 py-1 text-sm font-semibold text-white`}
            >
              {mainMovie.status}
            </span>
          </div>

          {/* 영화 제목 */}
          <h1 className="mb-3 text-4xl font-bold text-white">
            {mainMovie.title}
          </h1>

          {/* 런타임 */}
          <p className="text-sm text-slate-400">{runningtime(mainMovie)}</p>
        </div>
      </div>
    </section>
  );
}
