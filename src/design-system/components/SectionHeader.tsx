import type { ReactNode } from 'react';
import guidebook from '../../assets/icons/guidebook.svg';

/** Figma: Components ❖ › Section ("SECTION 1, UNIT 1 / Use basic phrases") */
export interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  /** 제목 아래 요약 (예: 수준 · 진행도) */
  children?: ReactNode;
  /** 넘기면 글자 영역이 버튼이 되어 로드맵을 열 수 있어요 */
  onOpen?: () => void;
  onGuidebook?: () => void;
}

export function SectionHeader({ eyebrow, title, children, onOpen, onGuidebook }: SectionHeaderProps) {
  const inner = (
    <>
      <span className="ds-section__eyebrow ds-text-b7">{eyebrow}</span>
      <span className="ds-section__title ds-text-h4">{title}</span>
      {children}
    </>
  );
  return (
    <div className="ds-section">
      {onOpen ? (
        <button type="button" className="ds-section__text ds-section__text--button" onClick={onOpen} aria-label="로드맵 열기">
          {inner}
        </button>
      ) : (
        <div className="ds-section__text">{inner}</div>
      )}
      <button type="button" className="ds-section__action" onClick={onGuidebook} aria-label="표현 노트">
        <img src={guidebook} width={22} height={22} alt="" />
      </button>
    </div>
  );
}
