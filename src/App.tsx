import { useEffect, useState } from 'react';
import {
  BottomNavBar,
  Button,
  ButtonFooter,
  CategoryCard,
  CategoryGrid,
  DuoSpeech,
  LanguageOption,
  ProfileHeader,
  SectionHeader,
  StatCard,
  TopNavProgress,
  type NavKey,
} from './design-system/components';
import { colors, radius, shadow, spacing, typography } from './design-system/tokens';
import './showcase.css';
import { AppProvider, BoardScreen, ChatScreen, DuoApp, HomeScreen, LessonScreen, MatchScreen, ProfileScreen, RoadmapScreen } from './screens';
import { CHARACTERS, DEFAULT_ME, recommend } from './screens/data';

import spain from './assets/flags/spain.svg';
import france from './assets/flags/france.svg';
import userAdd from './assets/icons/user-add.svg';
import share from './assets/icons/share.svg';
import streak from './assets/icons/streak.svg';
import xp from './assets/icons/xp.svg';
import one from './assets/illustrations/one.svg';
import man from './assets/illustrations/man.svg';
import cat from './assets/illustrations/cat.svg';
import boy from './assets/illustrations/boy.svg';

const PALETTES = ['feather-green', 'mask-green', 'macaw', 'cardinal', 'bee', 'fox', 'beetle', 'humpback', 'neutral'] as const;
const STEPS = ['100', '200', '300', '400', '500', '600', '700', '800', '900', '1000'] as const;

