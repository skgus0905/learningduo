import { useEffect, useState } from 'react';
import type { ReactNode } from 'react';
import { ShellContext } from './PhoneFrame';

/**
 * 화면 크기 규칙
 *  - 기본(PC·태블릿 등): 앱 화면은 항상 390×844. 창이 그보다 작을 때만 통째로 줄여서 잘리지 않게 해요.
 *  - 모바일(손가락으로 쓰는 작은 화면): 화면을 꽉 채워요. 폭 / 390 만큼 전체가 같이 커져서 보이는 비율은 그대로예요.
 */
const APP_W = 390;
const APP_H = 844;

export function detectMobile() {
  if (typeof window === 'undefined') return false;
  const touch = window.matchMedia('(pointer: coarse)').matches;
  return touch && Math.min(window.innerWidth, window.innerHeight) < 600;
}

export function computeLayout(w: number, h: number, mobile: boolean) {
  if (mobile) {
    // 세로 폰: 폭 기준. 가로로 눕힌 폰은 높이에 맞춰요.
    return { mobile, scale: Math.min(1.6, Math.max(0.7, Math.min(w / APP_W, h / 600))) };
  }
  return { mobile, scale: Math.min(1, w / APP_W, h / APP_H) };
}

function useLayout() {
  const read = () => computeLayout(window.innerWidth, window.innerHeight, detectMobile());
  const [l, setL] = useState(read);
  useEffect(() => {
    const on = () => setL(read());
    window.addEventListener('resize', on);
    window.addEventListener('orientationchange', on);
    return () => {
      window.removeEventListener('resize', on);
      window.removeEventListener('orientationchange', on);
    };
  }, []);
  useEffect(() => {
    document.documentElement.style.setProperty('--s', String(l.scale));
  }, [l.scale]);
  return l;
}

export function AppShell({ children }: { children: ReactNode }) {
  const { mobile } = useLayout();
  return (
    <ShellContext.Provider value={{ inShell: true }}>
      <div className={`app-viewport${mobile ? ' app-viewport--mobile' : ''}`}>
        <div className="app-shell">{children}</div>
      </div>
    </ShellContext.Provider>
  );
}
