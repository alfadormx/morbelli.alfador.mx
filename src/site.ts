import { I18N } from 'site-config';
import type { ButtonProps } from '@alfadormx/blocks/types/button';
import type { HeadlineProps } from '@alfadormx/blocks/types/headline';
import type { NavigationTreeItem } from '@alfadormx/blocks/types/navigationtree';

type Language = (typeof I18N.languages)[number];
type HomeCopy = AstroBlocks.CopyRegistry['home'];

/** No address yet: the form's submit button and the email line stay disabled while this is empty. */
export const EMAIL_ADDRESS = '';
/** ContactForm requires an address; this reserved one only fills the form while submit is disabled. */
export const FORM_ADDRESS = EMAIL_ADDRESS || 'studio@example.com';
export const PHONE_DISPLAY = '347 284 4192';
export const PHONE_HREF = 'tel:+393472844192';
export const WHATSAPP_HREF = 'https://wa.me/393472844192';

/** Acqui Terme, where the studio is. */
export const GEO = { lat: 44.6767, lon: 8.4686 };

export const ANCHORS = ['piemonte', 'progetti', 'contatti', 'siti-amici'] as const;

export type Category = 'casa' | 'piscina' | 'infrastruttura';
export type Work = 'intervento' | 'ristrutturazione' | 'realizzazione' | 'costruzione';
export type Country = 'DK' | 'NL' | 'IT';

export interface Project {
  slug: keyof HomeCopy['projects']['items'];
  category: Category;
  owners: string;
  country: Country;
  work: Work;
  from: number;
  /** Unset when the old site left the range open ("2009 – 20…"). */
  to?: number;
  place: string;
  comune: string;
  provincia: 'AL' | 'AT' | 'CN';
  website?: string;
  /** File names in src/assets/images; the first is the cover. */
  photos: string[];
  /** Logos are shown whole on white instead of cropped. */
  logo?: boolean;
}

/** Photos were never linked to projects on the old site: these matches are best guesses. */
export const PROJECTS: Project[] = [
  {
    slug: 'bistagno',
    category: 'casa',
    owners: 'Karin Garre – Jens Karl Stenderup',
    country: 'DK',
    work: 'intervento',
    from: 2011,
    to: 2012,
    place: 'Località Doscio',
    comune: 'Bistagno',
    provincia: 'AL',
    photos: ['p1188480'],
  },
  {
    slug: 'puntoVerdePonti',
    category: 'infrastruttura',
    owners: 'Punto Verde società agricola',
    country: 'IT',
    work: 'ristrutturazione',
    from: 2009,
    place: 'Località Pian dei Verdi',
    comune: 'Ponti',
    provincia: 'AL',
    website: 'https://www.puntoverdeponti.it',
    photos: ['logo'],
    logo: true,
  },
  {
    slug: 'piscinaBubbio2',
    category: 'piscina',
    owners: 'Christoffersen Claus Birger',
    country: 'DK',
    work: 'realizzazione',
    from: 2009,
    place: 'Località Stropeta',
    comune: 'Bubbio',
    provincia: 'AT',
    photos: ['pbubbio0'],
  },
  {
    slug: 'piscinaBubbio1',
    category: 'piscina',
    owners: 'Karsten Kehler – Kirsten Nymann',
    country: 'DK',
    work: 'realizzazione',
    from: 2008,
    place: 'Località Caffi',
    comune: 'Bubbio',
    provincia: 'AT',
    photos: ['pcugini1'],
  },
  {
    slug: 'piscinaMango',
    category: 'piscina',
    owners: 'Kurdahl Arne – Nielsen Lis Hoejgaard',
    country: 'DK',
    work: 'realizzazione',
    from: 2008,
    to: 2010,
    place: 'Regione San Donato',
    comune: 'Mango',
    provincia: 'CN',
    photos: ['pmango1', 'mango1'],
  },
  {
    slug: 'piscinaCartosio',
    category: 'piscina',
    owners: 'Maarten Ter Braak – Johanna Francisca Maria Bruggen',
    country: 'NL',
    work: 'realizzazione',
    from: 2007,
    to: 2009,
    place: 'Località Soliè',
    comune: 'Cartosio',
    provincia: 'AL',
    website: 'https://www.casasulie.com',
    photos: ['pcartosio0', 'cartosio11'],
  },
  {
    slug: 'piscinaCavatore',
    category: 'piscina',
    owners: 'Roger Henricus Arnoldus Gerritzen – Christina Maria Theodora Van Den Heuvel',
    country: 'NL',
    work: 'realizzazione',
    from: 2008,
    to: 2010,
    place: 'Località Valle Orecchie',
    comune: 'Cavatore',
    provincia: 'AL',
    website: 'https://www.casatuliparosa.com',
    photos: ['pcavatore1', 'miniatura'],
  },
  {
    slug: 'piscinaSessame',
    category: 'piscina',
    owners: 'Claudio Passoni – Maria Angela Zambolin',
    country: 'IT',
    work: 'realizzazione',
    from: 2007,
    to: 2009,
    place: 'Regione Malerba',
    comune: 'Sessame',
    provincia: 'AT',
    photos: ['ppassoni11'],
  },
  {
    slug: 'casaBubbio2',
    category: 'casa',
    owners: 'Christoffersen Claus Birger',
    country: 'DK',
    work: 'ristrutturazione',
    from: 2009,
    place: 'Località Stropeta',
    comune: 'Bubbio',
    provincia: 'AT',
    photos: ['bubbio1', '00bubbio06', 'pbubbio0'],
  },
  {
    slug: 'casaCavatore',
    category: 'casa',
    owners: 'Roger Henricus Arnoldus Gerritzen – Christina Maria Theodora Van Den Heuvel',
    country: 'NL',
    work: 'ristrutturazione',
    from: 2008,
    to: 2010,
    place: 'Località Valle Orecchie',
    comune: 'Cavatore',
    provincia: 'AL',
    website: 'https://www.casatuliparosa.com',
    photos: ['miniatura', 'pcavatore1'],
  },
  {
    slug: 'casaMango',
    category: 'casa',
    owners: 'Kurdahl Arne – Nielsen Lis Hoejgaard',
    country: 'DK',
    work: 'ristrutturazione',
    from: 2008,
    to: 2010,
    place: 'Regione San Donato',
    comune: 'Mango',
    provincia: 'CN',
    photos: ['mango1', 'pmango1'],
  },
  {
    slug: 'casaCartosio',
    category: 'casa',
    owners: 'Maarten Ter Braak – Johanna Francisca Maria Bruggen',
    country: 'NL',
    work: 'ristrutturazione',
    from: 2007,
    to: 2009,
    place: 'Località Soliè',
    comune: 'Cartosio',
    provincia: 'AL',
    website: 'https://www.casasulie.com',
    photos: ['cartosio11', 'pcartosio0'],
  },
  {
    slug: 'casaSessame',
    category: 'casa',
    owners: 'Claudio Passoni – Maria Angela Zambolin',
    country: 'IT',
    work: 'ristrutturazione',
    from: 2007,
    to: 2009,
    place: 'Regione Malerba',
    comune: 'Sessame',
    provincia: 'AT',
    photos: ['passoni1', 'ppassoni11'],
  },
  {
    slug: 'casaTullio',
    category: 'casa',
    owners: 'Rosa Bo – Luciano Morelli – Tullio Morelli',
    country: 'IT',
    work: 'costruzione',
    from: 2006,
    to: 2009,
    place: 'Località Borella',
    comune: 'Cassine',
    provincia: 'AL',
    photos: ['dsc03971'],
  },
];

