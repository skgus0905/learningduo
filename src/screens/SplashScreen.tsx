import { Button } from "../design-system/components";
import { PhoneFrame } from "./PhoneFrame";
import illustration from "../assets/splash/illustration.svg";
import logos from "../assets/splash/logos.svg";

/** Figma: Section 1 › "스플래시" — 일러스트, duolingo × ChatGPT 로고, 시작하기 / 이미 계정이 있어요 */
export function SplashScreen({
	onStart,
	onHaveAccount,
}: {
	onStart?: () => void;
	onHaveAccount?: () => void;
}) {
	return (
		<PhoneFrame>
			<div className="screen splash" data-frame="Splash">
				<div className="splash__main">
					<img
						className="splash__art"
						src={illustration}
						width={390}
						height={249}
						alt="듀오링고 친구들"
						draggable={false}
					/>
					<img
						className="splash__logos"
						src={logos}
						width={290}
						height={63}
						alt="duolingo x ChatGPT — 더욱 개인화된 듀오링고를 즐겨보세요!"
						draggable={false}
					/>
				</div>
				<div className="splash__buttons">
					<Button variant="primary" onClick={onStart}>
						시작하기
					</Button>
					<Button variant="secondary" onClick={onHaveAccount}>
						이미 계정이 있어요
					</Button>
				</div>
			</div>
		</PhoneFrame>
	);
}
