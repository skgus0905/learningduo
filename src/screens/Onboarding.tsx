import { useEffect, useRef, useState } from 'react';
import { Button, LanguageOption } from '../design-system/components';
import { StepScreen, TextOption } from './Scaffold';
import { useApp } from './app-state';
import {
  CHARACTERS, GOALS, INTERESTS, LANGS, LANG_ORDER, LEVELS, TONES, bioOptions, levelIndex,
  type CharKey, type LevelKey,
} from './data';
import logos from '../assets/splash/logos.svg';
import professorSample from '../assets/illustrations/professor.png';
import { EmojiIcon, InterestLabel } from './EmojiIcon';

/**
 * 온보딩 (스플래시 다음)
 *  0 이름 → 1 배울 언어 → 2 현재 수준 → 3 목표 수준
 *  4 ChatGPT 연동 → 5 내 캐릭터 만들기(사진) → 6 대화로 프로필 카드 만들기
 *  7~10 단계별로 수정 (관심사 · 말투 · 목표 · 한 줄 소개) → 듀오 찾기
 */
const TOTAL = 11;

const SAMPLE_PHOTO = professorSample;
const isSamplePhoto = (photo?: string) => photo === SAMPLE_PHOTO || Boolean(photo?.startsWith('data:image/svg+xml;utf8,'));

function useTimer(ms: number, on: boolean, fn: () => void, key: unknown = 0) {
  const f = useRef(fn);
  f.current = fn;
  useEffect(() => {
    if (!on) return;
    const t = window.setTimeout(() => f.current(), ms);
    return () => window.clearTimeout(t);
  }, [ms, on, key]);
}

export function Onboarding({ startAt = 0, onExit, onDone }: { startAt?: number; onExit: () => void; onDone: () => void }) {
  const [step, setStep] = useState(startAt);
  const next = () => (step >= TOTAL - 1 ? onDone() : setStep(step + 1));
  const back = () => (step === startAt ? onExit() : setStep(step - 1));
  const progress = ((step + 1) / TOTAL) * 100;
  const common = { progress, onLeading: back, next };

  switch (step) {
    case 0: return <NameStep {...common} />;
    case 1: return <LangStep {...common} />;
    case 2: return <LevelStep {...common} kind="now" />;
    case 3: return <LevelStep {...common} kind="target" />;
    case 4: return <ConnectStep {...common} skip={onDone} />;
    case 5: return <CharacterStep {...common} />;
    case 6: return <ProfileCardStep {...common} />;
    case 7: return <InterestStep {...common} />;
    case 8: return <ToneStep {...common} />;
    case 9: return <GoalStep {...common} />;
    default: return <BioStep {...common} />;
  }
}

interface P { progress: number; onLeading: () => void; next: () => void }

/* 0. 이름 */
function NameStep({ progress, onLeading, next }: P) {
  const { me, patchMe } = useApp();
  return (
    <StepScreen
      progress={progress} onLeading={onLeading} duo="이름이 뭐예요?"
      footer={<Button disabled={!me.name.trim()} onClick={next}>계속하기</Button>}
    >
      <label className="field">
        <span className="ds-text-b7 field__label">이름 (듀오에게 보이는 이름)</span>
        <input
          className="field__input ds-text-h5" value={me.name} maxLength={12} placeholder="예: 나현" autoFocus
          onChange={(e) => patchMe({ name: e.target.value })}
          onKeyDown={(e) => e.key === 'Enter' && me.name.trim() && next()}
        />
      </label>
    </StepScreen>
  );
}

/* 1. 배우고 싶은 언어 — 피그마 "What would you like to learn?" */
function LangStep({ progress, onLeading, next }: P) {
  const { me, patchMe } = useApp();
  return (
    <StepScreen progress={progress} onLeading={onLeading} duo="어떤 언어를 배우고 싶어요?" footer={<Button onClick={next}>계속하기</Button>}>
      <div className="step__list">
        <h2 className="ds-text-h5 step__list-title">한국어 사용자를 위한 코스</h2>
        {LANG_ORDER.map((k) => (
          <LanguageOption key={k} label={LANGS[k].ko} flagSrc={LANGS[k].flag} selected={me.learn === k} onSelect={() => patchMe({ learn: k })} />
        ))}
      </div>
    </StepScreen>
  );
}

