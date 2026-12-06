import { useLanguage } from '@/useLanguage';
import { languages, type Lang } from '@/content';

export function LanguageSwitcher() {
  const { lang, setLang } = useLanguage();

  const choose = (next: Lang) => setLang(next);

  return (
    <div
      className="flex items-center gap-0.5 rounded-full border border-white/15 bg-white/10 p-1 backdrop-blur"
      role="group"
      aria-label="Language"
    >
      {languages.map((l) => (
        <button
          key={l.code}
          type="button"
          onClick={() => choose(l.code)}
          title={l.label}
          aria-pressed={lang === l.code}
          className={`rounded-full px-3 py-1 text-sm font-semibold tracking-wide transition-all duration-200 ${
            lang === l.code
              ? 'bg-white text-teal-900 shadow-sm'
              : 'text-white/75 hover:text-white hover:bg-white/10'
          }`}
        >
          {l.short}
        </button>
      ))}
    </div>
  );
}
