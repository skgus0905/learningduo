import { type CSSProperties, useEffect, useRef } from "react";
import { BottomNavBar, SectionHeader } from "../design-system/components";
import type { PathNodeType } from "../design-system/components/LearningPath";
import lock from "../assets/home/lock.svg";
import book from "../assets/home/book.svg";
import trophy from "../assets/home/trophy.svg";
import avatar from "../assets/home/avatar.svg";
import flag from "../assets/home/flag-us.svg";
import streak from "../assets/home/streak.svg";
import energy from "../assets/home/energy.svg";
import duo from "../assets/home/duo.svg";
import chest from "../assets/home/chest.svg";
import { CHAPTERS, type ChapterProgress } from "./Learning";
import type { Partner, Persona } from "./Persona";
import "./duo-home.css";

interface DuoHomeProps {
	persona: Persona;
	partner: Partner;
	current: number;
	progress: ChapterProgress;
	onRoadmap: () => void;
	onProfile: (profile: "my-profile" | "partner-profile") => void;
	onMission: (index: number) => void;
}

const PATH = [
	{ type: "start", x: 49.5, y: 98, chapter: 0 },
	{ type: "locked", x: 38, y: 181, chapter: 1 },
	{ type: "chest", x: 31.5, y: 288 },
	{ type: "book", x: 38, y: 377, chapter: 2 },
	{ type: "trophy", x: 49.5, y: 453 },
	{ type: "chest", x: 64.5, y: 534 },
] as const satisfies readonly {
	type: PathNodeType;
	x: number;
	y: number;
	chapter?: number;
}[];

export function DuoHome({
	persona,
	partner,
	current,
	progress,
	onRoadmap,
	onProfile,
	onMission,
}: DuoHomeProps) {
	const chapter = CHAPTERS[current];
	const activeNode = useRef<HTMLLIElement>(null);

	useEffect(() => {
		if (current > 0) activeNode.current?.scrollIntoView({ block: "nearest" });
	}, [current]);

	return (
		<section className="duo-home" aria-label="함께 배우기 홈">
			<div className="duo-home__stats">
				<button
					type="button"
					onClick={() => onProfile("my-profile")}
					aria-label="내 프로필 보기"
				>
					<img src={avatar} alt="" width={54} height={58} />
				</button>
				<span className="duo-home__score" aria-label="영어 점수 10.0">
					<img src={flag} alt="" width={35} height={28} />
					10.0
				</span>
				<span className="duo-home__streak" aria-label="연속 학습 1일">
					<img src={streak} alt="" width={28} height={30} />1
				</span>
				<span className="duo-home__energy" aria-label="에너지 25">
					<img src={energy} alt="" width={34} height={26} />
					25
				</span>
			</div>
			<SectionHeader
				eyebrow={
					chapter ? `SECTION 1, UNIT ${current + 1}` : "SECTION 1 · 완료"
				}
				title={chapter?.title ?? "모든 챕터를 완료했어요!"}
				onGuidebook={onRoadmap}
				actionLabel="로드맵 전체보기"
			/>
			<div className="duo-home__scroll">
				<ol className="duo-home__path">
					{PATH.map((node, index) => {
						const position = {
							"--x": `${node.x}%`,
							"--y": `${node.y}px`,
						} as CSSProperties;
						if (!("chapter" in node))
							return (
								<li
									key={index}
									className="duo-home__step"
									style={position}
									aria-hidden="true"
								>
									{node.type === "chest" ? (
										<img
											className="duo-home__chest"
											src={chest}
											alt=""
											width={88}
											height={76}
										/>
									) : (
										<span className="ds-path__node">
											<img src={trophy} alt="" width={46} height={44} />
										</span>
									)}
								</li>
							);
						const stage = node.chapter;
						const active = stage === current;
						const done = stage < current;
						const title = CHAPTERS[stage].title;
						return (
							<li
								key={index}
								className="duo-home__step"
								style={position}
								ref={active ? activeNode : undefined}
							>
								{active && (
									<div className="duo-home__players">
										<button
											type="button"
											className="duo-home__avatar"
											onClick={() => onProfile("my-profile")}
											aria-label={`${persona.name} 내 프로필`}
										/>
										<button
											type="button"
											className="duo-home__avatar"
											onClick={() => onProfile("partner-profile")}
											aria-label={`${partner.name} 상대 프로필`}
										/>
									</div>
								)}
								<div
									className={active || done ? "duo-home__ring" : undefined}
									data-me={done || (active && progress.me)}
									data-partner={done || (active && progress.partner)}
								>
									{active && (
										<span
											aria-hidden="true"
											className="ds-path__tip ds-text-h7"
										>
											START
										</span>
									)}
									<button
										type="button"
										className={
											active || done ? "duo-home__split-node" : "ds-path__node"
										}
										disabled={!active && !done}
										aria-current={active ? "step" : undefined}
										aria-label={`${title} · ${active ? `시작, ${Number(progress.me) + Number(progress.partner)}/2 확인` : done ? "복습" : "잠김"}`}
										onClick={() => onMission(stage)}
									>
										{active ? null : done ? (
											<span aria-hidden="true">✓</span>
										) : (
											<img
												src={node.type === "book" ? book : lock}
												alt=""
												width={node.type === "book" ? 49 : 27}
												height={node.type === "book" ? 36 : 31}
											/>
										)}
									</button>
								</div>
							</li>
						);
					})}
				</ol>
				<img
					className="duo-home__mascot"
					src={duo}
					alt=""
					width={87}
					height={92}
				/>
			</div>
			<BottomNavBar
				active="home"
				labels={{
					quests: "로드맵",
					practice: "현재 미션",
					profile: "내 프로필",
				}}
				disabledItems={
					chapter ? ["leagues", "more"] : ["practice", "leagues", "more"]
				}
				onChange={(key) => {
					if (key === "quests") onRoadmap();
					if (key === "practice" && chapter) onMission(current);
					if (key === "profile") onProfile("my-profile");
				}}
			/>
		</section>
	);
}
