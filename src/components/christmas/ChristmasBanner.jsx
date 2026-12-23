'use client';

import React from 'react';
import ChristmasCountdown from './ChristmasCountdown';

export default function ChristmasBanner({ navigate }) {
  return (
    <section
      className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-red-950 to-slate-900 py-16 sm:py-20"
      aria-labelledby="christmas-banner-title"
    >
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-2 bg-[radial-gradient(circle,_white_1.5px,_transparent_1.5px)] bg-[length:16px_16px] opacity-40"
      />

      <svg
        aria-hidden="true"
        className="absolute top-8 left-6 sm:left-12 w-10 h-10 sm:w-14 sm:h-14 text-amber-400/70 animate-pulse"
        viewBox="0 0 24 24"
        fill="currentColor"
      >
        <path d="M12 2l2.9 6.6L22 9.3l-5 4.9 1.2 7-6.2-3.6L5.8 21.2l1.2-7-5-4.9 7.1-0.7L12 2z" />
      </svg>

      <svg
        aria-hidden="true"
        className="absolute bottom-0 right-0 w-28 h-28 sm:w-40 sm:h-40 text-emerald-700/40"
        viewBox="0 0 100 100"
        fill="currentColor"
      >
        <path d="M50 0 L55 20 L70 15 L60 35 L80 35 L62 48 L78 60 L55 55 L58 75 L48 58 L40 78 L38 55 L20 62 L35 45 L15 38 L38 35 L28 15 L45 22 Z" />
      </svg>

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 text-center">
        <span className="inline-flex items-center gap-2 text-amber-300 font-bold uppercase tracking-widest text-xs sm:text-sm mb-4">
          🎄 Édition spéciale fêtes de fin d'année
        </span>
        <h2 id="christmas-banner-title" className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight mb-4">
          JOYEUSES FÊTES DE FIN D'ANNÉE
        </h2>
        <p className="text-lg sm:text-2xl font-semibold text-amber-200 mb-6">
          Ensemble, restons connectés à l'excellence.
        </p>
        <p className="text-slate-300 text-base sm:text-lg leading-relaxed max-w-2xl mx-auto mb-10">
          Toute l'équipe d'Entreprise informatique vous souhaite de très belles fêtes depuis Angré Star 14, Abidjan. Pendant les célébrations comme tout au long de l'année, nos équipes restent mobilisées pour la continuité de votre informatique, de votre réseau et de votre sécurité à Abidjan et partout en Côte d'Ivoire.
        </p>

        <div className="mb-10">
          <ChristmasCountdown />
        </div>

        <button
          onClick={() => navigate && navigate('/services')}
          className="inline-flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white font-bold px-8 py-4 rounded-full shadow-lg shadow-red-900/40 transition-all hover:-translate-y-0.5"
        >
          Découvrir nos solutions
        </button>
      </div>
    </section>
  );
}
