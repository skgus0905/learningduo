import { useEffect, useMemo, useState } from 'react';
import type { NavKey } from '../design-system/components';
import { AppProvider, useApp } from './app-state';
import { AppShell } from './AppShell';
import { BoardScreen } from './Board';
import { ChatScreen } from './Chat';
import { DEFAULT_ME, recommend } from './data';
import { HomeScreen } from './HomeScreen';
import { LessonScreen } from './Lesson';
import { MatchScreen } from './MatchScreen';
import { MoreScreen } from './More';
import { Onboarding } from './Onboarding';
import { ProfileScreen } from './Profile';
import { GuideScreen, RoadmapScreen } from './Roadmap';
import { SplashScreen } from './SplashScreen';
import { WaitingScreen } from './Waiting';

export type Frame =
  | 'Splash' | 'Onboarding' | 'Match' | 'Waiting'
  | 'Home' | 'Roadmap' | 'Guide' | 'Profile' | 'Lesson' | 'Chat' | 'Board' | 'More';

const FRAMES: Frame[] = ['Splash', 'Onboarding', 'Match', 'Waiting', 'Home', 'Roadmap', 'Guide', 'Profile', 'Lesson', 'Chat', 'Board', 'More'];

/**
 * 듀오링고 앱처럼: 켜면 "스플래시" → 온보딩 → 듀오 찾기 → (신청·대기) → 홈.
 * 아래 메뉴: 홈 · 채팅 · 듀오보드 · 더보기
 * 개발 확인용: 주소 끝에 ?start=Home 처럼 붙이면 해당 화면(듀오가 정해진 상태)에서 시작해요.
 */
export function DuoApp({ onFrame }: { onFrame?: (frame: Frame) => void }) {
  const start = new URLSearchParams(window.location.search).get('start') as Frame | null;
  const seeded = start && FRAMES.includes(start) && start !== 'Splash' && start !== 'Onboarding';
  const initialPartner = useMemo(() => (seeded ? recommend(DEFAULT_ME)[0] : null), [seeded]);
  return (
    <AppProvider initial={{ partner: initialPartner }}>
      <Flow initial={seeded ? (start as Frame) : 'Splash'} onFrame={onFrame} />
    </AppProvider>
  );
}

function Flow({ initial, onFrame }: { initial: Frame; onFrame?: (frame: Frame) => void }) {
  const { me, partner, setPartner, reset } = useApp();
  const [frame, setFrame] = useState<Frame>(initial);
  /** 온보딩을 어느 단계부터 시작할지 / 끝나면 어디로 갈지 */
  const [onb, setOnb] = useState({ startAt: 0, redo: false });
  useEffect(() => onFrame?.(frame), [frame, onFrame]);
  useEffect(() => {
    document.body.classList.add('is-app');
    return () => document.body.classList.remove('is-app');
  }, []);

  const tab = (key: NavKey) => setFrame(({ home: 'Home', chat: 'Chat', board: 'Board', more: 'More' } as const)[key]);
  const redo = (startAt: number) => { setOnb({ startAt, redo: true }); setFrame('Onboarding'); };

  return (
    <AppShell>
      <div className="app-stage" key={frame + (frame === 'Onboarding' ? onb.startAt : '')} data-frame={frame}>
        {frame === 'Splash' && (
          <SplashScreen
            onStart={() => { setOnb({ startAt: 0, redo: false }); setFrame('Onboarding'); }}
            onHaveAccount={() => { setPartner(recommend(me)[0]); setFrame('Home'); }}
          />
        )}
        {frame === 'Onboarding' && (
          <Onboarding
            startAt={onb.startAt}
            onExit={() => setFrame(onb.redo ? 'Home' : 'Splash')}
            onDone={() => setFrame(onb.redo ? 'Home' : 'Match')}
          />
        )}
        {frame === 'Match' && (
          <MatchScreen
            profiles={recommend(me)}
            onRequest={(p) => { setPartner(p); setFrame('Waiting'); }}
            onBack={partner ? () => setFrame('Home') : undefined}
          />
        )}
        {frame === 'Waiting' && <WaitingScreen onCancel={() => setFrame('Match')} onReady={() => setFrame('Home')} />}
        {frame === 'Home' && (
          <HomeScreen
            onNavigate={tab}
            onProfile={() => setFrame('Profile')}
            onOpenRoadmap={() => setFrame('Roadmap')}
            onOpenGuide={() => setFrame('Guide')}
            onStartLesson={() => setFrame('Lesson')}
          />
        )}
        {frame === 'Roadmap' && <RoadmapScreen onBack={() => setFrame('Home')} />}
        {frame === 'Guide' && <GuideScreen onBack={() => setFrame('Home')} />}
        {frame === 'Profile' && <ProfileScreen onBack={() => setFrame('Home')} onSettings={() => setFrame('More')} onRegenerate={() => redo(5)} />}
        {frame === 'Lesson' && <LessonScreen onExit={() => setFrame('Home')} onFinish={(to) => setFrame(to === 'chat' ? 'Chat' : 'Home')} />}
        {frame === 'Chat' && <ChatScreen onNavigate={tab} onStartLesson={() => setFrame('Lesson')} />}
        {frame === 'Board' && <BoardScreen onNavigate={tab} />}
        {frame === 'More' && (
          <MoreScreen
            onNavigate={tab}
            onProfile={() => setFrame('Profile')}
            onRegenerate={() => redo(5)}
            onFindDuo={() => setFrame('Match')}
            onLogout={() => { reset(); setFrame('Splash'); }}
          />
        )}
      </div>
    </AppShell>
  );
}
