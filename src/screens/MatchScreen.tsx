import { useEffect, useRef, useState } from 'react';
import type { KeyboardEvent, PointerEvent } from 'react';
import { Button, ProgressBar } from '../design-system/components';
import { PhoneFrame, currentScale } from './PhoneFrame';
import { CHARACTERS, GOALS, KOREAN_FLAG, LANGS, levelTitle, type ScoredProfile } from './data';
import arrowBack from '../assets/icons/arrow-back.svg';
import streakIcon from '../assets/icons/streak.svg';
import duo from '../assets/illustrations/duo.webp';

type Dir = 'like' | 'nope';
const SWIPE_DISTANCE = 90; // 이만큼 끌면 넘어간 것으로 처리
const EXIT_MS = 280;
const LEVEL_PROGRESS = { A1: 15, A2: 35, B1: 55, B2: 75, C1: 92 } as const;

const clamp01 = (n: number) => Math.max(0, Math.min(1, n));

function GlobeIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 18 18" aria-hidden>
      <circle cx="9" cy="9" r="7.500" fill="none" stroke="#1cb0f6" strokeWidth="2" />
      <path d="M1.500 9h15M9 1.500c2.500 2.200 2.500 12.800 0 15M9 1.500c-2.500 2.200-2.500 12.800 0 15" stroke="#1cb0f6" strokeWidth="1.600" fill="none" />
    </svg>
  );
}
function GoalIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden>
      <circle cx="12" cy="12" r="9.500" fill="#fff" stroke="#ff4b4b" strokeWidth="2.500" />
      <circle cx="12" cy="12" r="5" fill="#fff" stroke="#ff4b4b" strokeWidth="2.500" />
      <circle cx="12" cy="12" r="1.800" fill="#ff4b4b" />
    </svg>
  );
}
function SparkleIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden>
      <path d="M12 2l2.400 7.100L22 12l-7.600 2.900L12 22l-2.400-7.100L2 12l7.600-2.900z" fill="#ce82ff" />
    </svg>
  );
}
function FilterIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden>
      <path d="M4 7h10M18 7h2M4 17h2M10 17h10" stroke="#1cb0f6" strokeWidth="2.500" strokeLinecap="round" />
      <circle cx="16" cy="7" r="2.500" fill="none" stroke="#1cb0f6" strokeWidth="2.500" />
      <circle cx="8" cy="17" r="2.500" fill="none" stroke="#1cb0f6" strokeWidth="2.500" />
    </svg>
  );
}
function CrossIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 26 26" aria-hidden>
      <path d="M5 5l16 16M21 5 5 21" stroke="#ff4b4b" strokeWidth="4" strokeLinecap="round" />
    </svg>
  );
}
function HeartIcon() {
  return (
    <svg width="32" height="30" viewBox="0 0 32 30" aria-hidden>
      <path d="M16 28C7 21 2 16 2 10.200 2 5.800 5.300 2.500 9.500 2.500c2.600 0 4.900 1.300 6.500 3.700 1.600-2.400 3.900-3.700 6.500-3.700C26.700 2.500 30 5.800 30 10.200 30 16 25 21 16 28z" fill="#fff" />
    </svg>
  );
}

/** 카드 한 장 (맨 위 카드는 드래그, 뒤 카드는 살짝 보이기만) */
function ProfileCard({ p }: { p: ScoredProfile }) {
  return (
    <>
      <div className="match-card__hero">
        <span className="match-chip match-chip--score">
          <SparkleIcon />
          <span className="ds-text-h8">{p.score}% 일치</span>
        </span>
        <span className="match-chip match-chip--streak">
          <img src={streakIcon} width={14} height={16} alt="" />
          <span className="ds-text-h8">{p.streakDays}</span>
        </span>
        <img className="match-card__character" src={CHARACTERS[p.character].src} alt={`${p.name}의 캐릭터`} draggable={false} />
      </div>
      <div className="match-card__info">
        <div className="match-card__name">
          <h2>{p.name}</h2>
          <span>{p.age}</span>
        </div>
        <p className="match-card__meta">
          <GlobeIcon /> {p.nationality} · 모국어 {LANGS[p.nativeLanguage].ko}
        </p>
        <div className="match-learning">
          <img src={KOREAN_FLAG} width={36} height={30} alt="" draggable={false} />
          <div className="match-learning__body">
            <div className="match-learning__row">
              <b>한국어를 배우는 중</b>
              <span>{levelTitle(p.levelKo).split(' · ')[1]}</span>
            </div>
            <ProgressBar value={LEVEL_PROGRESS[p.levelKo]} />
          </div>
        </div>
        <div className="match-chips">
          {p.interests.map((i) => (
            <span key={i} className={`chip ds-text-b5${p.sharedInterests.includes(i) ? ' chip--shared' : ''}`}>{i}</span>
          ))}
        </div>
        <div className="match-goal">
          <GoalIcon />
          <div>
            <small>목표{p.goalMatch ? ` · ${GOALS.find((g) => g.key === p.goal)!.title}` : ''}</small>
            <p>{p.goalText}</p>
          </div>
        </div>
        <div className="match-ai">
          <div className="match-ai__label">
            <SparkleIcon />
            <small>AI 소개</small>
          </div>
          <p>{p.aiIntro}</p>
        </div>
      </div>
    </>
  );
}