function Showcase({ initialView }: { initialView: 'screens' | 'system' }) {
  const [lang, setLang] = useState('French');
  const [word, setWord] = useState('one');
  const [nav, setNav] = useState<NavKey>('home');
  const [progress, setProgress] = useState(30);
  const [view, setView] = useState<'screens' | 'system'>(initialView);

  return (
    <div className="sc">
      <div className="sc-tabs" role="tablist">
        <button role="tab" aria-selected={view === 'screens'} className={view === 'screens' ? 'is-on' : ''} onClick={() => setView('screens')}>화면 예시</button>
        <button role="tab" aria-selected={view === 'system'} className={view === 'system' ? 'is-on' : ''} onClick={() => setView('system')}>디자인 시스템</button>
      </div>
      {view === 'screens' && (
        <AppProvider initial={{ partner: recommend(DEFAULT_ME)[0] }}>
          <div className="screens-row">
            {[
              [<HomeScreen />, '홈 · 로드맵 요약 + 스탬프'],
              [<RoadmapScreen onBack={() => {}} />, '로드맵 (AI가 계속 갱신)'],
              [<LessonScreen onExit={() => {}} onFinish={() => {}} />, '학습 · 표현 중심 레슨'],
              [<ChatScreen />, '채팅 · 배운 표현으로 실습'],
              [<BoardScreen />, '듀오보드 · Recap · 배지'],
              [<ProfileScreen onBack={() => {}} onSettings={() => {}} onRegenerate={() => {}} />, '프로필'],
              [<MatchScreen profiles={recommend(DEFAULT_ME)} onRequest={() => {}} />, '듀오 찾기 · 스와이프 (카드를 끌어 보세요)'],
            ].map(([node, label], i) => (
              <div className="screens-col" key={i}>
                {node}
                <span className="ds-text-b5 screens-col__label">{label}</span>
              </div>
            ))}
          </div>
        </AppProvider>
      )}
      {view === 'system' && (<>
      <header className="sc-hero">
        <p className="ds-text-b7 sc-eyebrow">LEARNINGDUO · DESIGN SYSTEM</p>
        <h1 className="sc-title">Duolingo Design Language</h1>
        <p className="ds-text-b3 sc-sub">
          Figma 커뮤니티 파일 “Duolingo – Unofficial Design Language”의 색상·타이포·간격·그림자·컴포넌트를 코드로 옮긴 것입니다.
        </p>
      </header>

      <section className="sc-section">
        <h2 className="ds-text-h1">Colors</h2>
        <div className="sc-palettes">
          {PALETTES.map((p) => (
            <div key={p} className="sc-palette">
              <span className="ds-text-b5 sc-palette__name">{p}</span>
              <div className="sc-palette__row">
                {STEPS.map((s) => {
                  const hex = (colors[p] as Record<string, string>)[s];
                  return (
                    <div key={s} className="sc-swatch" title={`--color-${p}-${s}  ${hex}`}>
                      <span className="sc-swatch__chip" style={{ background: hex }} />
                      <span className="sc-swatch__step">{s}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="sc-section">
        <h2 className="ds-text-h1">Typography</h2>
        <div className="sc-type">
          {Object.entries(typography).map(([k, t]) => (
            <div key={k} className="sc-type__row">
              <span className={`ds-text-${k}`}>{k.toUpperCase()} · The quick brown Duo 듀오가 말해요</span>
              <code>
                {t.family === 'display' ? 'Feather→Nunito' : 'Nunito'} {t.size}/{t.lineHeight} · {t.weight}
              </code>
            </div>
          ))}
        </div>
      </section>

      <section className="sc-section sc-grid3">
        <div>
          <h2 className="ds-text-h1">Spacing</h2>
          {Object.entries(spacing).map(([k, v]) => (
            <div key={k} className="sc-space">
              <code>spacing-{k}</code>
              <span className="sc-space__bar" style={{ width: v as number }} />
              <span className="ds-text-b6">{v as number}px</span>
            </div>
          ))}
        </div>
        <div>
          <h2 className="ds-text-h1">Radius</h2>
          <div className="sc-radius">
            {Object.entries(radius).map(([k, v]) => (
              <div key={k} className="sc-radius__item">
                <span className="sc-radius__box" style={{ borderRadius: typeof v === 'number' ? v : 999 }} />
                <code>{k}</code>
              </div>
            ))}
          </div>
        </div>
        <div>
          <h2 className="ds-text-h1">Elevation</h2>
          <div className="sc-radius">
            {Object.keys(shadow).map((k) => (
              <div key={k} className="sc-radius__item">
                <span className="sc-shadow__box" style={{ boxShadow: `var(--shadow-${k})` }} />
                <code>{k}</code>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="sc-section">
        <h2 className="ds-text-h1">Components</h2>
        <div className="sc-components">
          <div className="sc-phone">
            <TopNavProgress type="back" progress={progress} />
            <TopNavProgress type="close" progress={progress + 20} />
            <DuoSpeech>What would you like to learn?</DuoSpeech>
            <div className="sc-stack">
              <LanguageOption label="Spanish" flagSrc={spain} selected={lang === 'Spanish'} onSelect={() => setLang('Spanish')} />
              <LanguageOption label="French" flagSrc={france} selected={lang === 'French'} onSelect={() => setLang('French')} />
            </div>
            <ButtonFooter>
              <Button variant="primary" onClick={() => setProgress((p) => (p >= 80 ? 10 : p + 10))}>
                Continue
              </Button>
            </ButtonFooter>
          </div>

          <div className="sc-phone">
            <div className="sc-stack">
              <div className="sc-row">
                <Button variant="outline" icon={<img src={userAdd} width={24} height={24} alt="" />}>
                  Add friends
                </Button>
                <Button variant="icon" aria-label="공유" icon={<img src={share} width={21} height={26} alt="" />} />
              </div>
              <Button variant="primary">Get started</Button>
              <Button variant="secondary">I already have an account</Button>
              <Button variant="primary" disabled>
                Disabled
              </Button>
              <SectionHeader eyebrow="Section 1, Unit 1" title="Use basic phrases" />
              <div className="sc-row">
                <StatCard iconSrc={streak} value={6} label="Day streak" />
                <StatCard iconSrc={xp} value={1525} label="Total XP" />
              </div>
            </div>
            <BottomNavBar active={nav} onChange={setNav} />
          </div>

          <div className="sc-phone">
            <div className="sc-stack">
              <CategoryGrid>
                {[
                  { id: 'one', src: one },
                  { id: 'the man', src: man },
                  { id: 'the cat', src: cat },
                  { id: 'the boy', src: boy },
                ].map((c) => (
                  <CategoryCard
                    key={c.id}
                    illustrationSrc={c.src}
                    label={c.id}
                    selected={word === c.id}
                    onSelect={() => setWord(c.id)}
                  />
                ))}
              </CategoryGrid>
            </div>
          </div>

          <div className="sc-phone">
            <ProfileHeader
              name={DEFAULT_ME.name}
              username={DEFAULT_ME.handle}
              characterSrc={CHARACTERS[DEFAULT_ME.character].src}
              joined="Joined December 2024"
              courseFlagSrc={france}
              extraCourses={5}
              following={3}
              followers={2}
            />
            <div style={{ height: 24 }} />
            <BottomNavBar active="more" />
          </div>
        </div>
      </section>
      </>)}
    </div>
  );
}

/** 기본 주소(/)는 앱 그 자체. 디자인 시스템 문서는 #design-system, 화면 모아보기는 #screens 로 볼 수 있어요. */
export default function App() {
  const [hash, setHash] = useState(window.location.hash);
  useEffect(() => {
    const on = () => setHash(window.location.hash);
    window.addEventListener('hashchange', on);
    return () => window.removeEventListener('hashchange', on);
  }, []);
  if (hash === '#design-system') return <Showcase key="system" initialView="system" />;
  if (hash === '#screens') return <Showcase key="screens" initialView="screens" />;
  return <DuoApp />;
}
