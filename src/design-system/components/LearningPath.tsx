import chest from '../../assets/nav/chest.svg';
import duo from '../../assets/illustrations/duo.webp';

/** Figma: Design Templates › Home — 레슨 경로 (시작 · 잠김 · 상자 · 가이드 · 트로피) */
export type PathNodeType = 'start' | 'locked' | 'chest' | 'book' | 'trophy';

export interface PathNode {
  type: PathNodeType;
  /** 가운데 기준 가로 이동(px). 음수는 왼쪽 */
  offset: number;
  /** 같은 줄에 듀오 마스코트를 놓을 위치(px, 가운데 기준) */
  mascotOffset?: number;
}

const ICONS: Record<Exclude<PathNodeType, 'chest'>, JSX.Element> = {
  start: (
    <svg width="38" height="36" viewBox="0 0 38 36" aria-hidden>
      <path
        d="M19 2.5l4.7 9.6 10.6 1.5-7.7 7.4 1.8 10.5L19 26.1l-9.4 5 1.8-10.5-7.7-7.4 10.6-1.5z"
        fill="#fff" stroke="#fff" strokeWidth="3" strokeLinejoin="round" style={{ filter: 'drop-shadow(0 2px 0 rgba(0,0,0,.14))' }}
      />
    </svg>
  ),
  locked: (
    <svg width="26" height="30" viewBox="0 0 26 30" aria-hidden>
      <path d="M7 12V8.5a6 6 0 0 1 12 0V12" stroke="#afafaf" strokeWidth="3.5" fill="none" />
      <rect x="2" y="12" width="22" height="16" rx="4" fill="#afafaf" />
      <circle cx="13" cy="19.5" r="2.4" fill="#e5e5e5" />
    </svg>
  ),
  book: (
    <svg width="40" height="32" viewBox="0 0 40 32" aria-hidden>
      <path d="M20 6C15 2.5 9 2.5 3 4v22c6-1.5 12-1.5 17 2 5-3.500 11-3.500 17-2V4c-6-1.500-12-1.500-17 2z" fill="#afafaf" />
      <path d="M20 6v22" stroke="#e5e5e5" strokeWidth="2.500" />
      <path d="M7 9c4-.8 8 0 11 1.500M7 14c4-.8 8 0 11 1.500M22 10.500c3-1.500 7-2.300 11-1.500M22 15.500c3-1.500 7-2.300 11-1.500" stroke="#e5e5e5" strokeWidth="1.800" strokeLinecap="round" fill="none" />
    </svg>
  ),
  trophy: (
    <svg width="40" height="40" viewBox="0 0 40 40" aria-hidden>
      <path d="M12 6h16v10a8 8 0 0 1-16 0z" fill="#afafaf" />
      <path d="M12 9H6c0 6 2.500 9 7 9M28 9h6c0 6-2.500 9-7 9" stroke="#afafaf" strokeWidth="3" fill="none" />
      <rect x="18" y="22" width="4" height="7" fill="#afafaf" />
      <rect x="12" y="29" width="16" height="5" rx="2.500" fill="#afafaf" />
    </svg>
  ),
};

/** START 스탬프를 둘러싼 게이지. 타원 모양이에요. */
const RING = { w: 116, h: 104, rx: 54, ry: 48, stroke: 8, gap: 12 };

function ringPaths() {
  const { w, h, rx, ry, gap } = RING;
  const cx = w / 2, cy = h / 2;
  const sx = rx * Math.sin((gap * Math.PI) / 180), cyy = ry * Math.cos((gap * Math.PI) / 180);
  const f = (n: number) => n.toFixed(2);
  return {
    /** 오른쪽 반 (친구) — 위에서 아래로 */
    right: `M${f(cx + sx)} ${f(cy - cyy)} A${rx} ${ry} 0 0 1 ${f(cx + sx)} ${f(cy + cyy)}`,
    /** 왼쪽 반 (나) — 위에서 아래로 */
    left: `M${f(cx - sx)} ${f(cy - cyy)} A${rx} ${ry} 0 0 0 ${f(cx - sx)} ${f(cy + cyy)}`,
    /** 한 바퀴 (혼자 할 때) — 위에서 시작해 시계 방향 */
    full: `M${cx} ${cy - ry} A${rx} ${ry} 0 1 1 ${cx} ${cy + ry} A${rx} ${ry} 0 1 1 ${cx} ${cy - ry}`,
  };
}