/** 소개팅 UX — 한 명씩 카드를 넘기며 매칭 상대를 찾는 화면 */
export function MatchScreen({ profiles, onRequest, onBack }: { profiles: ScoredProfile[]; onRequest: (p: ScoredProfile) => void; onBack?: () => void }) {
  const [index, setIndex] = useState(0);
  const [drag, setDrag] = useState({ x: 0, y: 0, active: false });
  const [exit, setExit] = useState<Dir | null>(null);
    const start = useRef<{ x: number; y: number } | null>(null);
  const timer = useRef<number>();

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const current = profiles[index];
  const next = profiles[index + 1];

  const commit = (dir: Dir) => {
    if (!current || exit) return;
    setExit(dir);
    timer.current = window.setTimeout(() => {
      if (dir === 'like') {
        // 듀오 신청 → 대기 화면으로
        onRequest(current);
        return;
      }
      setIndex((i) => i + 1);
      setExit(null);
      setDrag({ x: 0, y: 0, active: false });
    }, EXIT_MS);
  };

  const onDown = (e: PointerEvent<HTMLDivElement>) => {
    if (exit) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    start.current = { x: e.clientX, y: e.clientY };
    setDrag({ x: 0, y: 0, active: true });
  };
  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    if (!start.current) return;
    const k = currentScale();
    setDrag({ x: (e.clientX - start.current.x) / k, y: ((e.clientY - start.current.y) / k) * 0.3, active: true });
  };
  const onUp = () => {
    if (!start.current) return;
    start.current = null;
    if (Math.abs(drag.x) > SWIPE_DISTANCE) commit(drag.x > 0 ? 'like' : 'nope');
    else setDrag({ x: 0, y: 0, active: false });
  };
  const onKey = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowRight') commit('like');
    if (e.key === 'ArrowLeft') commit('nope');
  };

  // 맨 위 카드의 위치·기울기. 넘기는 중에는 화면 밖으로 날아간다.
  const x = exit ? (exit === 'like' ? 520 : -520) : drag.x;
  const rot = exit ? (exit === 'like' ? 24 : -24) : drag.x / 18;
  const progress = exit ? 1 : clamp01(Math.abs(drag.x) / SWIPE_DISTANCE);
  const dir: Dir | null = exit ?? (drag.x > 8 ? 'like' : drag.x < -8 ? 'nope' : null);

  return (
    <PhoneFrame>
      <div className="screen match">
        <header className="match__header">
          {onBack && (
            <button type="button" className="match__back" onClick={onBack} aria-label="뒤로 가기">
              <img src={arrowBack} width={28} height={28} alt="" />
            </button>
          )}
          <div className="match__title">
            <h1 className="ds-text-h3">듀오 찾기</h1>
            <p className="ds-text-b6">목표와 관심사가 잘 맞는 순서예요</p>
          </div>
          <Button variant="icon" aria-label="필터" icon={<FilterIcon />} />
        </header>

        <div className="match__stack" tabIndex={0} onKeyDown={onKey} aria-label="매칭 카드. 좌우 방향키로 넘길 수 있어요">
          <div className="match__deck">
          {next && (
            <article
              key={next.id}
              className="match-card match-card--next"
              style={{ transform: `translateY(${16 - 16 * progress}px) scale(${0.94 + 0.06 * progress})` }}
              aria-hidden
            >
              <ProfileCard p={next} />
            </article>
          )}
          {current ? (
            <article
              key={current.id}
              className={`match-card match-card--top${drag.active ? ' is-dragging' : ''}`}
              style={{
                transform: `translate(${x}px, ${drag.y}px) rotate(${rot}deg)`,
                transition: drag.active ? 'none' : `transform ${EXIT_MS}ms ease, opacity ${EXIT_MS}ms ease`,
                opacity: exit ? 0 : 1,
              }}
              onPointerDown={onDown}
              onPointerMove={onMove}
              onPointerUp={onUp}
              onPointerCancel={onUp}
            >
              <ProfileCard p={current} />
              <span className="match-stamp match-stamp--like" style={{ opacity: dir === 'like' ? progress : 0 }}>듀오 신청</span>
              <span className="match-stamp match-stamp--nope" style={{ opacity: dir === 'nope' ? progress : 0 }}>건너뛰기</span>
            </article>
          ) : null}
          </div>
          {!current && (
            <div className="match-empty">
              <img src={duo} width={140} alt="" />
              <h2 className="ds-text-h3">오늘 추천은 여기까지예요</h2>
              <p className="ds-text-b6">
                내일 새로운 학습 파트너가 도착해요. 처음부터 다시 볼 수도 있어요.
              </p>
              <Button onClick={() => setIndex(0)}>다시 보기</Button>
            </div>
          )}
        </div>

        {current && (
          <div className="match__actions">
            <div className="match-action">
              <button type="button" className="match-action__btn match-action__btn--skip" aria-label="건너뛰기" onClick={() => commit('nope')}>
                <CrossIcon />
              </button>
              <span className="match-action__label match-action__label--skip">건너뛰기</span>
            </div>
            <div className="match-action">
              <button type="button" className="match-action__btn match-action__btn--hi" aria-label="듀오 신청" onClick={() => commit('like')}>
                <HeartIcon />
              </button>
              <span className="match-action__label match-action__label--hi">듀오 신청</span>
            </div>
          </div>
        )}
      </div>
    </PhoneFrame>
  );
}
