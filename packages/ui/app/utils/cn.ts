/**
 * @ Author: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Create Time: Jeudi 31 Décembre 2026 11:45
 * @ Description: Assemble des classes Tailwind : la dernière d'un même rôle gagne. tailwind-merge apprend nos noms, sinon il confondrait text-label (taille) et text-ink (couleur).
 * @ Modified by: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Modified time: Jeudi 31 Décembre 2026 17:00 (lot 4 : tailles nommées ; lot 5 : retours et fenêtres ; lot 6 : navigation)
 * @ Modified by: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Modified time: Jeudi 31 Décembre 2026 22:05 (langues)
 */

import { extendTailwindMerge, type ClassNameValue } from 'tailwind-merge';

// Noms de measures.css ; le test guards.test.ts échoue s'il en manque un
const merge = extendTailwindMerge({
  extend: {
    theme: {
      text: ['display', 'display-lg', 'title', 'section', 'body', 'label', 'support', 'caption'],
      spacing: [
        'tight', 'near', 'item', 'inner', 'stack', 'group', 'part', 'gutter',
        'touch', 'square', 'control', 'tall', 'finder', 'sos',
        'dot', 'mark', 'check', 'track', 'slide', 'icon-sm', 'icon-md', 'icon-lg', 'icon-xl',
        'bar', 'rail', 'bubble', 'rise', 'notch', 'notch-deep', 'phone', 'handle', 'picture', 'picture-lg', 'lines', 'lines-max', 'list', 'sheet',
      ],
      radius: ['sm', 'md', 'lg', 'xl', 'full'],
      breakpoint: ['tablet', 'desktop', 'wide'],
      container: ['narrow', 'phone', 'message', 'text', 'content'],
    },
    // Sans ces noms, `border-frame` (épaisseur) passerait pour une couleur et effacerait la vraie
    classGroups: {
      'border-w': [{ border: ['hair', 'frame', 'edge'] }],
      'border-w-s': [{ 'border-s': ['frame', 'edge'] }],
      'inset-ring-w': [{ 'inset-ring': ['frame'] }],
      'outline-w': [{ outline: ['halo'] }],
      'outline-offset': [{ 'outline-offset': ['halo'] }],
      'text-decoration-thickness': [{ decoration: ['thin', 'thick'] }],
      'underline-offset': [{ 'underline-offset': ['line'] }],
      scale: [{ scale: ['press', 'press-round'] }],
      z: [{ z: ['raised', 'docked', 'floating', 'overlay', 'message'] }],
      'grid-cols': [{ 'grid-cols': ['lead', 'named'] }],
    },
  },
});

/** Classes assemblées, conflits résolus en faveur de la dernière. */
export function cn(...inputs: ClassNameValue[]): string {
  return merge(...inputs);
}
