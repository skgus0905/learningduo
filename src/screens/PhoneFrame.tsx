import { createContext, useContext } from 'react';
import type { ReactNode } from 'react';

/** 앱 셸(390×844 앱 화면 틀) 안에 있는지 알려줘요 */
export const ShellContext = createContext<{ inShell: boolean }>({ inShell: false });
export const useShell = () => useContext(ShellContext);

/** 지금 적용 중인 배율 (드래그 거리 보정용) */
export function currentScale() {
  const v = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--s'));
  return Number.isFinite(v) && v > 0 ? v : 1;
}

/** 화면 하나를 담는 틀. 앱 셸 안에서는 그대로 채우고, 쇼케이스(#screens)에서는 390×844 카드로 보여요. */
export function PhoneFrame({ children }: { children: ReactNode; bareStatusBar?: boolean }) {
  const { inShell } = useShell();
  return <div className={inShell ? 'screen-host' : 'app-frame'}>{children}</div>;
}
