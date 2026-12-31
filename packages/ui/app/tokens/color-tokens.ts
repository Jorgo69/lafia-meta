/**
 * @ Author: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Create Time: Jeudi 31 Décembre 2026 11:45
 * @ Description: Source unique des couleurs de Lafia, dans les trois modes. Toute modification se fait ici, puis `npm run generate:tokens` réécrit tokens.css. L'admin s'appuiera sur les paires pour refuser une couleur illisible.
 * @ Modified by: Ibra Le Jorgo
 * @ Email: ibralejorgo@gmail.com
 * @ Modified time: Jeudi 31 Décembre 2026 16:30 (lot 5 : retours et fenêtres)
 */

/** Une couleur nommée par son rôle ; `on` désigne le jeton posé dessus ou dessous, pour vérifier le contraste. */
export interface ColorToken {
  readonly name: string;
  readonly role: string;
  readonly light: string;
  readonly dark: string;
  readonly sun: string;
  /** Jeton avec lequel celui-ci doit rester lisible. */
  readonly on?: string;
  /** Contraste minimal : 4,5 pour un texte, 3 pour un trait ou un contour. */
  readonly min?: 3 | 4.5;
}

export interface ColorGroup {
  readonly title: string;
  readonly tokens: readonly ColorToken[];
}

/** Fabrique un jeton sur une ligne : nom, rôle, clair, sombre, plein soleil, paire à vérifier. */
function token(name: string, role: string, light: string, dark: string, sun: string, on?: string, min: 3 | 4.5 = 4.5): ColorToken {
  return on === undefined ? { name, role, light, dark, sun } : { name, role, light, dark, sun, on, min };
}

