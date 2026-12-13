import { useEffect, useRef, useState } from 'react';
import { useI18n } from '../i18n/I18nProvider';

type Direction = 'up' | 'down';

type Props = {
  /** The numeric value, used only to tell the direction of a change. */
  value: number;
  /** The formatted text; its digits roll, everything else stays put. */
  text: string;
  className?: string;
  /** Keep a ▲/▼ beside the number after a change, so direction never rests on colour or motion. */
  arrow?: boolean;
};

const DIGITS = ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9'];
/** A direction mark more often than this would flash faster than three times a second. */
const MIN_MARK_GAP_MS = 400;

/**
 * A number whose digits roll vertically to a new value, with a short green/red underline for the
 * direction. Tabular figures keep the width steady. Nothing moves on first render; with reduced
 * motion the global rule turns the roll into a swap.
 */
export function RollingNumber({ value, text, className = '', arrow = false }: Props) {
  const { t } = useI18n();
  const previous = useRef(value);
  const lastMark = useRef(0);
  const [mark, setMark] = useState<{ direction: Direction; key: number } | null>(null);

  useEffect(() => {
    const before = previous.current;
    previous.current = value;
    if (value === before) return;
    const now = performance.now();
    const direction: Direction = value > before ? 'up' : 'down';
    if (now - lastMark.current < MIN_MARK_GAP_MS) {
      setMark((current) => (current ? { ...current, direction } : current));
      return;
    }
    lastMark.current = now;
    setMark({ direction, key: now });
  }, [value]);

  const chars = [...text];
  return (
    <span className={`inline-flex items-start tabular-nums ${className}`}>
      <span aria-hidden="true" className="relative inline-flex">
        {chars.map((char, index) => {
          const slot = chars.length - index;
          const digit = DIGITS.indexOf(char);
          if (digit < 0) {
            return (
              <span key={`c${slot}`} className="roll-char">
                {char === ' ' ? ' ' : char}
              </span>
            );
          }
          return (
            <span key={`d${slot}`} className="roll-col">
              <span className="roll-strip" style={{ transform: `translateY(${-digit * 10}%)` }}>
                {DIGITS.map((d) => (
                  <span key={d}>{d}</span>
                ))}
              </span>
            </span>
          );
        })}
        {mark && <span key={mark.key} className={`roll-underline ${mark.direction === 'up' ? 'bg-cheap' : 'bg-dear'}`} />}
      </span>
      <span className="sr-only">{text}</span>
      {arrow && mark && (
        <span className={`ml-1 text-[0.7em] ${mark.direction === 'up' ? 'text-cheap' : 'text-dear'}`}>
          <span aria-hidden="true">{mark.direction === 'up' ? '▲' : '▼'}</span>
          <span className="sr-only">{mark.direction === 'up' ? t.motion.up : t.motion.down}</span>
        </span>
      )}
    </span>
  );
}
