import { createContext, useContext, useEffect, useState } from 'react';
import { copy, type Copy, type Lang } from '@/content';

interface LanguageContextValue {
  lang: Lang;
  setLang: (lang: Lang) => void;
  t: Copy;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

const STORAGE_KEY = 'portfolio-lang';

function safeStorage(): Storage | null {
  try {
    return window.localStorage;
  } catch {
    return null;
  }
}

function detectInitialLang(): Lang {
  if (typeof window === 'undefined') return 'en';
  const storage = safeStorage();
  const saved = storage?.getItem(STORAGE_KEY);
  if (saved === 'en' || saved === 'ru' || saved === 'kk') return saved;
  const browser = window.navigator.language.toLowerCase();
  if (browser.startsWith('ru')) return 'ru';
  if (browser.startsWith('kk')) return 'kk';
  return 'en';
}

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Lang>(detectInitialLang);

  useEffect(() => {
    document.documentElement.lang = lang === 'kk' ? 'kk' : lang;
    try {
      safeStorage()?.setItem(STORAGE_KEY, lang);
    } catch {
      // storage unavailable (private mode); language just won't persist
    }
  }, [lang]);

  const setLang = (next: Lang) => setLangState(next);

  return (
    <LanguageContext.Provider value={{ lang, setLang, t: copy[lang] }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error('useLanguage must be used inside LanguageProvider');
  return ctx;
}
