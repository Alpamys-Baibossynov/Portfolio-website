import { ExternalLink, Rocket, ShieldCheck } from 'lucide-react';
import { useLanguage } from '@/useLanguage';

export function Projects() {
  const { t } = useLanguage();
  return (
    <section id="projects" className="bg-white py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <h2 className="text-3xl font-bold tracking-tight text-teal-950">{t.projects.title}</h2>
        <p className="mt-2 flex items-center gap-2 text-slate-500">
          <ShieldCheck className="h-4 w-4 text-teal-600" aria-hidden />
          {t.projects.subtitle}
        </p>
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {t.projects.items.map((p) => (
            <article
              key={p.title}
              className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 transition hover:-translate-y-1 hover:shadow-xl hover:shadow-teal-900/5"
            >
              <div className="h-2 bg-gradient-to-r from-teal-500 via-emerald-400 to-cyan-400" aria-hidden />
              <div className="flex flex-1 flex-col p-6">
                <span className="w-fit rounded-full bg-teal-50 px-3 py-1 text-xs font-bold text-teal-800">
                  {p.tag}
                </span>
                <h3 className="mt-3 text-lg font-bold text-slate-900">{p.title}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600">{p.description}</p>
                <a
                  href={p.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex w-fit items-center gap-1.5 rounded-full border border-teal-200 px-4 py-2 text-sm font-semibold text-teal-800 transition group-hover:bg-teal-700 group-hover:text-white group-hover:border-teal-700"
                >
                  {p.linkLabel}
                  <ExternalLink className="h-4 w-4" aria-hidden />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Plans() {
  const { t } = useLanguage();
  return (
    <section id="plans" className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
      <h2 className="text-3xl font-bold tracking-tight text-teal-950">{t.plans.title}</h2>
      <p className="mt-2 text-slate-500">{t.plans.subtitle}</p>
      <div className="mt-8 grid gap-5 sm:grid-cols-2">
        {t.plans.items.map((p, i) => (
          <article
            key={p.title}
            className="relative overflow-hidden rounded-2xl border border-slate-200 bg-gradient-to-br from-white to-teal-50/50 p-7 transition hover:border-teal-300 hover:shadow-lg"
          >
            <Rocket className="absolute -right-3 -top-3 h-20 w-20 text-teal-100" aria-hidden />
            <span className="text-4xl font-black text-teal-200">{String(i + 1).padStart(2, '0')}</span>
            <h3 className="mt-3 font-bold text-slate-900">{p.title}</h3>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{p.detail}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
