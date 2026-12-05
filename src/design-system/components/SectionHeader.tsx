import guidebook from '../../assets/icons/guidebook.svg';

/** Figma: Components ❖ › Section ("SECTION 1, UNIT 1 / Use basic phrases") */
export interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  onGuidebook?: () => void;
}

export function SectionHeader({ eyebrow, title, onGuidebook }: SectionHeaderProps) {
  return (
    <div className="ds-section">
      <div className="ds-section__text">
        <span className="ds-section__eyebrow ds-text-b7">{eyebrow}</span>
        <span className="ds-section__title ds-text-h4">{title}</span>
      </div>
      <button type="button" className="ds-section__action" onClick={onGuidebook} aria-label="가이드북">
        <img src={guidebook} width={22} height={22} alt="" />
      </button>
    </div>
  );
}
