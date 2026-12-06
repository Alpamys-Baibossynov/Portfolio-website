import { useLanguage } from '@/useLanguage';
import { languages, type Lang } from '@/content';

export function LanguageSwitcher() {
  const { lang, setLang, t } = useLanguage();

  const choose = (next: Lang) => setLang(next);

  return (
    <div
      className="flex items-center gap-0.5 rounded-full border border-slate-300/70 bg-white/85 p-1 shadow-sm backdrop-blur"
      role="group"
      aria-label={t.aria.language}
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
              ? 'bg-teal-700 text-white shadow-sm'
              : 'text-teal-950 hover:bg-teal-50 hover:text-teal-700'
          }`}
        >
          {l.short}
        </button>
      ))}
    </div>
  );
}
