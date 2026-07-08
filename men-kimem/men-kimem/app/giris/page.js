"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabaseClient";

export default function GirisSehifesi() {
  const [email, setEmail] = useState("");
  const [sifre, setSifre] = useState("");
  const [xeta, setXeta] = useState(null);
  const [yuklenir, setYuklenir] = useState(false);
  const router = useRouter();

  async function daxilOl(e) {
    e.preventDefault();
    setXeta(null);
    setYuklenir(true);
    const { error } = await supabase.auth.signInWithPassword({ email, password: sifre });
    setYuklenir(false);
    if (error) {
      setXeta(
        error.message.includes("Invalid")
          ? "E-poçt və ya şifrə yanlışdır."
          : error.message
      );
      return;
    }
    router.push("/profil");
  }

  return (
    <div className="max-w-sm mx-auto w-full px-5 py-20">
      <h1 className="font-display text-3xl text-ink text-center mb-8">Giriş et</h1>
      <form onSubmit={daxilOl} className="space-y-4">
        <input
          type="email"
          required
          placeholder="E-poçt"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full rounded-xl bg-night-surface border border-night-line px-4 py-3 text-sm text-ink placeholder:text-ink-faint focus:border-gold/50"
        />
        <input
          type="password"
          required
          placeholder="Şifrə"
          value={sifre}
          onChange={(e) => setSifre(e.target.value)}
          className="w-full rounded-xl bg-night-surface border border-night-line px-4 py-3 text-sm text-ink placeholder:text-ink-faint focus:border-gold/50"
        />
        {xeta && <p className="text-sm text-red-400">{xeta}</p>}
        <button
          type="submit"
          disabled={yuklenir}
          className="w-full rounded-full bg-gold text-night font-semibold py-3 hover:bg-gold-bright transition-colors disabled:opacity-50"
        >
          {yuklenir ? "Yoxlanılır..." : "Daxil ol"}
        </button>
      </form>
      <p className="text-center text-sm text-ink-faint mt-6">
        Hesabın yoxdur?{" "}
        <Link href="/qeydiyyat" className="text-gold hover:underline">
          Qeydiyyatdan keç
        </Link>
      </p>
    </div>
  );
}
