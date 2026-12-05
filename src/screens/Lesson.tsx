import { useMemo, useState } from 'react';
import { Button } from '../design-system/components';
import { StepScreen } from './Scaffold';
import { useApp } from './app-state';
import { LANGS, speak } from './data';
import duo from '../assets/illustrations/duo.svg';
import { EmojiIcon, InterestLabel } from './EmojiIcon';

/**
 * 학습 화면 (홈의 START 스탬프를 누르면 들어와요)
 * 로드맵 Unit 1 — 상대의 관심사(영화)에 맞춘 "표현" 중심 레슨
 *  0 새 표현 소개 → 1 뜻 고르기 → 2 문장 만들기 → 3 완료 + 공동 미션
 */
const CHOICES = [
  { emoji: '🎬', ko: '가장 좋아하는 영화가 뭐예요?', ok: true },
  { emoji: '🎂', ko: '몇 살이에요?', ok: false },
  { emoji: '🏠', ko: '어디에 살아요?', ok: false },
  { emoji: '👋', ko: '이름이 뭐예요?', ok: false },
];

export function LessonScreen({ onExit, onFinish }: { onExit: () => void; onFinish: (to: 'chat' | 'home') => void }) {
  const { me, partner, completeLesson, addExpression } = useApp();
  const L = LANGS[me.learn];
  const [step, setStep] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [built, setBuilt] = useState<string[]>([]);
  const [checked, setChecked] = useState<null | boolean>(null);
  const bank = useMemo(() => [...L.sentence.tokens].reverse(), [L]);
  const pName = partner?.name ?? '듀오';
  const progress = [8, 38, 68, 100][step];
  const interest = partner?.sharedInterests[0] ?? '🎬 영화';

  const goNext = () => {
    setChecked(null);
    if (step === 2) {
      completeLesson();
      addExpression({ t: L.askMovie.t, ko: L.askMovie.ko, from: '레슨' });
      addExpression({ t: L.sentence.tokens.join(' '), ko: L.sentence.ko, from: '레슨' });
    }
    setStep(step + 1);
  };

  const check = () => {
    if (step === 1) setChecked(picked !== null && CHOICES[picked].ok);
    if (step === 2) setChecked(built.join(' ') === L.sentence.tokens.join(' '));
  };

  /* 3. 완료 + 공동 미션 */
  if (step === 3) {
    return (
      <StepScreen progress={100} type="close" onLeading={() => onFinish('home')} className="lesson lesson--done"
        footer={
          <div className="step__footer-stack">
            <Button onClick={() => onFinish('chat')}>채팅에서 미션 하러 가기</Button>
            <Button variant="secondary" onClick={() => onFinish('home')}>홈으로</Button>
          </div>
        }
      >
        <div className="done">
          <img src={duo} width={140} alt="" />
          <h1 className="ds-text-h1">레슨 완료!</h1>
          <p className="ds-text-b3">새 표현 2개를 {pName}에게 쓸 수 있게 됐어요. +15 XP</p>
          <section className="mission-card">
            <span className="ds-text-b7 mission-card__tag">함께 하는 미션</span>
            <b className="ds-text-h4"><EmojiIcon emoji="🎬" size={28} /> {pName}이(가) 가장 좋아하는 영화 알아내기</b>
            <p className="ds-text-b6">채팅에서 방금 배운 표현으로 물어보세요. 둘 다 끝내면 다음 유닛이 열려요.</p>
            <div className="mission-card__who">
              <span className="who who--me ds-text-b7">나 · 레슨 완료 ✓</span>
              <span className="who who--friend ds-text-b7">{pName} · 레슨 진행 중</span>
            </div>
          </section>
        </div>
      </StepScreen>
    );
  }

  const canCheck = step === 1 ? picked !== null : step === 2 ? built.length > 0 : true;
  const footer =
    step === 0 ? (
      <Button onClick={goNext}>계속하기</Button>
    ) : checked === null ? (
      <Button disabled={!canCheck} onClick={check}>확인</Button>
    ) : undefined;
  const feedback =
    checked === null || step === 0 ? undefined : (
      <div className={`feedback ${checked ? 'is-ok' : 'is-bad'}`}>
        <div>
          <b className="ds-text-h5">{checked ? <><EmojiIcon emoji="🎉" size={24} /> 정답이에요!</> : '아쉬워요'}</b>
          {!checked && <p className="ds-text-b6">{step === 1 ? `정답: ${CHOICES[0].ko}` : `정답: ${L.sentence.tokens.join(' ')}`}</p>}
        </div>
        <Button onClick={goNext}>계속하기</Button>
      </div>
    );

  return (
    <StepScreen progress={progress} type="close" onLeading={onExit} className="lesson" footer={footer} rawFooter={feedback}>
      <div className="lesson__body">
        <span className="newword ds-text-b7"><i aria-hidden><EmojiIcon emoji="✨" size={18} /></i> 새 표현</span>

        {step === 0 && (
          <>
            <h1 className="ds-text-h3 lesson__q">{pName}에게 이렇게 물어봐요</h1>
            <div className="phrase">
              <button type="button" className="phrase__sound" aria-label="소리 듣기" onClick={() => speak(L.askMovie.t, me.learn)}><EmojiIcon emoji="🔊" size={24} /></button>
              <span className="phrase__text">{L.askMovie.t}</span>
            </div>
            <p className="ds-text-h7 phrase__ko">“{L.askMovie.ko}”</p>
            <div className="why">
              <b className="ds-text-b7">왜 이 표현이에요?</b>
              <p className="ds-text-b6">{pName}도 <InterestLabel value={interest} size={18} />를 좋아해요. 취향을 묻는 질문은 친해지는 가장 빠른 첫걸음이에요.</p>
            </div>
          </>
        )}

        {step === 1 && (
          <>
            <h1 className="ds-text-h3 lesson__q">알맞은 뜻을 고르세요</h1>
            <div className="phrase">
              <button type="button" className="phrase__sound" aria-label="소리 듣기" onClick={() => speak(L.askMovie.t, me.learn)}><EmojiIcon emoji="🔊" size={24} /></button>
              <span className="phrase__text">{L.askMovie.t}</span>
            </div>
            <div className="choices">
              {CHOICES.map((c, i) => (
                <button key={c.ko} type="button" disabled={checked !== null}
                  className={`choice${picked === i ? ' is-selected' : ''}${checked !== null && c.ok ? ' is-right' : ''}`}
                  aria-pressed={picked === i} onClick={() => setPicked(i)}>
                  <span className="choice__emoji" aria-hidden><EmojiIcon emoji={c.emoji} size={52} /></span>
                  <span className="ds-text-b5">{c.ko}</span>
                </button>
              ))}
            </div>
          </>
        )}

        {step === 2 && (
          <>
            <h1 className="ds-text-h3 lesson__q">이 문장을 {L.ko}로 만들어 보세요</h1>
            <p className="ds-text-h7 phrase__ko">“{L.sentence.ko}”</p>
            <div className="answer" aria-label="내 답">
              {built.map((w, i) => (
                <button key={`${w}-${i}`} type="button" className="token token--on ds-text-h7" disabled={checked !== null} onClick={() => setBuilt(built.filter((_, j) => j !== i))}>{w}</button>
              ))}
            </div>
            <div className="bank">
              {bank.map((w, i) => {
                const used = built.filter((x) => x === w).length >= bank.filter((x) => x === w).length;
                return (
                  <button key={`${w}-${i}`} type="button" className="token ds-text-h7" disabled={used || checked !== null} onClick={() => setBuilt([...built, w])}>{w}</button>
                );
              })}
            </div>
          </>
        )}
      </div>
    </StepScreen>
  );
}
