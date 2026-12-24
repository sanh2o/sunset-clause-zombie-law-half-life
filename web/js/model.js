export function steadyStateLaws(lambdaPerYr, mu) {
  return mu <= 0 ? Infinity : lambdaPerYr / mu;
}
export function lawHalfLife(mu) {
  return mu <= 0 ? Infinity : Math.LN2 / mu;
}
export function lawsAtYear(t, n0, lambdaPerYr, mu) {
  if (mu <= 0) return n0 + lambdaPerYr * t;
  const nStar = lambdaPerYr / mu;
  return nStar + (n0 - nStar) * Math.exp(-mu * t);
}
