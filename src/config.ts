/**
 * Configuration centrale de l'application Nevet (« pousse » en hébreu).
 * Modifiez `APP_NAME` ci-dessous pour renommer le site dans toute l'interface.
 */
export const APP_CONFIG = {
  /** Nom officiel du site (« pousse » en hébreu) */
  APP_NAME: 'Nevet',
  /** Sous-titre institutionnel */
  APP_TAGLINE: 'Camps éco-responsables',
  /** Mouvement scout */
  ORGANIZATION_SHORT: 'EEIF',
  ORGANIZATION_FULL: 'Éclaireuses Éclaireurs Israélites de France',
  ORGANIZATION_SLOGAN: 'Bâtisseurs d’identités depuis 1923',
  ORGANIZATION_URL: 'https://eeif.org',
  /** Règles métier strictes de sélection des missions */
  RULES: {
    TOTAL_REQUIRED_MISSIONS: 10,
    MIN_MISSIONS_PER_MODULE: 1,
  },
} as const
