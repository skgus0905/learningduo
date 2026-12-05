import home from '../../assets/nav/home.svg';
import chat from '../../assets/nav/chat.svg';
import badge from '../../assets/nav/badge-bronze.webp';
import more from '../../assets/nav/more.svg';

/** 아래 메뉴: 홈 · 채팅 · 듀오보드 · 더보기 */
export type NavKey = 'home' | 'chat' | 'board' | 'more';

export interface BottomNavBarProps {
  active: NavKey;
  onChange?: (key: NavKey) => void;
}

export function navItems(): { key: NavKey; label: string; icon: string; w: number; h: number }[] {
  return [
    { key: 'home', label: '홈', icon: home, w: 36, h: 36 },
    { key: 'chat', label: '채팅', icon: chat, w: 36, h: 36 },
    { key: 'board', label: '듀오보드', icon: badge, w: 30, h: 34 },
    { key: 'more', label: '더보기', icon: more, w: 34, h: 34 },
  ];
}

export function BottomNavBar({ active, onChange }: BottomNavBarProps) {
  const items = navItems();
  return (
    <nav className="ds-bottomnav" aria-label="하단 메뉴">
      {items.map((it) => (
        <button
          key={it.key}
          type="button"
          className={`ds-bottomnav__item${active === it.key ? ' is-active' : ''}`}
          aria-current={active === it.key ? 'page' : undefined}
          aria-label={it.label}
          onClick={() => onChange?.(it.key)}
        >
          <img src={it.icon} width={it.w} height={it.h} alt="" />
          <span className="ds-bottomnav__label">{it.label}</span>
        </button>
      ))}
    </nav>
  );
}
