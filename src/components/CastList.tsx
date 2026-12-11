import { castings } from "../data/movies";

export default function CastList() {
  return (
    <section id="cast" className="grid grid-cols-1 gap-3 sm:grid-cols-3">
      <div className="rounded-xl border border-slate-700 bg-slate-800 p-5">
        <p className="text-lg font-bold text-white">{castings[0].name}</p>
        <p className="mt-1 text-sm text-slate-300">{castings[0].role}</p>
        <p className="mt-3 text-sm text-slate-400">
          생년월일 • {castings[0].birth}
        </p>
      </div>
      <div className="rounded-xl border border-slate-700 bg-slate-800 p-5">
        <p className="text-lg font-bold text-white">{castings[1].name}</p>
        <p className="mt-1 text-sm text-slate-300">{castings[1].role}</p>
        <p className="mt-3 text-sm text-slate-400">
          생년월일 • {castings[1].birth}
        </p>
      </div>
      <div className="rounded-xl border border-slate-700 bg-slate-800 p-5">
        <p className="text-lg font-bold text-white">{castings[2].name}</p>
        <p className="mt-1 text-sm text-slate-300">{castings[2].role}</p>
        <p className="mt-3 text-sm text-slate-400">
          생년월일 • {castings[2].birth}
        </p>
      </div>
    </section>
  );
}
