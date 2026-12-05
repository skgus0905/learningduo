import { PhoneFrame } from './PhoneFrame';
import duo from '../assets/illustrations/duo.webp';

/** 앱을 켰을 때 가장 먼저 보이는 "Splash" 프레임 */
export function SplashScreen({ leaving = false }: { leaving?: boolean }) {
  return (
    <PhoneFrame bareStatusBar>
      <div className={`screen splash${leaving ? ' is-leaving' : ''}`} data-frame="Splash">
        <img className="splash__duo" src={duo} width={176} alt="" draggable={false} />
        <h1 className="splash__word">learningduo</h1>
        <p className="splash__tag ds-text-b6">하루 5분, 한 단어씩 같이 배워요</p>
        <span className="splash__dots" aria-hidden><i /><i /><i /></span>
      </div>
    </PhoneFrame>
  );
}
