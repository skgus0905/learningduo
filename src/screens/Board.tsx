import { useState } from 'react';
import { ProgressBar, StatCard, type NavKey } from '../design-system/components';
import { TabLayout } from './TabLayout';
import { useApp } from './app-state';
import { CHARACTERS, LANGS, speak } from './data';
import streak from '../assets/icons/streak.svg';
import xp from '../assets/icons/xp.svg';
import { EmojiIcon } from './EmojiIcon';

export interface Badge { id: string; emoji: string; title: string; desc: string; earned: boolean; ai?: string }

/** 배지 · 업적 — 학습과 채팅 기록을 ChatGPT가 읽고 기념해 줘요 (데모에서는 상태에 따라 열려요) */
export function useBadges(): Badge[] {
  const { partner, lessonDone, missionDone, messages } = useApp();
  const p = partner?.name ?? '듀오';
  return [
    { id: 'met', emoji: '🤝', title: '첫 듀오', desc: `${p}와 듀오가 됐어요`, earned: !!partner, ai: `서로의 관심사가 겹쳐서 만난 첫 인연, ${p}와의 시작을 기념해요.` },
    { id: 'phrase', emoji: '📝', title: '첫 표현', desc: '레슨에서 새 표현을 배웠어요', earned: lessonDone },
    { id: 'chat', emoji: '💬', title: '첫 대화', desc: '배운 표현으로 말을 걸었어요', earned: messages.some((m) => m.from === 'me') },
    { id: 'movie', emoji: '🎬', title: '영화 취향 발견', desc: `${p}가 좋아하는 영화를 알아냈어요`, earned: missionDone, ai: `“${partner?.movie}” 이야기를 먼저 꺼낸 날이에요. 이 한 문장이 다음 대화의 문을 열었어요.` },
    { id: 'streak3', emoji: '🔥', title: '3일 연속', desc: '둘이 3일 연속 학습', earned: false },
    { id: 'words50', emoji: '🏅', title: '표현 50개', desc: '함께 나눈 표현 50개', earned: false },
  ];
}

export const RELATION = [
  { lv: 1, name: '처음 만난 사이' },
  { lv: 2, name: '인사하는 사이' },
  { lv: 3, name: '취향을 아는 사이' },
  { lv: 4, name: '단짝' },
];

/** 관계 레벨은 함께 한 활동량으로 계산 (데모) */
export function useRelation() {
  const { lessonDone, partnerLessonDone, missionDone, messages } = useApp();
  const points = (lessonDone ? 1 : 0) + (partnerLessonDone ? 1 : 0) + (missionDone ? 2 : 0) + Math.min(2, Math.floor(messages.length / 2));
  const lv = points >= 5 ? 3 : points >= 2 ? 2 : 1;
  return { lv, name: RELATION[lv - 1].name, pct: Math.min(100, Math.round((points / 6) * 100)) };
}

