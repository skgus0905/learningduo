import { Button, ProfileHeader, StatCard } from '../design-system/components';
import { SubScreen } from './TabLayout';
import { useApp } from './app-state';
import { ProfileCard } from './Onboarding';
import { useBadges, useRelation } from './Board';
import { CHARACTERS, LANGS } from './data';
import duo from '../assets/illustrations/duo.svg';
import userAdd from '../assets/icons/user-add.svg';
import share from '../assets/icons/share.svg';
import streak from '../assets/icons/streak.svg';
import xp from '../assets/icons/xp.svg';
import { EmojiIcon } from './EmojiIcon';

/** 프로필 — 홈 상단의 내 프로필 버튼으로 들어와요 */
export function ProfileScreen({ onBack, onSettings, onRegenerate }: { onBack: () => void; onSettings: () => void; onRegenerate: () => void }) {
  const { me, partner, missionDone, messages } = useApp();
  const badges = useBadges();
  const rel = useRelation();
  return (
    <SubScreen title="내 프로필" onBack={onBack} className="profile">
      <div className="profile__body">
        {/* ① 설정 + AI 캐릭터 + ② 인적사항 */}
        <ProfileHeader
          name={me.name}
          username={me.handle}
          joined="2026년 12월 가입"
          nationality="대한민국"
          courseFlagSrc={LANGS[me.learn].flag}
          following={partner ? 1 : 0}
          followers={partner ? 1 : 0}
          characterSrc={CHARACTERS[me.character].src}
          onSettings={onSettings}
        />

        {/* ③ 친구 추가 · 공유 */}
        <div className="profile-actions">
          <Button variant="outline" icon={<img src={userAdd} width={22} height={16} alt="" />}>친구 추가</Button>
          <Button variant="icon" aria-label="공유" icon={<img src={share} width={22} height={24} alt="" />} />
        </div>

        {/* 캐릭터 다시 만들기 배너 */}
        <section className="profile-complete profile-regen">
          <div className="profile-complete__text">
            <b className="ds-text-h4">캐릭터를 바꿔 볼까요?</b>
            <span className="ds-text-b6 profile-complete__sub">사진으로 새로 만들 수 있어요</span>
          </div>
          <img className="profile-complete__duo" src={duo} width={84} alt="" draggable={false} />
          <button type="button" className="profile-complete__btn ds-text-h8" onClick={onRegenerate}>캐릭터 다시 만들기</button>
        </section>

        {/* ④ 듀오 · 스트릭 · 함께한 시간 · 관계 레벨 */}
        <section className="profile__section">
          <h2 className="ds-text-h3">나의 듀오</h2>
          {partner ? (
            <div className="duo-card">
              <span className="duo-card__avatar"><img src={CHARACTERS[partner.character].src} alt="" /></span>
              <div className="duo-card__text">
                <b className="ds-text-h5">{partner.name}</b>
                <span className="ds-text-b6">{partner.nationality} · 한국어 {partner.levelKo}</span>
              </div>
              <span className="duo-card__lv ds-text-b7">Lv.{rel.lv}</span>
            </div>
          ) : (
            <p className="ds-text-b6">아직 듀오가 없어요.</p>
          )}
          <div className="profile-overview__grid">
            <StatCard iconSrc={streak} value={`${missionDone ? 2 : 1}일`} label="듀오와의 스트릭" />
            <StatCard iconSrc={xp} value={`${8 + messages.length * 2}분`} label="함께한 시간" />
            <StatCard iconSrc={xp} value={`Lv.${rel.lv}`} label={rel.name} />
          </div>
        </section>

        {/* ⑤ AI 생성 자기소개 프로필 */}
        <section className="profile__section">
          <h2 className="ds-text-h3">AI 자기소개</h2>
          <ProfileCard />
          <p className="ds-text-b6 profile__note">ChatGPT가 내 대화를 읽고 만들었어요. 수정은 ‘더보기 › AI 프로필 다시 만들기’에서 해요.</p>
        </section>

        {/* ⑥ 배지 · 업적 */}
        <section className="profile__section">
          <h2 className="ds-text-h3">배지 · 업적</h2>
          <div className="badge-grid">
            {badges.map((b) => (
              <div key={b.id} className={`badge${b.earned ? '' : ' is-locked'}`}>
                <span className="badge__emoji" aria-hidden><EmojiIcon emoji={b.earned ? b.emoji : '🔒'} size={36} /></span>
                <span className="ds-text-b5">{b.title}</span>
              </div>
            ))}
          </div>
        </section>
      </div>
    </SubScreen>
  );
}
