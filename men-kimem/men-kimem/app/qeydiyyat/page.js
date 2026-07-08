"use client";

import { useState } from "react";
import Link from "next/link";
import { supabase } from "@/lib/supabaseClient";

export default function QeydiyyatSehifesi() {
  const [email, setEmail] = useState("");
  const [sifre, setSifre] = useState("");
  const [xeta, setXeta] = useState(null);
  const [yuklenir, setYuklenir] = useState(false);
  const [tamamlandi, setTamamlandi] = useState(false);

  async function qeydiyyatdanKec(e) {
    e.preventDefault();
    setXeta(null);

    if (sifre.length < 6) {
      setXeta("Şifrə ən azı 6 simvoldan ibarət olmalıdır.");
      return;
    }

    setYuklenir(true);
    const { error } = await supabase.auth.signUp({ email, password: sifre });
    setYuklenir(false);

    if (error) {
      setXeta(error.message);
      return;
    }
    setTamamlandi(true);
  }

  if (tamamlandi) {
    return (
      <div className="max-w-sm mx-auto w-full px-5 py-24 text-center">
        <h1 className="font-display text-2xl text-ink mb-4">E-poçtunu yoxla ✉️</h1>
        <p className="text-ink-muted text-sm">
          Hesabını təsdiqləmək üçün <span className="text-gold">{email}</span> ünvanına
          göndərilən linkə klik et. Sonra giriş edə bilərsən.
        </p>
        <Link
          href="/giris"
          className="inline-block mt-8 rounded-full bg-gold text-night font-semibold px-6 py-2.5 hover:bg-gold-bright transition-colors"
        >
          Giriş səhifəsinə keç
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-sm mx-auto w-full px-5 py-20">
      <h1 className="font-display text-3xl text-ink text-center mb-8">Qeydiyyatdan keç</h1>
      <form onSubmit={qeydiyyatdanKec} className="space-y-4">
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
          placeholder="Şifrə (ən azı 6 simvol)"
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
          {yuklenir ? "Göndərilir..." : "Qeydiyyatdan keç"}
        </button>
      </form>
      <p className="text-center text-sm text-ink-faint mt-6">
        Artıq hesabın var?{" "}
        <Link href="/giris" className="text-gold hover:underline">
          Giriş et
        </Link>
      </p>
    </div>
  );
}
