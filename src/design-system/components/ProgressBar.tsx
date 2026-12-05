import arrowBack from '../../assets/icons/arrow-back.svg';
import closeIcon from '../../assets/icons/close.svg';

/** Figma: Top Nav bar (progress) 안의 진행 막대 */
export function ProgressBar({ value }: { value: number }) {
  const pct = Math.max(0, Math.min(100, value));
  return (
    <div
      className="ds-progress"
      role="progressbar"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round(pct)}
    >
      <div className="ds-progress__fill" style={{ width: `max(${pct}%, 18px)` }}>
        <span className="ds-progress__shine" />
      </div>
    </div>
  );
}

/**
 * Figma: Components ❖ › Top Nav bar (progress)
 *  - back  : 뒤로가기 화살표 + 진행 막대
 *  - close : X 버튼 + 진행 막대 (레슨 중)
 */
export interface TopNavProgressProps {
  type?: 'back' | 'close';
  progress: number;
  onLeading?: () => void;
}

export function TopNavProgress({ type = 'back', progress, onLeading }: TopNavProgressProps) {
  const isBack = type === 'back';
  return (
    <div className={`ds-topnav ds-topnav--${type}`}>
      <button
        type="button"
        className="ds-topnav__leading"
        onClick={onLeading}
        aria-label={isBack ? '뒤로 가기' : '닫기'}
      >
        <img
          src={isBack ? arrowBack : closeIcon}
          width={isBack ? 32 : 34}
          height={isBack ? 32 : 34}
          alt=""
        />
      </button>
      <ProgressBar value={progress} />
    </div>
  );
}
