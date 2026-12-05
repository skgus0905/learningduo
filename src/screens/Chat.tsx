import { useEffect, useRef, useState } from 'react';
import type { NavKey } from '../design-system/components';
import { TabLayout } from './TabLayout';
import { useApp } from './app-state';
import { CHARACTERS, KOREAN_FLAG, LANGS } from './data';
import { EmojiIcon, InlineEmojiText } from './EmojiIcon';

/** 채팅 — 레슨에서 배운 표현으로 상대에게 실제처럼 말해 보는 실습 */
export function ChatScreen({ onNavigate, onStartLesson }: { onNavigate?: (key: NavKey) => void; onStartLesson?: () => void }) {
  const { me, partner, messages, addMessage, lessonDone, missionDone, completeMission, addExpression } = useApp();
  const L = LANGS[me.learn];
  const [text, setText] = useState('');
  const [typing, setTyping] = useState(false);
  const [ko, setKo] = useState<number[]>([]);
  const [just, setJust] = useState(false);
  const endRef = useRef<HTMLDivElement>(null);
  const timers = useRef<number[]>([]);

  useEffect(() => () => timers.current.forEach(window.clearTimeout), []);
  // 처음 들어오면 상대가 먼저 인사해요
  useEffect(() => {
    if (partner && messages.length === 0) addMessage({ from: 'partner', t: L.greet.t, ko: L.greet.ko });
  }, [partner, messages.length, addMessage, L]);
  useEffect(() => { endRef.current?.scrollIntoView({ block: 'end' }); }, [messages.length, typing]);

  if (!partner) return null;
  const learned = [
    { t: L.greet.t, ko: L.greet.ko, open: true },
    { t: L.askMovie.t, ko: L.askMovie.ko, open: lessonDone },
    { t: L.sentence.tokens.join(' '), ko: L.sentence.ko, open: lessonDone },
  ];

  const send = (t: string) => {
    const msg = t.trim();
    if (!msg || typing) return;
    const known = learned.find((x) => x.open && x.t === msg);
    addMessage({ from: 'me', t: msg, ko: known?.ko, tag: known ? '배운 표현이에요 ✓' : undefined });
    setText('');
    setTyping(true);
    const reply = msg === L.askMovie.t ? L.reply.movie : msg === L.greet.t ? L.reply.hello : L.reply.other;
    timers.current.push(
      window.setTimeout(() => {
        setTyping(false);
        addMessage({ from: 'partner', t: reply.t, ko: reply.ko });
        if (msg === L.askMovie.t && !missionDone) {
          completeMission();
          addExpression({ t: L.reply.movie.t, ko: L.reply.movie.ko, from: '채팅' });
          setJust(true);
          timers.current.push(window.setTimeout(() => setJust(false), 4200));
        }
      }, 1100),
    );
  };

  return (
    <TabLayout active="chat" onNavigate={onNavigate} className="chat">
      <header className="chat__head">
        <span className="chat__avatar"><img src={CHARACTERS[partner.character].src} alt="" /></span>
        <div className="chat__who">
          <b className="ds-text-h5">{partner.name}</b>
          <span className="ds-text-b6">{partner.nationality} · {L.ko} 원어민</span>
        </div>
        <span className="chat__flags"><img src={L.flag} width={26} height={21} alt="" /><img src={KOREAN_FLAG} width={26} height={21} alt="" /></span>
      </header>

      <div className={`chat__mission${missionDone ? ' is-done' : ''}`}>
        <span aria-hidden><EmojiIcon emoji={missionDone ? '✅' : '🎬'} size={24} /></span>
        <span className="ds-text-b5">오늘의 미션 · {partner.name}이(가) 가장 좋아하는 영화 알아내기</span>
        <em className="ds-text-b7">{missionDone ? '완료' : '진행 중'}</em>
      </div>

      <div className="screen__scroll chat__list" aria-live="polite">
        {messages.map((m) => (
          <div key={m.id} className={`msg msg--${m.from}`}>
            <button type="button" className="msg__bubble ds-text-h7" onClick={() => m.from === 'partner' && setKo(ko.includes(m.id) ? ko.filter((x) => x !== m.id) : [...ko, m.id])}>
              <InlineEmojiText text={m.t} />
            </button>
            {m.from === 'partner' && (
              <span className="msg__ko ds-text-b6">{ko.includes(m.id) && m.ko ? <InlineEmojiText text={m.ko} /> : '눌러서 뜻 보기'}</span>
            )}
            {m.from === 'me' && m.tag && <span className="msg__tag ds-text-b7">{m.tag}</span>}
          </div>
        ))}
        {typing && <div className="msg msg--partner"><span className="msg__bubble msg__typing" aria-label="입력 중"><i /><i /><i /></span></div>}
        <div ref={endRef} />
      </div>

      {just && (
        <div className="chat__toast ds-text-b5" role="status"><EmojiIcon emoji="🎉" size={22} /> 미션 완료! 알게 된 내용이 로드맵에 반영돼요</div>
      )}

      <div className="chat__compose">
        <div className="chat__chips">
          {learned.map((x) =>
            x.open ? (
              <button key={x.t} type="button" className="chip-suggest ds-text-b5" onClick={() => setText(x.t)}>{x.t}</button>
            ) : (
              <button key={x.t} type="button" className="chip-suggest is-locked ds-text-b5" onClick={onStartLesson}><EmojiIcon emoji="🔒" size={18} /> 레슨에서 배우면 열려요</button>
            ),
          ).filter((_, i) => i < 3)}
        </div>
        <form className="chat__form" onSubmit={(e) => { e.preventDefault(); send(text); }}>
          <input className="chat__input ds-text-h7" value={text} placeholder={`${L.ko}로 메시지를 써 보세요`} onChange={(e) => setText(e.target.value)} aria-label="메시지" />
          <button type="submit" className="chat__send ds-text-b5" disabled={!text.trim() || typing}>전송</button>
        </form>
      </div>
    </TabLayout>
  );
}
