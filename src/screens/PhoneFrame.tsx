import type { ReactNode } from 'react';

/** 390 × 844 아이폰 화면 틀 (상태 바 + 홈 인디케이터) — 피그마 Design Templates 프레임과 같은 크기 */
export function PhoneFrame({ children, bareStatusBar = false }: { children: ReactNode; bareStatusBar?: boolean }) {
  return (
    <div className="phone">
      <div className={`phone__status${bareStatusBar ? ' phone__status--over' : ''}`}>
        <span className="phone__time">9:41</span>
        <span className="phone__levels" aria-hidden>
          <svg width="18" height="12" viewBox="0 0 18 12"><path d="M1 8h3v3H1zM5.500 6h3v5h-3zM10 3.500h3V11h-3zM14.500 1H17v10h-2.500z" fill="#1f1f1f" /></svg>
          <svg width="17" height="12" viewBox="0 0 17 12"><path d="M8.500 2.200c2.200 0 4.200.9 5.700 2.300l1-1.100A10.300 10.300 0 0 0 8.500.700 10.300 10.300 0 0 0 1.800 3.400l1 1.100c1.500-1.400 3.500-2.300 5.700-2.300zm0 3.500c1.300 0 2.500.5 3.400 1.300l1-1.100a6.800 6.800 0 0 0-8.800 0l1 1.100c.9-.8 2.100-1.300 3.400-1.300zm0 3.400c.5 0 1 .2 1.400.5L8.500 11 7.100 9.600c.4-.3.9-.5 1.400-.5z" fill="#1f1f1f" /></svg>
          <svg width="27" height="13" viewBox="0 0 27 13"><rect x=".5" y=".5" width="22" height="12" rx="3.500" fill="none" stroke="#1f1f1f" opacity=".4" /><rect x="2" y="2" width="19" height="9" rx="2.200" fill="#1f1f1f" /><path d="M24 4.500v4c.8-.3 1.500-1.100 1.500-2s-.7-1.700-1.500-2z" fill="#1f1f1f" opacity=".5" /></svg>
        </span>
      </div>
      <div className="phone__body">{children}</div>
      <div className="phone__indicator" aria-hidden><span /></div>
    </div>
  );
}