function Arc({ d, value, color }: { d: string; value: number; color: string }) {
  return (
    <>
      <path d={d} pathLength={100} fill="none" stroke="#e5e5e5" strokeWidth={RING.stroke} strokeLinecap="round" />
      {value > 0 && (
        <path d={d} pathLength={100} fill="none" stroke={color} strokeWidth={RING.stroke} strokeLinecap="round"
          strokeDasharray={`${Math.min(1, value) * 100} 100`} />
      )}
    </>
  );
}

function StampRing({ me, friend }: { me: number; friend?: number }) {
  const d = ringPaths();
  return (
    <svg className="ds-stamp__ring" width={RING.w} height={RING.h} viewBox={`0 0 ${RING.w} ${RING.h}`} aria-hidden>
      {friend === undefined ? (
        <Arc d={d.full} value={me} color="var(--color-beetle-300)" />
      ) : (
        <>
          <Arc d={d.left} value={me} color="var(--color-feather-green-600)" />
          <Arc d={d.right} value={friend} color="var(--color-beetle-300)" />
        </>
      )}
    </svg>
  );
}

export interface LearningPathProps {
  nodes: PathNode[];
  startLabel?: string;
  /** 내 진행도 (0~1) */
  progress?: number;
  /** 친구 진행도 (0~1). 넘기면 START 노드가 왼쪽(나) · 오른쪽(친구)으로 나뉘어 함께 하는 미션이 돼요. */
  partnerProgress?: number;
  onStart?: () => void;
}

export function LearningPath({ nodes, startLabel = '시작', progress = 0.12, partnerProgress, onStart }: LearningPathProps) {
  return (
    <div className="ds-path">
      {nodes.map((n, i) => {
        const style = { ['--x' as string]: `${n.offset}px` } as React.CSSProperties;
        return (
          <div key={i} className="ds-path__row" style={style}>
            {n.type === 'start' && (
              <div className="ds-path__start">
                <span className="ds-path__tip ds-text-h7">{startLabel}</span>
                <span className="ds-stamp__wrap">
                  <StampRing me={progress} friend={partnerProgress} />
                  <button
                    type="button"
                    className={`ds-stamp${partnerProgress === undefined ? '' : ' ds-stamp--duo'}`}
                    onClick={onStart}
                    aria-label={partnerProgress === undefined ? '레슨 시작' : '친구와 함께 레슨 시작'}
                  >
                    <span className="ds-stamp__lip" />
                    <span className="ds-stamp__face">{ICONS.start}</span>
                  </button>
                  {partnerProgress !== undefined && (
                    <>
                      <span className="ds-path__who ds-path__who--me ds-text-b7">나</span>
                      <span className="ds-path__who ds-path__who--friend ds-text-b7">친구</span>
                    </>
                  )}
                </span>
              </div>
            )}
            {n.type === 'chest' && (
              <button type="button" className="ds-path__chest" disabled aria-label="잠긴 보물상자">
                <img src={chest} width={76} height={76} alt="" />
              </button>
            )}
            {n.type !== 'start' && n.type !== 'chest' && (
              <button type="button" className="ds-path__node" disabled aria-label={n.type === 'locked' ? '잠긴 레슨' : n.type === 'book' ? '가이드' : '트로피'}>
                {ICONS[n.type]}
              </button>
            )}
            {n.mascotOffset !== undefined && (
              <img
                className="ds-path__mascot"
                style={{ ['--mx' as string]: `${n.mascotOffset - n.offset}px` } as React.CSSProperties}
                src={duo}
                width={92}
                alt="듀오"
              />
            )}
          </div>
        );
      })}
    </div>
  );
}
