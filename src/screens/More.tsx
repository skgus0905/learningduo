import { useState } from 'react';
import { Button, type NavKey } from '../design-system/components';
import { TabLayout } from './TabLayout';
import { useApp } from './app-state';
import { LANGS, levelTitle } from './data';

function Toggle({ on, onChange, label }: { on: boolean; onChange: (v: boolean) => void; label: string }) {
  return <button type="button" role="switch" aria-checked={on} aria-label={label} className={`toggle${on ? ' is-on' : ''}`} onClick={() => onChange(!on)}><i /></button>;
}

/** 더보기 — 설정 */
export function MoreScreen({ onNavigate, onProfile, onRegenerate, onFindDuo, onLogout }: {
  onNavigate?: (key: NavKey) => void; onProfile: () => void; onRegenerate: () => void; onFindDuo: () => void; onLogout: () => void;
}) {
  const { me, partner } = useApp();
  const [gpt, setGpt] = useState(true);
  const [push, setPush] = useState(true);
  return (
    <TabLayout active="more" onNavigate={onNavigate} className="more">
      <div className="screen__scroll more__scroll">
        <h1 className="ds-text-h2 more__title">더보기</h1>

        <section className="more__group">
          <h2 className="ds-text-b7">계정</h2>
          <button type="button" className="more-row" onClick={onProfile}><span className="ds-text-h7">내 프로필 보기</span><span className="more-row__val ds-text-b6">{me.name} ›</span></button>
          <div className="more-row"><span className="ds-text-h7">아이디</span><span className="more-row__val ds-text-b6">{me.handle}</span></div>
        </section>

        <section className="more__group">
          <h2 className="ds-text-b7">ChatGPT</h2>
          <div className="more-row"><span className="ds-text-h7">ChatGPT 연동</span><Toggle on={gpt} onChange={setGpt} label="ChatGPT 연동" /></div>
          <button type="button" className="more-row" onClick={onRegenerate}><span className="ds-text-h7">AI 캐릭터·프로필 다시 만들기</span><span className="more-row__val">›</span></button>
        </section>

        <section className="more__group">
          <h2 className="ds-text-b7">학습</h2>
          <div className="more-row"><span className="ds-text-h7">배우는 언어</span><span className="more-row__val ds-text-b6">{LANGS[me.learn].ko}</span></div>
          <div className="more-row"><span className="ds-text-h7">현재 → 목표 수준</span><span className="more-row__val ds-text-b6">{levelTitle(me.level).split(' · ')[1]} → {me.target}</span></div>
          <button type="button" className="more-row" onClick={onFindDuo}><span className="ds-text-h7">{partner ? `듀오 바꾸기 (현재 ${partner.name})` : '듀오 찾기'}</span><span className="more-row__val">›</span></button>
        </section>

        <section className="more__group">
          <h2 className="ds-text-b7">알림</h2>
          <div className="more-row"><span className="ds-text-h7">듀오 메시지·미션 알림</span><Toggle on={push} onChange={setPush} label="알림" /></div>
        </section>

        <div className="more__logout"><Button variant="secondary" onClick={onLogout}>로그아웃</Button></div>
      </div>
    </TabLayout>
  );
}
