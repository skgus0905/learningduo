import type { ReactNode } from 'react';
import { PhoneFrame } from './PhoneFrame';
import { useApp } from './app-state';
import { LANGS, josa, speak } from './data';
import { CheckIcon, LockIcon, SpeakerIcon } from './icons';
import closeIcon from '../assets/icons/close.svg';
import duo from '../assets/illustrations/duo.svg';

/** 듀오링고 섹션·가이드북 화면처럼 X 버튼 + 가운데 제목 */
function CloseBar({ title, onBack, line = true }: { title?: string; onBack: () => void; line?: boolean }) {
  return (
    <header className={`closebar${line ? ' closebar--line' : ''}`}>
      <button type="button" className="closebar__x" onClick={onBack} aria-label="닫기">
        <img src={closeIcon} width={28} height={28} alt="" />
      </button>
      {title && <h1 className="ds-text-h3">{title}</h1>}
      <span className="closebar__x" aria-hidden />
    </header>
  );
}

function Screen({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <PhoneFrame>
      <div className={`screen subscreen ${className}`}>{children}</div>
    </PhoneFrame>
  );
}

/** 홈의 초록 배너를 누르면 열리는 섹션 목록 (듀오링고의 "섹션" 화면) */
export function RoadmapScreen({ onBack }: { onBack: () => void }) {
  const { me, partner, lessonDone, missionDone } = useApp();
  const L = LANGS[me.learn];
  const pName = partner?.name ?? '듀오';

  const units: { t: string; sub: string; state: 'done' | 'now' | 'open' | 'lock' }[] = [
    { t: '취향 물어보기', sub: lessonDone ? '표현 학습 끝 · 공동 미션 진행 중' : '표현 3개 + 공동 미션', state: missionDone ? 'done' : 'now' },
    { t: '영화 이야기 이어가기', sub: missionDone ? '대화 내용을 보고 추가됐어요' : '대화 결과에 따라 정해져요', state: missionDone ? 'now' : 'lock' },
    { t: '카페에서 약속 잡기', sub: '두 사람의 관심사에 맞춰요', state: 'lock' },
  ];
  const done = units.filter((u) => u.state === 'done').length;
  const sections = [
    { n: 1, topic: '서로 알아가기', phrase: L.greet, count: 3, pct: Math.round(((done + (lessonDone ? 0.5 : 0)) / 3) * 100), open: true },
    { n: 2, topic: '일상 나누기', phrase: { t: L.askMovie.t, ko: L.askMovie.ko }, count: 4, pct: 0, open: false },
    { n: 3, topic: '깊은 대화', phrase: { t: L.sentence.tokens.join(' '), ko: L.sentence.ko }, count: 4, pct: 0, open: false },
  ];
  const log = missionDone
    ? [
        `채팅에서 ${josa(pName, '이/가')} ‘${partner?.movie}’를 좋아한다는 걸 알게 돼서 유닛 2에 영화 이야기를 넣었어요.`,
        '질문 표현을 막힘 없이 써서 다음 유닛 문장을 조금 더 길게 바꿨어요.',
      ]
    : ['두 사람의 공통 관심사인 영화를 첫 주제로 정했어요.', '미션을 끝내고 채팅하면 나눈 이야기가 다음 유닛에 반영돼요.'];

  return (
    <Screen className="roadmap">
      <CloseBar title={L.ko} onBack={onBack} />
      <div className="screen__scroll roadmap__body">
        {sections.map((s) => (
          <article key={s.n} className={`sec${s.open ? '' : ' is-locked'}`}>
            <div className="sec__hero">
              <div className="sec__bubble">
                <small className="ds-text-b6">{s.phrase.ko}</small>
                <b>{s.phrase.t}</b>
              </div>
              <img className="sec__duo" src={duo} alt="" draggable={false} />
            </div>
            <div className="sec__body">
              <div className="sec__row">
                <div>
                  <h2 className="ds-text-h2">섹션 {s.n}</h2>
                  <p className="ds-text-b6">{s.topic}</p>
                </div>
                <span className="sec__chip ds-text-h8">
                  <img src={L.flag} width={22} height={18} alt="" />유닛 {s.count}개
                </span>
              </div>
              <div className="sec__bar"><i style={{ width: `${Math.max(s.pct, 0)}%` }} /></div>
              {s.open && (
                <ol className="sec__units">
                  {units.map((u, i) => (
                    <li key={u.t} className={`unit unit--${u.state}`}>
                      <span className="unit__badge ds-text-h8">
                        {u.state === 'done' ? <CheckIcon size={16} /> : u.state === 'lock' ? <LockIcon size={16} color="#afafaf" /> : i + 1}
                      </span>
                      <span className="unit__text">
                        <b className="ds-text-h7">유닛 {i + 1}. {u.t}</b>
                        <span className="ds-text-b6">{u.sub}</span>
                      </span>
                    </li>
                  ))}
                </ol>
              )}
            </div>
          </article>
        ))}

        <section className="roadmap__log">
          <h2 className="ds-text-h5">이번에 바뀐 것</h2>
          <ul>
            {log.map((t) => (<li key={t} className="ds-text-b6">{t}</li>))}
          </ul>
        </section>
      </div>
    </Screen>
  );
}

/** 홈의 노트 버튼: 듀오링고의 "가이드북" — 이 유닛에서 쓰는 핵심 구문 */
export function GuideScreen({ onBack }: { onBack: () => void }) {
  const { me, lessonDone, missionDone, expressions } = useApp();
  const L = LANGS[me.learn];
  const base = [
    { t: L.greet.t, ko: L.greet.ko, open: true },
    { t: L.askMovie.t, ko: L.askMovie.ko, open: lessonDone },
    { t: L.sentence.tokens.join(' '), ko: L.sentence.ko, open: lessonDone },
  ];
  const extra = expressions.filter((e) => !base.some((b) => b.t === e.t)).map((e) => ({ t: e.t, ko: e.ko, open: true }));
  return (
    <Screen className="guidebook">
      <CloseBar onBack={onBack} line={false} />
      <div className="screen__scroll guide__scroll">
        <div className="guide__top">
          <img src={duo} width={170} alt="" draggable={false} />
          <span className="ds-text-b3 guide__unit">{missionDone ? '섹션 1, 유닛 2' : '섹션 1, 유닛 1'}</span>
          <h1 className="ds-text-h1">{missionDone ? '영화 이야기 이어가기' : '취향 물어보기'}</h1>
        </div>
        <div className="guide__phrases">
          <h2 className="ds-text-h4 guide__label">핵심 구문</h2>
          {[...base, ...extra].map((e) => (
            <button key={e.t} type="button" className={`gbubble${e.open ? '' : ' is-locked'}`} disabled={!e.open} onClick={() => speak(e.t, me.learn)}>
              <span className="gbubble__icon">{e.open ? <SpeakerIcon size={32} /> : <LockIcon size={26} />}</span>
              <span className="gbubble__text">
                {e.open ? (
                  <>
                    <b className="ds-text-h5">{e.t}</b>
                    <span className="ds-text-b3">{e.ko}</span>
                  </>
                ) : (
                  <span className="ds-text-b3">레슨을 끝내면 열려요</span>
                )}
              </span>
            </button>
          ))}
        </div>
      </div>
    </Screen>
  );
}
