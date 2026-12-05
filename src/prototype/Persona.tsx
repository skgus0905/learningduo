import { ProfileHeader } from "../design-system/components";

export interface Persona {
	name: string;
	country: string;
	level: string;
	intro: string;
}

export interface Partner extends Persona {
	id: string;
}

const countryNames = new Intl.DisplayNames(["ko"], { type: "region" });

export const COUNTRIES =
	"KR JP CN TW HK VN TH ID PH MY SG IN NZ AU US CA MX BR AR CL CO GB IE FR DE ES IT NL BE CH AT DK SE NO FI PL PT GR TR UA CZ ZA EG NG KE SA AE MA"
		.split(" ")
		.map((code) => ({ code, name: countryNames.of(code) ?? code }))
		.sort((a, b) => a.name.localeCompare(b.name, "ko"));

export const LEVELS = [
	["A1", "입문", "자기소개와 아주 짧은 인사를 할 수 있어요."],
	["A2", "초급", "일상적인 질문과 짧은 대답을 할 수 있어요."],
	["B1", "중급", "익숙한 주제로 경험과 생각을 말할 수 있어요."],
	["B2", "중상급", "여러 주제에 대해 자연스럽게 대화할 수 있어요."],
	["C1", "고급", "복잡한 주제에서도 의견을 구체적으로 표현할 수 있어요."],
	["C2", "숙련", "다양한 상황에서 미묘한 표현까지 사용할 수 있어요."],
] as const;

export function countryFlag(code: string) {
	return /^[A-Z]{2}$/.test(code)
		? String.fromCodePoint(
				...Array.from(code, (letter) => letter.charCodeAt(0) + 127397),
			)
		: "";
}

export function PersonaProfile({
	value,
	onEdit,
}: {
	value: Persona;
	onEdit?: () => void;
}) {
	const level = LEVELS.find(([code]) => code === value.level);
	return (
		<>
			<ProfileHeader
				name={value.name}
				details={{
					country: countryNames.of(value.country) ?? value.country,
					flag: countryFlag(value.country),
					level: level ? `${level[0]} · ${level[1]}` : value.level,
				}}
				onSettings={onEdit}
			/>
			{value.intro && (
				<section className="persona-profile__intro">
					<h2 className="ds-text-h5">AI 자기소개</h2>
					<p>{value.intro}</p>
				</section>
			)}
		</>
	);
}
