/* 화면에서 쓰는 벡터 아이콘 (이모지 대신) — 듀오링고 색 팔레트 */

export function SpeakerIcon({ size = 24, color = '#1cb0f6' }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden>
      <path d="M3 9.5c0-.6.4-1 1-1h3.2l4.6-3.6c.6-.5 1.4-.1 1.4.7v12.8c0 .8-.8 1.2-1.4.7L7.200 15.500H4c-.6 0-1-.4-1-1z" fill={color} />
      <path d="M16.200 9.200a4 4 0 0 1 0 5.600M18.800 6.600a7.700 7.700 0 0 1 0 10.800" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

export function LockIcon({ size = 20, color = '#afafaf' }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden>
      <path d="M7.500 10V7.500a4.500 4.500 0 0 1 9 0V10" fill="none" stroke={color} strokeWidth="2.600" strokeLinecap="round" />
      <rect x="4.500" y="9.500" width="15" height="11.500" rx="3" fill={color} />
    </svg>
  );
}

export function CheckIcon({ size = 18, color = '#fff', width = 3.200 }: { size?: number; color?: string; width?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden>
      <path d="M5 12.500l4.500 4.500L19 7.500" fill="none" stroke={color} strokeWidth={width} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function SparkleIcon({ size = 16, color = '#fff' }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden>
      <path d="M12 2.500c.7 4.800 2.200 7.500 4.500 8.700l4.300.8-4.300.8c-2.300 1.200-3.800 3.900-4.500 8.700-.7-4.800-2.200-7.500-4.500-8.700L3.200 12l4.300-.8C9.800 10 11.300 7.300 12 2.500z" fill={color} />
    </svg>
  );
}

export function HeartIcon({ size = 24, color = '#ff86d0' }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden>
      <path d="M12 21C5.500 16 2.500 12.600 2.500 8.800 2.500 6 4.600 4 7.200 4c1.900 0 3.600 1 4.800 2.900C13.200 5 14.900 4 16.800 4c2.600 0 4.700 2 4.700 4.800 0 3.800-3 7.200-9.500 12.200z" fill={color} />
    </svg>
  );
}

export function ClockIcon({ size = 24, color = '#1cb0f6' }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden>
      <circle cx="12" cy="12" r="9.500" fill={color} />
      <path d="M12 6.800V12l3.600 2.200" fill="none" stroke="#fff" strokeWidth="2.400" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function BubbleIcon({ size = 24, color = '#58cc02' }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden>
      <path d="M5.500 3.500h13A3.500 3.500 0 0 1 22 7v7a3.500 3.500 0 0 1-3.500 3.500H12L7 21.500v-4h-1.500A3.500 3.500 0 0 1 2 14V7a3.500 3.500 0 0 1 3.500-3.500z" fill={color} />
      <circle cx="8" cy="10.500" r="1.400" fill="#fff" /><circle cx="12" cy="10.500" r="1.400" fill="#fff" /><circle cx="16" cy="10.500" r="1.400" fill="#fff" />
    </svg>
  );
}

export function BookIcon({ size = 24, color = '#ce82ff' }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden>
      <path d="M3 5.200C3 4.500 3.500 4 4.200 4H10c1.100 0 2 .9 2 2v13.500c0-.8-.7-1.500-1.500-1.500H4.200c-.7 0-1.200-.5-1.200-1.200z" fill={color} />
      <path d="M21 5.200c0-.7-.5-1.200-1.200-1.200H14c-1.100 0-2 .9-2 2v13.500c0-.8.7-1.500 1.500-1.500h6.300c.7 0 1.200-.5 1.200-1.200z" fill={color} opacity=".72" />
    </svg>
  );
}

export function FlameIcon({ size = 24 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden>
      <path d="M12.500 2.200c.4 3.200-1.800 4.600-3.300 6.500-1.300 1.700-2.200 3.400-2.200 5.600a5.500 5.500 0 0 0 11 0c0-2.600-1.200-4.300-2.500-5.800-.2 1.500-.8 2.400-1.700 2.900.5-3.400-.2-6.600-1.300-9.200z" fill="#ff9600" />
      <path d="M12 21.500a3.100 3.100 0 0 1-3.100-3.100c0-1.800 1.300-2.800 2.300-4 .5 1 1.300 1.200 1.800 2 .3-.4.500-.9.500-1.400 1 .9 1.600 1.900 1.600 3.400A3.100 3.100 0 0 1 12 21.500z" fill="#ffc800" />
    </svg>
  );
}