/* 2·3. 현재 수준 / 목표 수준 */
function LevelStep({ progress, onLeading, next, kind }: P & { kind: 'now' | 'target' }) {
  const { me, patchMe } = useApp();
  const value = kind === 'now' ? me.level : me.target;
  const set = (k: LevelKey) => {
    if (kind === 'now') patchMe({ level: k, target: levelIndex(me.target) < levelIndex(k) ? k : me.target });
    else patchMe({ target: k });
  };
  const lang = LANGS[me.learn].ko;
  return (
    <StepScreen
      progress={progress} onLeading={onLeading}
      duo={kind === 'now' ? `지금 ${lang} 실력은 어느 정도예요?` : `어디까지 말할 수 있게 되고 싶어요?`}
      footer={<Button onClick={next}>계속하기</Button>}
    >
      <div className="step__list">
        {LEVELS.map((l) => {
          const disabled = kind === 'target' && levelIndex(l.key) < levelIndex(me.level);
          return (
            <div key={l.key} className={disabled ? 'is-disabled' : undefined}>
              <TextOption title={l.title} desc={l.desc} selected={value === l.key} onSelect={() => !disabled && set(l.key)} />
            </div>
          );
        })}
      </div>
    </StepScreen>
  );
}

/* 4. ChatGPT 연동 */
function ConnectStep({ progress, onLeading, next, skip }: P & { skip: () => void }) {
  const [state, setState] = useState<'idle' | 'connecting' | 'ok'>('idle');
  useTimer(1300, state === 'connecting', () => setState('ok'));
  useTimer(700, state === 'ok', next);
  return (
    <StepScreen
      progress={progress} onLeading={onLeading} duo="ChatGPT를 연결하면 나를 더 잘 알려줄 수 있어요!"
      footer={
        <div className="step__footer-stack">
          <Button disabled={state !== 'idle'} onClick={() => setState('connecting')}>
            {state === 'idle' ? 'ChatGPT 연동하기' : state === 'connecting' ? '연결하는 중…' : '연결됐어요 ✓'}
          </Button>
          <Button variant="secondary" onClick={skip}>나중에 할게요</Button>
        </div>
      }
    >
      <div className="connect">
        <img src={logos} alt="duolingo x ChatGPT" className="connect__logos" />
        <ol className="connect__list">
          <li><span className="connect__num">1</span><div><b className="ds-text-b1">사진으로 캐릭터 만들기</b><p className="ds-text-b6">내 사진을 듀오링고 스타일 캐릭터로 그려줘요.</p></div></li>
          <li><span className="connect__num">2</span><div><b className="ds-text-b1">대화로 프로필 카드 만들기</b><p className="ds-text-b6">지금까지의 ChatGPT 대화에서 관심사와 말투를 찾아요.</p></div></li>
          <li><span className="connect__num">3</span><div><b className="ds-text-b1">한 단계씩 고치기</b><p className="ds-text-b6">틀린 부분만 골라서 수정할 수 있어요.</p></div></li>
        </ol>
        <p className="ds-text-b6 connect__note">대화 내용은 프로필을 만드는 데에만 쓰이고, 상대에게는 카드에 보이는 내용만 공개돼요.</p>
      </div>
    </StepScreen>
  );
}

