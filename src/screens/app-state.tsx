import { createContext, useCallback, useContext, useMemo, useState } from 'react';
import type { ReactNode } from 'react';
import { DEFAULT_ME, type Me, type ScoredProfile } from './data';

export interface ChatMsg { id: number; from: 'me' | 'partner'; t: string; ko?: string; tag?: string }
export interface Expression { t: string; ko: string; from: '레슨' | '채팅' }

/** 앱 전체에서 같이 쓰는 값 (프로필 · 파트너 · 진행 상태 · 채팅) */
export interface AppState {
  me: Me;
  patchMe: (p: Partial<Me>) => void;
  partner: ScoredProfile | null;
  setPartner: (p: ScoredProfile | null) => void;
  lessonDone: boolean;
  partnerLessonDone: boolean;
  missionDone: boolean;
  completeLesson: () => void;
  completeMission: () => void;
  expressions: Expression[];
  addExpression: (e: Expression) => void;
  messages: ChatMsg[];
  addMessage: (m: Omit<ChatMsg, 'id'>) => void;
  reset: () => void;
}

const Ctx = createContext<AppState | null>(null);
export const useApp = () => {
  const v = useContext(Ctx);
  if (!v) throw new Error('AppProvider 안에서만 쓸 수 있어요');
  return v;
};

export function AppProvider({ children, initial }: { children: ReactNode; initial?: { me?: Partial<Me>; partner?: ScoredProfile | null } }) {
  const [me, setMe] = useState<Me>({ ...DEFAULT_ME, ...initial?.me });
  const [partner, setPartner] = useState<ScoredProfile | null>(initial?.partner ?? null);
  const [lessonDone, setLessonDone] = useState(false);
  const [partnerLessonDone, setPartnerLessonDone] = useState(false);
  const [missionDone, setMissionDone] = useState(false);
  const [expressions, setExpressions] = useState<Expression[]>([]);
  const [messages, setMessages] = useState<ChatMsg[]>([]);

  const patchMe = useCallback((p: Partial<Me>) => setMe((m) => ({ ...m, ...p })), []);
  const addExpression = useCallback((e: Expression) => setExpressions((xs) => (xs.some((x) => x.t === e.t) ? xs : [...xs, e])), []);
  const addMessage = useCallback((m: Omit<ChatMsg, 'id'>) => setMessages((xs) => [...xs, { ...m, id: xs.length + 1 }]), []);
  const completeLesson = useCallback(() => {
    setLessonDone(true);
    // 상대도 곧 끝낸다고 가정 (데모)
    window.setTimeout(() => setPartnerLessonDone(true), 3500);
  }, []);
  const completeMission = useCallback(() => setMissionDone(true), []);
  const reset = useCallback(() => {
    setMe({ ...DEFAULT_ME });
    setPartner(null);
    setLessonDone(false); setPartnerLessonDone(false); setMissionDone(false);
    setExpressions([]); setMessages([]);
  }, []);

  const value = useMemo<AppState>(
    () => ({ me, patchMe, partner, setPartner, lessonDone, partnerLessonDone, missionDone, completeLesson, completeMission, expressions, addExpression, messages, addMessage, reset }),
    [me, patchMe, partner, lessonDone, partnerLessonDone, missionDone, completeLesson, completeMission, expressions, addExpression, messages, addMessage, reset],
  );
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}
