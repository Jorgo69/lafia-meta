/**
 * @ Author: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Create Time: Jeudi 31 Décembre 2026 11:45
 * @ Description: Calcul du contraste entre deux couleurs (WCAG 2). Sert au test des jetons, à la page /design-system, puis à l'admin avant d'enregistrer un thème.
 */

/** Luminance relative d'une couleur #RRGGBB. */
function luminance(hex: string): number {
  const channel = (start: number): number => {
    const value = Number.parseInt(hex.slice(start, start + 2), 16) / 255;

    return value <= 0.03928 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
  };

  return 0.2126 * channel(1) + 0.7152 * channel(3) + 0.0722 * channel(5);
}

/**
 * Contraste entre deux couleurs, de 1 (identiques) à 21 (noir sur blanc).
 * @param first - couleur #RRGGBB
 * @param second - couleur #RRGGBB
 */
export function contrastRatio(first: string, second: string): number {
  const [lighter, darker] = [luminance(first), luminance(second)].sort((a, b) => b - a) as [number, number];

  return (lighter + 0.05) / (darker + 0.05);
}
