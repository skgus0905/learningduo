import { useEffect, useRef, useState } from "react";
import type { KeyboardEvent, PointerEvent } from "react";
import { Button, ProgressBar } from "../design-system/components";
import { PhoneFrame } from "./PhoneFrame";
import france from "../assets/flags/france.svg";
import spain from "../assets/flags/spain.svg";
import arrowBack from "../assets/icons/arrow-back.svg";
import streakIcon from "../assets/icons/streak.svg";
import boy from "../assets/illustrations/boy.svg";
import man from "../assets/illustrations/man.svg";
import cat from "../assets/illustrations/cat.svg";
import duo from "../assets/illustrations/duo.svg";

/** 한 명의 매칭 후보 — 카드 한 장에 들어가는 모든 정보 */
export interface MatchProfile {
	id: string;
	name: string;
	age: number;
	nationality: string;
	countryCode: string;
	nativeLanguage: string;
	/** 듀오링고 스타일 캐릭터 일러스트 */
	character: string;
	streakDays: number;
	learning: { language: string; flag: string; level: string; progress: number };
	goal: string;
	/** AI가 써 준 자기소개 */
	aiIntro: string;
}

export const MATCH_PROFILES: MatchProfile[] = [
	{
		id: "haneul",
		name: "Haneul",
		age: 24,
		nationality: "South Korea",
		countryCode: "KR",
		nativeLanguage: "Korean",
		character: boy,
		streakDays: 21,
		learning: {
			language: "French",
			flag: france,
			level: "A2 · Elementary",
			progress: 40,
		},
		goal: "Order food in Paris and hold a small talk by spring",
		aiIntro:
			"Design student who loves café hopping and French films. Studies 15 minutes every morning and is looking for a partner to practise ordering food and everyday chat.",
	},
	{
		id: "marco",
		name: "Marco",
		age: 27,
		nationality: "Italy",
		countryCode: "IT",
		nativeLanguage: "Italian",
		character: man,
		streakDays: 63,
		learning: {
			language: "Spanish",
			flag: spain,
			level: "B1 · Intermediate",
			progress: 65,
		},
		goal: "Chat with my girlfriend’s family without switching to English",
		aiIntro:
			"Chef who talks with his hands and studies on the night train. Happy to trade cooking vocabulary for pronunciation tips, and always up for a ten-minute voice chat.",
	},
	{
		id: "mia",
		name: "Mia",
		age: 22,
		nationality: "Japan",
		countryCode: "JP",
		nativeLanguage: "Japanese",
		character: cat,
		streakDays: 8,
		learning: {
			language: "French",
			flag: france,
			level: "A1 · Beginner",
			progress: 20,
		},
		goal: "Read a French picture book out loud without looking anything up",
		aiIntro:
			"Illustrator who keeps a sketchbook of new words. A gentle, patient learner who wants a friendly partner to practise greetings and share little drawings.",
	},
	{
		id: "leo",
		name: "Leo",
		age: 26,
		nationality: "Mexico",
		countryCode: "MX",
		nativeLanguage: "Spanish",
		character: duo,
		streakDays: 112,
		learning: {
			language: "French",
			flag: france,
			level: "B2 · Upper-intermediate",
			progress: 80,
		},
		goal: "Pass the DELF B2 exam and move to Montréal next year",
		aiIntro:
			"Backend developer who never breaks a streak. Looking for a serious partner for weekly mock conversations, and offers Spanish practice in return.",
	},
];

type Dir = "like" | "nope";
const SWIPE_DISTANCE = 90; // 이만큼 끌면 넘어간 것으로 처리
const EXIT_MS = 280;

const clamp01 = (n: number) => Math.max(0, Math.min(1, n));