export const COLOR_GROUPS: readonly ColorGroup[] = [
  { title: 'Fonds', tokens: [
    token('page', 'Fond de page', '#FFFFFF', '#12101F', '#FFFFFF', 'ink'),
    token('sunken', 'Zone en retrait, désactivé', '#F1EFF7', '#231F3A', '#FFFFFF', 'muted'),
    token('skeleton', 'Contenu qui arrive', '#DFDBEC', '#39344F', '#C9C6D6'),
    token('brand', 'En-tête', '#27347F', '#1E2A6B', '#141C4A', 'on-brand'),
    token('nav', 'Barre du bas, menu latéral', '#17142B', '#231F3A', '#000000', 'on-brand'),
  ] },
  { title: 'Textes', tokens: [
    token('ink', 'Titres et texte', '#17142B', '#F2F0FA', '#000000', 'page'),
    token('muted', 'Aide, sous-titre', '#55516B', '#B6B1CC', '#2B2838', 'page'),
    token('link', 'Lien, flèche', '#27347F', '#A9B4F7', '#141C4A', 'page'),
    token('on-brand', 'Sur l\'en-tête', '#FFFFFF', '#FFFFFF', '#FFFFFF', 'brand'),
    token('on-brand-soft', 'Bouton de l\'en-tête', '#FFFFFF', '#FFFFFF', '#000000', 'brand-soft'),
    token('on-action', 'Bouton principal', '#FFFFFF', '#12101F', '#FFFFFF', 'action'),
    token('on-accent', 'Sur le jaune', '#17142B', '#17142B', '#000000', 'accent'),
    token('on-soft', 'Bouton secondaire', '#1D2866', '#DDE2FD', '#000000', 'soft'),
    token('on-delete', 'Bouton supprimer', '#8A1711', '#FFB9B2', '#7F120C', 'delete'),
    token('on-emergency', 'Sur le rouge', '#FFFFFF', '#FFFFFF', '#FFFFFF', 'emergency'),
    token('on-done', 'C\'est fait', '#FFFFFF', '#12101F', '#FFFFFF', 'done'),
    token('on-tint', 'Sur un tissu', '#17142B', '#17142B', '#000000', 'tint-indigo'),
    token('on-success', 'Message réussi', '#0F4A33', '#9BE0BF', '#0B4A32', 'success'),
    token('on-warning', 'Message à savoir', '#5E3F00', '#F8D37A', '#5C3500', 'warning'),
    token('on-danger', 'Message d\'erreur', '#8A1711', '#FFB9B2', '#7F120C', 'danger'),
    token('on-info', 'Ce que dit la loi', '#1D2866', '#C5CDFA', '#141C4A', 'info'),
  ] },
  { title: 'Actions', tokens: [
    token('action', 'Bouton principal', '#27347F', '#A9B4F7', '#141C4A', 'on-action'),
    token('action-hover', 'Survol', '#1D2866', '#C0C8FA', '#0B1033', 'on-action'),
    token('action-press', 'Appui', '#141C4A', '#D5DAFC', '#000000', 'on-action'),
    token('accent', 'Actif, audio, micro', '#F4B71E', '#F4B71E', '#FFC21F', 'on-accent'),
    token('accent-hover', 'Survol', '#E3A70F', '#F8C850', '#F0B000', 'on-accent'),
    token('accent-press', 'Appui', '#CC9405', '#FBD97F', '#DBA000', 'on-accent'),
    token('soft', 'Bouton secondaire', '#E4E7F6', '#262E5C', '#FFFFFF', 'on-soft'),
    token('soft-hover', 'Survol', '#D3D9F1', '#323B72', '#E8E8E8', 'on-soft'),
    token('soft-press', 'Appui', '#BFC8EA', '#3A457F', '#CFCFCF', 'link'),
    token('brand-soft', 'Bouton sur l\'en-tête', '#3B4999', '#34418F', '#FFFFFF', 'on-brand-soft'),
    token('brand-soft-hover', 'Survol', '#4A59AE', '#4150A6', '#E8E8E8', 'on-brand-soft'),
    token('brand-soft-press', 'Appui', '#5563B5', '#4F5EB6', '#CFCFCF', 'on-brand-soft'),
    token('delete', 'Supprimer', '#FBE3E0', '#46201C', '#FFFFFF', 'on-delete'),
    token('delete-hover', 'Survol', '#F6CFCB', '#5A2A25', '#FBE3E0', 'on-delete'),
    token('delete-press', 'Appui', '#EFB8B2', '#6E352F', '#F6CFCB', 'on-delete'),
    token('done', 'C\'est fait', '#17694A', '#9BE0BF', '#0B4A32', 'on-done'),
  ] },
  { title: 'Urgence et abus', tokens: [
    token('emergency', 'SOS, signaler', '#C8281E', '#C8281E', '#9E1A12', 'on-emergency'),
    token('emergency-hover', 'Survol', '#A81F17', '#D53C32', '#7F120C', 'on-emergency'),
    token('emergency-press', 'Appui', '#8A1711', '#A81F17', '#5F0B06', 'on-emergency'),
  ] },
  { title: 'Messages', tokens: [
    token('success', 'Réussi, vérifié', '#DDEFE6', '#14382A', '#FFFFFF', 'on-success'),
    token('warning', 'À savoir, à venir', '#FFF0C9', '#3D3010', '#FFFFFF', 'on-warning'),
    token('danger', 'Erreur', '#FBE3E0', '#46201C', '#FFFFFF', 'on-danger'),
    token('info', 'Ce que dit la loi', '#E4E7F6', '#262E5C', '#FFFFFF', 'on-info'),
  ] },
  { title: 'Fonds des illustrations', tokens: [
    token('tint-indigo', 'Police et justice', '#E4E7F6', '#B9C1E8', '#FFFFFF', 'on-tint'),
    token('tint-yellow', 'Maison et terrain', '#FFF0C9', '#E9D08D', '#FFFFFF', 'on-tint'),
    token('tint-green', 'Travail, santé', '#DDEFE6', '#A9D2BE', '#FFFFFF', 'on-tint'),
    token('tint-red', 'Famille', '#FBE3E0', '#EBB8B1', '#FFFFFF', 'on-tint'),
    token('tint-violet', 'Arnaques', '#ECE9F3', '#C8C0DA', '#FFFFFF', 'on-tint'),
  ] },
  { title: 'Traits', tokens: [
    token('line', 'Séparation', '#DCD9E8', '#39344F', '#000000'),
    token('line-strong', 'Bord d\'un champ', '#7A7690', '#837DA0', '#000000', 'page', 3),
    token('focus', 'Focus clavier', '#27347F', '#F4B71E', '#0033CC', 'page', 3),
    token('focus-brand', 'Focus sur l\'en-tête', '#F4B71E', '#F4B71E', '#FFC21F', 'brand', 3),
  ] },
  // Tissus et fils : mêmes valeurs partout, une illustration ne change pas de couleur avec le mode.
  { title: 'Tissus et fils', tokens: [
    token('cloth-indigo', 'Tissu', '#27347F', '#27347F', '#27347F'),
    token('cloth-yellow', 'Tissu', '#F4B71E', '#F4B71E', '#F4B71E'),
    token('cloth-red', 'Tissu', '#C8281E', '#C8281E', '#C8281E'),
    token('cloth-green', 'Tissu', '#17694A', '#17694A', '#17694A'),
    token('cloth-ink', 'Tissu, fil sur jaune', '#17142B', '#17142B', '#17142B'),
    token('cloth-white', 'Fil sur foncé', '#FFFFFF', '#FFFFFF', '#FFFFFF'),
    token('cloth-skin', 'Peau', '#5B2C1C', '#5B2C1C', '#5B2C1C'),
  ] },
];

/** Toutes les couleurs, à plat. */
export const COLOR_TOKENS: readonly ColorToken[] = COLOR_GROUPS.flatMap((group) => group.tokens);
