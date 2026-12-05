import { useEffect, useRef, useState } from "react";
import {
	BottomNavBar,
	LearningPath,
	SectionHeader,
	TopStatBar,
	type NavKey,
	type PathNode,
} from "../design-system/components";
import { PhoneFrame } from "./PhoneFrame";
import france from "../assets/flags/france.svg";

/** Figma: Design Templates › "4" — 홈 (학습 경로) */
const NODES: PathNode[] = [
	{ type: "start", offset: 6 },
	{ type: "locked", offset: -42 },
	{ type: "chest", offset: -64, mascotOffset: 84 },
	{ type: "book", offset: -42 },
	{ type: "trophy", offset: 0 },
	{ type: "chest", offset: 50 },
];

interface HomeLearning {
	titles: readonly string[];
	current: number;
	onMission: (index: number) => void;
	onRoadmap: () => void;
}

export function HomeScreen({
	onNavigate,
	learning,
}: {
	onNavigate?: (key: NavKey) => void;
	learning?: HomeLearning;
}) {
	const [toast, setToast] = useState(false);
	const scroll = useRef<HTMLDivElement>(null);
	const current = learning?.current ?? 0;
	const title = learning ? learning.titles[current] : "상대방이랑 인사하기";
	const nodes = learning
		? NODES.map((node, index): PathNode => {
				const stage = [0, 1, -1, 2, -1, -1][index];
				if (stage < 0) return node;
				const label = learning.titles[stage];
				if (stage === current)
					return { ...node, type: "start", label: `${label} 시작` };
				return {
					...node,
					type: node.type === "start" ? "locked" : node.type,
					label: `${label} ${stage < current ? "복습" : "잠김"}`,
					onReview:
						stage < current ? () => learning.onMission(stage) : undefined,
				};
			})
		: NODES;

	useEffect(() => {
		if (current > 0)
			scroll.current
				?.querySelector('[aria-current="step"]')
				?.scrollIntoView({ block: "nearest" });
	}, [current]);
	return (
		<PhoneFrame>
			<div className="screen" data-frame="Home">
				<div className="screen__top">
					<TopStatBar
						courseFlagSrc={france}
						streakDays={1}
						gems={505}
						hearts={5}
					/>
					<SectionHeader
						eyebrow={
							title ? `SECTION 1, UNIT ${current + 1}` : "SECTION 1 · 완료"
						}
						title={title ?? "모든 챕터를 완료했어요!"}
						onGuidebook={learning?.onRoadmap}
						actionLabel={learning ? "로드맵 전체보기" : undefined}
					/>
				</div>
				<div className="screen__scroll" ref={scroll}>
					<LearningPath
						nodes={nodes}
						startLabel="START"
						progress={0.5}
						onStart={() =>
							learning ? learning.onMission(current) : setToast(true)
						}
					/>
				</div>
				{toast && (
					<div
						className="screen__toast ds-text-h7"
						role="status"
						onAnimationEnd={() => setToast(false)}
					>
						레슨을 시작할게요! 🦉
					</div>
				)}
				<BottomNavBar
					active="home"
					onChange={onNavigate}
					labels={
						learning
							? {
									quests: "로드맵",
									practice: "현재 미션",
									profile: "내 프로필",
								}
							: undefined
					}
					disabledItems={
						learning
							? title
								? ["leagues", "more"]
								: ["practice", "leagues", "more"]
							: undefined
					}
				/>
			</div>
		</PhoneFrame>
	);
}