function GlobeIcon() {
	return (
		<svg width="16" height="16" viewBox="0 0 18 18" aria-hidden>
			<circle
				cx="9"
				cy="9"
				r="7.500"
				fill="none"
				stroke="#1cb0f6"
				strokeWidth="2"
			/>
			<path
				d="M1.500 9h15M9 1.500c2.500 2.200 2.500 12.800 0 15M9 1.500c-2.500 2.200-2.500 12.800 0 15"
				stroke="#1cb0f6"
				strokeWidth="1.600"
				fill="none"
			/>
		</svg>
	);
}
function GoalIcon() {
	return (
		<svg width="22" height="22" viewBox="0 0 24 24" aria-hidden>
			<circle
				cx="12"
				cy="12"
				r="9.500"
				fill="#fff"
				stroke="#ff4b4b"
				strokeWidth="2.500"
			/>
			<circle
				cx="12"
				cy="12"
				r="5"
				fill="#fff"
				stroke="#ff4b4b"
				strokeWidth="2.500"
			/>
			<circle cx="12" cy="12" r="1.800" fill="#ff4b4b" />
		</svg>
	);
}
function SparkleIcon() {
	return (
		<svg width="16" height="16" viewBox="0 0 24 24" aria-hidden>
			<path
				d="M12 2l2.400 7.100L22 12l-7.600 2.900L12 22l-2.400-7.100L2 12l7.600-2.900z"
				fill="#ce82ff"
			/>
		</svg>
	);
}
function FilterIcon() {
	return (
		<svg width="22" height="22" viewBox="0 0 24 24" aria-hidden>
			<path
				d="M4 7h10M18 7h2M4 17h2M10 17h10"
				stroke="#1cb0f6"
				strokeWidth="2.500"
				strokeLinecap="round"
			/>
			<circle
				cx="16"
				cy="7"
				r="2.500"
				fill="none"
				stroke="#1cb0f6"
				strokeWidth="2.500"
			/>
			<circle
				cx="8"
				cy="17"
				r="2.500"
				fill="none"
				stroke="#1cb0f6"
				strokeWidth="2.500"
			/>
		</svg>
	);
}
function CrossIcon() {
	return (
		<svg width="24" height="24" viewBox="0 0 26 26" aria-hidden>
			<path
				d="M5 5l16 16M21 5 5 21"
				stroke="#ff4b4b"
				strokeWidth="4"
				strokeLinecap="round"
			/>
		</svg>
	);
}
function HeartIcon() {
	return (
		<svg width="32" height="30" viewBox="0 0 32 30" aria-hidden>
			<path
				d="M16 28C7 21 2 16 2 10.200 2 5.800 5.300 2.500 9.500 2.500c2.600 0 4.900 1.300 6.500 3.700 1.600-2.400 3.900-3.700 6.500-3.700C26.700 2.500 30 5.800 30 10.200 30 16 25 21 16 28z"
				fill="#fff"
			/>
		</svg>
	);
}

/** 카드 한 장 (맨 위 카드는 드래그, 뒤 카드는 살짝 보이기만) */
function ProfileCard({ p }: { p: MatchProfile }) {
	return (
		<>
			<div className="match-card__hero">
				<span className="match-chip">
					<GlobeIcon />
					<span className="ds-text-h8">{p.nationality}</span>
				</span>
				<span className="match-chip match-chip--streak">
					<img src={streakIcon} width={14} height={16} alt="" />
					<span className="ds-text-h8">{p.streakDays}</span>
				</span>
				<img
					className="match-card__character"
					src={p.character}
					alt={`${p.name}의 캐릭터`}
					draggable={false}
				/>
			</div>
			<div className="match-card__info">
				<div className="match-card__name">
					<h2>{p.name}</h2>
					<span>{p.age}</span>
				</div>
				<p className="match-card__meta">
					{p.nationality} · Native: {p.nativeLanguage}
				</p>
				<div className="match-learning">
					<img
						src={p.learning.flag}
						width={36}
						height={28}
						alt=""
						draggable={false}
					/>
					<div className="match-learning__body">
						<div className="match-learning__row">
							<b>Learning {p.learning.language}</b>
							<span>{p.learning.level}</span>
						</div>
						<ProgressBar value={p.learning.progress} />
					</div>
				</div>
				<div className="match-goal">
					<GoalIcon />
					<div>
						<small>GOAL</small>
						<p>{p.goal}</p>
					</div>
				</div>
				<div className="match-ai">
					<div className="match-ai__label">
						<SparkleIcon />
						<small>AI INTRO</small>
					</div>
					<p>{p.aiIntro}</p>
				</div>
			</div>
		</>
	);
}

