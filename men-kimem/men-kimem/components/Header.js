"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabaseClient";

export default function Header() {
  const [user, setUser] = useState(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      setUser(data.session?.user ?? null);
      setLoaded(true);
    });
    const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
    });
    return () => listener.subscription.unsubscribe();
  }, []);

  async function cixis() {
    await supabase.auth.signOut();
    window.location.href = "/";
  }

  return (
    <header className="border-b border-night-line/60 bg-night/80 backdrop-blur sticky top-0 z-30">
      <div className="max-w-5xl mx-auto px-5 py-4 flex items-center justify-between">
        <Link href="/" className="font-display text-lg text-ink tracking-tight">
          Mən <span className="text-gold">Kiməm?</span>
        </Link>
        <nav className="flex items-center gap-4 text-sm font-body">
          {!loaded ? null : user ? (
            <>
              <Link href="/profil" className="text-ink-muted hover:text-gold transition-colors">
                Profilim
              </Link>
              <button
                onClick={cixis}
                className="text-ink-muted hover:text-gold transition-colors"
              >
                Çıxış
              </button>
            </>
          ) : (
            <>
              <Link href="/giris" className="text-ink-muted hover:text-gold transition-colors">
                Giriş
              </Link>
              <Link
                href="/qeydiyyat"
                className="rounded-full border border-gold/50 px-4 py-1.5 text-gold hover:bg-gold hover:text-night transition-colors"
              >
                Qeydiyyat
              </Link>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}
