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
    plot: "여름날 낮에 햇살이 비치는 반지하 집 창문 밑에서 기우가 핸드폰을 보며 더 이상 공짜 와이파이 못 쓴다고 낭패 본 듯 얘기하는 장면에서 영화가 시작된다. 원래 기택 가족은 윗집 주민의 ipTIME 와이파이를 몰래 써왔는데, 그 아줌마가 암호를 걸었기 때문이다. 이 때문에 카톡, 문자 다 안 돼서 충숙이 기택을 향해 야, 김기택. 어떻게 생각하셔? 핸드폰도 다 끊기고, 와이파이도 다 끊기고, 응? 계획이 뭐야? 어?라고 짜증을 낸다. 이에 기택이 와이파이를 잡으려면 핸드폰을 높게 들어야 한다고 조언해 주며, 기우가 구석구석 찾아본 끝에 화장실 창문 쪽에서 최근에 문을 연 카페의 와이파이인 '커피나라 2G'를 찾는 데 성공한다. 기우가 와이파이를 찾았다는 걸 듣고 충숙은 피자시대에서 연락을 준다고 했다면서 카톡을 확인해 보라고 하며, 기우는 그렇게 간신히 카톡을 확인하면서 기택 가족은 피자박스 접기 아르바이트를 시작하게 된다.",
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
    plot: "2020년 5월 13일,[61] 대기업 '알파'의 창립자인 억만장자 마일스 브론이 보낸 의문의 나무 상자가 코네티컷 주지사 클레어 디벨라,[62] 알파의 과학자 라이오넬 투생,[63] 스타 모델 버디 제이,[64] 마초 유튜버 듀크 코디[65]에게 전달된다. 이들은 모두 마일스의 오랜 친구들인 붕괴자들 클럽의 멤버였다.",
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
    plot: "매사추세츠 주 외곽의 저택에 거주하는 유명한 추리소설 작가 할런 트롬비는 85번째 생일을 맞아 파티를 주최하여 모든 가족을 집으로 초대한다. (첫째 딸 린다, 사위 리처드, 손자 랜섬, 사망한 둘째 아들 닐의 아내 조니, 손녀 메그, 셋째 아들 월트, 며느리 도나, 손자 제이콥.) 그런데 파티를 즐겁게 보낸 다음 날, 할런이 목에 자상이 나 출혈과다로 사망한 채로 발견되고 가족들은 경황이 없는 채로 장례식을 치른다. 사망 1주일 후인 추도식 날, 갑자기 경찰 2명과 사립 탐정이 들이닥쳐 범죄 사건일 수도 있다며, 차례대로 가족들에게 당일의 행적을 물어본다.",
    castmember: [],
    review: [],
  },
];
