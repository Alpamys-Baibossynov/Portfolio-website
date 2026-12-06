import { ExternalLink, Lock } from 'lucide-react';
import { useLanguage } from '@/useLanguage';

export function Contact() {
  const { t } = useLanguage();
  return (
    <section id="contact" className="bg-teal-950 py-20 text-white">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <h2 className="text-3xl font-bold tracking-tight">{t.contact.title}</h2>
        <p className="mt-2 text-teal-100/70">{t.contact.subtitle}</p>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {t.contact.links.map((l) => (
            <a
              key={l.label}
              href={l.href}
              target={l.href.startsWith('mailto:') ? undefined : '_blank'}
              rel="noopener noreferrer"
              className="group rounded-2xl border border-white/15 bg-white/5 p-6 transition hover:-translate-y-1 hover:border-teal-300/50 hover:bg-white/10"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-widest text-teal-300">{l.label}</span>
                <ExternalLink className="h-4 w-4 text-white/40 transition group-hover:text-teal-300" aria-hidden />
              </div>
              <p className="mt-3 break-words text-sm font-medium text-slate-100">{l.handle}</p>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  const { t } = useLanguage();
  return (
    <footer className="border-t border-white/10 bg-teal-950 pb-10 text-white/70">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
          <h3 className="flex items-center gap-2 text-sm font-bold uppercase tracking-widest text-teal-300">
            <Lock className="h-4 w-4" aria-hidden />
            {t.privacy.title}
          </h3>
          <p className="mt-3 text-sm leading-relaxed text-white/75">{t.privacy.body}</p>
        </div>
        <p className="mt-8 text-center text-xs text-white/65">{t.privacy.copyright}</p>
      </div>
    </footer>
  );
}
