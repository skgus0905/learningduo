import type { ReactNode } from 'react';
import { ButtonFooter, DuoSpeech, TopNavProgress } from '../design-system/components';
import { PhoneFrame } from './PhoneFrame';

/** 온보딩·레슨처럼 "위에 진행 막대 + 가운데 내용 + 아래 버튼" 구조를 가진 화면의 공통 틀 */
export function StepScreen({
  progress, type = 'back', onLeading, duo, footer, rawFooter, children, className = '',
}: {
  progress: number;
  type?: 'back' | 'close';
  onLeading?: () => void;
  duo?: ReactNode;
  footer?: ReactNode;
  /** 구분선·여백 없이 그대로 아래에 붙는 영역 (정답 표시 줄 등) */
  rawFooter?: ReactNode;
  children: ReactNode;
  className?: string;
}) {
  return (
    <PhoneFrame>
      <div className={`screen step ${className}`}>
        <TopNavProgress type={type} progress={progress} onLeading={onLeading} />
        {duo && <div className="step__duo"><DuoSpeech>{duo}</DuoSpeech></div>}
        <div className="screen__scroll step__body">{children}</div>
        {footer && <ButtonFooter>{footer}</ButtonFooter>}
        {rawFooter}
      </div>
    </PhoneFrame>
  );
}

/** 이름·설명이 있는 선택 줄 (언어 목록과 같은 모양) */
export function TextOption({ title, desc, lead, selected, onSelect }: {
  title: string; desc?: string; lead?: ReactNode; selected?: boolean; onSelect?: () => void;
}) {
  return (
    <button type="button" className={`ds-option text-option${selected ? ' ds-option--selected' : ''}`} aria-pressed={!!selected} onClick={onSelect}>
      {lead && <span className="text-option__lead">{lead}</span>}
      <span className="text-option__text">
        <span className="ds-option__label ds-text-h5">{title}</span>
        {desc && <span className="ds-text-b6 text-option__desc">{desc}</span>}
      </span>
    </button>
  );
}
