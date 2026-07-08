"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabaseClient";

export default function ProfilSehifesi() {
  const [yuklenir, setYuklenir] = useState(true);
  const [neticeler, setNeticeler] = useState([]);
  const router = useRouter();

  useEffect(() => {
    let ləğvEdildi = false;

    async function yukle() {
      const { data: sessionData } = await supabase.auth.getSession();
      if (!sessionData.session) {
        router.push("/giris");
        return;
      }

      const { data, error } = await supabase
        .from("neticeler")
        .select("*")
        .order("yaranma_tarixi", { ascending: false });

      if (!ləğvEdildi) {
        if (!error) setNeticeler(data || []);
        setYuklenir(false);
      }
    }

    yukle();
    return () => {
      ləğvEdildi = true;
    };
  }, [router]);

  if (yuklenir) {
    return (
      <div className="text-center py-24 text-ink-faint text-sm">Yüklənir...</div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto w-full px-5 py-14">
      <h1 className="font-display text-3xl text-ink mb-8">Saxlanılmış nəticələrim</h1>

      {neticeler.length === 0 ? (
        <div className="text-center py-16 rounded-2xl border border-night-line/60 bg-night-surface/40">
          <p className="text-ink-muted text-sm mb-4">
            Hələ heç bir nəticə saxlamamısan.
          </p>
          <Link
            href="/chat"
            className="inline-block rounded-full bg-gold text-night font-semibold px-6 py-2.5 hover:bg-gold-bright transition-colors"
          >
            Söhbətə başla
          </Link>
        </div>
      ) : (
        <div className="space-y-4">
          {neticeler.map((n) => (
            <div
              key={n.id}
              className="rounded-2xl border border-night-line/60 bg-night-surface/40 p-5"
            >
              <p className="text-xs text-ink-faint mb-3">
                {new Date(n.yaranma_tarixi).toLocaleDateString("az-AZ", {
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                })}
              </p>
              <div className="flex flex-wrap gap-2">
                {n.netice?.sahələr?.map((s, i) => (
                  <span
                    key={i}
                    className="rounded-full border border-gold/40 text-gold text-xs px-3 py-1"
                  >
                    {s.ad}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
