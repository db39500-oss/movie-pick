export type Genre = "드라마" | "범죄" | "추리" | "미스터리" | "스릴러";

export type AgeRating = "12세" | "15세" | "청소년 관람불가" | "전체 이용가";

export type ShowStatus = "상영중" | "종영";

export type LoadStatus = "loading" | "success" | "error";

export type ViewMode = "list" | "detail";

export type ReviewInput = {
  nickname: string;
  userRate: number;
  userContext: string;
};

export type Movie = {
  id: number;
  title: string;
  genre: Genre;
  rating: AgeRating;
  status: ShowStatus;
  runtime: number;
  poster: string;
  plot: string;
  castmember: CastMember[];
  review: Review[];
};

export type CastMember = {
  name: string;
  gender: string;
  role: string;
  birth: string;
};

export type Review = {
  context: string;
  rate: number;
  author: string;
  date: string;
  gender: string;
};
