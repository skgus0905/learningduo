/**
 * 친구와 함께 하는 상단 바 (Duolingo for Two)
 *  1. 내 프로필 (누르면 프로필로)
 *  2. 내가 배우는 언어 / 친구가 배우는 언어
 *  3. 친구와 함께 이어가는 스트릭
 *  4. 에너지
 */
export interface PartnerStatBarProps {
  /** 내 캐릭터 그림 (없으면 기본 아바타) */
  avatarSrc?: string;
  myFlagSrc: string;
  friendFlagSrc: string;
  streakDays: number;
  energy: number;
  onProfile?: () => void;
  onCourse?: () => void;
  onStreak?: () => void;
  onEnergy?: () => void;
}

function Avatar({ src }: { src?: string }) {
  if (src) return <span className="ds-pbar__avatar"><img src={src} width={46} height={46} alt="" /></span>;
  return (
    <svg width="46" height="46" viewBox="0 0 46 46" aria-hidden>
      <circle cx="23" cy="23" r="23" fill="#ddf4ff" />
      <path d="M23 9.500c4.700 0 8.200 3.500 8.200 8.200 0 3-1.500 5.600-3.800 7.100 5.600 1.300 9.600 5.200 9.600 11.200v1H9v-1c0-6 4-9.900 9.600-11.200-2.300-1.500-3.800-4.100-3.800-7.100 0-4.700 3.500-8.200 8.200-8.200z" fill="#84d8ff" />
      <circle cx="35" cy="35" r="8" fill="#1cb0f6" stroke="#fff" strokeWidth="2" />
      <path d="M35 31.500v7M31.500 35h7" stroke="#fff" strokeWidth="2.200" strokeLinecap="round" />
    </svg>
  );
}

function Flame() {
  return (
    <svg width="30" height="34" viewBox="0 0 30 34" aria-hidden>
      <path d="M15 1c1 5 7 8 7 16a7 7 0 0 1-14 0c0-3 1.500-4.500 2.500-6C11 14 13 14 13 11c0-4 1-7 2-10z" fill="#ff9600" />
      <path d="M15 19c2 2 3.500 3 3.500 5.500a3.500 3.500 0 0 1-7 0c0-2.500 1.500-3.500 3.500-5.500z" fill="#ffc800" />
      {/* 나(초록) + 친구(보라) 둘이 함께 이어간다는 표시 */}
      <circle cx="19" cy="28" r="4.500" fill="#58cc02" stroke="#fff" strokeWidth="1.600" />
      <circle cx="25" cy="28" r="4.500" fill="#ce82ff" stroke="#fff" strokeWidth="1.600" />
    </svg>
  );
}

function Energy() {
  return (
    <svg width="40" height="28" viewBox="0 0 40 28" aria-hidden>
      <rect x="1" y="3" width="31" height="22" rx="7" fill="#f78ad3" />
      <rect x="34" y="10" width="4" height="8" rx="2" fill="#f78ad3" />
      <path d="M18 6l-6.500 9H17l-2 7 7.500-10H17z" fill="#fff" />
    </svg>
  );
}

export function PartnerStatBar({
  avatarSrc, myFlagSrc, friendFlagSrc, streakDays, energy, onProfile, onCourse, onStreak, onEnergy,
}: PartnerStatBarProps) {
  return (
    <div className="ds-pbar">
      <button type="button" className="ds-pbar__profile" onClick={onProfile} aria-label="내 프로필">
        <Avatar src={avatarSrc} />
      </button>
      <button type="button" className="ds-pbar__item ds-pbar__langs" onClick={onCourse} aria-label="내가 배우는 언어와 친구가 배우는 언어">
        <img className="ds-pbar__flag ds-pbar__flag--me" src={myFlagSrc} width={36} height={27} alt="" />
        <img className="ds-pbar__flag ds-pbar__flag--friend" src={friendFlagSrc} width={36} height={27} alt="" />
      </button>
      <button type="button" className="ds-pbar__item ds-pbar__streak ds-text-h6" onClick={onStreak} aria-label="친구와 함께 하는 스트릭">
        <Flame />
        {streakDays}
      </button>
      <button type="button" className="ds-pbar__item ds-pbar__energy ds-text-h6" onClick={onEnergy} aria-label="에너지">
        <Energy />
        {energy}
      </button>
    </div>
  );
}
