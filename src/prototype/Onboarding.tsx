import { type PointerEvent, useEffect, useRef, useState } from "react";
import {
	Button,
	ButtonFooter,
	DuoSpeech,
	TopNavProgress,
} from "../design-system/components";
import duo from "../assets/illustrations/duo.svg";
import splashArt from "../assets/illustrations/splash-art.svg";
import splashWordmark from "../assets/illustrations/splash-wordmark.svg";
import {
	COUNTRIES,
	LEVELS,
	PersonaProfile,
	countryFlag,
	type Partner,
	type Persona,
} from "./Persona";
import { GptConnection } from "./GptConnection";
import "./onboarding.css";

export type { Partner, Persona } from "./Persona";

const PARTNERS: Partner[] = [
	{
		id: "alex",
		name: "Alex",
		country: "CA",
		level: "B1",
		intro:
			"저는 매일 아침 커피를 마시며 짧게 회화를 연습해요. 일상 이야기를 편하게 나눌 파트너와 함께하고 싶어요.",
	},
	{
		id: "sofia",
		name: "Sofía",
		country: "MX",
		level: "A2",
		intro:
			"영화와 드라마를 좋아해서 자주 나오는 표현을 익히고 있어요. 서로 좋아하는 작품을 추천하며 즐겁게 공부해요.",
	},
	{
		id: "emma",
		name: "Emma",
		country: "AU",
		level: "A1",
		intro:
			"여행 사진 찍는 걸 좋아해서 여행 회화를 꾸준히 연습하고 있어요. 틀려도 괜찮으니 서로 편하게 말하기 연습해요.",
	},
	{
		id: "noah",
		name: "Noah",
		country: "GB",
		level: "B2",
		intro:
			"요리와 음악을 좋아해서 새로운 문화 이야기를 듣는 게 즐거워요. 하루에 몇 문장씩이라도 꾸준히 대화를 이어가고 싶어요.",
	},
];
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
	onChange: (value: string) => void;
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
					onChange={(event) => onChange(event.target.value)}
				/>
			) : (
				<select
					required
					value={value}
					onChange={(event) => onChange(event.target.value)}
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

export function Onboarding({
	onComplete,
}: {
	onComplete: (persona: Persona, partner: Partner) => void;
}) {
	const [screen, setScreen] = useState<
		"splash" | "connecting" | "setup" | "discover" | "waiting" | "accepted"
	>("splash");
	const [step, setStep] = useState(0);
	const [persona, setPersona] = useState(EMPTY_PERSONA);
	const [index, setIndex] = useState(0);
	const [partner, setPartner] = useState<Partner>();
	const swipe = useRef<{ x: number; y: number }>();
	const [offset, setOffset] = useState(0);
	const page = useRef<HTMLElement>(null);
	const candidate = PARTNERS[index];
	const [field, , prompt] = STEPS[step];

	useEffect(() => {
		if (screen !== "splash") page.current?.focus();
	}, [screen, step]);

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

	function apply() {
		if (!candidate) return;
		setPartner(candidate);
		setScreen("waiting");
	}

	function clearSwipe() {
		swipe.current = undefined;
		setOffset(0);
	}

	function finishSwipe(event: PointerEvent<HTMLElement>) {
		const start = swipe.current;
		clearSwipe();
		if (!start) return;
		const dx = event.clientX - start.x;
		if (Math.abs(dx) < 60 || Math.abs(dx) <= Math.abs(event.clientY - start.y))
			return;
		if (dx > 0) apply();
		else setIndex(index + 1);
	}

	if (screen === "splash")
		return (
			<section className="onboarding onboarding--splash">
				<div className="onboarding__splash-art">
					<img src={splashArt} alt="" width="232" height="232" />
				</div>
				<div className="onboarding__splash-brand">
					<img
						src={splashWordmark}
						alt="duolingo × ChatGPT"
						width="293"
						height="38"
					/>
					<p>더욱 개인화된 듀오링고를 즐겨보세요!</p>
				</div>
				<div className="onboarding__actions">
					<Button type="button" onClick={() => setScreen("connecting")}>
						시작하기
					</Button>
					<Button
						type="button"
						variant="secondary"
						onClick={() => setScreen("setup")}
					>
						이미 계정이 있어요
					</Button>
				</div>
			</section>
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
			<section
				className="onboarding onboarding__funnel"
				ref={page}
				tabIndex={-1}
				aria-label={`페르소나 설정 ${step + 1} / ${STEPS.length}`}
			>
				<TopNavProgress
					progress={(step / STEPS.length) * 100}
					onLeading={() => (step > 0 ? setStep(step - 1) : setScreen("splash"))}
				/>
				<DuoSpeech>{prompt}</DuoSpeech>
				<form
					onSubmit={(event) => {
						event.preventDefault();
						if (!persona[field].trim()) return;
						if (step < STEPS.length - 1) setStep(step + 1);
						else {
							setPersona({ ...persona, name: persona.name.trim() });
							setScreen("discover");
						}
					}}
				>
					<div className="onboarding__form">
						<PersonaField
							key={field}
							field={field}
							value={persona[field]}
							onChange={(value) => setPersona({ ...persona, [field]: value })}
						/>
					</div>
					<ButtonFooter>
						<Button type="submit" disabled={!persona[field].trim()}>
							계속하기
						</Button>
					</ButtonFooter>
				</form>
			</section>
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
		<section
			className="onboarding onboarding__discover"
			ref={page}
			tabIndex={-1}
		>
			<TopNavProgress
				progress={100}
				onLeading={() => {
					setStep(STEPS.length - 1);
					setScreen("setup");
				}}
			/>
			<h1 className="ds-text-h3">함께 배울 파트너 찾기</h1>
			{candidate ? (
				<>
					<article
						className="onboarding__partner"
						key={candidate.id}
						style={{
							transform: offset
								? `translateX(${offset}px) rotate(${offset / 12}deg)`
								: undefined,
						}}
						onPointerDown={(event) => {
							if (!event.isPrimary || event.button !== 0) return;
							swipe.current = { x: event.clientX, y: event.clientY };
							event.currentTarget.setPointerCapture(event.pointerId);
						}}
						onPointerMove={(event) => {
							if (swipe.current)
								setOffset(
									Math.max(-36, Math.min(36, event.clientX - swipe.current.x)),
								);
						}}
						onPointerUp={finishSwipe}
						onPointerCancel={clearSwipe}
						onLostPointerCapture={clearSwipe}
					>
						<PersonaProfile value={candidate} />
					</article>
					<div className="onboarding__choice">
						<Button
							type="button"
							variant="secondary"
							onClick={() => setIndex(index + 1)}
						>
							← 패스
						</Button>
						<Button type="button" onClick={apply}>
							신청하기 →
						</Button>
					</div>
				</>
			) : (
				<>
					<p>지금은 만날 수 있는 파트너가 없어요.</p>
					<Button type="button" onClick={() => setIndex(0)}>
						다시 보기
					</Button>
				</>
			)}
		</section>
	);
}
