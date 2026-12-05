import { useEffect, useState } from 'react';
import type { NavKey } from '../design-system/components';
import { HomeScreen } from './HomeScreen';
import { MatchScreen } from './MatchScreen';
import { ProfileScreen } from './ProfileScreen';
import { SplashScreen } from './SplashScreen';
import { LessonScreen } from './LessonScreen';
import { ChatScreen } from './ChatScreen';

type Frame = 'Splash' | 'Home' | 'Profile' | 'Lesson' | 'Match' | 'Chat';
const SPLASH_MS = 1900;
const FADE_MS = 350;

/** 듀오링고 앱처럼: 켜면 Splash 프레임 → Home 프레임으로 넘어가고, 아래 메뉴로 화면을 오갑니다. */
export function DuoApp({ onFrame }: { onFrame?: (frame: Frame) => void }) {
  const [frame, setFrame] = useState<Frame>('Splash');
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    const t1 = window.setTimeout(() => setLeaving(true), SPLASH_MS);
    const t2 = window.setTimeout(() => setFrame('Home'), SPLASH_MS + FADE_MS);
    return () => { window.clearTimeout(t1); window.clearTimeout(t2); };
  }, []);
  useEffect(() => onFrame?.(frame), [frame, onFrame]);

  const go = (key: NavKey) => {
    if (key === 'home') setFrame('Home');
    else if (key === 'profile') setFrame('Profile');
    else if (key === 'practice') setFrame('Match');
  };

  return (
    <div className="app-stage" key={frame} data-frame={frame}>
      {frame === 'Splash' && <SplashScreen leaving={leaving} />}
      {frame === 'Home' && <HomeScreen onNavigate={go} onStartLesson={() => setFrame('Lesson')} />}
      {frame === 'Profile' && <ProfileScreen onNavigate={go} />}
      {frame === 'Lesson' && <LessonScreen onClose={() => setFrame('Home')} />}
      {frame === 'Match' && <MatchScreen onBack={() => setFrame('Home')} onMatch={() => setFrame('Chat')} />}
      {frame === 'Chat' && <ChatScreen onBack={() => setFrame('Match')} />}
    </div>
  );
}
