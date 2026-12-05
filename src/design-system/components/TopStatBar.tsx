import streak from '../../assets/icons/streak.svg';

/** Figma: Design Templates › Home — 상단 상태 바 (코스 국기 · 연속 학습 · 젬 · 하트) */
export interface TopStatBarProps {
  courseFlagSrc: string;
  streakDays: number;
  gems: number;
  hearts: number;
  onCourse?: () => void;
}

function Gem() {
  return (
    <svg width="24" height="28" viewBox="0 0 24 28" aria-hidden>
      <path d="M12 1 22 6.5v11L12 27 2 17.5v-11z" fill="#58cc02" />
      <path d="M12 1 22 6.5 12 12 2 6.5z" fill="#89e219" />
      <path d="M12 12v15L2 17.5v-11z" fill="#58cc02" />
      <path d="M12 12v15l10-9.5v-11z" fill="#43a700" />
    </svg>
  );
}

function Heart() {
  return (
    <svg width="28" height="25" viewBox="0 0 28 25" aria-hidden>
      <path
        d="M14 24C6 18 1 13.6 1 8.2 1 4.2 4 1.2 7.8 1.2c2.4 0 4.5 1.2 6.2 3.4 1.7-2.2 3.8-3.4 6.2-3.4C24 1.2 27 4.2 27 8.2 27 13.6 22 18 14 24z"
        fill="#ff4b4b"
      />
      <path d="M7 6.2c1.2-1 2.6-1.1 3.4-.4" stroke="#ff9a9a" strokeWidth="2" strokeLinecap="round" fill="none" />
    </svg>
  );
}

export function TopStatBar({ courseFlagSrc, streakDays, gems, hearts, onCourse }: TopStatBarProps) {
  return (
    <div className="ds-topstat">
      <button type="button" className="ds-topstat__course" onClick={onCourse} aria-label="코스 선택">
        <img src={courseFlagSrc} width={34} height={28} alt="" />
      </button>
      <div className="ds-topstat__items">
        <span className="ds-topstat__item ds-topstat__item--streak ds-text-h6">
          <img src={streak} height={24} alt="" />
          {streakDays}
        </span>
        <span className="ds-topstat__item ds-topstat__item--gems ds-text-h6">
          <Gem />
          {gems}
        </span>
        <span className="ds-topstat__item ds-topstat__item--hearts ds-text-h6">
          <Heart />
          {hearts}
        </span>
      </div>
    </div>
  );
}
