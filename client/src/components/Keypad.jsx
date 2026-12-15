import { IconBackspace } from '@tabler/icons-react';

// Large on-screen numeric keypad: kiosks have no physical keyboard.
function Keypad({ onDigit, onBackspace, onClear }) {
  const keys = ['1', '2', '3', '4', '5', '6', '7', '8', '9', 'C', '0', 'del'];

  return (
    <div className="keypad">
      {keys.map((k) => {
        if (k === 'del') {
          return (
            <button key={k} className="key key-muted" onClick={onBackspace} aria-label="Backspace">
              <IconBackspace size={30} />
            </button>
          );
        }
        if (k === 'C') {
          return (
            <button key={k} className="key key-muted" onClick={onClear} aria-label="Clear">
              C
            </button>
          );
        }
        return (
          <button key={k} className="key" onClick={() => onDigit(k)}>
            {k}
          </button>
        );
      })}
    </div>
  );
}

export default Keypad;
