import { createContext, useCallback, useContext, useMemo, useState } from 'react';
import { translate } from './i18n';

const SessionContext = createContext(null);

// One "session" is one customer standing at the bin: they can drop several
// items, then enter their phone number once to collect all the points.
export function SessionProvider({ children }) {
  const [lang, setLang] = useState('th');
  const [items, setItems] = useState([]);
  const [result, setResult] = useState(null);

  const addItem = useCallback((barcode, product) => {
    setItems((prev) => [...prev, { id: `${Date.now()}-${prev.length}`, barcode, ...product }]);
  }, []);

  const reset = useCallback(() => {
    setItems([]);
    setResult(null);
    setLang('th');
  }, []);

  const value = useMemo(() => {
    const totalPoints = items.reduce((sum, i) => sum + (i.points || 0), 0);
    return {
      lang,
      setLang,
      t: (key, vars) => translate(lang, key, vars),
      items,
      addItem,
      totalPoints,
      result,
      setResult,
      reset,
    };
  }, [lang, items, addItem, result, reset]);

  return <SessionContext.Provider value={value}>{children}</SessionContext.Provider>;
}

export function useSession() {
  const ctx = useContext(SessionContext);
  if (!ctx) throw new Error('useSession must be used inside SessionProvider');
  return ctx;
}
