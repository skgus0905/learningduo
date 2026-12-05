import cover from '../../assets/illustrations/profile-cover.webp';
import settings from '../../assets/icons/settings.svg';

/** Figma: Components ❖ › Social cards — 프로필 상단 */
export interface ProfileHeaderProps {
  name: string;
  username: string;
  joined: string;
  courseFlagSrc: string;
  extraCourses?: number;
  following: number;
  followers: number;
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
  onSettings,
}: ProfileHeaderProps) {
  return (
    <section className="ds-profile">
      <div className="ds-profile__cover" style={{ backgroundImage: `url(${cover})` }}>
        <button type="button" className="ds-profile__settings" onClick={onSettings} aria-label="설정">
          <img src={settings} width={31} height={31} alt="" />
        </button>
      </div>
      <div className="ds-profile__name">
        <span className="ds-text-h2">{name}</span>
        <span className="ds-profile__meta ds-text-b6">
          {username}
          <span className="ds-profile__dot" aria-hidden>•</span>
          {joined}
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
