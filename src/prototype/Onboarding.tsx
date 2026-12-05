import { useEffect, useLayoutEffect, useRef, useState } from "react";
import {
	Button,
	ButtonFooter,
	DuoSpeech,
	TopNavProgress,
} from "../design-system/components";
import duo from "../assets/illustrations/duo.svg";
import { MatchScreen } from "../screens/MatchScreen";
import { SplashScreen } from "../screens/SplashScreen";
import {
	COUNTRIES,
	LEVELS,
	countryFlag,
	type Partner,
	type Persona,
} from "./Persona";
import { GptConnection } from "./GptConnection";
import "./onboarding.css";

export type { Partner, Persona } from "./Persona";

const EMPTY_PERSONA: Persona = { name: "", country: "", level: "", intro: "" };
const STEPS = [
	["name", "이름", "이름을 알려주세요!"],
	["country", "국적", "어느 나라에서 오셨나요?"],
	["level", "학습 수준", "지금 실력은 어느 정도인가요?"],
] as const;

type Field = (typeof STEPS)[number][0];

function PersonaField({
	field,
	value,
	onChange,
}: {
	field: Field;
	value: string;
	onChange?: (value: string) => void;
}) {
	const label = STEPS.find(([key]) => field === key)?.[1];
	const options =
		field === "country"
			? COUNTRIES.map(({ code, name }) => [
					code,
					`${countryFlag(code)} ${name}`,
				])
			: LEVELS.map(([code, name]) => [code, `${code} · ${name}`]);
	const detail =
		field === "level"
			? LEVELS.find(([code]) => code === value)?.[2]
			: undefined;
	return (
		<label className="persona-field">
			<span>{label}</span>
			{field === "name" ? (
				<input
					autoComplete="given-name"
					required
					maxLength={28}
					value={value}
					onChange={(event) => onChange?.(event.target.value)}
				/>
			) : (
				<select
					required
					value={value}
					onChange={(event) => onChange?.(event.target.value)}
				>
					<option value="" disabled>
						선택해 주세요
					</option>
					{options.map(([code, title]) => (
						<option key={code} value={code}>
							{title}
						</option>
					))}
				</select>
			)}
			{detail && <small>{detail}</small>}
		</label>
	);
}

export function PersonaEditor({
	value,
	onSave,
	onBack,
}: {
	value: Persona;
	onSave: (persona: Persona) => void;
	onBack: () => void;
}) {
	const [draft, setDraft] = useState(value);
	return (
		<form
			className="onboarding onboarding__form"
			onSubmit={(event) => {
				event.preventDefault();
				if (draft.name.trim())
					onSave({
						...draft,
						name: draft.name.trim(),
						intro: draft.intro.trim(),
					});
			}}
		>
			<button
				type="button"
				className="learning__back"
				aria-label="뒤로 가기"
				onClick={onBack}
			>
				←
			</button>
			<h1 className="ds-text-h3">프로필 수정</h1>
			{STEPS.map(([field]) => (
				<PersonaField
					key={field}
					field={field}
					value={draft[field]}
					onChange={(next) => setDraft({ ...draft, [field]: next })}
				/>
			))}
			<label className="persona-field">
				<span>AI 자기소개</span>
				<textarea
					maxLength={300}
					rows={3}
					value={draft.intro}
					onChange={(event) =>
						setDraft({ ...draft, intro: event.target.value })
					}
				/>
			</label>
			<Button type="submit" disabled={!draft.name.trim()}>
				저장하기
			</Button>
		</form>
	);
}

