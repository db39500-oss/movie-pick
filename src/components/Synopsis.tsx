import { movies } from "../data/movies";

export default function Synopsis() {
  const mainMovie = movies[0];

  return (
    <section id="synopsis" className="mt-12">
      {/* 제목 */}
      <div className="mb-5 flex items-center gap-3">
        <span className="h-6 w-1 rounded-full bg-indigo-500"></span>
        <h2 className="text-2xl font-bold text-white">줄거리</h2>
        <span className="text-xs font-medium tracking-widest text-slate-500">
          SYNOPSIS
        </span>
      </div>

      {/* 줄거리 카드 */}
      <div className="rounded-2xl border border-slate-700 bg-slate-800/70 p-6 shadow-lg md:p-8">
        <p className="text-base leading-8 text-slate-300 md:text-lg">
          {mainMovie.plot}
        </p>
      </div>
    </section>
  );
}
