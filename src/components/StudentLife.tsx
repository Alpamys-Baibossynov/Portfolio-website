import { Bike, Book, Camera, Crown, Globe, Guitar, Trophy } from 'lucide-react';
import { useLanguage } from '@/useLanguage';

const iconMap = {
  camera: Camera,
  chess: Crown,
  bike: Bike,
  guitar: Guitar,
  book: Book,
  globe: Globe,
} as const;

export function Subjects() {
  const { t } = useLanguage();
  return (
    <section id="subjects" className="bg-slate-950 py-20 text-white">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <h2 className="text-3xl font-bold tracking-tight">{t.subjects.title}</h2>
        <p className="mt-2 text-slate-400">{t.subjects.subtitle}</p>
        <ul className="mt-8 flex flex-wrap gap-3">
          {t.subjects.items.map((s) => (
            <li
              key={s}
              className="rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm font-medium text-slate-200 transition hover:border-teal-400/50 hover:bg-teal-400/10 hover:text-teal-200"
            >
              {s}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function Hobbies() {
  const { t } = useLanguage();
  return (
    <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
      <h2 className="text-3xl font-bold tracking-tight text-teal-950">{t.hobbies.title}</h2>
      <p className="mt-2 text-slate-500">{t.hobbies.subtitle}</p>
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {t.hobbies.items.map((h) => {
          const Icon = iconMap[h.icon];
          return (
            <div
              key={h.label}
              className="rounded-2xl border border-slate-200 bg-white p-6 transition hover:-translate-y-1 hover:shadow-lg hover:shadow-teal-900/5"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-teal-50 text-teal-700">
                <Icon className="h-6 w-6" aria-hidden />
              </span>
              <h3 className="mt-4 font-bold text-slate-900">{h.label}</h3>
              <p className="mt-1 text-sm text-slate-600">{h.note}</p>
            </div>
          );
        })}
      </div>
    </section>
  );
}

export function Achievements() {
  const { t } = useLanguage();
  return (
    <section className="bg-teal-50/70 py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <h2 className="text-3xl font-bold tracking-tight text-teal-950">{t.achievements.title}</h2>
        <ol className="mt-8 space-y-4">
          {t.achievements.items.map((a) => (
            <li
              key={a.title}
              className="flex gap-5 rounded-2xl border border-teal-100 bg-white p-6 transition hover:border-teal-300 hover:shadow-md"
            >
              <div className="flex h-12 w-12 shrink-0 flex-col items-center justify-center rounded-xl bg-teal-700 text-white">
                <Trophy className="h-5 w-5" aria-hidden />
              </div>
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="font-bold text-slate-900">{a.title}</h3>
                  <span className="rounded-full bg-teal-100 px-2.5 py-0.5 text-xs font-semibold text-teal-900">
                    {a.year}
                  </span>
                </div>
                <p className="mt-1 text-sm leading-relaxed text-slate-600">{a.detail}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function Activities() {
  const { t } = useLanguage();
  return (
    <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
      <h2 className="text-3xl font-bold tracking-tight text-teal-950">{t.activities.title}</h2>
      <div className="mt-8 grid gap-5 md:grid-cols-3">
        {t.activities.items.map((a) => (
          <article
            key={a.name}
            className="flex flex-col rounded-2xl bg-gradient-to-b from-slate-50 to-white p-7 ring-1 ring-slate-200 transition hover:ring-teal-300 hover:shadow-lg hover:shadow-teal-900/5"
          >
            <span className="w-fit rounded-full bg-amber-100 px-3 py-1 text-xs font-bold uppercase tracking-wide text-amber-900">
              {a.role}
            </span>
            <h3 className="mt-4 font-bold text-slate-900">{a.name}</h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">{a.detail}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
