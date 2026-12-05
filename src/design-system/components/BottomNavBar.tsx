import home from "../../assets/nav/home.svg";
import chest from "../../assets/nav/chest.svg";
import practiceBlue from "../../assets/nav/practice-blue.svg";
import practiceGreen from "../../assets/nav/practice-green.svg";
import badge from "../../assets/nav/badge-bronze.svg";
import superIcon from "../../assets/nav/super.svg";
import profile from "../../assets/nav/profile.svg";
import more from "../../assets/nav/more.svg";

/** Figma: Components ❖ › Bottom nav bar (home / profile) */
export type NavKey =
	| "home"
	| "quests"
	| "practice"
	| "leagues"
	| "profile"
	| "more";

export interface BottomNavBarProps {
	active: NavKey;
	onChange?: (key: NavKey) => void;
	labels?: Partial<Record<NavKey, string>>;
	disabledItems?: readonly NavKey[];
}

export function BottomNavBar({
	active,
	onChange,
	labels,
	disabledItems,
}: BottomNavBarProps) {
	const items: {
		key: NavKey;
		label: string;
		icon: string;
		w: number;
		h: number;
	}[] = [
		{ key: "home", label: "홈", icon: home, w: 36, h: 36 },
		{ key: "quests", label: "보물상자", icon: chest, w: 33, h: 33 },
		{
			key: "practice",
			label: "연습",
			icon: active === "home" ? practiceBlue : practiceGreen,
			w: 42,
			h: 42,
		},
		{ key: "leagues", label: "리그", icon: badge, w: 28, h: 32 },
		// 피그마에서 홈 상태일 땐 Super 아이콘, 프로필 상태일 땐 프로필 아바타가 이 자리에 옵니다.
		{
			key: "profile",
			label: "프로필",
			icon: active === "profile" ? profile : superIcon,
			w: active === "profile" ? 32 : 37,
			h: 32,
		},
		{ key: "more", label: "더보기", icon: more, w: 34, h: 34 },
	];
	return (
		<nav className="ds-bottomnav" aria-label="하단 메뉴">
			{items.map((it) => (
				<button
					key={it.key}
					type="button"
					className={`ds-bottomnav__item${active === it.key ? " is-active" : ""}`}
					aria-current={active === it.key ? "page" : undefined}
					aria-label={labels?.[it.key] ?? it.label}
					disabled={disabledItems?.includes(it.key)}
					onClick={() => onChange?.(it.key)}
				>
					<img src={it.icon} width={it.w} height={it.h} alt="" />
				</button>
			))}
		</nav>
	);
}
