'use client';

import React, { useEffect, useState } from 'react';
import { seasonalTheme, getCountdownState } from '../../lib/seasonalTheme';

function formatDuration(ms) {
  const totalSeconds = Math.max(0, Math.floor(ms / 1000));
  return {
    days: Math.floor(totalSeconds / 86400),
    hours: Math.floor((totalSeconds % 86400) / 3600),
    minutes: Math.floor((totalSeconds % 3600) / 60),
    seconds: totalSeconds % 60,
  };
}

export default function ChristmasCountdown({ className = '' }) {
  // `now` starts null so server and first client render match exactly
  // (new Date() would otherwise differ by a few seconds between the two
  // and trigger a hydration mismatch); the real clock starts after mount.
  const [now, setNow] = useState(null);

  useEffect(() => {
    setNow(new Date());
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);

  if (!seasonalTheme.enabled) return null;

  if (!now) {
    return (
      <div className={className}>
        <p className="text-center text-xs sm:text-sm font-bold uppercase tracking-wider text-amber-300 mb-3">
          Compte à rebours avant Noël
        </p>
        <div className="flex items-center justify-center gap-3 sm:gap-4">
          {['jours', 'heures', 'min', 'sec'].map((label) => (
            <div key={label} className="bg-white/10 backdrop-blur-md border border-white/20 rounded-xl px-3 py-2 sm:px-4 sm:py-3 min-w-[62px] sm:min-w-[76px] text-center">
              <div className="text-xl sm:text-3xl font-extrabold text-white tabular-nums">--</div>
              <div className="text-[10px] sm:text-xs uppercase tracking-wider text-slate-300">{label}</div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  const { phase, target } = getCountdownState(now);

  if (phase === 'done') {
    return (
      <div className={`text-center ${className}`}>
        <p className="text-lg sm:text-xl font-extrabold text-white">Joyeux Noël et bonne année 2027 de la part de toute l'équipe ! 🎉</p>
      </div>
    );
  }

  const { days, hours, minutes, seconds } = formatDuration(target.getTime() - now.getTime());
  const units = [
    { value: days, label: 'jours' },
    { value: hours, label: 'heures' },
    { value: minutes, label: 'min' },
    { value: seconds, label: 'sec' },
  ];

  return (
    <div className={className}>
      <p className="text-center text-xs sm:text-sm font-bold uppercase tracking-wider text-amber-300 mb-3">
        {phase === 'christmas' ? 'Compte à rebours avant Noël' : 'Compte à rebours avant la Nouvelle Année'}
      </p>
      <div className="flex items-center justify-center gap-3 sm:gap-4">
        {units.map((u) => (
          <div key={u.label} className="bg-white/10 backdrop-blur-md border border-white/20 rounded-xl px-3 py-2 sm:px-4 sm:py-3 min-w-[62px] sm:min-w-[76px] text-center">
            <div className="text-xl sm:text-3xl font-extrabold text-white tabular-nums">{u.value}</div>
            <div className="text-[10px] sm:text-xs uppercase tracking-wider text-slate-300">{u.label}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
