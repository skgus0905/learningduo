import france from '../assets/flags/france.svg';
import spain from '../assets/flags/spain.svg';
import boy from '../assets/illustrations/boy.svg';
import professor from '../assets/illustrations/professor.png';
import cat from '../assets/illustrations/cat.svg';
import duo from '../assets/illustrations/duo.svg';

/* ───────── 국기 (피그마에 있는 건 파일, 나머지는 같은 크기로 간단히 그렸어요) ───────── */
const uri = (body: string) =>
  `data:image/svg+xml;utf8,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 46 38">${body}</svg>`)}`;
const FLAG = {
  de: uri('<rect width="46" height="13" fill="#3c3c3c"/><rect y="12.7" width="46" height="12.7" fill="#ff4b4b"/><rect y="25.3" width="46" height="12.7" fill="#ffc800"/>'),
  it: uri('<rect width="16" height="38" fill="#58cc02"/><rect x="15.3" width="15.4" height="38" fill="#fff"/><rect x="30" width="16" height="38" fill="#ff4b4b"/>'),
  us: uri('<rect width="46" height="38" fill="#fff"/>' + [0, 2, 4, 6, 8, 10, 12].map((i) => `<rect y="${i * 2.92}" width="46" height="2.92" fill="#ff4b4b"/>`).join('') + '<rect width="22" height="20.4" fill="#1cb0f6"/>'),
  jp: uri('<rect width="46" height="38" fill="#f0f0f0"/><circle cx="23" cy="19" r="9" fill="#ff4b4b"/>'),
  cn: uri('<rect width="46" height="38" fill="#ff4b4b"/><path d="M11 6l2.200 6.600H20l-5.500 4 2.100 6.600L11 19.200l-5.600 4 2.100-6.600L2 12.600h6.800z" fill="#ffc800"/>'),
  kr: uri('<rect width="46" height="38" fill="#fff"/><path d="M13 19a10 10 0 0 1 20 0z" fill="#ff4b4b"/><path d="M13 19a10 10 0 0 0 20 0z" fill="#1cb0f6"/>'),
};

/* ───────── 캐릭터 ───────── */
export type CharKey = 'boy' | 'man' | 'cat' | 'duo';
export const CHARACTERS: Record<CharKey, { src: string; label: string }> = {
  boy: { src: boy, label: '활발한 친구' },
  man: { src: professor, label: '교수님' },
  cat: { src: cat, label: '느긋한 고양이' },
  duo: { src: duo, label: '듀오' },
};

/* ───────── 언어 ───────── */
export type LangKey = 'fr' | 'es' | 'de' | 'it' | 'en' | 'ja' | 'zh';

export interface LangPack {
  ko: string;
  flag: string;
  /** 그 언어를 쓰는 학습 파트너 후보 이름 4명 + 나라 */
  names: string[];
  country: string;
  /** 대화/학습에 쓰는 표현 (원어 + 한국어 뜻) */
  askMovie: { t: string; ko: string };
  greet: { t: string; ko: string };
  /** 문장 만들기 문제: 단어 순서대로 */
  sentence: { tokens: string[]; ko: string };
  /** 상대 답장 */
  reply: {
    hello: { t: string; ko: string };
    movie: { t: string; ko: string };
    other: { t: string; ko: string };
    movieTitle: string;
  };
}

export const LANGS: Record<LangKey, LangPack> = {
  fr: {
    ko: '프랑스어', flag: france, names: ['Camille', 'Louis', 'Léa', 'Hugo'], country: '프랑스',
    askMovie: { t: 'Quel est ton film préféré ?', ko: '가장 좋아하는 영화가 뭐예요?' },
    greet: { t: 'Salut ! Ça va ?', ko: '안녕! 잘 지내?' },
    sentence: { tokens: ['Mon', 'film', 'préféré', 'est', 'Parasite'], ko: '제가 가장 좋아하는 영화는 기생충이에요.' },
    reply: {
      hello: { t: 'Salut ! Ça va bien, merci 😊', ko: '안녕! 잘 지내, 고마워 😊' },
      movie: { t: 'Mon film préféré, c’est « Amélie » ! Et toi ?', ko: '내가 제일 좋아하는 영화는 「아멜리에」야! 너는?' },
      other: { t: 'Ah oui ? Raconte-moi plus !', ko: '아 그래? 더 얘기해 줘!' },
      movieTitle: 'Amélie',
    },
  },
  es: {
    ko: '스페인어', flag: spain, names: ['Mateo', 'Lucía', 'Pablo', 'Sofía'], country: '스페인',
    askMovie: { t: '¿Cuál es tu película favorita?', ko: '가장 좋아하는 영화가 뭐예요?' },
    greet: { t: '¡Hola! ¿Qué tal?', ko: '안녕! 잘 지내?' },
    sentence: { tokens: ['Mi', 'película', 'favorita', 'es', 'Parásitos'], ko: '제가 가장 좋아하는 영화는 기생충이에요.' },
    reply: {
      hello: { t: '¡Hola! Todo bien, gracias 😊', ko: '안녕! 잘 지내, 고마워 😊' },
      movie: { t: 'Mi película favorita es «El laberinto del fauno». ¿Y la tuya?', ko: '내가 제일 좋아하는 영화는 「판의 미로」야. 너는?' },
      other: { t: '¿En serio? ¡Cuéntame más!', ko: '정말? 더 얘기해 줘!' },
      movieTitle: 'El laberinto del fauno',
    },
  },
  de: {
    ko: '독일어', flag: FLAG.de, names: ['Lena', 'Jonas', 'Mia', 'Felix'], country: '독일',
    askMovie: { t: 'Was ist dein Lieblingsfilm?', ko: '가장 좋아하는 영화가 뭐예요?' },
    greet: { t: 'Hallo! Wie geht’s?', ko: '안녕! 잘 지내?' },
    sentence: { tokens: ['Mein', 'Lieblingsfilm', 'ist', 'Parasite'], ko: '제가 가장 좋아하는 영화는 기생충이에요.' },
    reply: {
      hello: { t: 'Hallo! Mir geht’s gut, danke 😊', ko: '안녕! 잘 지내, 고마워 😊' },
      movie: { t: 'Mein Lieblingsfilm ist „Das Leben der Anderen“. Und deiner?', ko: '내가 제일 좋아하는 영화는 「타인의 삶」이야. 너는?' },
      other: { t: 'Echt? Erzähl mir mehr!', ko: '정말? 더 얘기해 줘!' },
      movieTitle: 'Das Leben der Anderen',
    },
  },
  it: {
    ko: '이탈리아어', flag: FLAG.it, names: ['Marco', 'Giulia', 'Luca', 'Sara'], country: '이탈리아',
    askMovie: { t: 'Qual è il tuo film preferito?', ko: '가장 좋아하는 영화가 뭐예요?' },
    greet: { t: 'Ciao! Come va?', ko: '안녕! 잘 지내?' },
    sentence: { tokens: ['Il', 'mio', 'film', 'preferito', 'è', 'Parasite'], ko: '제가 가장 좋아하는 영화는 기생충이에요.' },
    reply: {
      hello: { t: 'Ciao! Tutto bene, grazie 😊', ko: '안녕! 잘 지내, 고마워 😊' },
      movie: { t: 'Il mio film preferito è «La vita è bella». E il tuo?', ko: '내가 제일 좋아하는 영화는 「인생은 아름다워」야. 너는?' },
      other: { t: 'Davvero? Raccontami di più!', ko: '정말? 더 얘기해 줘!' },
      movieTitle: 'La vita è bella',
    },
  },
  en: {
    ko: '영어', flag: FLAG.us, names: ['Emma', 'Jack', 'Olivia', 'Noah'], country: '미국',
    askMovie: { t: 'What’s your favorite movie?', ko: '가장 좋아하는 영화가 뭐예요?' },
    greet: { t: 'Hey! How’s it going?', ko: '안녕! 잘 지내?' },
    sentence: { tokens: ['My', 'favorite', 'movie', 'is', 'Parasite'], ko: '제가 가장 좋아하는 영화는 기생충이에요.' },
    reply: {
      hello: { t: 'Hey! Doing great, thanks 😊', ko: '안녕! 잘 지내, 고마워 😊' },
      movie: { t: 'My favorite is “Forrest Gump”! What about you?', ko: '내가 제일 좋아하는 건 「포레스트 검프」야! 너는?' },
      other: { t: 'Oh really? Tell me more!', ko: '아 정말? 더 얘기해 줘!' },
      movieTitle: 'Forrest Gump',
    },
  },
  ja: {
    ko: '일본어', flag: FLAG.jp, names: ['Yuki', 'Haruto', 'Mio', 'Sota'], country: '일본',
    askMovie: { t: '好きな映画は何ですか？', ko: '가장 좋아하는 영화가 뭐예요?' },
    greet: { t: 'こんにちは！元気？', ko: '안녕! 잘 지내?' },
    sentence: { tokens: ['私の', '好きな', '映画は', 'パラサイト', 'です'], ko: '제가 가장 좋아하는 영화는 기생충이에요.' },
    reply: {
      hello: { t: 'こんにちは！元気だよ😊', ko: '안녕! 잘 지내😊' },
      movie: { t: '私の好きな映画は「千と千尋の神隠し」だよ！あなたは？', ko: '내가 제일 좋아하는 영화는 「센과 치히로의 행방불명」이야! 너는?' },
      other: { t: 'そうなの？もっと教えて！', ko: '그렇구나? 더 얘기해 줘!' },
      movieTitle: '千と千尋の神隠し',
    },
  },
  zh: {
    ko: '중국어', flag: FLAG.cn, names: ['Wei', 'Xiaoyu', 'Lin', 'Chen'], country: '중국',
    askMovie: { t: '你最喜欢的电影是什么？', ko: '가장 좋아하는 영화가 뭐예요?' },
    greet: { t: '你好！你好吗？', ko: '안녕! 잘 지내?' },
    sentence: { tokens: ['我', '最', '喜欢', '的', '电影', '是', '寄生虫'], ko: '제가 가장 좋아하는 영화는 기생충이에요.' },
    reply: {
      hello: { t: '你好！我很好，谢谢😊', ko: '안녕! 잘 지내, 고마워😊' },
      movie: { t: '我最喜欢的电影是《霸王别姬》！你呢？', ko: '내가 제일 좋아하는 영화는 「패왕별희」야! 너는?' },
      other: { t: '是吗？多说一点吧！', ko: '그래? 더 얘기해 줘!' },
      movieTitle: '霸王别姬',
    },
  },
};
export const LANG_ORDER: LangKey[] = ['es', 'fr', 'de', 'it', 'en', 'ja', 'zh'];
export const KOREAN_FLAG = FLAG.kr;

/* ───────── 수준 · 목표 ───────── */
export type LevelKey = 'A1' | 'A2' | 'B1' | 'B2' | 'C1';
export const LEVELS: { key: LevelKey; title: string; desc: string }[] = [
  { key: 'A1', title: '입문 · A1', desc: '인사와 자기소개 정도' },
  { key: 'A2', title: '초급 · A2', desc: '간단한 일상 대화' },
  { key: 'B1', title: '중급 · B1', desc: '관심사 이야기를 이어가기' },
  { key: 'B2', title: '중상급 · B2', desc: '의견을 자연스럽게 말하기' },
  { key: 'C1', title: '고급 · C1', desc: '업무·토론도 막힘 없이' },
];
export const levelTitle = (k: LevelKey) => LEVELS.find((l) => l.key === k)!.title;

export type GoalKey = 'movie' | 'business' | 'travel' | 'daily';
export const GOALS: { key: GoalKey; emoji: string; title: string; desc: string }[] = [
  { key: 'movie', emoji: '🎬', title: '영화·문화 취향 나누기', desc: '좋아하는 작품 이야기로 친해지기' },
  { key: 'business', emoji: '💼', title: '비즈니스 대화', desc: '미팅·이메일에 쓰는 표현 익히기' },
  { key: 'travel', emoji: '✈️', title: '여행·현지 생활', desc: '주문, 길 묻기, 약속 잡기' },
  { key: 'daily', emoji: '☕', title: '일상 수다', desc: '하루 이야기를 편하게 나누기' },
];

export const INTERESTS = [
  '🎬 영화', '☕ 카페', '✈️ 여행', '🎧 음악', '✍️ 글쓰기', '📷 사진', '🍳 요리',
  '🏃 러닝', '🎮 게임', '📚 독서', '🖼️ 전시', '💼 비즈니스', '👗 패션', '🐶 반려동물',
];
export const TONES = ['친근하고 장난스러워요', '차분하고 정중해요', '이모지를 많이 써요', '짧고 간결하게 말해요'];

/* ───────── 나 ───────── */
export interface Me {
  name: string;
  handle: string;
  learn: LangKey;
  level: LevelKey;
  target: LevelKey;
  character: CharKey;
  photo?: string;
  interests: string[];
  tone: string;
  goal: GoalKey;
  bio: string;
}
export const DEFAULT_ME: Me = {
  name: '교수님',
  handle: '@professor_duo',
  learn: 'fr',
  level: 'A1',
  target: 'B1',
  character: 'man',
  interests: ['🎬 영화', '☕ 카페', '✍️ 글쓰기', '✈️ 여행'],
  tone: TONES[0],
  goal: 'movie',
  bio: '영화 보고 나서 한참 얘기하는 걸 좋아하는 사람이에요. 카페에서 글 쓰다가 새 표현을 하나씩 모으는 중!',
};

export const bioOptions = (m: Pick<Me, 'interests' | 'tone' | 'goal'>) => {
  const [a = '영화', b = '카페'] = m.interests.map((i) => i.replace(/^\S+\s/, ''));
  return [
    `${a}과 ${b}를 좋아하는 사람이에요. 상대의 취향을 물어보며 천천히 친해지고 싶어요.`,
    `${a} 얘기라면 밤새울 수 있어요! ${m.tone.replace(/요$/, '')}는 편이니 편하게 말 걸어 주세요.`,
    `하루 15분, ${a}·${b} 이야기로 같이 성장할 듀오를 찾고 있어요.`,
  ];
};

/* ───────── 매칭 후보 ───────── */
export interface MatchProfile {
  id: string;
  name: string;
  age: number;
  nationality: string;
  nativeLanguage: LangKey;
  character: CharKey;
  streakDays: number;
  /** 이 사람이 배우는 언어 = 우리말 */
  levelKo: LevelKey;
  interests: string[];
  goal: GoalKey;
  goalText: string;
  aiIntro: string;
  movie: string;
}

const ARCHETYPES: Omit<MatchProfile, 'id' | 'name' | 'nationality' | 'nativeLanguage' | 'movie'>[] = [
  {
    age: 24, character: 'boy', streakDays: 21, levelKo: 'A2', interests: ['🎬 영화', '☕ 카페', '📷 사진', '✍️ 글쓰기'], goal: 'movie',
    goalText: '한국 영화 이야기를 한국어로 편하게 나누기',
    aiIntro: '한국 영화에 빠져서 한국어를 배우기 시작했어요. 주말마다 카페에서 영화 노트를 쓰고, 좋아하는 장면을 얘기하는 걸 좋아해요.',
  },
  {
    age: 29, character: 'man', streakDays: 63, levelKo: 'B1', interests: ['💼 비즈니스', '✈️ 여행', '🏃 러닝', '📚 독서'], goal: 'business',
    goalText: '서울 출장에서 쓸 비즈니스 한국어 익히기',
    aiIntro: '서울 지사와 일하게 돼서 한국어를 공부 중이에요. 아침 러닝 후 15분씩 공부하고, 진지하지만 유머를 좋아하는 편이에요.',
  },
  {
    age: 22, character: 'cat', streakDays: 8, levelKo: 'A1', interests: ['🎧 음악', '🖼️ 전시', '☕ 카페', '🎬 영화'], goal: 'daily',
    goalText: '케이팝 가사를 이해하고 팬 친구 사귀기',
    aiIntro: '케이팝 가사가 궁금해서 시작했어요. 그림을 그리며 새 단어를 모으고, 느긋하게 같이 배울 친구를 찾고 있어요.',
  },
  {
    age: 26, character: 'duo', streakDays: 112, levelKo: 'B2', interests: ['🎮 게임', '🍳 요리', '✈️ 여행', '🐶 반려동물'], goal: 'travel',
    goalText: '내년 서울 여행에서 현지인처럼 대화하기',
    aiIntro: '한 번도 스트릭을 놓친 적 없는 열정러예요. 요리 영상으로 한국어를 배웠고, 매주 모의 대화를 같이 해 줄 파트너를 찾아요.',
  },
];

export const levelIndex = (k: LevelKey) => LEVELS.findIndex((l) => l.key === k);

export interface ScoredProfile extends MatchProfile {
  score: number;
  sharedInterests: string[];
  goalMatch: boolean;
  levelFit: boolean;
}

/** 목표 · 관심사 · 수준을 보고 점수를 매겨 높은 순으로 추천해요 (데모용 단순 계산) */
export function recommend(me: Me): ScoredProfile[] {
  const lp = LANGS[me.learn];
  const keys = Object.keys(CHARACTERS) as CharKey[];
  // 내 캐릭터와 똑같은 그림이 나오지 않게 비켜줘요
  const differ = (c: CharKey) => (c === me.character ? keys[(keys.indexOf(c) + 1) % keys.length] : c);
  return ARCHETYPES.map((a, i): ScoredProfile => {
    const shared = a.interests.filter((x) => me.interests.includes(x));
    const goalMatch = a.goal === me.goal;
    const levelFit = Math.abs(levelIndex(a.levelKo) - levelIndex(me.level)) <= 1;
    const score = Math.min(98, 52 + shared.length * 11 + (goalMatch ? 14 : 0) + (levelFit ? 8 : 0) - i);
    return {
      ...a,
      character: differ(a.character),
      id: `${me.learn}-${i}`,
      name: lp.names[i],
      nationality: lp.country,
      nativeLanguage: me.learn,
      movie: lp.reply.movieTitle,
      score,
      sharedInterests: shared,
      goalMatch,
      levelFit,
    };
  }).sort((x, y) => y.score - x.score);
}

const VOICE: Record<LangKey, string> = { fr: 'fr-FR', es: 'es-ES', de: 'de-DE', it: 'it-IT', en: 'en-US', ja: 'ja-JP', zh: 'zh-CN' };
/** 브라우저에 읽어주는 기능이 있으면 소리 내어 읽어줘요 (없으면 조용히 넘어가요) */
export function speak(text: string, lang: LangKey) {
  try {
    const u = new SpeechSynthesisUtterance(text);
    u.lang = VOICE[lang];
    u.rate = 0.9;
    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(u);
  } catch { /* 소리를 못 내는 환경 */ }
}

/** 이름 뒤에 붙는 조사 (받침 있으면 앞, 없으면 뒤) — josa('나현', '은/는') → '나현은' */
export function josa(word: string, pair: '은/는' | '이/가' | '을/를' | '과/와') {
  const [withBatchim, without] = pair.split('/');
  const code = word.trim().charCodeAt(word.trim().length - 1);
  const has = code >= 0xac00 && code <= 0xd7a3 && (code - 0xac00) % 28 > 0;
  return word + (has ? withBatchim : without);
}