/** 듀오보드 — 러닝듀오와의 관계와 학습 성과를 한눈에 */
export function BoardScreen({ onNavigate }: { onNavigate?: (key: NavKey) => void }) {
  const { me, partner, expressions, messages, missionDone, lessonDone } = useApp();
  const badges = useBadges();
  const rel = useRelation();
  const [open, setOpen] = useState<string | null>(null);
  const L = LANGS[me.learn];
  const shared = [
    ...(lessonDone ? [{ t: L.askMovie.t, ko: L.askMovie.ko, from: '레슨' as const }, { t: L.sentence.tokens.join(' '), ko: L.sentence.ko, from: '레슨' as const }] : []),
    ...expressions.filter((e) => e.from === '채팅'),
  ];
  const minutes = 8 + (lessonDone ? 6 : 0) + messages.length * 2;
  const earned = badges.filter((b) => b.earned);
  const withAi = earned.filter((b) => b.ai);
  const featured = withAi[withAi.length - 1];

  return (
    <TabLayout active="board" onNavigate={onNavigate} className="board">
      <div className="screen__scroll board__scroll">
        <header className="board__head">
          <h1 className="ds-text-h2">듀오보드</h1>
          <p className="ds-text-b6">{partner?.name ?? '듀오'}와 함께한 기록이에요</p>
        </header>

        <section className="board__duo">
          <div className="board__pair">
            <span className="board__avatar"><img src={CHARACTERS[me.character].src} alt="" /></span>
            <span className="board__heart" aria-hidden><EmojiIcon emoji="❤️" size={30} /></span>
            <span className="board__avatar"><img src={partner ? CHARACTERS[partner.character].src : CHARACTERS.duo.src} alt="" /></span>
          </div>
          <div className="board__rel">
            <b className="ds-text-h5">관계 Lv.{rel.lv} · {rel.name}</b>
            <ProgressBar value={rel.pct} />
            <span className="ds-text-b6">함께 활동할수록 관계 레벨이 올라가요</span>
          </div>
        </section>

        <div className="board__stats">
          <StatCard iconSrc={streak} value={`${missionDone ? 2 : 1}일`} label="함께한 스트릭" />
          <StatCard iconSrc={xp} value={`${minutes}분`} label="함께한 시간" />
          <StatCard iconSrc={xp} value={shared.length} label="나눈 표현" />
          <StatCard iconSrc={xp} value={messages.filter((m) => m.from === 'me').length} label="보낸 메시지" />
        </div>

        <section className="board__recap">
          <h2 className="ds-text-h3">Recap</h2>
          <div className="recap">
            <span className="ds-text-b7 recap__tag"><EmojiIcon emoji="✨" size={18} /> ChatGPT가 읽고 정리했어요</span>
            <p className="ds-text-b3">
              {missionDone
                ? `이번 주 ${me.name}는 ${partner?.name}에게 직접 영화 취향을 물어봤고, ‘${partner?.movie}’ 이야기를 끌어냈어요. 다음엔 이유를 묻는 표현에 도전해 봐요.`
                : lessonDone
                  ? '표현을 배웠어요! 채팅에서 써 보면 오늘의 미션이 완료돼요.'
                  : '아직 함께한 기록이 많지 않아요. 첫 레슨을 끝내면 Recap이 채워져요.'}
            </p>
          </div>
          <h3 className="ds-text-h5 board__sub">나눈 표현</h3>
          {shared.length === 0 ? (
            <p className="ds-text-b6 board__empty">레슨과 채팅에서 나눈 표현이 여기에 모여요.</p>
          ) : (
            <ul className="board__phrases">
              {shared.map((e) => (
                <li key={e.t}>
                  <button type="button" onClick={() => speak(e.t, me.learn)}>
                    <EmojiIcon emoji="🔊" size={22} />
                    <span><b className="ds-text-b1">{e.t}</b><span className="ds-text-b6">{e.ko}</span></span>
                    <em className="ds-text-b7">{e.from}</em>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </section>

        <section className="board__badges">
          <h2 className="ds-text-h3">배지 · 업적</h2>
          {featured && (
            <div className="recap recap--badge">
              <span className="ds-text-b7 recap__tag"><EmojiIcon emoji="🏆" size={18} /> 방금 기념된 순간</span>
              <b className="ds-text-h5"><EmojiIcon emoji={featured.emoji} size={26} /> {featured.title}</b>
              <p className="ds-text-b6">{featured.ai}</p>
            </div>
          )}
          <div className="badge-grid">
            {badges.map((b) => (
              <button key={b.id} type="button" className={`badge${b.earned ? '' : ' is-locked'}`} onClick={() => setOpen(open === b.id ? null : b.id)} aria-expanded={open === b.id}>
                <span className="badge__emoji" aria-hidden><EmojiIcon emoji={b.earned ? b.emoji : '🔒'} size={36} /></span>
                <span className="ds-text-b5">{b.title}</span>
                {open === b.id && <span className="badge__desc ds-text-b6">{b.desc}</span>}
              </button>
            ))}
          </div>
        </section>
      </div>
    </TabLayout>
  );
}