/** Hero slides: the widest landscape shots, each captioned with its project. */
export const HERO_SLIDES: { photo: string; slug: Project['slug'] }[] = [
  { photo: 'cartosio11', slug: 'casaCartosio' },
  { photo: 'pcavatore1', slug: 'piscinaCavatore' },
  { photo: 'mango1', slug: 'casaMango' },
  { photo: 'pbubbio0', slug: 'piscinaBubbio2' },
  { photo: 'p1188480', slug: 'bistagno' },
  { photo: 'pcartosio0', slug: 'piscinaCartosio' },
  { photo: 'pcugini1', slug: 'piscinaBubbio1' },
];

export const FRIENDS = [
  { key: 'puntoVerdePonti', href: 'https://www.puntoverdeponti.it', host: 'puntoverdeponti.it' },
  { key: 'casaSulie', href: 'https://www.casasulie.com', host: 'casasulie.com' },
  { key: 'casaTulipaRosa', href: 'https://www.casatuliparosa.com', host: 'casatuliparosa.com' },
] as const;

/** Multi-line YAML address as Markdown hard line breaks. */
export const addressLines = (address: string) => address.trim().split('\n').join('  \n');

export const imagePath = (file: string) => `~/assets/images/${file}.jpg`;

export const projectNumber = (index: number) => String(index + 1).padStart(2, '0');

export const modalId = (slug: string) => `progetto-${slug}`;

export function years(project: Project, since: string): string {
  if (project.to === undefined) return since.replace('{year}', String(project.from));
  return `${project.from}–${project.to}`;
}

/** Small spaced capitals. */
export const LABEL = 'text-[0.7rem] font-medium uppercase tracking-[0.22em] text-muted';

/** Section heading: spaced-caps tagline, light serif title, muted lead. */
export const SECTION_HEADLINE: HeadlineProps = {
  align: 'left',
  class: 'mt-0 mb-12 md:mb-16 space-y-4 max-w-3xl',
  taglineClass: `${LABEL} text-primary`,
  titleClass: 'font-light text-4xl md:text-5xl lg:text-6xl leading-[1.05] tracking-tight mb-0',
  subtitleClass: 'mt-6 text-lg text-muted leading-relaxed max-w-2xl',
};

/** Shared by the header, the mobile menu, the contact section and the floating button. */
export const WHATSAPP_ACTION = {
  variant: 'solid',
  intent: 'tertiary',
  shape: 'square',
  href: WHATSAPP_HREF,
  target: '_blank',
  icon: { name: 'tabler:brand-whatsapp' },
} as const satisfies ButtonProps;

export function homeUrl(langCode: string): string {
  const lang = I18N.languages.find((l: Language) => l.code === langCode);
  return lang && lang.basePath !== '/' ? lang.basePath : '/';
}

export function anchorNav(nav: HomeCopy['nav']): NavigationTreeItem[] {
  return ANCHORS.map((id) => ({ label: nav.anchors[id], href: `#${id}` }));
}
