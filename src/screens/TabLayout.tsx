import type { ReactNode } from 'react';
import { BottomNavBar, type NavKey } from '../design-system/components';
import arrowBack from '../assets/icons/arrow-back.svg';
import { PhoneFrame } from './PhoneFrame';

/** 아래 메뉴가 붙는 화면(홈·채팅·듀오보드·더보기)의 공통 틀 */
export function TabLayout({ active, onNavigate, children, className = '' }: {
  active: NavKey; onNavigate?: (key: NavKey) => void; children: ReactNode; className?: string;
}) {
  return (
    <PhoneFrame>
      <div className={`screen ${className}`}>
        {children}
        <BottomNavBar active={active} onChange={onNavigate} />
      </div>
    </PhoneFrame>
  );
}

/** 메뉴 없이 위에 "뒤로 + 제목"만 있는 화면(로드맵·프로필·표현 노트 등) */
export function SubScreen({ title, onBack, right, children, className = '' }: {
  title: string; onBack: () => void; right?: ReactNode; children: ReactNode; className?: string;
}) {
  return (
    <PhoneFrame>
      <div className={`screen subscreen ${className}`}>
        <header className="subscreen__bar">
          <button type="button" className="subscreen__back" onClick={onBack} aria-label="뒤로 가기">
            <img src={arrowBack} width={28} height={28} alt="" />
          </button>
          <h1 className="ds-text-h3">{title}</h1>
          <span className="subscreen__right">{right}</span>
        </header>
        <div className="screen__scroll subscreen__body">{children}</div>
      </div>
    </PhoneFrame>
  );
}
