"use client";

import { useEffect, useState } from "react";

const TARGET_DATE = new Date("2026-12-12T22:00:00-03:00").getTime();

type Remaining = {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isPast: boolean;
};

function calcRemaining(): Remaining {
  const now = Date.now();
  const diff = Math.max(0, TARGET_DATE - now);
  return {
    days: Math.floor(diff / 86400000),
    hours: Math.floor((diff / 3600000) % 24),
    minutes: Math.floor((diff / 60000) % 60),
    seconds: Math.floor((diff / 1000) % 60),
    isPast: diff === 0,
  };
}

export function Countdown() {
  const [t, setT] = useState<Remaining | null>(null);

  useEffect(() => {
    const id = window.setInterval(() => setT(calcRemaining()), 1000);
    return () => window.clearInterval(id);
  }, []);

  if (!t) {
    return (
      <div className="grid grid-cols-4 gap-3 max-w-md mx-auto" aria-hidden>
        {[0, 1, 2, 3].map((i) => (
          <div
            key={i}
            className="h-20 rounded-xl bg-primary/10 animate-pulse"
          />
        ))}
      </div>
    );
  }

  if (t.isPast) {
    return (
      <p className="text-center font-serif text-xl text-primary">
        ¡La fiesta ya comenzó! 💜
      </p>
    );
  }

  const items = [
    { label: "Días", value: t.days },
    { label: "Horas", value: t.hours },
    { label: "Min", value: t.minutes },
    { label: "Seg", value: t.seconds },
  ];

  return (
    <div className="grid grid-cols-4 gap-2 sm:gap-3 max-w-md mx-auto">
      {items.map((it) => (
        <div
          key={it.label}
          className="flex flex-col items-center justify-center rounded-xl bg-gradient-to-b from-white/90 to-purple-50/80 border border-primary/30 shadow-md py-3"
        >
          <span
            className="font-serif text-2xl sm:text-3xl font-bold text-primary tabular-nums leading-none"
            style={{ fontFamily: "var(--font-cormorant)" }}
          >
            {String(it.value).padStart(2, "0")}
          </span>
          <span className="text-[10px] sm:text-xs uppercase tracking-widest text-muted-foreground mt-1">
            {it.label}
          </span>
        </div>
      ))}
    </div>
  );
}
