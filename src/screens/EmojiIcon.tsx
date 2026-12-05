import type { CSSProperties, ReactNode } from 'react';
import movie from '../assets/emoji/movie.png';
import coffee from '../assets/emoji/coffee.png';
import business from '../assets/emoji/business.png';
import travel from '../assets/emoji/travel.png';
import music from '../assets/emoji/music.png';
import writing from '../assets/emoji/writing.png';
import chat from '../assets/nav/chat.svg';
import home from '../assets/nav/home.svg';
import profile from '../assets/nav/profile.svg';
import streak from '../assets/icons/streak.svg';
import bronze from '../assets/nav/badge-bronze.svg';

const pictures: Record<string, string> = {
  '🎬': movie, '☕': coffee, '💼': business, '✈️': travel,
  '🎧': music, '✍️': writing, '💬': chat, '🏠': home,
  '👤': profile, '🙋': profile, '🔥': streak, '🏅': bronze,
};

const vector: Record<string, ReactNode> = {
  '📷': <><rect x="10" y="19" width="44" height="34" rx="8" fill="#1cb0f6"/><path d="M18 19l5-7h15l5 7" fill="#84d8ff"/><circle cx="32" cy="36" r="11" fill="#fff"/><circle cx="32" cy="36" r="6" fill="#0065a8"/><circle cx="47" cy="26" r="2" fill="#fff"/></>,
  '🍳': <><path d="M12 27h33v9c0 10-7 17-17 17S12 46 12 36z" fill="#6464d8"/><path d="M44 31h13" stroke="#383878" strokeWidth="5" strokeLinecap="round"/><circle cx="28" cy="29" r="13" fill="#fff"/><circle cx="29" cy="29" r="6" fill="#ffc800"/></>,
  '🏃': <><circle cx="36" cy="11" r="6" fill="#ffc800"/><path d="M28 23l12 5-7 12-10-7-12 8M39 27l12 5 5-7M32 40l13 12" fill="none" stroke="#1cb0f6" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round"/><path d="M10 52h19" stroke="#58cc02" strokeWidth="5" strokeLinecap="round"/></>,
  '🎮': <><path d="M15 23h34c5 0 7 4 8 11l2 12c1 7-4 10-9 6l-8-7H22l-8 7c-5 4-10 1-9-6l2-12c1-7 3-11 8-11z" fill="#a560e8"/><path d="M17 35h13M23.5 28.5v13" stroke="#fff" strokeWidth="4" strokeLinecap="round"/><circle cx="43" cy="34" r="3" fill="#ffc800"/><circle cx="50" cy="40" r="3" fill="#58cc02"/></>,
  '📚': <><path d="M9 16c7-4 15-4 23 1v36c-8-5-16-5-23-1z" fill="#1cb0f6"/><path d="M32 17c8-5 16-5 23-1v36c-7-4-15-4-23 1z" fill="#58cc02"/><path d="M32 17v36" stroke="#fff" strokeWidth="3"/><path d="M15 26h10m-10 7h10m14-7h10m-10 7h10" stroke="#fff" strokeWidth="2" strokeLinecap="round"/></>,
  '🖼️': <><rect x="10" y="9" width="44" height="46" rx="4" fill="#ff9600"/><rect x="15" y="14" width="34" height="36" rx="2" fill="#ddf4ff"/><circle cx="40" cy="25" r="5" fill="#ffc800"/><path d="M17 45l11-15 8 10 5-6 7 11" fill="#58cc02"/></>,
  '👗': <><path d="M26 10h12l5 11-6 6 14 24c-12 7-26 7-38 0l14-24-6-6z" fill="#ce82ff"/><path d="M26 10c0 9 12 9 12 0" fill="#fff"/><path d="M20 45c8 4 16 4 24 0" fill="none" stroke="#fff" strokeWidth="3"/></>,
  '🐶': <><path d="M17 19C6 15 6 30 14 35c-1 13 7 21 18 21s19-8 18-21c8-5 8-20-3-16C41 11 23 11 17 19z" fill="#d99b55"/><path d="M20 31c0-8 24-8 24 0v15c-6 8-18 8-24 0z" fill="#ffe1a8"/><circle cx="23" cy="34" r="3" fill="#3c3c3c"/><circle cx="41" cy="34" r="3" fill="#3c3c3c"/><path d="M27 41h10l-5 6z" fill="#3c3c3c"/></>,
  '🎂': <><rect x="11" y="31" width="42" height="23" rx="5" fill="#ff80a4"/><path d="M11 39c7 7 14-7 21 0s14-7 21 0" fill="none" stroke="#fff" strokeWidth="5"/><path d="M32 13v15" stroke="#1cb0f6" strokeWidth="4" strokeLinecap="round"/><path d="M32 9c4 4 3 8 0 8s-4-4 0-8z" fill="#ffc800"/></>,
  '👋': <><path d="M19 53c-7-5-8-13-8-23 0-5 7-6 9-1V12c0-6 8-6 8 0v14-18c0-5 8-5 8 0v18-14c0-5 8-5 8 0v17-10c0-5 8-5 8 0v17c0 12-7 20-18 20z" fill="#ffc800"/><path d="M11 17l-5-5m49 2 5-5" stroke="#ff9600" strokeWidth="4" strokeLinecap="round"/></>,
  '🤝': <><path d="M8 28l12-10 12 6 12-6 12 10-12 19-12 8-12-8z" fill="#1cb0f6"/><path d="M20 18l12 6-8 8 7 5 11-8 14-1" fill="none" stroke="#fff" strokeWidth="5" strokeLinejoin="round"/><path d="M8 28l18 17 6-5 7 7" fill="none" stroke="#58cc02" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round"/></>,
  '📝': <><rect x="12" y="9" width="39" height="46" rx="6" fill="#fff" stroke="#1cb0f6" strokeWidth="4"/><path d="M20 25h21M20 33h14M20 41h10" stroke="#84d8ff" strokeWidth="4" strokeLinecap="round"/><path d="M42 42l11-16 5 4-11 16-8 4z" fill="#ffc800"/></>,
  '📈': <><path d="M11 50V15M11 50h44" fill="none" stroke="#1cb0f6" strokeWidth="5" strokeLinecap="round"/><path d="M17 42l11-10 9 5 15-19" fill="none" stroke="#58cc02" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round"/><path d="M45 18h7v7" fill="none" stroke="#58cc02" strokeWidth="5" strokeLinecap="round"/></>,
  '🧩': <><path d="M12 12h16c-2 9 10 9 8 0h16v16c-9-2-9 10 0 8v16H36c2-9-10-9-8 0H12V36c9 2 9-10 0-8z" fill="#a560e8"/><circle cx="32" cy="32" r="5" fill="#ce82ff"/></>,
  '🔊': <><path d="M9 25h11l12-11v36L20 39H9z" fill="#1cb0f6"/><path d="M41 23c8 5 8 13 0 18m6-24c12 8 12 22 0 30" fill="none" stroke="#0065a8" strokeWidth="4" strokeLinecap="round"/></>,
  '🔒': <><rect x="15" y="29" width="34" height="27" rx="5" fill="#afafaf"/><path d="M22 29v-8c0-14 20-14 20 0v8" fill="none" stroke="#777" strokeWidth="6"/><circle cx="32" cy="41" r="3" fill="#fff"/></>,
  '✅': <><circle cx="32" cy="32" r="24" fill="#58cc02"/><path d="M19 32l9 9 18-20" fill="none" stroke="#fff" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round"/></>,
  '🎉': <><path d="M13 53l11-31 17 17z" fill="#ffc800"/><path d="M20 33l13 12" stroke="#ff9600" strokeWidth="4"/><path d="M30 13l3 6m11-7-3 8m14 5-7 2M9 19l8 5m30 20 5 6" stroke="#a560e8" strokeWidth="4" strokeLinecap="round"/></>,
  '✨': <><path d="M32 5l5 21 21 6-21 5-5 21-6-21-20-5 20-6z" fill="#ffc800"/><path d="M48 7l2 7 7 2-7 2-2 7-2-7-7-2 7-2z" fill="#ce82ff"/></>,
  '🏆': <><path d="M18 11h28v18c0 11-6 17-14 17s-14-6-14-17z" fill="#ffc800"/><path d="M18 16H9v8c0 8 7 10 12 9m25-17h9v8c0 8-7 10-12 9" fill="none" stroke="#ff9600" strokeWidth="5"/><path d="M32 45v8m-11 2h22" stroke="#ff9600" strokeWidth="5" strokeLinecap="round"/></>,
};

export function EmojiIcon({ emoji, size = 24, className }: { emoji: string; size?: number; className?: string }) {
  const src = pictures[emoji];
  const style: CSSProperties = { width: size, height: size, flexShrink: 0, objectFit: 'contain', verticalAlign: 'middle' };
  if (src) return <img src={src} alt="" aria-hidden className={className} style={style} />;
  return <svg viewBox="0 0 64 64" aria-hidden className={className} style={style}>{vector[emoji] ?? vector['✨']}</svg>;
}

/** Stored interests keep their original identifiers for matching and saved profiles. */
export function InterestLabel({ value, size = 20 }: { value: string; size?: number }) {
  const [emoji, ...words] = value.split(' ');
  return <><EmojiIcon emoji={emoji} size={size} /> {words.join(' ')}</>;
}
