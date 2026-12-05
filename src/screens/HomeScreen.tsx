import {
  LearningPath,
  SectionHeader,
  PartnerStatBar,
  type NavKey,
  type PathNode,
} from '../design-system/components';
import { TabLayout } from './TabLayout';
import { useApp } from './app-state';
import { CHARACTERS, KOREAN_FLAG, LANGS, levelTitle } from './data';

/** Figma: Design Templates › "4" — 홈 (학습 경로) */
const NODES: PathNode[] = [
  { type: 'start', offset: 6 },
  { type: 'locked', offset: -42 },
  { type: 'chest', offset: -64, mascotOffset: 84 },
  { type: 'book', offset: -42 },
  { type: 'trophy', offset: 0 },
  { type: 'chest', offset: 50 },
  { type: 'locked', offset: 12 },
  { type: 'locked', offset: -34 },
  { type: 'book', offset: -52 },
  { type: 'locked', offset: -16 },
  { type: 'chest', offset: 40 },
  { type: 'trophy', offset: 0 },
];

export interface HomeHandlers {
  onNavigate?: (key: NavKey) => void;
  onProfile?: () => void;
  onOpenRoadmap?: () => void;
  onOpenGuide?: () => void;
  onStartLesson?: () => void;
}

/** 지금까지의 진행 상태에 따른 "목표 수준까지" 퍼센트 (데모 계산) */
export const levelPct = (lessonDone: boolean, missionDone: boolean) => (missionDone ? 24 : lessonDone ? 16 : 6);

export function HomeScreen({ onNavigate, onProfile, onOpenRoadmap, onOpenGuide, onStartLesson }: HomeHandlers) {
  const { me, partner, lessonDone, partnerLessonDone, missionDone } = useApp();
  const meP = missionDone ? 1 : lessonDone ? 0.75 : 0;
  const friendP = missionDone ? 1 : partnerLessonDone ? 0.75 : 0.25;
  const pct = levelPct(lessonDone, missionDone);
  return (
    <TabLayout active="home" onNavigate={onNavigate}>
      <div className="screen__top">
        <PartnerStatBar
          avatarSrc={CHARACTERS[me.character].src}
          myFlagSrc={LANGS[me.learn].flag}
          friendFlagSrc={KOREAN_FLAG}
          streakDays={missionDone ? 2 : 1}
          energy={25}
          onProfile={onProfile}
        />
        <SectionHeader
          eyebrow={missionDone ? 'SECTION 1, UNIT 2' : 'SECTION 1, UNIT 1'}
          title={missionDone ? '영화 이야기 이어가기' : '취향 물어보기'}
          onOpen={onOpenRoadmap}
          onGuidebook={onOpenGuide}
        >
          <span className="roadmap-sum">
            <span className="ds-text-b6">{partner?.name ?? '듀오'}와 함께 · {levelTitle(me.level).split(' · ')[1]} → {me.target}</span>
            <span className="roadmap-sum__row">
              <span className="roadmap-sum__bar"><i style={{ width: `${pct}%` }} /></span>
              <b className="ds-text-b7">{pct}%</b>
            </span>
          </span>
        </SectionHeader>
      </div>
      <div className="screen__scroll">
        <LearningPath
          nodes={NODES}
          startLabel={missionDone ? '다음 유닛' : 'START'}
          progress={meP}
          partnerProgress={friendP}
          onStart={onStartLesson}
        />
      </div>
    </TabLayout>
  );
}
