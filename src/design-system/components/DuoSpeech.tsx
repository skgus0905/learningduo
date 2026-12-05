import duo from '../../assets/illustrations/duo.webp';

/** Figma: Components ❖ › Duo voice — 듀오 캐릭터 + 말풍선 */
export function DuoSpeech({ children }: { children: React.ReactNode }) {
  return (
    <div className="ds-duo">
      <img className="ds-duo__owl" src={duo} width={135} height={101} alt="듀오" />
      <div className="ds-duo__bubble ds-text-h7">{children}</div>
    </div>
  );
}
