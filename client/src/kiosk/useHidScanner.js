import { useEffect, useRef } from 'react';

// USB / serial barcode scanners act like a keyboard: they "type" the code
// very fast and finish with Enter. This listens for that pattern globally so
// customers never need to tap an input field first.
export function useHidScanner(onScan, { enabled = true, minLength = 6, maxGapMs = 80 } = {}) {
  const buffer = useRef('');
  const lastKey = useRef(0);
  const handler = useRef(onScan);
  handler.current = onScan;

  useEffect(() => {
    if (!enabled) return undefined;

    const onKeyDown = (e) => {
      const target = e.target;
      if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA')) return;

      const now = performance.now();
      if (now - lastKey.current > maxGapMs) buffer.current = '';
      lastKey.current = now;

      if (e.key === 'Enter') {
        const code = buffer.current;
        buffer.current = '';
        if (code.length >= minLength) handler.current(code);
        return;
      }
      if (e.key.length === 1 && /[0-9A-Za-z-]/.test(e.key)) {
        buffer.current += e.key;
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [enabled, minLength, maxGapMs]);
}
