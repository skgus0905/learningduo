import { SubScreen } from './TabLayout';
import { useApp } from './app-state';
import { LANGS, levelTitle, speak } from './data';
import { EmojiIcon, InterestLabel } from './EmojiIcon';

/** 홈의 연두색 배너를 누르면 열리는 로드맵. 두 사람의 프로필과 채팅이 쌓일수록 AI가 계속 고쳐 써요. */
export function RoadmapScreen({ onBack }: { onBack: () => void }) {
  const { me, partner, lessonDone, missionDone, messages } = useApp();
  const pName = partner?.name ?? '듀오';
  const chatCount = messages.length;
  const unit1 = missionDone ? 'done' : 'now';
  const log = missionDone
    ? [
        { icon: '🎬', t: `채팅에서 ${pName}님이 ‘${partner?.movie}’를 좋아한다는 걸 알게 돼서, Unit 2에 영화 이야기 이어가기를 추가했어요.` },
        { icon: '📈', t: '질문 표현을 막힘 없이 써서, 다음 유닛 문장을 조금 더 길게 바꿨어요.' },
        { icon: '🧩', t: `두 사람 모두 ‘${LANGS[me.learn].askMovie.t}’를 마스터해서 복습 주기를 늘렸어요.` },
      ]
    : [
        { icon: '🎬', t: `두 사람의 공통 관심사 ‘영화’를 첫 주제로 정했어요.` },
        { icon: '📈', t: `${levelTitle(me.level)} 수준에 맞춰 짧은 문장부터 시작해요.` },
        { icon: '💬', t: '미션을 끝내고 채팅하면, 나눈 이야기가 다음 유닛에 반영돼요.' },
      ];

  const units: { t: string; sub: string; state: 'done' | 'now' | 'open' | 'lock' }[] = [
    { t: '취향 물어보기', sub: lessonDone ? '표현 학습 완료 · 공동 미션 진행' : '표현 3개 + 공동 미션', state: unit1 },
    { t: '영화 이야기 이어가기', sub: missionDone ? 'AI가 대화를 보고 추가했어요' : '대화 결과에 따라 내용이 정해져요', state: missionDone ? 'open' : 'lock' },
    { t: '카페에서 약속 잡기', sub: '두 사람의 관심사 카페', state: 'lock' },
  ];

  return (
    <SubScreen title="우리의 로드맵" onBack={onBack} className="roadmap">
      <div className="roadmap__body">
        <section className="roadmap__sources">
          <p className="ds-text-b7 roadmap__eyebrow">ChatGPT가 이걸 읽고 만들었어요</p>
          <div className="roadmap__chips">
            <span className="chip ds-text-b5"><EmojiIcon emoji="🙋" size={18} /> 내 프로필 · {me.interests.slice(0, 2).map((i) => <span key={i}><InterestLabel value={i} size={16} /></span>)}</span>
            <span className="chip ds-text-b5"><EmojiIcon emoji="👤" size={18} /> {pName}의 프로필 · {partner?.interests.slice(0, 2).map((i) => <span key={i}><InterestLabel value={i} size={16} /></span>)}</span>
            <span className="chip ds-text-b5"><EmojiIcon emoji="💬" size={18} /> 채팅 {chatCount}개</span>
          </div>
        </section>

        <section>
          <h2 className="ds-text-h3 roadmap__h">SECTION 1 · 서로 알아가기</h2>
          <ol className="roadmap__units">
            {units.map((u, i) => (
              <li key={u.t} className={`unit unit--${u.state}`}>
                <span className="unit__badge ds-text-h8">{u.state === 'done' ? '✓' : u.state === 'lock' ? <EmojiIcon emoji="🔒" size={20} /> : i + 1}</span>
                <div className="unit__text">
                  <b className="ds-text-h5">Unit {i + 1} · {u.t}</b>
                  <span className="ds-text-b6">{i === 2 ? <>두 사람의 관심사 <EmojiIcon emoji="☕" size={18} /></> : u.sub}</span>
                </div>
                {u.state === 'now' && <span className="unit__tag ds-text-b7">진행 중</span>}
                {u.state === 'open' && <span className="unit__tag unit__tag--ai ds-text-b7">AI 추가</span>}
              </li>
            ))}
          </ol>
        </section>

        {(['SECTION 2 · 일상 나누기', 'SECTION 3 · 깊은 대화'] as const).map((t, i) => (
          <section key={t} className="roadmap__future">
            <h2 className="ds-text-h5">{t}</h2>
            <p className="ds-text-b6">{i === 0 ? '하루 이야기와 약속 잡기' : '의견과 경험을 길게 나누기'} · AI 초안 (대화에 따라 바뀌어요)</p>
          </section>
        ))}

        <section className="roadmap__log">
          <h2 className="ds-text-h5">↻ 최근 반영된 것</h2>
          <ul>
            {log.map((l) => (
              <li key={l.t} className="ds-text-b6"><EmojiIcon emoji={l.icon} size={24} /><span>{l.t}</span></li>
            ))}
          </ul>
        </section>
      </div>
    </SubScreen>
  );
}

/** 홈의 노트 버튼: 듀오에게 말할 표현 복습 */
export function GuideScreen({ onBack }: { onBack: () => void }) {
  const { me, partner, lessonDone, expressions } = useApp();
  const L = LANGS[me.learn];
  const base = [
    { t: L.greet.t, ko: L.greet.ko, open: true, from: '기본' },
    { t: L.askMovie.t, ko: L.askMovie.ko, open: lessonDone, from: '레슨' },
    { t: L.sentence.tokens.join(' '), ko: L.sentence.ko, open: lessonDone, from: '레슨' },
  ];
  const extra = expressions.filter((e) => !base.some((b) => b.t === e.t)).map((e) => ({ ...e, open: true }));
  return (
    <SubScreen title="표현 노트" onBack={onBack}>
      <div className="guide">
        <p className="ds-text-b3 guide__sub">{partner?.name ?? '듀오'}에게 바로 쓸 수 있는 표현이에요. 눌러서 들어 보세요.</p>
        {[...base, ...extra].map((e) => (
          <button key={e.t} type="button" className={`guide__item${e.open ? '' : ' is-locked'}`} disabled={!e.open} onClick={() => speak(e.t, me.learn)}>
            <span className="guide__sound" aria-hidden><EmojiIcon emoji={e.open ? '🔊' : '🔒'} size={24} /></span>
            <span className="guide__text">
              <b className="ds-text-h5">{e.open ? e.t : '레슨에서 배우면 열려요'}</b>
              <span className="ds-text-b6">{e.open ? e.ko : ''}</span>
            </span>
            <span className="guide__tag ds-text-b7">{'from' in e ? e.from : ''}</span>
          </button>
        ))}
      </div>
    </SubScreen>
  );
}
