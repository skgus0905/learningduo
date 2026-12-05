/** Figma: Components ❖ › Categories (그림 카드 4종, 선택 상태 포함) */
export interface CategoryCardProps {
  illustrationSrc: string;
  label: string;
  selected?: boolean;
  onSelect?: () => void;
}

export function CategoryCard({ illustrationSrc, label, selected = false, onSelect }: CategoryCardProps) {
  return (
    <button
      type="button"
      className={`ds-category${selected ? ' ds-category--selected' : ''}`}
      aria-pressed={selected}
      onClick={onSelect}
    >
      <span className="ds-category__art">
        <img src={illustrationSrc} alt="" />
      </span>
      <span className="ds-category__label ds-text-h7">{label}</span>
    </button>
  );
}

export function CategoryGrid({ children }: { children: React.ReactNode }) {
  return <div className="ds-category-grid">{children}</div>;
}
