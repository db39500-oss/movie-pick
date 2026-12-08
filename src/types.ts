export type Genre = "드라마" | "범죄" | "추리" | "미스터리" | "스릴러";

export type AgeRating = "12세" | "15세" | "청소년 관람불가" | "전체 이용가";

export type ShowStatus = "상영중" | "종영";

export type Movie = {
  id: number;
  moviename: string;
  genre: Genre;
  rating: AgeRating;
  status: ShowStatus;
  runtime: number;
  poster: ImageBitmap;
  plot: string;
  castmember: string;
  riview: string;
};

export type CastMember = {
  name: string;
  gender: string;
  role: string;
  birth: Date;
};

export type Review = {
  context: string;
  rate: number;
  author: string;
  date: Date;
  gender: string;
};
