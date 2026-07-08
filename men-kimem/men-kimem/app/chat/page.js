"use client";

import { useEffect, useRef, useState } from "react";
import ResultView from "@/components/ResultView";

const ILK_MESAJ =
  "Salam! Mən sənə IT dünyasında özünə uyğun istiqaməti tapmaqda kömək edəcəyəm. " +
  "Rahatlan, düzgün və ya səhv cavab yoxdur — sadəcə səmimi ol 🙂 Gəl başlayaq: " +
  "boş vaxtında ən çox nə etməyi sevirsən — nəyəsə diqqətlə fikirləşmək, nəsə " +
  "yaratmaq/dizayn etmək, yoxsa insanlarla ünsiyyət qurmaq?";

export default function ChatSehifesi() {
  const [tarixce, setTarixce] = useState([{ rol: "ai", metn: ILK_MESAJ }]);
  const [giris, setGiris] = useState("");
  const [yuklenir, setYuklenir] = useState(false);
  const [netice, setNetice] = useState(null);
  const [xeta, setXeta] = useState(null);
  const sonRef = useRef(null);

  useEffect(() => {
    sonRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [tarixce, yuklenir]);

  async function mesajGonder(e) {
    e.preventDefault();
    const metn = giris.trim();
    if (!metn || yuklenir) return;

    const yeniTarixce = [...tarixce, { rol: "istifadeci", metn }];
    setTarixce(yeniTarixce);
    setGiris("");
    setYuklenir(true);
    setXeta(null);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ tarixce: yeniTarixce }),
      });
      const cavab = await res.json();
      if (!res.ok) throw new Error(cavab.xeta || "Xəta baş verdi");

      setTarixce([...yeniTarixce, { rol: "ai", metn: cavab.cavab }]);
      if (cavab.bitib && cavab.netice) {
        setNetice(cavab.netice);
      }
    } catch (err) {
      setXeta(err.message || "Bir şey səhv getdi. Yenidən cəhd et.");
    } finally {
      setYuklenir(false);
    }
  }

  function yenidenBasla() {
    setTarixce([{ rol: "ai", metn: ILK_MESAJ }]);
    setNetice(null);
    setXeta(null);
  }

  if (netice) {
    return (
      <ResultView netice={netice} tarixce={tarixce} onYenidenBasla={yenidenBasla} />
    );
  }

  return (
    <div className="flex flex-col flex-1 max-w-2xl w-full mx-auto px-4">
      <div className="flex-1 overflow-y-auto chat-scroll py-8 space-y-4">
        {tarixce.map((m, i) => (
          <div
            key={i}
            className={`flex ${m.rol === "istifadeci" ? "justify-end" : "justify-start"}`}
          >
            <div
              className={`max-w-[80%] rounded-2xl px-4 py-3 text-sm leading-relaxed ${
                m.rol === "istifadeci"
                  ? "bg-gold text-night rounded-br-sm"
                  : "bg-night-surface border border-night-line/60 text-ink rounded-bl-sm"
              }`}
            >
              {m.metn}
            </div>
          </div>
        ))}
        {yuklenir && (
          <div className="flex justify-start">
            <div className="rounded-2xl rounded-bl-sm bg-night-surface border border-night-line/60 px-4 py-3">
              <span className="flex gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-gold animate-bounce [animation-delay:-0.3s]" />
                <span className="w-1.5 h-1.5 rounded-full bg-gold animate-bounce [animation-delay:-0.15s]" />
                <span className="w-1.5 h-1.5 rounded-full bg-gold animate-bounce" />
              </span>
            </div>
          </div>
        )}
        {xeta && (
          <p className="text-center text-sm text-red-400 pt-2">{xeta}</p>
        )}
        <div ref={sonRef} />
      </div>

      <form
        onSubmit={mesajGonder}
        className="sticky bottom-0 bg-night pb-6 pt-3 flex gap-2"
      >
        <input
          value={giris}
          onChange={(e) => setGiris(e.target.value)}
          placeholder="Cavabını yaz..."
          disabled={yuklenir}
          className="flex-1 rounded-full bg-night-surface border border-night-line px-5 py-3 text-sm text-ink placeholder:text-ink-faint focus:border-gold/50"
        />
        <button
          type="submit"
          disabled={yuklenir || !giris.trim()}
          className="rounded-full bg-gold text-night font-semibold px-6 py-3 text-sm hover:bg-gold-bright transition-colors disabled:opacity-40"
        >
          Göndər
        </button>
      </form>
    </div>
  );
}
