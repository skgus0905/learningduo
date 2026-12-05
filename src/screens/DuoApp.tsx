import { useEffect, useState } from 'react';
import type { NavKey } from '../design-system/components';
import { HomeScreen } from './HomeScreen';
import { MatchScreen } from './MatchScreen';
import { ProfileScreen } from './ProfileScreen';
import { SplashScreen } from './SplashScreen';

type Frame = 'Splash' | 'Home' | 'Profile' | 'Match';
/** 듀오링고 앱처럼: 켜면 "스플래시" 프레임이 뜨고, 시작하기를 누르면 "홈" 프레임으로 넘어가요. 아래 메뉴로 화면을 오갑니다. */
export function DuoApp({ onFrame }: { onFrame?: (frame: Frame) => void }) {
  const [frame, setFrame] = useState<Frame>('Splash');
  useEffect(() => onFrame?.(frame), [frame, onFrame]);

  const go = (key: NavKey) => {
    if (key === 'home') setFrame('Home');
    else if (key === 'profile') setFrame('Profile');
    else if (key === 'practice') setFrame('Match');
  };

  return (
    <div className="app-stage" key={frame} data-frame={frame}>
      {frame === 'Splash' && <SplashScreen onStart={() => setFrame('Home')} onHaveAccount={() => setFrame('Home')} />}
      {frame === 'Home' && <HomeScreen onNavigate={go} />}
      {frame === 'Profile' && <ProfileScreen onNavigate={go} />}
      {frame === 'Match' && <MatchScreen onBack={() => setFrame('Home')} />}
    </div>
  );
}
