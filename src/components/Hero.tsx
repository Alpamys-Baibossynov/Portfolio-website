import { ArrowDown, Sparkles } from 'lucide-react';
import { useLanguage } from '@/useLanguage';

export function Hero() {
  const { t } = useLanguage();

  return (
    <section id="top" className="relative overflow-hidden bg-teal-950 text-white">
      <div className="pointer-events-none absolute inset-0" aria-hidden>
        <div className="absolute -top-32 left-1/2 h-[36rem] w-[36rem] -translate-x-1/2 rounded-full bg-teal-500/20 blur-3xl" />
        <div className="absolute -bottom-40 -left-24 h-96 w-96 rounded-full bg-emerald-500/10 blur-3xl" />
        <div className="absolute -right-24 top-24 h-80 w-80 rounded-full bg-cyan-500/10 blur-3xl" />
      </div>

      <div className="relative mx-auto flex max-w-6xl flex-col items-center gap-10 px-4 pb-20 pt-32 text-center sm:px-6 md:flex-row md:pt-40 md:pb-28 md:text-left">
        <div className="flex-1">
          <p className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-sm font-medium text-teal-100 ring-1 ring-inset ring-white/15">
            <Sparkles className="h-4 w-4" aria-hidden />
            {t.hero.role}
          </p>
          <h1 className="mt-6 text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
            {t.hero.name}
          </h1>
          <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-teal-100/85 sm:text-lg md:mx-0">
            {t.hero.tagline}
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3 md:justify-start">
            <a
              href="#projects"
              className="rounded-full bg-teal-400 px-6 py-3 text-sm font-semibold text-teal-950 shadow-lg shadow-teal-500/25 transition hover:bg-teal-300 hover:-translate-y-0.5"
            >
              {t.hero.ctaProjects}
            </a>
            <a
              href="#contact"
              className="rounded-full border border-white/25 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10 hover:-translate-y-0.5"
            >
              {t.hero.ctaContact}
            </a>
          </div>
        </div>

        <div className="relative flex-1 md:max-w-sm">
          <div className="absolute -inset-3 rounded-3xl bg-gradient-to-tr from-teal-400/30 to-emerald-400/20 blur-2xl" aria-hidden />
          <img
            src="https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=640"
            alt={t.hero.photoAlt}
            loading="eager"
            className="relative aspect-[4/5] w-full rounded-3xl object-cover shadow-2xl ring-1 ring-white/20"
          />
        </div>
      </div>

      <a
        href="#about"
        aria-label={t.nav.about}
        className="absolute bottom-5 left-1/2 hidden -translate-x-1/2 text-white/50 transition hover:text-white md:block"
      >
        <ArrowDown className="h-6 w-6 animate-bounce" aria-hidden />
      </a>
    </section>
  );
}
