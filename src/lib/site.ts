/* Shared site-wide constants: media assets, navigation, brand strings. */

export const ASSETS = {
  videoOne:
    'https://res.cloudinary.com/dbfd996z4/video/upload/q_auto/f_auto/v1781009724/11111111_gvewuj.mp4',
  videoTwo:
    'https://res.cloudinary.com/dbfd996z4/video/upload/q_auto/f_auto/v1781009724/2222222_x4qpet.mp4',
  heroRing:
    'https://res.cloudinary.com/dbfd996z4/image/upload/q_auto/f_auto/v1781009782/rng_awymkj.png',
  earrings:
    'https://res.cloudinary.com/dbfd996z4/image/upload/q_auto/f_auto/v1781017114/202606091756_msbh8b.jpg',
  ring: 'https://res.cloudinary.com/dbfd996z4/image/upload/q_auto/f_auto/v1781019866/2606091843_kfonxp.jpg',
}

export type NavItem = { label: string; to: string }

/* Primary navigation — "Collections" removed per request. */
export const NAV: NavItem[] = [
  { label: 'Atelier', to: '/atelier' },
  { label: 'Notre histoire', to: '/notre-histoire' },
  { label: 'Contact', to: '/contact' },
]

export const BRAND = "L'Atelier Minuit"
export const CREDIT = 'Créé par Opale Acquisition'

/* Online-only boutique contact (no physical address). */
export const EMAIL = 'contact@latelierminuit.fr'
export const INSTAGRAM = 'latelierminuit'
export const INSTAGRAM_URL = 'https://instagram.com/latelierminuit'
