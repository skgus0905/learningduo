import { useState } from 'react';
import {
  BottomNavBar,
  LearningPath,
  SectionHeader,
  TopStatBar,
  type NavKey,
  type PathNode,
} from '../design-system/components';
import { PhoneFrame } from './PhoneFrame';
import france from '../assets/flags/france.webp';

/** Figma: Design Templates › "4" — 홈 (학습 경로) */
const NODES: PathNode[] = [
  { type: 'start', offset: 6 },
  { type: 'locked', offset: -42 },
  { type: 'chest', offset: -64, mascotOffset: 84 },
  { type: 'book', offset: -42 },
  { type: 'trophy', offset: 0 },
  { type: 'chest', offset: 50 },
];

export function HomeScreen({ onNavigate }: { onNavigate?: (key: NavKey) => void }) {
  const [toast, setToast] = useState(false);
  return (
    <PhoneFrame>
      <div className="screen">
        <div className="screen__top">
          <TopStatBar courseFlagSrc={france} streakDays={1} gems={505} hearts={5} />
          <SectionHeader eyebrow="SECTION 1, UNIT 1" title="상대방이랑 인사하기" />
        </div>
        <div className="screen__scroll">
          <LearningPath nodes={NODES} startLabel="START" progress={0.5} onStart={() => setToast(true)} />
        </div>
        {toast && (
          <div className="screen__toast ds-text-h7" role="status" onAnimationEnd={() => setToast(false)}>
            레슨을 시작할게요! 🦉
          </div>
        )}
        <BottomNavBar active="home" onChange={onNavigate} />
      </div>
    </PhoneFrame>
  );
}
