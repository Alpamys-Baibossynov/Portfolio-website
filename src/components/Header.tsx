import { useEffect, useState } from 'react';
import { GraduationCap } from 'lucide-react';
import { useLanguage } from '@/useLanguage';
import { LanguageSwitcher } from '@/components/LanguageSwitcher';

export function Header() {
  const { t } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const links = [
    { href: '#about', label: t.nav.about },
    { href: '#education', label: t.nav.education },
    { href: '#hobbies', label: t.nav.hobbies },
    { href: '#achievements', label: t.nav.achievements },
    { href: '#projects', label: t.nav.projects },
    { href: '#plans', label: t.nav.plans },
    { href: '#contact', label: t.nav.contact },
  ];

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-teal-700 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        {t.aria.skipToContent}
      </a>
      <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-white/90 shadow-md shadow-teal-900/5 backdrop-blur' : 'bg-transparent'
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <a href="#top" className="flex items-center gap-2 font-bold">
          <span
            className={`flex h-9 w-9 items-center justify-center rounded-xl transition-colors ${
              scrolled ? 'bg-teal-700 text-white' : 'bg-white/15 text-white backdrop-blur'
            }`}
          >
            <GraduationCap className="h-5 w-5" aria-hidden />
          </span>
          <span
            className={`text-sm sm:text-base transition-colors ${
              scrolled ? 'text-teal-950' : 'text-white'
            }`}
          >
            {t.hero.name}
          </span>
        </a>

        <nav className="hidden items-center gap-1 lg:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className={`rounded-full px-3 py-2 text-sm font-medium transition-colors ${
                scrolled
                  ? 'text-slate-600 hover:bg-teal-50 hover:text-teal-800'
                  : 'text-white/85 hover:bg-white/10 hover:text-white'
              }`}
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <LanguageSwitcher />
          <button
            type="button"
            aria-label={t.aria.openMenu}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className={`flex h-9 w-9 items-center justify-center rounded-xl transition-colors lg:hidden ${
              scrolled ? 'bg-teal-50 text-teal-900' : 'bg-white/15 text-white backdrop-blur'
            }`}
          >
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
            </svg>
          </button>
        </div>
      </div>

      {open && (
        <nav className="border-t border-slate-100 bg-white px-4 pb-4 pt-2 shadow-lg lg:hidden">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="block rounded-lg px-3 py-2.5 text-sm font-medium text-slate-700 hover:bg-teal-50 hover:text-teal-800"
            >
              {l.label}
            </a>
          ))}
        </nav>
      )}
      </header>
    </>
  );
}