/** 소개팅 UX — 한 명씩 카드를 넘기며 매칭 상대를 찾는 화면 */
export function MatchScreen({
	index,
	onIndexChange,
	onBack,
	onMatch,
}: {
	index: number;
	onIndexChange: (index: number) => void;
	onBack: () => void;
	onMatch: (profile: MatchProfile) => void;
}) {
	const [drag, setDrag] = useState({ x: 0, y: 0, active: false });
	const [exit, setExit] = useState<Dir | null>(null);
	const start = useRef<{ x: number; y: number } | null>(null);
	const timer = useRef<number>();
	const stack = useRef<HTMLDivElement>(null);

	useEffect(() => {
		stack.current?.focus({ preventScroll: true });
		return () => window.clearTimeout(timer.current);
	}, []);

	const current = MATCH_PROFILES[index];
	const next = MATCH_PROFILES[index + 1];

	const commit = (dir: Dir) => {
		if (!current || timer.current !== undefined) return;
		start.current = null;
		setDrag({ x: 0, y: 0, active: false });
		setExit(dir);
		timer.current = window.setTimeout(
			() => {
				timer.current = undefined;
				if (dir === "like") onMatch(current);
				else {
					onIndexChange(index + 1);
					setExit(null);
				}
			},
			window.matchMedia("(prefers-reduced-motion: reduce)").matches
				? 0
				: EXIT_MS,
		);
	};

	const onDown = (e: PointerEvent<HTMLElement>) => {
		if (exit || !e.isPrimary || e.button !== 0) return;
		e.currentTarget.setPointerCapture(e.pointerId);
		start.current = { x: e.clientX, y: e.clientY };
		setDrag({ x: 0, y: 0, active: true });
	};
	const onMove = (e: PointerEvent<HTMLElement>) => {
		if (!start.current) return;
		setDrag({
			x: e.clientX - start.current.x,
			y: (e.clientY - start.current.y) * 0.3,
			active: true,
		});
	};
	const resetDrag = () => {
		start.current = null;
		setDrag({ x: 0, y: 0, active: false });
	};
	const onUp = (e: PointerEvent<HTMLElement>) => {
		if (!start.current) return;
		const distance = e.clientX - start.current.x;
		if (
			Math.abs(distance) > SWIPE_DISTANCE &&
			Math.abs(distance) > Math.abs(e.clientY - start.current.y)
		)
			commit(distance > 0 ? "like" : "nope");
		else resetDrag();
	};
	const onKey = (e: KeyboardEvent<HTMLDivElement>) => {
		if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
		e.preventDefault();
		commit(e.key === "ArrowRight" ? "like" : "nope");
	};

	// 맨 위 카드의 위치·기울기. 넘기는 중에는 화면 밖으로 날아간다.
	const x = exit ? (exit === "like" ? 520 : -520) : drag.x;
	const rot = exit ? (exit === "like" ? 24 : -24) : drag.x / 18;
	const progress = exit ? 1 : clamp01(Math.abs(drag.x) / SWIPE_DISTANCE);
	const dir: Dir | null =
		exit ?? (drag.x > 8 ? "like" : drag.x < -8 ? "nope" : null);

	return (
		<PhoneFrame>
			<div className="screen match">
				<header className="match__header">
					{onBack && (
						<button
							type="button"
							className="match__back"
							onClick={onBack}
							aria-label="뒤로 가기"
						>
							<img src={arrowBack} width={28} height={28} alt="" />
						</button>
					)}
					<div className="match__title">
						<h1 className="ds-text-h3">Find your partner</h1>
						<p className="ds-text-b6">Swipe to meet learners like you</p>
					</div>
					<Button
						variant="icon"
						disabled
						aria-label="필터"
						icon={<FilterIcon />}
					/>
				</header>

				<div
					className="match__stack"
					ref={stack}
					tabIndex={0}
					onKeyDown={onKey}
					aria-label="매칭 카드. 좌우 방향키로 넘길 수 있어요"
				>
					{next && (
						<article
							key={next.id}
							className="match-card match-card--next"
							style={{
								transform: `translateY(${16 - 16 * progress}px) scale(${0.94 + 0.06 * progress})`,
							}}
							aria-hidden
						>
							<ProfileCard p={next} />
						</article>
					)}
					{current ? (
						<article
							key={current.id}
							className={`match-card match-card--top${drag.active ? " is-dragging" : ""}`}
							style={{
								transform: `translate(${x}px, ${drag.y}px) rotate(${rot}deg)`,
								transition: drag.active
									? "none"
									: `transform ${EXIT_MS}ms ease, opacity ${EXIT_MS}ms ease`,
								opacity: exit ? 0 : 1,
							}}
							onPointerDown={onDown}
							onPointerMove={onMove}
							onPointerUp={onUp}
							onPointerCancel={resetDrag}
							onLostPointerCapture={resetDrag}
						>
							<ProfileCard p={current} />
							<span
								className="match-stamp match-stamp--like"
								aria-hidden="true"
								style={{ opacity: dir === "like" ? progress : 0 }}
							>
								SAY HI
							</span>
							<span
								className="match-stamp match-stamp--nope"
								aria-hidden="true"
								style={{ opacity: dir === "nope" ? progress : 0 }}
							>
								SKIP
							</span>
						</article>
					) : (
						<div className="match-empty">
							<img src={duo} width={140} alt="" />
							<h2 className="ds-text-h3">You’ve met everyone for today</h2>
							<p className="ds-text-b6">내일 새로운 학습 파트너가 도착해요.</p>
							<Button onClick={() => onIndexChange(0)}>START OVER</Button>
						</div>
					)}
				</div>

				{current && (
					<div className="match__actions">
						<div className="match-action">
							<button
								type="button"
								className="match-action__btn match-action__btn--skip"
								aria-label="건너뛰기"
								onClick={() => commit("nope")}
							>
								<CrossIcon />
							</button>
							<span className="match-action__label match-action__label--skip">
								SKIP
							</span>
						</div>
						<div className="match-action">
							<button
								type="button"
								className="match-action__btn match-action__btn--hi"
								aria-label="인사하기"
								onClick={() => commit("like")}
							>
								<HeartIcon />
							</button>
							<span className="match-action__label match-action__label--hi">
								SAY HI
							</span>
						</div>
					</div>
				)}
			</div>
		</PhoneFrame>
	);
}
