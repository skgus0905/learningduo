/** Figma: Components ❖ › List items (Default / selected) */
export interface LanguageOptionProps {
  label: string;
  flagSrc: string;
  selected?: boolean;
  onSelect?: () => void;
}

export function LanguageOption({ label, flagSrc, selected = false, onSelect }: LanguageOptionProps) {
  return (
    <button
      type="button"
      className={`ds-option${selected ? ' ds-option--selected' : ''}`}
      aria-pressed={selected}
      onClick={onSelect}
    >
      <img className="ds-option__flag" src={flagSrc} width={46} height={38} alt="" />
      <span className="ds-option__label ds-text-h5">{label}</span>
    </button>
  );
}
