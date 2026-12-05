import { useState } from 'react';
import type { FormEvent } from 'react';
import { PhoneFrame } from './PhoneFrame';
import duo from '../assets/illustrations/duo.webp';
import back from '../assets/icons/arrow-back.svg';
import streak from '../assets/icons/streak.svg';
import more from '../assets/nav/more.svg';
import sendIcon from '../assets/icons/send.svg';

interface Message { id: number; text: string; translation?: string; from: 'partner' | 'me' }
const initialMessages: Message[] = [
  { id: 1, from: 'partner', text: 'Salut ! Tu apprends le français depuis quand ?', translation: 'Hi! How long have you been learning French?' },
  { id: 2, from: 'me', text: 'Ça fait trois semaines !', translation: 'It has been three weeks!' },
  { id: 3, from: 'partner', text: 'Bravo ! On pratique ensemble ?', translation: 'Well done! Shall we practise together?' },
  { id: 4, from: 'me', text: 'Oui, avec plaisir !', translation: 'Yes, with pleasure!' },
];
const suggestions = ['Bonjour', 'Merci', 'À demain'];

/** Figma: Chat · Partner */
export function ChatScreen({ onBack }: { onBack?: () => void }) {
  const [messages, setMessages] = useState(initialMessages);
  const [draft, setDraft] = useState('');

  const send = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const text = draft.trim();
    if (!text) return;
    setMessages((current) => [...current, { id: Date.now(), from: 'me', text }]);
    setDraft('');
  };

  return (
    <PhoneFrame>
      <div className="screen chat">
        <header className="chat__header">
          <button type="button" onClick={onBack} aria-label="뒤로 가기"><img src={back} width={28} height={28} alt="" /></button>
          <span className="chat__avatar">S</span>
          <div className="chat__partner"><strong>Sam</strong><span><img src={streak} width={11} height={13} alt="" />6 day streak · Learning French</span></div>
          <button type="button" aria-label="더보기"><img src={more} width={28} height={28} alt="" /></button>
        </header>
        <div className="chat__intro"><img src={duo} width={104} height={104} alt="" /><div>Say bonjour to your<br />partner!</div></div>
        <div className="chat__messages" aria-label="대화 내용">
          <span className="chat__date">TODAY</span>
          {messages.map((message) => <div key={message.id} className={`chat__message chat__message--${message.from}`}><p>{message.text}</p>{message.translation && <small>{message.translation}</small>}</div>)}
        </div>
        <div className="chat__suggestions" aria-label="추천 단어">{suggestions.map((word) => <button type="button" key={word} onClick={() => setDraft(word)}>{word}</button>)}</div>
        <form className="chat__input" onSubmit={send}><input value={draft} onChange={(event) => setDraft(event.target.value)} placeholder="Type in French..." aria-label="프랑스어 메시지" /><button type="submit" aria-label="메시지 보내기"><img src={sendIcon} width={24} height={24} alt="" /></button></form>
      </div>
    </PhoneFrame>
  );
}
