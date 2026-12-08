import type { Movie } from "../types";
import type { CastMember } from "../types";
import type { Review } from "../types";

export const castings: CastMember[] = [
  {
    name: "케네스 브래너",
    gender: "남",
    role: "주연",
    birth: "60년 12월 10일",
  },
  {
    name: "페넬로페 크루즈",
    gender: "여",
    role: "주연",
    birth: "74년 04월 28일",
  },
  {
    name: "윌렘 대포",
    gender: "남",
    role: "주연",
    birth: "55년 07월 22일",
  },
];

export const movies: Movie[] = [
  {
    id: 1,
    title: "오리엔트 특급살인",
    genre: "범죄",
    rating: "12세",
    status: "상영중",
    runtime: 114,
    poster: "",
    plot: "멈춘 기차안에서 일어나는 미스터리 범죄 이야기",
    castmember: castings,
    review: [],
  },
  {
    id: 2,
    title: "기생충",
    genre: "드라마",
    rating: "15세",
    status: "상영중",
    runtime: 114,
    poster: "",
    plot: "남 집 살이",
    castmember: [],
    review: [],
  },
  {
    id: 3,
    title: "어니언 글래스",
    genre: "미스터리",
    rating: "12세",
    status: "상영중",
    runtime: 114,
    poster: "",
    plot: "섬 안에서 일어난 사건들",
    castmember: [],
    review: [],
  },
  {
    id: 4,
    title: "나이브스 아웃",
    genre: "미스터리",
    rating: "15세",
    status: "종영",
    runtime: 114,
    poster: "",
    plot: "누가 죽였을까",
    castmember: [],
    review: [],
  },
];
