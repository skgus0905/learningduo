import { type FormEvent, useState } from "react";
import { Button } from "../design-system/components/Button";
import { ProgressBar } from "../design-system/components/ProgressBar";
import closeIcon from "../assets/icons/close.svg";
import flagUs from "../assets/home/flag-us.svg";
import duo from "../assets/illustrations/duo.svg";
import "./learning.css";

export type Role = "me" | "partner";
export type ChapterProgress = { me: boolean; partner: boolean };

export const CHAPTERS = [
	{
		title: "상대방이랑 인사하기",
		summary: "첫 인사를 건네고 이름을 물어봐요.",
		objective: "상대방에게 인사하고 이름을 묻고 답할 수 있어요.",
		expressions: [
			["Hello!", "안녕하세요!"],
			["What’s your name?", "이름이 뭐예요?"],
			["Nice to meet you.", "만나서 반가워요."],
		],
	},
	{
		title: "관심사 물어보기",
		summary: "좋아하는 것을 자연스럽게 물어봐요.",
		objective: "상대방의 관심사를 묻고 내 관심사를 말할 수 있어요.",
		expressions: [
			["What do you like?", "무엇을 좋아해요?"],
			["I like music.", "저는 음악을 좋아해요."],
			["Me too!", "저도요!"],
		],
	},
	{
		title: "추천하기",
		summary: "좋아하는 것을 상대방에게 추천해요.",
		objective: "좋아하는 장소나 콘텐츠를 추천할 수 있어요.",
		expressions: [
			["I recommend this café.", "이 카페를 추천해요."],
			["You should try it.", "한번 해 봐요."],
			["That sounds great!", "좋겠네요!"],
		],
	},
] as const satisfies readonly {
	title: string;
	summary: string;
	[key: string]: unknown;
}[];

export interface ChapterOverviewProps {
	current: number;
	onBack: () => void;
	onSelect: (index: number) => void;
}

export function ChapterOverview({
	current,
	onBack,
	onSelect,
}: ChapterOverviewProps) {
	return (
		<section className="roadmap" aria-label="로드맵 전체보기">
			<header className="roadmap__header">
				<button type="button" onClick={onBack} aria-label="닫기">
					<img src={closeIcon} alt="" width="28" height="28" />
				</button>
				<h1 className="ds-text-h4">영어</h1>
			</header>
			<ol className="roadmap__sections">
				{CHAPTERS.map(({ title }, index) => {
					const completed = index < current;
					const locked = index > current;
					return (
						<li key={title}>
							<button
								type="button"
								className={`roadmap__card${completed ? " is-complete" : ""}`}
								disabled={locked}
								aria-current={index === current ? "step" : undefined}
								aria-label={`섹션 ${index + 1} ${title} · ${completed ? "복습하기" : locked ? "잠김" : "현재 위치로 이동"}`}
								onClick={() => onSelect(index)}
							>
								{!completed && (
									<span className="roadmap__scene">
										<span>{title}</span>
										<img src={duo} alt="" width="141" />
									</span>
								)}
								<span className="roadmap__card-details">
									<span className="roadmap__card-title">
										<strong>섹션 {index + 1}</strong>
										<small>
											<img
												src={flagUs}
												alt=""
												width="18"
												height="15"
												style={{ verticalAlign: "middle" }}
											/>{" "}
											{index === 0 ? 1 : index * 10}점 ~ {index * 10 + 9}점
										</small>
									</span>
									{completed ? (
										<ProgressBar value={100} />
									) : (
										<span className="roadmap__track" />
									)}
									<span className="roadmap__status">
										{completed
											? "복습하기"
											: locked
												? "잠김"
												: "현재 위치로 이동"}
									</span>
								</span>
							</button>
						</li>
					);
				})}
			</ol>
		</section>
	);
}

export interface SharedProgressProps {
	me: string;
	partner: string;
	progress: ChapterProgress;
}

export function SharedProgress({ me, partner, progress }: SharedProgressProps) {
	return (
		<section className="shared-progress" aria-label="함께 하는 진행 상황">
			<div className="shared-progress__bar" aria-hidden="true">
				<span className={progress.me ? "is-done" : ""} />
				<span className={progress.partner ? "is-done" : ""} />
			</div>
			<div className="shared-progress__statuses">
				<p>
					<strong>{me}</strong>
					<span>{progress.me ? "확인 완료" : "확인 전"}</span>
				</p>
				<p>
					<strong>{partner}</strong>
					<span>{progress.partner ? "확인 완료" : "확인 전"}</span>
				</p>
			</div>
		</section>
	);
}

