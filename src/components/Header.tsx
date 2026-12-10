export default function Header() {
  return (
    <header>
      <a className="text-amber-200" href="#top">
        MOVIE PICK
      </a>

      <nav>
        <a className="text-white " href="#synopsis">
          소개
        </a>
        <a className="text-white" href="#cast">
          출연진
        </a>
        <a className="text-white" href="#reviews">
          리뷰
        </a>
      </nav>
    </header>
  );
}
