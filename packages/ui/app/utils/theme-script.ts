/**
 * @ Author: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Create Time: Jeudi 31 Décembre 2026 11:45
 * @ Description: Script de tête : pose le thème avant le premier affichage, donc aucun éclair blanc en sombre.
 */

import { THEME_STORAGE_KEY } from '../enums/ThemeMode';

export const THEME_SCRIPT = `(function(){var m=null;try{m=localStorage.getItem('${THEME_STORAGE_KEY}')}catch(e){}`
  + `var t=(m==='light'||m==='dark'||m==='sun')?m:(window.matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light');`
  + `document.documentElement.setAttribute('data-theme',t)})()`;