/** 업적 배지 (방패 모양) — 이모지 대신 */
export type BadgeKind = 'duo' | 'phrase' | 'chat' | 'movie' | 'streak' | 'fifty';
const BADGE_COLOR: Record<BadgeKind, [string, string]> = {
  duo: ['#ff86d0', '#e5589f'],
  phrase: ['#1cb0f6', '#1899d6'],
  chat: ['#58cc02', '#58a700'],
  movie: ['#ce82ff', '#a560e0'],
  streak: ['#ff9600', '#d97c00'],
  fifty: ['#ffc800', '#d9a900'],
};

export function BadgeMedal({ kind, locked = false, size = 72 }: { kind: BadgeKind; locked?: boolean; size?: number }) {
  const [main, dark] = locked ? ['#e5e5e5', '#cfcfcf'] : BADGE_COLOR[kind];
  const glyph = locked ? '#afafaf' : '#fff';
  return (
    <svg width={size} height={size * 1.12} viewBox="0 0 64 72" aria-hidden>
      <path d="M32 2 58 10v24c0 18-12 30-26 36C18 64 6 52 6 34V10z" fill={dark} />
      <path d="M32 2 58 10v24c0 16-10 27-26 33.500C16 61 6 50 6 34V10z" fill={main} transform="translate(0 -1)" />
      <g transform="translate(20 15)">
        {locked ? (
          <g transform="translate(-2 -1) scale(1.500)"><LockPath color={glyph} /></g>
        ) : kind === 'duo' ? (
          <path d="M12 26C4.500 20 1 16 1 11.500 1 8 3.500 5.500 6.500 5.500c2.200 0 4.200 1.200 5.500 3.200 1.300-2 3.300-3.200 5.500-3.200C20.500 5.500 23 8 23 11.500 23 16 19.500 20 12 26z" fill={glyph} />
        ) : kind === 'phrase' ? (
          <g><path d="M0 4h10c1.100 0 2 .9 2 2v18c0-1.100-.9-2-2-2H0z" fill={glyph} /><path d="M24 4H14c-1.100 0-2 .9-2 2v18c0-1.100.9-2 2-2h10z" fill={glyph} opacity=".75" /></g>
        ) : kind === 'chat' ? (
          <g><path d="M4 3h16a4 4 0 0 1 4 4v10a4 4 0 0 1-4 4h-7l-6 5v-5H4a4 4 0 0 1-4-4V7a4 4 0 0 1 4-4z" fill={glyph} /></g>
        ) : kind === 'movie' ? (
          <g><rect x="0" y="6" width="24" height="19" rx="3" fill={glyph} /><path d="M0 6l4-5h5L5 6zm8 0 4-5h5l-4 5zm8 0 4-5 0 5z" fill={glyph} opacity=".75" /><path d="M10 11.500v8l7-4z" fill={main} /></g>
        ) : kind === 'streak' ? (
          <path d="M12.500 1c.5 5-3 6.500-5 9.500C6 13 5 15 5 17.500a7.500 7.500 0 0 0 15 0c0-3.500-1.700-5.800-3.400-7.800-.3 2-1 3.200-2.300 3.800.6-4.600-.4-8.800-1.800-12.500z" fill={glyph} transform="translate(-1 1)" />
        ) : (
          <text x="12" y="23" textAnchor="middle" fontSize="22" fontWeight="900" fill={glyph} fontFamily="Nunito, sans-serif">50</text>
        )}
      </g>
    </svg>
  );
}

function LockPath({ color }: { color: string }) {
  return (
    <g>
      <path d="M7 10V7.500a5 5 0 0 1 10 0V10" fill="none" stroke={color} strokeWidth="2.600" strokeLinecap="round" />
      <rect x="4.500" y="9.500" width="15" height="11.500" rx="3" fill={color} />
    </g>
  );
}
