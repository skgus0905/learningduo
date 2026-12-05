import { useEffect, useId, useRef, useState } from 'react';
import '../design-system/tokens/tokens.css';
import './gpt-connection.css';

/** Loading phase length before the "connected" state is shown. */
const LOADING_MS = 1600;
/** How long the completed state stays on screen before onComplete fires. */
const COMPLETE_MS = 1200;

type Phase = 'loading' | 'done';

export type GptConnectionProps = {
  onComplete: () => void;
  connectingText: string;
  connectedText: string;
};

/**
 * Full-screen (390×844 mobile canvas) connection animation:
 * two app nodes linked by a pulsing rail → the rail stretches shut and a check pops in.
 * Calls `onComplete` exactly once, ~2.8s after mount. Timers are cleared on unmount.
 */
export function GptConnection({ onComplete, connectingText, connectedText }: GptConnectionProps) {
  const [phase, setPhase] = useState<Phase>('loading');
  const onCompleteRef = useRef(onComplete);
  const completedRef = useRef(false);
  const gradientId = `gc-grad-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`;
  const gradientUrl = `url(#${gradientId})`;

  // Always call the latest callback without restarting the timeline on rerender.
  useEffect(() => {
    onCompleteRef.current = onComplete;
  }, [onComplete]);

  useEffect(() => {
    if (completedRef.current) return undefined;
    const doneTimer = window.setTimeout(() => setPhase('done'), LOADING_MS);
    const completeTimer = window.setTimeout(() => {
      if (completedRef.current) return;
      completedRef.current = true;
      onCompleteRef.current();
    }, LOADING_MS + COMPLETE_MS);
    return () => {
      window.clearTimeout(doneTimer);
      window.clearTimeout(completeTimer);
    };
  }, []);

  const isLoading = phase === 'loading';

  return (
    <div className="gc" data-phase={phase} aria-busy={isLoading}>
      <div className="gc__stage">
        <svg className="gc__art" viewBox="0 0 300 140" aria-hidden="true" focusable="false">
          <defs>
            <linearGradient id={gradientId} gradientUnits="userSpaceOnUse" x1="84" y1="0" x2="216" y2="0">
              <stop offset="0" className="gc-stop gc-stop--a" />
              <stop offset="1" className="gc-stop gc-stop--b" />
            </linearGradient>
          </defs>

          {/* Rail + the solid link that stretches in from both nodes on completion */}
          <path className="gc-rail" d="M84 70H216" />
          <path className="gc-fill" d="M76 70H150" pathLength={1} stroke={gradientUrl} />
          <path className="gc-fill" d="M224 70H150" pathLength={1} stroke={gradientUrl} />

          {/* Loading pulse */}
          <g className="gc-dots" fill={gradientUrl}>
            <circle className="gc-dot" cx="122" cy="70" r="5" />
            <circle className="gc-dot" cx="150" cy="70" r="5" />
            <circle className="gc-dot" cx="178" cy="70" r="5" />
          </g>

          {/* Left node — learning (open book) */}
          <g className="gc-node gc-node--left">
            <g className="gc-node__body">
              <rect className="gc-node__shade gc-node__shade--green" x="16" y="41" width="68" height="68" rx="20" />
              <rect className="gc-node__face gc-node__face--green" x="16" y="36" width="68" height="68" rx="20" />
              <g className="gc-glyph">
                <path d="M48.5 61.5c-3.6-2.6-8.2-3.4-13-2.4v20.4c4.8-1 9.4-.2 13 2.4z" />
                <path d="M51.5 61.5c3.6-2.6 8.2-3.4 13-2.4v20.4c-4.8-1-9.4-.2-13 2.4z" />
              </g>
            </g>
          </g>

          {/* Right node — assistant (sparkles) */}
          <g className="gc-node gc-node--right">
            <g className="gc-node__body">
              <rect className="gc-node__shade gc-node__shade--blue" x="216" y="41" width="68" height="68" rx="20" />
              <rect className="gc-node__face gc-node__face--blue" x="216" y="36" width="68" height="68" rx="20" />
              <g className="gc-glyph gc-glyph--solid">
                <path d="M247 59c1.4 7.6 5 11.2 12.6 12.6-7.6 1.4-11.2 5-12.6 12.6-1.4-7.6-5-11.2-12.6-12.6 7.6-1.4 11.2-5 12.6-12.6z" />
                <path d="M261.5 53c.5 2.7 1.8 4 4.5 4.5-2.7.5-4 1.8-4.5 4.5-.5-2.7-1.8-4-4.5-4.5 2.7-.5 4-1.8 4.5-4.5z" />
              </g>
            </g>
          </g>

          {/* Completion badge */}
          <circle className="gc-ripple" cx="150" cy="70" r="24" />
          <g className="gc-badge">
            <circle className="gc-badge__gap" cx="150" cy="72" r="29" />
            <circle className="gc-badge__shade" cx="150" cy="74" r="24" />
            <circle className="gc-badge__face" cx="150" cy="70" r="24" />
            <path className="gc-check" d="M139 70.5l7.5 7.5L161.5 63" pathLength={1} />
          </g>
        </svg>

        <p className="gc__text" aria-hidden="true">
          <span className="gc__line gc__line--loading">{connectingText}</span>
          <span className="gc__line gc__line--done">{connectedText}</span>
        </p>
      </div>

      <p className="gc__sr" role="status" aria-live="polite" aria-atomic="true">
        {isLoading ? connectingText : connectedText}
      </p>
    </div>
  );
}
