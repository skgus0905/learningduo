import {
  BottomNavBar,
  Button,
  ProfileHeader,
  StatCard,
  type NavKey,
} from '../design-system/components';
import { PhoneFrame } from './PhoneFrame';
import france from '../assets/flags/france.webp';
import userAdd from '../assets/icons/user-add.svg';
import share from '../assets/icons/share.svg';
import streak from '../assets/icons/streak.svg';
import xp from '../assets/icons/xp.svg';
import duo from '../assets/illustrations/duo.webp';
import badge from '../assets/nav/badge-bronze.webp';

/** Figma: Design Templates › "5" — 프로필 */
export function ProfileScreen({ onNavigate }: { onNavigate?: (key: NavKey) => void }) {
  return (
    <PhoneFrame bareStatusBar>
      <div className="screen">
        <div className="screen__scroll screen__scroll--profile">
          <ProfileHeader
            name="Sam"
            username="@Sam315105"
            joined="2024년 12월 가입"
            courseFlagSrc={france}
            extraCourses={5}
            following={3}
            followers={2}
          />
          <div className="profile-actions">
            <Button variant="outline" icon={<img src={userAdd} width={22} height={16} alt="" />}>
              친구 추가
            </Button>
            <Button variant="icon" aria-label="공유" icon={<img src={share} width={22} height={24} alt="" />} />
          </div>
          <section className="profile-complete">
            <div className="profile-complete__text">
              <span className="ds-text-h5">프로필을 완성해요!</span>
              <span className="ds-text-b6 profile-complete__sub">1단계 남음</span>
            </div>
            <img className="profile-complete__duo" src={duo} width={104} alt="" />
            <button type="button" className="profile-complete__btn ds-text-h7">프로필 완성하기</button>
          </section>
          <section className="profile-overview">
            <h2 className="ds-text-h3">개요</h2>
            <div className="profile-overview__grid">
              <StatCard iconSrc={streak} value={6} label="연속 학습일" />
              <StatCard iconSrc={xp} value="1,525" label="총 XP" />
              <StatCard iconSrc={badge} value="브론즈" label="현재 리그" />
              <StatCard iconSrc={xp} value={0} label="상위 3위 횟수" />
            </div>
          </section>
        </div>
        <BottomNavBar active="profile" onChange={onNavigate} />
      </div>
    </PhoneFrame>
  );
}