function PersonaSetup({
	persona,
	onChange,
	anchor,
	onPage,
	onBack,
	onComplete,
}: {
	persona: Persona;
	onChange: (persona: Persona) => void;
	anchor: number;
	onPage: (anchor: number) => void;
	onBack: () => void;
	onComplete: () => void;
}) {
	const [starts, setStarts] = useState([0]);
	const viewport = useRef<HTMLDivElement>(null);
	const measure = useRef<HTMLDivElement>(null);
	const page = useRef<HTMLElement>(null);

	useLayoutEffect(() => {
		const space = viewport.current;
		const fields = measure.current;
		if (!space || !fields) return;
		const measurePages = () => {
			if (!space.clientHeight) return;
			const next = [0];
			const rows = [...fields.children].map((row) =>
				row.getBoundingClientRect(),
			);
			const bounds = fields.getBoundingClientRect();
			const padding =
				rows[0].top - bounds.top + bounds.bottom - rows[rows.length - 1].bottom;
			let start = 0;
			for (let i = 1; i < rows.length; i++) {
				if (rows[i].bottom - rows[start].top + padding > space.clientHeight) {
					next.push(i);
					start = i;
				}
			}
			setStarts((previous) =>
				previous.join() === next.join() ? previous : next,
			);
		};
		measurePages();
		const observer = new ResizeObserver(measurePages);
		observer.observe(space);
		observer.observe(fields);
		return () => observer.disconnect();
	}, []);

	const pageIndex = starts.findIndex(
		(start, index) =>
			anchor >= start && anchor < (starts[index + 1] ?? STEPS.length),
	);
	const start = starts[pageIndex];
	const end = starts[pageIndex + 1] ?? STEPS.length;
	const firstMissing = STEPS.findIndex(([field]) => !persona[field].trim());
	const visibleEnd = firstMissing < 0 ? end : Math.min(end, firstMissing + 1);
	const pageReady = STEPS.slice(start, end).every(([field]) =>
		Boolean(persona[field].trim()),
	);
	const completed = STEPS.filter(([field]) => persona[field].trim()).length;
	const promptIndex =
		firstMissing < 0
			? end - 1
			: Math.max(start, Math.min(firstMissing, end - 1));

	useEffect(() => {
		page.current?.focus({ preventScroll: true });
		viewport.current?.scrollTo(0, 0);
	}, [anchor]);

	return (
		<section
			className="onboarding onboarding__funnel"
			ref={page}
			tabIndex={-1}
			aria-label="페르소나 설정"
		>
			<TopNavProgress
				progress={(completed / STEPS.length) * 100}
				onLeading={() =>
					pageIndex > 0 ? onPage(starts[pageIndex - 1]) : onBack()
				}
			/>
			<DuoSpeech>{STEPS[promptIndex][2]}</DuoSpeech>
			<form
				onSubmit={(event) => {
					event.preventDefault();
					if (!pageReady) return;
					if (end < STEPS.length) onPage(end);
					else if (completed === STEPS.length) onComplete();
				}}
			>
				<div className="onboarding__field-window" ref={viewport}>
					<div className="onboarding__form">
						{STEPS.slice(start, visibleEnd).map(([field]) => (
							<PersonaField
								key={field}
								field={field}
								value={persona[field]}
								onChange={(value) => onChange({ ...persona, [field]: value })}
							/>
						))}
					</div>
					{/* Reserve room for the level description before that select is filled. */}
					<fieldset className="onboarding__measure" disabled aria-hidden="true">
						<div className="onboarding__form" ref={measure}>
							{STEPS.map(([field]) => (
								<PersonaField
									key={field}
									field={field}
									value={field === "level" ? "B2" : ""}
								/>
							))}
						</div>
					</fieldset>
				</div>
				<ButtonFooter>
					<Button type="submit" disabled={!pageReady}>
						계속하기
					</Button>
				</ButtonFooter>
			</form>
		</section>
	);
}

export function Onboarding({
	onComplete,
}: {
	onComplete: (persona: Persona, partner: Partner) => void;
}) {
	const [screen, setScreen] = useState<
		"splash" | "connecting" | "setup" | "discover" | "waiting" | "accepted"
	>("splash");
	const [setupAnchor, setSetupAnchor] = useState(0);
	const [persona, setPersona] = useState(EMPTY_PERSONA);
	const [index, setIndex] = useState(0);
	const [partner, setPartner] = useState<Partner>();
	const page = useRef<HTMLElement>(null);
	useEffect(() => {
		if (screen === "waiting" || screen === "accepted") page.current?.focus();
	}, [screen]);

	useEffect(() => {
		if (screen === "waiting") {
			const timer = window.setTimeout(() => setScreen("accepted"), 5000);
			return () => window.clearTimeout(timer);
		}
		if (screen === "accepted" && partner) {
			const timer = window.setTimeout(() => onComplete(persona, partner), 1500);
			return () => window.clearTimeout(timer);
		}
	}, [screen, partner, persona, onComplete]);

	if (screen === "splash")
		return (
			<SplashScreen
				onStart={() => setScreen("connecting")}
				onHaveAccount={() => setScreen("setup")}
			/>
		);

	if (screen === "connecting")
		return (
			<GptConnection
				connectingText="ChatGPT와 연결하고 있어요..."
				connectedText="ChatGPT와 연결되었어요!"
				onComplete={() => setScreen("setup")}
			/>
		);

	if (screen === "setup")
		return (
			<PersonaSetup
				persona={persona}
				onChange={setPersona}
				anchor={setupAnchor}
				onPage={setSetupAnchor}
				onBack={() => {
					setSetupAnchor(0);
					setScreen("splash");
				}}
				onComplete={() => {
					setPersona({ ...persona, name: persona.name.trim() });
					setScreen("discover");
				}}
			/>
		);

	if (screen === "waiting" || screen === "accepted")
		return (
			<section
				className="onboarding onboarding__waiting"
				ref={page}
				tabIndex={-1}
				aria-live="polite"
			>
				<img src={duo} alt="" width="175" />
				{screen === "waiting" ? (
					<>
						<h1>신청을 보냈어요!</h1>
						<p>{partner?.name}님의 수락을 기다리고 있어요.</p>
						<Button
							type="button"
							variant="secondary"
							onClick={() => {
								setPartner(undefined);
								setScreen("discover");
							}}
						>
							신청 취소
						</Button>
					</>
				) : (
					<>
						<h1>수락되었어요!</h1>
						<p>{partner?.name}님과 파트너가 되었어요!</p>
					</>
				)}
			</section>
		);

	return (
		<MatchScreen
			index={index}
			onIndexChange={setIndex}
			onBack={() => {
				setSetupAnchor(STEPS.length - 1);
				setScreen("setup");
			}}
			onMatch={(profile) => {
				setPartner({
					id: profile.id,
					name: profile.name,
					country: profile.countryCode,
					level: profile.learning.level.split(" · ")[0],
					intro: profile.aiIntro,
				});
				setScreen("waiting");
			}}
		/>
	);
}
