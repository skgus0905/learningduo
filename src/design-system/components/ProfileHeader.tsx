import cover from '../../assets/illustrations/profile-cover.svg';

/** Figma: Components ❖ › Social cards — 프로필 상단 */
export interface ProfileHeaderProps {
  name: string;
  username: string;
  joined: string;
  courseFlagSrc: string;
  extraCourses?: number;
  following: number;
  followers: number;
  /** 내 AI 캐릭터 (넘기면 커버 위에 크게 보여요) */
  characterSrc?: string;
  nationality?: string;
  onSettings?: () => void;
}

export function ProfileHeader({
  name,
  username,
  joined,
  courseFlagSrc,
  extraCourses = 0,
  following,
  followers,
  characterSrc,
  nationality,
  onSettings,
}: ProfileHeaderProps) {
  return (
    <section className="ds-profile">
      <div className="ds-profile__cover" style={characterSrc ? undefined : { backgroundImage: `url(${cover})` }}>
        {characterSrc && <span className="ds-profile__character"><img src={characterSrc} alt="내 캐릭터" /></span>}
        <button type="button" className="ds-profile__settings" onClick={onSettings} aria-label="설정">
          <svg width="34" height="34" viewBox="0 0 24 24" aria-hidden fill="none" stroke="#4b4b4b" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12.220 2h-.440a2 2 0 0 0-2 2v.180a2 2 0 0 1-1 1.730l-.430.250a2 2 0 0 1-2 0l-.150-.080a2 2 0 0 0-2.730.730l-.220.380a2 2 0 0 0 .730 2.730l.150.100a2 2 0 0 1 1 1.720v.510a2 2 0 0 1-1 1.740l-.150.090a2 2 0 0 0-.730 2.730l.220.380a2 2 0 0 0 2.730.730l.150-.080a2 2 0 0 1 2 0l.430.250a2 2 0 0 1 1 1.730V20a2 2 0 0 0 2 2h.440a2 2 0 0 0 2-2v-.180a2 2 0 0 1 1-1.730l.430-.250a2 2 0 0 1 2 0l.150.080a2 2 0 0 0 2.730-.730l.220-.390a2 2 0 0 0-.730-2.730l-.150-.080a2 2 0 0 1-1-1.740v-.500a2 2 0 0 1 1-1.740l.150-.090a2 2 0 0 0 .730-2.730l-.220-.380a2 2 0 0 0-2.730-.730l-.150.080a2 2 0 0 1-2 0l-.430-.250a2 2 0 0 1-1-1.730V4a2 2 0 0 0-2-2z" />
            <circle cx="12" cy="12" r="3" />
          </svg>
        </button>
      </div>
      <div className="ds-profile__name">
        <span className="ds-text-h2">{name}</span>
        <span className="ds-profile__meta ds-text-b6">
          {username}
          <span className="ds-profile__dot" aria-hidden>•</span>
          {joined}
          {nationality && <><span className="ds-profile__dot" aria-hidden>•</span>{nationality}</>}
        </span>
      </div>
      <div className="ds-profile__stats">
        <div className="ds-profile__stat ds-profile__stat--courses">
          <div className="ds-profile__courses">
            <img src={courseFlagSrc} width={32} height={27} alt="" />
            {extraCourses > 0 && <span className="ds-profile__more">+{extraCourses}</span>}
          </div>
          <span className="ds-text-b3 ds-profile__caption">Courses</span>
        </div>
        <div className="ds-profile__stat">
          <span className="ds-text-h3">{following}</span>
          <span className="ds-text-b3 ds-profile__caption">Following</span>
        </div>
        <div className="ds-profile__stat ds-profile__stat--last">
          <span className="ds-text-h3">{followers}</span>
          <span className="ds-text-b3 ds-profile__caption">Followers</span>
        </div>
      </div>
    </section>
  );
}
