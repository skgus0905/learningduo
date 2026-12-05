import { useEffect, useRef, useState } from "react";
import { Button } from "../design-system/components";
import { HomeScreen } from "../screens/HomeScreen";
import { PersonaProfile } from "./Persona";
import {
	ChapterOverview,
	CHAPTERS,
	MissionScreen,
	type ChapterProgress,
	type Role,
} from "./Learning";
import {
	Onboarding,
	PersonaEditor,
	type Partner,
	type Persona,
} from "./Onboarding";
import "./prototype.css";

type View =
	| "home"
	| "roadmap"
	| "mission"
	| "my-profile"
	| "edit"
	| "partner-profile";
const EMPTY_PROGRESS: ChapterProgress = { me: false, partner: false };
const CHAPTER_TITLES = CHAPTERS.map(({ title }) => title);

function DuoProfile({
	profile,
	own,
	onBack,
	onEdit,
	onPartner,
}: {
	profile: Persona;
	own: boolean;
	onBack: () => void;
	onEdit: () => void;
	onPartner: () => void;
}) {
	return (
		<section
			className="duo-profile"
			aria-label={own ? "내 프로필" : "상대 프로필"}
		>
			<button
				className="learning__back duo-profile__back"
				type="button"
				onClick={onBack}
				aria-label={own ? "홈으로 돌아가기" : "내 프로필로 돌아가기"}
			>
				←
			</button>
			<PersonaProfile value={profile} onEdit={own ? onEdit : undefined} />
			{own && (
				<div className="profile-actions">
					<Button variant="outline" type="button" onClick={onEdit}>
						프로필 수정
					</Button>
					<Button variant="secondary" type="button" onClick={onPartner}>
						상대 프로필
					</Button>
				</div>
			)}
		</section>
	);
}

export function Prototype() {
	const [match, setMatch] = useState<{ persona: Persona; partner: Partner }>();
	const [view, setView] = useState<View>("home");
	const [mission, setMission] = useState(0);
	const [progress, setProgress] = useState(() =>
		CHAPTERS.map(() => EMPTY_PROGRESS),
	);
	const incomplete = progress.findIndex((item) => !item.me || !item.partner);
	const current = incomplete < 0 ? CHAPTERS.length : incomplete;
	const main = useRef<HTMLElement>(null);
	const matched = Boolean(match);

	useEffect(() => {
		if (matched) main.current?.focus({ preventScroll: true });
	}, [matched, view]);

	function openMission(index: number) {
		if (index < 0 || index >= CHAPTERS.length || index > current) return;
		setMission(index);
		setView("mission");
	}

	function confirm(role: Role) {
		setProgress((items) =>
			items.map((item, index) =>
				index === mission ? { ...item, [role]: true } : item,
			),
		);
	}

	let screen;
	if (!match) {
		screen = (
			<Onboarding
				onComplete={(persona, partner) => setMatch({ persona, partner })}
			/>
		);
	} else {
		const { persona, partner } = match;
		switch (view) {
			case "roadmap":
				screen = (
					<ChapterOverview
						current={current}
						onBack={() => setView("home")}
						onSelect={(index) =>
							index === current ? setView("home") : openMission(index)
						}
					/>
				);
				break;
			case "mission":
				screen = (
					<MissionScreen
						key={mission}
						chapterIndex={mission}
						me={persona.name}
						partner={partner.name}
						progress={progress[mission]}
						onConfirm={confirm}
						onBack={() => setView("home")}
						onNext={() => setView("home")}
					/>
				);
				break;
			case "edit":
				screen = (
					<PersonaEditor
						value={persona}
						onBack={() => setView("my-profile")}
						onSave={(next) => {
							setMatch({ persona: next, partner });
							setView("my-profile");
						}}
					/>
				);
				break;
			case "my-profile":
			case "partner-profile":
				screen = (
					<DuoProfile
						profile={view === "my-profile" ? persona : partner}
						own={view === "my-profile"}
						onBack={() =>
							setView(view === "partner-profile" ? "my-profile" : "home")
						}
						onEdit={() => setView("edit")}
						onPartner={() => setView("partner-profile")}
					/>
				);
				break;
			case "home":
				screen = (
					<HomeScreen
						learning={{
							titles: CHAPTER_TITLES,
							current,
							onMission: openMission,
							onRoadmap: () => setView("roadmap"),
						}}
						onNavigate={(key) => {
							if (key === "quests") setView("roadmap");
							if (key === "practice") openMission(current);
							if (key === "profile") setView("my-profile");
						}}
					/>
				);
				break;
		}
	}

	return (
		<main className="prototype" ref={main} tabIndex={-1}>
			{screen}
		</main>
	);
}
