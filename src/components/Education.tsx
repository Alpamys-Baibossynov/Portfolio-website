import { BookOpen, Building2, CheckCircle2, Quote } from 'lucide-react';
import { useLanguage } from '@/useLanguage';

export function About() {
  const { t } = useLanguage();
  return (
    <section id="about" className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
      <div className="grid gap-10 md:grid-cols-5">
        <h2 className="text-3xl font-bold tracking-tight text-teal-950 md:col-span-2">
          {t.about.title}
        </h2>
        <div className="md:col-span-3">
          <Quote className="h-8 w-8 text-teal-300" aria-hidden />
          <p className="mt-4 text-lg leading-relaxed text-slate-700">{t.about.body}</p>
        </div>
      </div>
    </section>
  );
}

export function Education() {
  const { t } = useLanguage();
  const { university, highSchool } = t.education;

  const cards = [
    { icon: Building2, heading: university.heading, name: university.school, sub: university.major, period: university.period, body: university.body, bullets: university.bullets },
    { icon: BookOpen, heading: highSchool.heading, name: highSchool.name, sub: null, period: highSchool.period, body: highSchool.body, bullets: highSchool.bullets },
  ];

  return (
    <section id="education" className="bg-white py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <h2 className="text-3xl font-bold tracking-tight text-teal-950">{t.education.title}</h2>
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {cards.map((c) => (
            <article
              key={c.heading}
              className="group flex flex-col rounded-2xl border border-slate-200 bg-slate-50/60 p-7 transition hover:-translate-y-1 hover:border-teal-200 hover:shadow-xl hover:shadow-teal-900/5"
            >
              <div className="flex items-center justify-between">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-teal-700/10 text-teal-800">
                  <c.icon className="h-6 w-6" aria-hidden />
                </span>
                <span className="rounded-full bg-teal-800 px-3 py-1 text-xs font-semibold text-white">
                  {c.period}
                </span>
              </div>
              <p className="mt-5 text-xs font-semibold uppercase tracking-widest text-teal-700">{c.heading}</p>
              <h3 className="mt-1 text-lg font-bold text-slate-900">{c.name}</h3>
              {c.sub && <p className="mt-1 text-sm font-medium text-teal-800">{c.sub}</p>}
              <p className="mt-3 text-sm leading-relaxed text-slate-600">{c.body}</p>
              <ul className="mt-4 space-y-2">
                {c.bullets.map((b) => (
                  <li key={b} className="flex items-start gap-2 text-sm text-slate-600">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-teal-600" aria-hidden />
                    {b}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
