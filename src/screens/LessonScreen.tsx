import { useState } from 'react';
import { Button, ButtonFooter, CategoryCard, CategoryGrid, TopNavProgress } from '../design-system/components';
import { PhoneFrame } from './PhoneFrame';
import one from '../assets/illustrations/one.svg';
import man from '../assets/illustrations/man.svg';
import cat from '../assets/illustrations/cat.svg';
import boy from '../assets/illustrations/boy.svg';
import sound from '../assets/icons/sound.svg';
import sparkle from '../assets/icons/sparkle.svg';

const choices = [
  { label: 'one', illustration: one },
  { label: 'the man', illustration: man },
  { label: 'the cat', illustration: cat },
  { label: 'the boy', illustration: boy },
];

/** Figma: Lesson · Select the correct image */
export function LessonScreen({ onClose }: { onClose?: () => void }) {
  const [selected, setSelected] = useState('one');
  const [checked, setChecked] = useState(false);

  const speak = () => {
    if ('speechSynthesis' in window) {
      const utterance = new SpeechSynthesisUtterance('un');
      utterance.lang = 'fr-FR';
      window.speechSynthesis.speak(utterance);
    }
  };

  return (
    <PhoneFrame>
      <div className="screen lesson">
        <TopNavProgress type="close" progress={checked ? 25 : 12} onLeading={onClose} />
        <div className="lesson__question">
          <span className="lesson__eyebrow"><img src={sparkle} width={22} height={22} alt="" /> NEW WORD</span>
          <h1>Select the correct image</h1>
          <div className="lesson__word">
            <button type="button" className="lesson__sound" onClick={speak} aria-label="un 발음 듣기" >
              <img src={sound} width={20} height={20} alt="" />
            </button>
            <span>un</span>
          </div>
        </div>
        <div className="lesson__choices">
          <CategoryGrid>
            {choices.map((choice) => (
              <CategoryCard key={choice.label} label={choice.label} illustrationSrc={choice.illustration} selected={selected === choice.label} onSelect={() => { setSelected(choice.label); setChecked(false); }} />
            ))}
          </CategoryGrid>
        </div>
        {checked && <p className={`lesson__feedback ${selected === 'one' ? 'is-correct' : 'is-incorrect'}`} role="status">{selected === 'one' ? 'Great job! “un” means “one.”' : 'Try again! “un” means “one.”'}</p>}
        <ButtonFooter><Button onClick={() => setChecked(true)}>CONTINUE</Button></ButtonFooter>
      </div>
    </PhoneFrame>
  );
}
