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

export const reviews: Review[] = [
  {
    context: "박진감 넘쳤어요",
    rate: 4.6,
    author: "카리나",
    date: "26-07-23",
    gender: "여",
  },
  {
    context: "캐릭터 묘사가 평면적이다 못해 납작해요",
    rate: 2.7,
    author: "류승범",
    date: "26-08-12",
    gender: "남",
  },
  {
    context: "연기가 빛이 났어요",
    rate: 4.7,
    author: "고현정",
    date: "26-10-01",
    gender: "여",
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
    poster: "/source/murder.png",
    plot: "유명한 명탐정 에르큘 푸아로는 예루살렘에서 사건을 해결하고 돌아가는 길에 이스탄불에서 또 다른 의뢰를 받아 오리엔탈 특급 열차에 탑승하게 된다. 그런데 런던으로 향하던 열차가 갑작스러운 폭설로 인해 정차를 하는 사이, 객실에서 라쳇이라는 남자가 칼에 찔려 사망하는 살인 사건이 발생하게 되고, 푸아로는 13명의 용의자들에 대한 단서들을 하나씩 추적하며 살인 사건의 범인을 찾기 시작한다.",
    castmember: castings,
    review: reviews,
  },
  {
    id: 2,
    title: "기생충",
    genre: "드라마",
    rating: "15세",
    status: "상영중",
    runtime: 125,
    poster: "/source/parasite.png",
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
    runtime: 95,
    poster: "/source/glassonion.png",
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
    poster: "/source/knivesOut.png",
    plot: "누가 죽였을까",
    castmember: [],
    review: [],
  },
];