/* 5. 사진 → 듀오링고 스타일 캐릭터 */
function CharacterStep({ progress, onLeading, next }: P) {
  const { me, patchMe } = useApp();
  const [phase, setPhase] = useState<'upload' | 'making' | 'pick'>(me.photo ? 'pick' : 'upload');
  const fileRef = useRef<HTMLInputElement>(null);
  const sample = isSamplePhoto(me.photo);
  const photoSrc = sample ? SAMPLE_PHOTO : me.photo;
  useTimer(2400, phase === 'making', () => setPhase('pick'));

  const onFile = (f?: File) => {
    if (!f) return;
    const r = new FileReader();
    r.onload = () => { patchMe({ photo: String(r.result) }); setPhase('making'); };
    r.readAsDataURL(f);
  };
  const useSample = () => { patchMe({ photo: SAMPLE_PHOTO }); setPhase('making'); };

  return (
    <StepScreen
      progress={progress} onLeading={onLeading}
      duo={phase === 'upload' ? '사진을 올리면 듀오 스타일로 그려 드릴게요!' : phase === 'making' ? 'ChatGPT가 그리는 중이에요…' : '마음에 드는 캐릭터를 골라 보세요!'}
      footer={phase === 'pick' ? <Button onClick={next}>이 캐릭터로 할래요</Button> : undefined}
    >
      {phase === 'upload' && (
        <div className="upload">
          <button type="button" className="upload__drop" onClick={() => fileRef.current?.click()}>
            <span className="upload__plus" aria-hidden>＋</span>
            <b className="ds-text-h5">내 사진 올리기</b>
            <span className="ds-text-b6">얼굴이 잘 보이는 사진이 좋아요</span>
          </button>
          <input ref={fileRef} type="file" accept="image/*" hidden onChange={(e) => onFile(e.target.files?.[0])} />
          <Button variant="outline" onClick={useSample}>교수님 샘플로 해볼게요</Button>
        </div>
      )}
      {phase === 'making' && (
        <div className="making">
          <div className={`making__photo${sample ? ' making__photo--sample' : ''}`}><img src={photoSrc} alt={sample ? '교수님 캐릭터 샘플' : '업로드한 사진'} /><span className="making__scan" /></div>
          <p className="ds-text-h5">{sample ? '교수님 캐릭터를 살펴보고 있어요' : '사진의 특징을 읽고 있어요'}</p>
          <p className="ds-text-b6 making__sub">{sample ? '교수님의 표정을 바탕으로 캐릭터를 준비하는 중' : '머리 모양 · 분위기 · 표정을 듀오링고 스타일로 바꾸는 중'}</p>
        </div>
      )}
      {phase === 'pick' && (
        <div className="pick">
          <div className="pick__from"><img className={sample ? 'pick__sample' : undefined} src={photoSrc} alt={sample ? '교수님 캐릭터 샘플' : '업로드한 사진'} /><span className="pick__arrow" aria-hidden>→</span><span className="ds-text-b7">ChatGPT가 그렸어요</span></div>
          <div className="pick__grid">
            {(Object.keys(CHARACTERS) as CharKey[]).map((k) => (
              <button key={k} type="button" className={`pick__card${me.character === k ? ' is-selected' : ''}`} aria-pressed={me.character === k} onClick={() => patchMe({ character: k })}>
                <img src={CHARACTERS[k].src} alt="" />
                <span className="ds-text-b5">{CHARACTERS[k].label}</span>
              </button>
            ))}
          </div>
          <Button variant="secondary" onClick={() => setPhase('upload')}>다른 사진으로 다시 그리기</Button>
        </div>
      )}
    </StepScreen>
  );
}

/* 6. 지금까지의 채팅으로 프로필 카드 만들기 */
const ANALYSIS = ['지난 대화 1,284개 불러오기', '자주 얘기한 주제 찾기', '말투와 표현 습관 분석', '학습 목표 추정하기'];
export function ProfileCard() {
  const { me } = useApp();
  return (
    <article className="pcard">
      <div className="pcard__hero"><img src={CHARACTERS[me.character].src} alt="" /></div>
      <div className="pcard__body">
        <h3 className="ds-text-h3">{me.name}</h3>
        <div className="pcard__chips">{me.interests.map((i) => <span key={i} className="chip ds-text-b5"><InterestLabel value={i} /></span>)}</div>
        <dl className="pcard__rows">
          <div><dt className="ds-text-b7">말투</dt><dd className="ds-text-b6">{me.tone}</dd></div>
          <div><dt className="ds-text-b7">목표</dt><dd className="ds-text-b6">{GOALS.find((g) => g.key === me.goal)!.title}</dd></div>
        </dl>
        <p className="pcard__bio ds-text-b6"><span className="pcard__ai ds-text-b7">AI 소개</span>{me.bio}</p>
      </div>
    </article>
  );
}

