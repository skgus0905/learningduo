import type { ButtonHTMLAttributes, ReactNode } from 'react';

/**
 * Figma: Components ❖ › Button layout
 *  - primary   : 초록 버튼 ("GET STARTED", "CONTINUE")
 *  - secondary : 흰 버튼 + 초록 글씨 ("I ALREADY HAVE AN ACCOUNT")
 *  - outline   : 흰 버튼 + 파란 글씨, 아이콘 ("ADD FRIENDS")
 *  - icon      : 아이콘만 있는 정사각 버튼 (공유)
 */
export type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'icon';

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  icon?: ReactNode;
  fullWidth?: boolean;
}

export function Button({
  variant = 'primary',
  icon,
  fullWidth = variant !== 'icon',
  className = '',
  children,
  ...rest
}: ButtonProps) {
  const cls = ['ds-btn', `ds-btn--${variant}`, fullWidth ? 'ds-btn--full' : '', className]
    .filter(Boolean)
    .join(' ');
  return (
    <button className={cls} {...rest}>
      {icon && <span className="ds-btn__icon">{icon}</span>}
      {children && <span className="ds-btn__label">{children}</span>}
    </button>
  );
}

/** Figma: Button layout › "with frame" — 화면 하단에 구분선과 함께 붙는 버튼 영역 */
export function ButtonFooter({ children }: { children: ReactNode }) {
  return <div className="ds-btn-footer">{children}</div>;
}
