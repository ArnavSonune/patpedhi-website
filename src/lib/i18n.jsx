import { createContext, useContext, useEffect, useState } from 'react';
import en from '../i18n/en.json';
import mr from '../i18n/mr.json';

const dict = { en, mr };
const LangContext = createContext(null);

export function LangProvider({ children }) {
  const [lang, setLang] = useState('mr'); // always opens in Marathi; English is one tap away

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  // t('key', {x: 1}) → UI string with {x} replaced
  const t = (key, vars) => {
    let s = dict[lang][key] ?? dict.en[key] ?? key;
    if (vars) for (const k in vars) s = s.replace(`{${k}}`, vars[k]);
    return s;
  };
  // tx(value) → value can be a string, an array, or { en, mr }
  const tx = (v) => (v && typeof v === 'object' && !Array.isArray(v) ? v[lang] ?? v.en : v);

  return (
    <LangContext.Provider value={{ lang, setLang, t, tx }}>
      {children}
    </LangContext.Provider>
  );
}

export const useLang = () => useContext(LangContext);
