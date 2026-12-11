export default function Header() {
  return (
    <header
      className="relative flex h-20 items-center justify-end border-b
    border-slate-700 bg-slate-900 px-8"
    >
      {/* 중앙 보고 */}
      <a
        className="absolute left-1/2 -translate-x-1/2 text-2xl font-extrabold tracking-widest text-amber-200"
        href="#top"
      >
        MOVIE PICK
      </a>

      <nav className="flex items-center gap-8">
        <a
          className="text-sm font-medium text-white transition hover:text-amber-200"
          href="#synopsis"
        >
          소개
        </a>
        <a
          className="text-sm font-medium text-white transition hover:text-amber-200"
          href="#cast"
        >
          출연진
        </a>
        <a
          className="text-sm font-medium text-white transition hover:text-amber-200"
          href="#reviews"
        >
          리뷰
        </a>
      </nav>
    </header>
  );
}
