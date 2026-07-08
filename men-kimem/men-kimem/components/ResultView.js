"use client";

import { useState } from "react";
import { supabase } from "@/lib/supabaseClient";

export default function ResultView({ netice, tarixce, onYenidenBasla }) {
  const [saxlaniyor, setSaxlaniyor] = useState(false);
  const [saxlanildi, setSaxlanildi] = useState(false);
  const [xeta, setXeta] = useState(null);

  async function yaddaSaxla() {
    setXeta(null);
    const { data } = await supabase.auth.getSession();
    const token = data.session?.access_token;

    if (!token) {
      setXeta("Yadda saxlamaq üçün əvvəlcə giriş etməlisən.");
      return;
    }

    setSaxlaniyor(true);
    try {
      const res = await fetch("/api/save-result", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ suhbet: tarixce, netice }),
      });
      const cavab = await res.json();
      if (!res.ok) throw new Error(cavab.xeta || "Xəta baş verdi");
      setSaxlanildi(true);
    } catch (e) {
      setXeta(e.message);
    } finally {
      setSaxlaniyor(false);
    }
  }

  return (
    <div className="max-w-2xl mx-auto px-5 py-10 space-y-10">
      <div className="text-center">
        <p className="text-xs tracking-[0.3em] uppercase text-gold/80 mb-2">
          Kompasın istiqaməti tapıldı
        </p>
        <h1 className="font-display text-3xl text-ink">Sənin nəticən</h1>
      </div>

      <section className="space-y-4">
        {netice.sahələr?.map((s, i) => (
          <div
            key={i}
            className="rounded-2xl border border-gold/30 bg-night-surface/60 p-5"
          >
            <p className="font-display text-xl text-gold">{s.ad}</p>
            <p className="text-sm text-ink-muted mt-2 leading-relaxed">{s.izah}</p>
          </div>
        ))}
      </section>

      {netice.yol_xeritesi?.length > 0 && (
        <section>
          <h2 className="font-display text-lg text-ink mb-4">Yol xəritən</h2>
          <ol className="space-y-3">
            {netice.yol_xeritesi.map((addim, i) => (
              <li
                key={i}
                className="flex gap-4 rounded-xl border border-night-line/60 bg-night-surface/40 p-4"
              >
                <span className="font-display text-gold shrink-0">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div>
                  <p className="text-ink font-medium text-sm">{addim.başlıq}</p>
                  <p className="text-ink-faint text-sm mt-1">{addim.təsvir}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>
      )}

      {netice.resurslar?.length > 0 && (
        <section>
          <h2 className="font-display text-lg text-ink mb-4">Başlanğıc mənbələr</h2>
          <div className="grid sm:grid-cols-2 gap-3">
            {netice.resurslar.map((r, i) => (
              <div
                key={i}
                className="rounded-xl border border-night-line/60 bg-night-surface/40 p-4"
              >
                <p className="text-xs uppercase tracking-wide text-teal">{r.növ}</p>
                <p className="text-ink font-medium text-sm mt-1">{r.ad}</p>
                {r.qeyd && <p className="text-ink-faint text-xs mt-1">{r.qeyd}</p>}
              </div>
            ))}
          </div>
        </section>
      )}

      <div className="flex flex-wrap gap-3 justify-center pt-4">
        <button
          onClick={yaddaSaxla}
          disabled={saxlaniyor || saxlanildi}
          className="rounded-full bg-gold text-night font-semibold px-6 py-2.5 hover:bg-gold-bright transition-colors disabled:opacity-50"
        >
          {saxlanildi ? "Yadda saxlanıldı ✓" : saxlaniyor ? "Saxlanılır..." : "Yadda saxla"}
        </button>
        <button
          onClick={onYenidenBasla}
          className="rounded-full border border-night-line px-6 py-2.5 text-ink-muted hover:border-gold/50 hover:text-gold transition-colors"
        >
          Yenidən başla
        </button>
      </div>
      {xeta && <p className="text-center text-sm text-red-400">{xeta}</p>}
    </div>
  );
}
