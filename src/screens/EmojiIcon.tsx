import type { CSSProperties } from 'react';
import chat from '../assets/nav/chat.svg';
import home from '../assets/nav/home.svg';
import profile from '../assets/nav/profile.svg';
import streak from '../assets/icons/streak.svg';

// Flat, rounded illustrations use a shared 64px transparent canvas.
// Saved interest strings remain unchanged so matching still works for existing profiles.
const iconFiles = import.meta.glob('../assets/emoji/*.svg', { eager: true, query: '?url', import: 'default' }) as Record<string, string>;
const imageFiles = import.meta.glob('../assets/emoji/*.png', { eager: true, query: '?url', import: 'default' }) as Record<string, string>;
const slugs: Record<string, string> = {
  '🎬':'movie','☕':'coffee','💼':'business','✈️':'travel','🎧':'music','✍️':'writing',
  '📷':'camera','🍳':'cooking','🏃':'running','🎮':'gaming','📚':'books','🖼️':'gallery',
  '👗':'fashion','🐶':'dog','🎂':'cake','👋':'hello','🤝':'handshake','📝':'note',
  '🏅':'medal','📈':'growth','🧩':'puzzle','🔊':'sound','🔒':'lock','✅':'check',
  '🎉':'celebration','✨':'sparkle','🏆':'trophy','😊':'smile','❤️':'heart',
};
const existing: Record<string, string> = { '💬': chat, '🏠': home, '👤': profile, '🙋': profile, '🔥': streak };

export function EmojiIcon({ emoji, size = 24, className }: { emoji: string; size?: number; className?: string }) {
  const slug = slugs[emoji];
  const src = existing[emoji] ?? imageFiles[`../assets/emoji/${slug}.png`] ?? iconFiles[`../assets/emoji/${slug}.svg`];
  if (!src) return null;
  const style: CSSProperties = { width: size, height: size, flexShrink: 0, objectFit: 'contain', verticalAlign: 'middle' };
  return <img src={src} alt="" aria-hidden className={className} style={style} />;
}

export function InterestLabel({ value, size = 20 }: { value: string; size?: number }) {
  const [emoji, ...words] = value.split(' ');
  return <><EmojiIcon emoji={emoji} size={size} /> {words.join(' ')}</>;
}

export function InlineEmojiText({ text }: { text: string }) {
  return <>{text.split(/(😊)/g).map((part, i) => part === '😊' ? <EmojiIcon key={i} emoji="😊" size={19} /> : part)}</>;
}
