export const seasonalTheme = {
  enabled: true,
  activeTheme: "christmas",
  timezone: "Africa/Abidjan",
  startDate: "2026-12-01T00:00:00Z",
  christmasTarget: "2026-12-25T00:00:00Z",
  newYearTarget: "2027-01-01T00:00:00Z",
  endDate: "2027-01-06T00:00:00Z",
  snowEffect: true,
  christmasLogo: true,
  topBarMessage: "La magie de Noël rencontre l'innovation technologique — Découvrez nos solutions pour les fêtes !",
};

export function isSeasonActive(now = new Date()) {
  if (!seasonalTheme.enabled) return false;
  const start = new Date(seasonalTheme.startDate);
  const end = new Date(seasonalTheme.endDate);
  return now >= start && now <= end;
}

export function getCountdownState(now = new Date()) {
  const christmas = new Date(seasonalTheme.christmasTarget);
  const newYear = new Date(seasonalTheme.newYearTarget);
  if (now < christmas) {
    return { phase: "christmas", target: christmas };
  }
  if (now < newYear) {
    return { phase: "newyear", target: newYear };
  }
  return { phase: "done", target: null };
}
