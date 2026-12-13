import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { play } from './animate';
import { scheduler } from './scheduler';
import { FLAP_MAX_CHARS, FLAP_STAGGER_MS, FLAP_TOTAL_MAX_MS, duration } from './tokens';

type Props = {
  value: string;
  className?: string;
  /** Departure-board tiles (wall display); otherwise the characters flip in the surrounding type. */
  tiles?: boolean;
  /** The caller already flips it as a scheduled move (the clock's minute). */
  scheduled?: boolean;
};

/**
 * A short value that flips like a station board when it changes: each changed character flips
 * once, staggered, the whole flip under 400 ms. Never on first render, never on text longer than
 * six characters, never looping. With reduced motion it is a plain swap. A new value flips as one move of the
 * single motion scheduler: after a running scene switch, never together with another flip.
 */
export function SplitFlap({ value, className = '', tiles = false, scheduled = false }: Props) {
  const [shown, setShown] = useState(value);
  useEffect(() => {
    if (scheduled || value === shown) {
      if (value !== shown) setShown(value);
      return undefined;
    }
    let cancelled = false;
    void scheduler.run(
      'flap',
      () =>
        new Promise<void>((done) => {
          if (!cancelled) setShown(value);
          setTimeout(done, FLAP_TOTAL_MAX_MS);
        }),
    );
    return () => {
      cancelled = true;
    };
  }, [value, shown, scheduled]);
  const chars = [...shown];
  const refs = useRef(new Map<number, HTMLSpanElement>());
  const previous = useRef<string | null>(null);

  useLayoutEffect(() => {
    const before = previous.current;
    previous.current = shown;
    if (before === null || before === shown || chars.length > FLAP_MAX_CHARS) return;
    const old = [...before];
    // Characters are aligned from the right, so 9,8 → 10,2 flips the digits that really changed.
    const changed = chars
      .map((char, index) => ({ char, slot: chars.length - index }))
      .filter(({ char, slot }) => old[old.length - slot] !== char)
      .map(({ slot }) => slot);
    if (changed.length === 0) return;
    const stagger = changed.length > 1 ? Math.min(FLAP_STAGGER_MS, (FLAP_TOTAL_MAX_MS - duration.fast) / (changed.length - 1)) : 0;
    changed
      .sort((a, b) => b - a)
      .forEach((slot, order) => {
        const element = refs.current.get(slot);
        if (!element) return;
        play(
          element,
          [{ transform: 'perspective(320px) rotateX(-90deg)' }, { transform: 'perspective(320px) rotateX(0deg)' }],
          { duration: 'fast', easing: 'standard', delay: order * stagger },
        );
      });
    // Only a new value flips.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [shown]);

  return (
    <span className={`inline-flex ${tiles ? 'gap-[3px]' : ''} ${className}`}>
      <span aria-hidden="true" className={`inline-flex ${tiles ? 'gap-[3px]' : ''}`}>
        {chars.map((char, index) => {
          const slot = chars.length - index;
          return (
            <span
              key={slot}
              ref={(element) => {
                if (element) refs.current.set(slot, element);
                else refs.current.delete(slot);
              }}
              className={tiles ? (char === ':' ? 'flap-sep' : 'flap-tile') : 'inline-block'}
            >
              {char === ' ' ? ' ' : char}
            </span>
          );
        })}
      </span>
      <span className="sr-only">{shown}</span>
    </span>
  );
}