function ProfileCardStep({ progress, onLeading, next }: P) {
  const [n, setN] = useState(0);
  useTimer(750, n < ANALYSIS.length, () => setN(n + 1), n);
  const done = n >= ANALYSIS.length;
  return (
    <StepScreen
      progress={progress} onLeading={onLeading}
      duo={done ? '대화를 읽고 프로필 카드를 만들었어요!' : '대화를 읽고 있어요…'}
      footer={done ? <Button onClick={next}>맞는지 확인하러 가기</Button> : undefined}
    >
      {!done ? (
        <ul className="analysis">
          {ANALYSIS.map((t, i) => (
            <li key={t} className={i < n ? 'is-done' : i === n ? 'is-now' : ''}>
              <span className="analysis__dot" aria-hidden>{i < n ? '✓' : ''}</span>
              <span className="ds-text-h7">{t}</span>
            </li>
          ))}
        </ul>
      ) : (
        <div className="pcard-wrap">
          <ProfileCard />
          <p className="ds-text-b6 pcard-wrap__note">틀린 부분이 있나요? 다음 단계에서 하나씩 고칠 수 있어요.</p>
        </div>
      )}
    </StepScreen>
  );
}

/* 7. 관심사 */
function InterestStep({ progress, onLeading, next }: P) {
  const { me, patchMe } = useApp();
  const toggle = (i: string) =>
    patchMe({ interests: me.interests.includes(i) ? me.interests.filter((x) => x !== i) : [...me.interests, i].slice(0, 6) });
  return (
    <StepScreen
      progress={progress} onLeading={onLeading} duo="관심사가 맞나요? 최대 6개까지 고를 수 있어요."
      footer={<Button disabled={me.interests.length === 0} onClick={next}>계속하기</Button>}
    >
      <div className="chips-pick">
        {INTERESTS.map((i) => (
          <button key={i} type="button" className={`chip-pick ds-text-h7${me.interests.includes(i) ? ' is-on' : ''}`} aria-pressed={me.interests.includes(i)} onClick={() => toggle(i)}><InterestLabel value={i} size={26} /></button>
        ))}
      </div>
    </StepScreen>
  );
}

/* 8. 말투 */
function ToneStep({ progress, onLeading, next }: P) {
  const { me, patchMe } = useApp();
  return (
    <StepScreen progress={progress} onLeading={onLeading} duo="평소 말투는 어때요?" footer={<Button onClick={next}>계속하기</Button>}>
      <div className="step__list">
        {TONES.map((t) => <TextOption key={t} title={t} selected={me.tone === t} onSelect={() => patchMe({ tone: t })} />)}
      </div>
    </StepScreen>
  );
}

/* 9. 학습 목표 */
function GoalStep({ progress, onLeading, next }: P) {
  const { me, patchMe } = useApp();
  return (
    <StepScreen progress={progress} onLeading={onLeading} duo="상대와 어떤 이야기를 나누고 싶어요?" footer={<Button onClick={next}>계속하기</Button>}>
      <div className="step__list">
        {GOALS.map((g) => <TextOption key={g.key} lead={<span className="text-option__emoji"><EmojiIcon emoji={g.emoji} size={36} /></span>} title={g.title} desc={g.desc} selected={me.goal === g.key} onSelect={() => patchMe({ goal: g.key })} />)}
      </div>
    </StepScreen>
  );
}

/* 10. 한 줄 소개 — AI가 다시 써준 3가지 중에서 고르기 */
function BioStep({ progress, onLeading, next }: P) {
  const { me, patchMe } = useApp();
  const opts = bioOptions(me);
  const [seed, setSeed] = useState(0);
  const shown = [...opts.slice(seed % 3), ...opts.slice(0, seed % 3)];
  return (
    <StepScreen
      progress={progress} onLeading={onLeading} duo="소개 문구를 골라 주세요!"
      footer={<Button onClick={next}>완료하고 듀오 찾으러 가기</Button>}
    >
      <div className="step__list">
        {shown.map((b) => <TextOption key={b} title={b} selected={me.bio === b} onSelect={() => patchMe({ bio: b })} />)}
        <Button variant="secondary" onClick={() => setSeed(seed + 1)}>ChatGPT에게 다시 써달라고 하기</Button>
      </div>
    </StepScreen>
  );
}
