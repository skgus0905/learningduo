import { useEffect, useRef, useState } from 'react';
import { Button } from '../design-system/components';
import { PhoneFrame } from './PhoneFrame';
import { useApp } from './app-state';
import { CHARACTERS } from './data';
import { EmojiIcon } from './EmojiIcon';

/** 듀오 신청 후 → 기다리는 화면 → 수락 → 둘만의 커리큘럼 만드는 화면 → 홈 */
const BUILD = ['두 사람의 프로필 합치기', '공통 관심사에서 첫 주제 찾기', '두 사람 수준에 맞게 섹션 나누기', '첫 공동 미션 만들기'];

function useAfter(ms: number, on: boolean, fn: () => void, key: unknown = 0) {
  const f = useRef(fn);
  f.current = fn;
  useEffect(() => {
    if (!on) return;
    const t = window.setTimeout(() => f.current(), ms);
    return () => window.clearTimeout(t);
  }, [ms, on, key]);
}

export function WaitingScreen({ onCancel, onReady }: { onCancel: () => void; onReady: () => void }) {
  const { me, partner } = useApp();
  const [phase, setPhase] = useState<'waiting' | 'accepted' | 'building'>('waiting');
  const [n, setN] = useState(0);

  // 실제 서비스에서는 상대가 수락하면 알림이 와요. 데모에서는 몇 초 뒤 수락된 것으로 보여줘요.
  useAfter(6000, phase === 'waiting', () => setPhase('accepted'));
  useAfter(1800, phase === 'accepted', () => setPhase('building'));
  useAfter(850, phase === 'building' && n < BUILD.length, () => setN(n + 1), n);
  useAfter(700, phase === 'building' && n >= BUILD.length, onReady);

  if (!partner) return null;
  const mine = CHARACTERS[me.character].src;
  const theirs = CHARACTERS[partner.character].src;

  return (
    <PhoneFrame>
      <div className="screen wait">
        <div className="wait__stage">
          <div className={`wait__pair wait__pair--${phase}`}>
            <figure className="wait__who"><span className="wait__pic"><img src={mine} alt="" /></span><figcaption className="ds-text-b5">{me.name}</figcaption></figure>
            <span className="wait__link" aria-hidden>
              {phase === 'waiting' ? <i /> : <b><EmojiIcon emoji="🤝" size={40} /></b>}
            </span>
            <figure className="wait__who"><span className="wait__pic"><img src={theirs} alt="" /></span><figcaption className="ds-text-b5">{partner.name}</figcaption></figure>
          </div>

          {phase === 'waiting' && (
            <div className="wait__text">
              <h1 className="ds-text-h2">{partner.name}에게 듀오 신청을 보냈어요</h1>
              <p className="ds-text-b3">수락하면 둘만의 공간과 맞춤 커리큘럼이 만들어져요. <span className="wait__dots" aria-hidden><i /><i /><i /></span></p>
              <div className="wait__reason ds-text-b6">
                <b className="ds-text-b7">추천 이유</b>
                공통 관심사 {partner.sharedInterests.length}개{partner.goalMatch ? ' · 목표 일치' : ''}{partner.levelFit ? ' · 수준이 비슷해요' : ''}
              </div>
            </div>
          )}
          {phase === 'accepted' && (
            <div className="wait__text">
              <h1 className="ds-text-h2">{partner.name}님이 수락했어요! <EmojiIcon emoji="🎉" size={30} /></h1>
              <p className="ds-text-b3">이제 둘이 함께 배워요.</p>
            </div>
          )}
          {phase === 'building' && (
            <div className="wait__text">
              <h1 className="ds-text-h2">둘만의 커리큘럼을 만들고 있어요</h1>
              <ul className="analysis analysis--compact">
                {BUILD.map((t, i) => (
                  <li key={t} className={i < n ? 'is-done' : i === n ? 'is-now' : ''}>
                    <span className="analysis__dot" aria-hidden>{i < n ? '✓' : ''}</span>
                    <span className="ds-text-h7">{t}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
        {phase === 'waiting' && (
          <div className="wait__actions">
            <Button variant="secondary" onClick={() => setPhase('accepted')}>(데모) 지금 수락된 걸로 보기</Button>
            <Button variant="outline" onClick={onCancel}>신청 취소하고 다른 듀오 보기</Button>
          </div>
        )}
      </div>
    </PhoneFrame>
  );
}
