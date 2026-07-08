import Link from "next/link";

const sahələr = [
  { ad: "Frontend", tag: "vizual + interaktiv" },
  { ad: "Backend", tag: "sistem + məntiq" },
  { ad: "Data Science", tag: "ədəd + naxış" },
  { ad: "DevOps", tag: "infrastruktur + avtomatlaşdırma" },
  { ad: "Cybersecurity", tag: "müdafiə + hücum düşüncəsi" },
  { ad: "QA", tag: "diqqət + dəqiqlik" },
  { ad: "UI/UX", tag: "empatiya + estetika" },
];

export default function Home() {
  return (
    <div className="relative overflow-hidden bg-compass-glow">
      <section className="max-w-5xl mx-auto px-5 pt-20 pb-24 flex flex-col items-center text-center">
        <svg
          className="compass-rose w-28 h-28 mb-8 text-gold/70"
          viewBox="0 0 100 100"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <circle cx="50" cy="50" r="46" stroke="currentColor" strokeWidth="1" opacity="0.5" />
          <circle cx="50" cy="50" r="2.5" fill="currentColor" />
          <path d="M50 8 L57 46 L50 50 L43 46 Z" fill="currentColor" />
          <path d="M50 92 L57 54 L50 50 L43 54 Z" fill="currentColor" opacity="0.35" />
          <path d="M8 50 L46 43 L50 50 L46 57 Z" fill="currentColor" opacity="0.6" />
          <path d="M92 50 L54 43 L50 50 L54 57 Z" fill="currentColor" opacity="0.6" />
        </svg>

        <p className="font-body text-xs tracking-[0.3em] uppercase text-gold/80 mb-4">
          IT sahəsində yönünü tap
        </p>
        <h1 className="font-display text-4xl sm:text-5xl md:text-6xl leading-tight text-ink max-w-3xl">
          Onlarla IT sahəsi var.
          <br />
          <span className="text-gold">Sənə uyğun olan hansıdır?</span>
        </h1>
        <p className="mt-6 max-w-xl text-ink-muted text-base sm:text-lg">
          10-15 dəqiqəlik səmimi bir söhbətlə — test deyil, sadə dialoqla — güclü
          tərəflərini müəyyən edir və sənə əsaslandırılmış tövsiyə, yol xəritəsi və
          pulsuz mənbələr təqdim edirik.
        </p>

        <Link
          href="/chat"
          className="mt-10 inline-flex items-center gap-2 rounded-full bg-gold text-night font-body font-semibold px-8 py-3.5 hover:bg-gold-bright transition-colors shadow-lg shadow-gold/10"
        >
          Söhbətə başla
          <span aria-hidden="true">→</span>
        </Link>
        <p className="mt-3 text-xs text-ink-faint">Qeydiyyat tələb olunmur · Tam pulsuzdur</p>
      </section>

      <section className="max-w-5xl mx-auto px-5 pb-24">
        <div className="flex items-center gap-3 mb-8">
          <div className="h-px flex-1 bg-night-line/60" />
          <p className="text-xs tracking-[0.25em] uppercase text-ink-faint">
            Kompasın istiqamətləri
          </p>
          <div className="h-px flex-1 bg-night-line/60" />
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
          {sahələr.map((s) => (
            <div
              key={s.ad}
              className="rounded-2xl border border-night-line/60 bg-night-surface/50 px-4 py-5 hover:border-gold/40 transition-colors"
            >
              <p className="font-display text-lg text-ink">{s.ad}</p>
              <p className="text-xs text-ink-faint mt-1">{s.tag}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="max-w-3xl mx-auto px-5 pb-24">
        <div className="grid sm:grid-cols-3 gap-6 text-center">
          <div>
            <p className="font-display text-3xl text-gold">1</p>
            <p className="text-sm text-ink-muted mt-1">Söhbətə başla, özündən danış</p>
          </div>
          <div>
            <p className="font-display text-3xl text-gold">2</p>
            <p className="text-sm text-ink-muted mt-1">AI sənə uyğun sahəni tapır</p>
          </div>
          <div>
            <p className="font-display text-3xl text-gold">3</p>
            <p className="text-sm text-ink-muted mt-1">Yol xəritəsi və resurslarla başla</p>
          </div>
        </div>
      </section>
    </div>
  );
}
