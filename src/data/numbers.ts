const SMALL = ['zéro', 'un', 'deux', 'trois', 'quatre', 'cinq', 'six', 'sept', 'huit', 'neuf', 'dix', 'onze', 'douze', 'treize', 'quatorze', 'quinze', 'seize', 'dix-sept', 'dix-huit', 'dix-neuf'];
const TENS = ['', '', 'vingt', 'trente', 'quarante', 'cinquante', 'soixante'];

/** French (France) spelling of 0 to 100. */
export function numberToFrench(n: number): string {
  if (n === 100) return 'cent';
  if (n < 20) return SMALL[n];
  if (n < 70) {
    const unit = n % 10;
    const ten = TENS[Math.floor(n / 10)];
    return unit === 0 ? ten : unit === 1 ? `${ten} et un` : `${ten}-${SMALL[unit]}`;
  }
  if (n < 80) return n === 71 ? 'soixante et onze' : `soixante-${SMALL[n - 60]}`;
  return n === 80 ? 'quatre-vingts' : `quatre-vingt-${SMALL[n - 80]}`;
}
