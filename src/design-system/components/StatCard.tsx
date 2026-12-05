/** Figma: Components ❖ › cards ("Day streak", "Total XP") */
export interface StatCardProps {
  iconSrc: string;
  value: string | number;
  label: string;
}

export function StatCard({ iconSrc, value, label }: StatCardProps) {
  return (
    <div className="ds-stat">
      <img className="ds-stat__icon" src={iconSrc} height={22} alt="" />
      <div className="ds-stat__data">
        <span className="ds-stat__value ds-text-h8">{value}</span>
        <span className="ds-stat__label ds-text-b6">{label}</span>
      </div>
    </div>
  );
}