export interface MissionScreenProps {
	chapterIndex: number;
	me: string;
	partner: string;
	progress: ChapterProgress;
	onConfirm: (role: Role) => void;
	onBack: () => void;
	onNext: () => void;
}

export function MissionScreen({
	chapterIndex,
	me,
	partner,
	progress,
	onConfirm,
	onBack,
	onNext,
}: MissionScreenProps) {
	const [role, setRole] = useState<Role>("me");
	const [message, setMessage] = useState("");
	const [messages, setMessages] = useState<{ role: Role; text: string }[]>([]);
	const chapter = CHAPTERS[chapterIndex];
	const complete = progress.me && progress.partner;
	const author = role === "me" ? me : partner;

	if (!chapter) return null;

	function submitMessage(event: FormEvent<HTMLFormElement>) {
		event.preventDefault();
		const text = message.trim();
		if (!text || complete) return;
		setMessages((items) => [...items, { role, text }]);
		setMessage("");
	}

	return (
		<section
			className="learning learning--mission"
			aria-labelledby="mission-title"
		>
			<header className="learning__header">
				<button
					className="learning__back"
					type="button"
					onClick={onBack}
					aria-label="홈으로 돌아가기"
				>
					←
				</button>
				<div>
					<p className="learning__eyebrow">CHAPTER {chapterIndex + 1}</p>
					<h1 id="mission-title">{chapter.title}</h1>
				</div>
			</header>
			<SharedProgress me={me} partner={partner} progress={progress} />
			<section className="mission-card" aria-labelledby="objective-title">
				<p className="learning__eyebrow">MISSION</p>
				<h2 id="objective-title">{chapter.objective}</h2>
			</section>
			<section
				className="learning__expressions"
				aria-labelledby="expression-title"
			>
				<h2 id="expression-title">쓸 수 있는 표현</h2>
				<ul>
					{chapter.expressions.map(([expression, meaning]) => (
						<li key={expression}>
							<strong>{expression}</strong>
							<span>{meaning}</span>
						</li>
					))}
				</ul>
			</section>
			<section className="practice" aria-labelledby="practice-title">
				<div className="practice__heading">
					<h2 id="practice-title">텍스트로 연습하기</h2>
				</div>
				<div
					className="practice__roles"
					role="group"
					aria-label="작성 역할 선택"
				>
					{(["me", "partner"] as const).map((item) => (
						<button
							key={item}
							type="button"
							disabled={complete}
							aria-pressed={role === item}
							className={role === item ? "is-selected" : ""}
							onClick={() => setRole(item)}
						>
							{item === "me" ? me : partner} 역할
						</button>
					))}
				</div>
				<div className="practice__messages" aria-live="polite">
					{messages.length === 0 ? (
						<p className="practice__empty">
							{author}의 메시지를 작성해 보세요.
						</p>
					) : (
						messages.map((item, index) => (
							<p
								key={`${item.role}-${index}`}
								className={`practice__message practice__message--${item.role}`}
							>
								<strong>{item.role === "me" ? me : partner}</strong>
								{item.text}
							</p>
						))
					)}
				</div>
				<form className="practice__form" onSubmit={submitMessage}>
					<label htmlFor="practice-message">{author}의 메시지</label>
					<textarea
						id="practice-message"
						value={message}
						disabled={complete}
						onChange={(event) => setMessage(event.target.value)}
						placeholder="표현을 사용해 문장을 적어 보세요."
					/>
					<Button
						type="submit"
						variant="secondary"
						disabled={complete || !message.trim()}
					>
						메시지 추가
					</Button>
				</form>
			</section>
			{!complete && (
				<section className="learning__confirm" aria-label="역할별 미션 확인">
					{(["me", "partner"] as const).map((item) => (
						<Button
							key={item}
							variant={item === "me" ? "primary" : "outline"}
							disabled={progress[item]}
							onClick={() => onConfirm(item)}
						>
							{progress[item]
								? `${item === "me" ? me : partner} 확인 완료`
								: `${item === "me" ? me : partner} 미션 확인`}
						</Button>
					))}
				</section>
			)}
			{complete && (
				<>
					<p className="learning__complete" role="status">
						두 사람 모두 확인했어요. 이 챕터는 읽기 전용으로 복습할 수 있어요.
					</p>
					<Button type="button" onClick={onNext}>
						학습 경로로 돌아가기
					</Button>
				</>
			)}
		</section>
	);
}
