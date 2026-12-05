import cover from "../../assets/illustrations/profile-cover.svg";
import settings from "../../assets/icons/settings.svg";

/** Figma: Components ❖ › Social cards — 프로필 상단 */
interface SocialProfileHeaderProps {
	name: string;
	username: string;
	joined: string;
	courseFlagSrc: string;
	extraCourses?: number;
	following: number;
	followers: number;
	onSettings?: () => void;
}

type ProfileHeaderProps =
	| SocialProfileHeaderProps
	| {
			name: string;
			details: { country: string; flag: string; level: string };
			onSettings?: () => void;
	  };

export function ProfileHeader(props: ProfileHeaderProps) {
	if ("details" in props) {
		const { name, details, onSettings } = props;
		return (
			<section className="ds-profile ds-profile--persona">
				<div
					className="ds-profile__cover"
					style={{ backgroundImage: `url(${cover})` }}
				>
					{onSettings && (
						<button
							type="button"
							className="ds-profile__settings"
							onClick={onSettings}
							aria-label="프로필 수정"
						>
							<img src={settings} width={31} height={31} alt="" />
						</button>
					)}
				</div>
				<div className="ds-profile__name">
					<span className="ds-text-h2">{name}</span>
					<span className="ds-profile__meta ds-text-b6">
						<span aria-hidden="true">{details.flag}</span> {details.country}
					</span>
				</div>
				<div className="ds-profile__stats">
					<div className="ds-profile__stat">
						<span className="ds-text-h5">{details.level}</span>
						<span className="ds-text-b3 ds-profile__caption">학습 수준</span>
					</div>
				</div>
			</section>
		);
	}

	return <SocialProfileHeader {...props} />;
}

function SocialProfileHeader({
	name,
	username,
	joined,
	courseFlagSrc,
	extraCourses = 0,
	following,
	followers,
	onSettings,
}: SocialProfileHeaderProps) {
	return (
		<section className="ds-profile">
			<div
				className="ds-profile__cover"
				style={{ backgroundImage: `url(${cover})` }}
			>
				<button
					type="button"
					className="ds-profile__settings"
					onClick={onSettings}
					aria-label="설정"
				>
					<img src={settings} width={31} height={31} alt="" />
				</button>
			</div>
			<div className="ds-profile__name">
				<span className="ds-text-h2">{name}</span>
				<span className="ds-profile__meta ds-text-b6">
					{username}
					<span className="ds-profile__dot" aria-hidden>
						•
					</span>
					{joined}
				</span>
			</div>
			<div className="ds-profile__stats">
				<div className="ds-profile__stat ds-profile__stat--courses">
					<div className="ds-profile__courses">
						<img src={courseFlagSrc} width={32} height={27} alt="" />
						{extraCourses > 0 && (
							<span className="ds-profile__more">+{extraCourses}</span>
						)}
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
