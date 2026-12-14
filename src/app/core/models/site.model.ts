export interface BrandPalette {
  forestGreen: string;
  leafGreen: string;
  mangoGold: string;
  cream: string;
}

export interface BrandInfo {
  name: string;
  shortTitle: string;
  shortSubtitle: string;
  sealMotto: string;
  tagline: string;
  subTagline: string;
  established: string;
  locationShort: string;
  demoDisclaimer: string;
  palette: BrandPalette;
}

export interface NavItem {
  label: string;
  path: string;
  exact?: boolean;
}

export interface NavigationConfig {
  items: NavItem[];
  primaryCtaLabel: string;
  primaryCtaPath: string;
  whatsappCtaLabel: string;
}

export interface UiStrings {
  skipToContent: string;
  openMenuLabel: string;
  closeMenuLabel: string;
  exploreMangoes: string;
  enquireOnWhatsapp: string;
  requestBulkQuote: string;
  readStory: string;
  perKg: string;
  boxSuffix: string;
  allFilter: string;
  viewPhoto: string;
  closeModal: string;
  playVideo: string;
  demoPricesNote: string;
  demoContactsNote: string;
  demoBrandBadge: string;
  submittedBadge: string;
  backToHome: string;
}

export interface FarmStat {
  id: string;
  target: number;
  suffix: string;
  label: string;
  detail: string;
}

export interface ContactDetails {
  phone: string;
  phoneHref: string;
  whatsapp: string;
  whatsappDigits: string;
  email: string;
  emailHref?: string;
  proprietor?: string;
  deliveryCoverage?: string;
  instagram?: string;
  instagramUrl?: string;
  facebookUrl?: string;
  telegramUrl?: string;
  address: string;
  fullAddress: string;
  workingHours: string;
  placeholderNote: string;
}

export interface FooterContent {
  summary: string;
  quickLinksTitle: string;
  varietiesTitle: string;
  contactTitle: string;
  socialTitle?: string;
  demoNotice: string;
  copyright: string;
}

/** Site-wide settings shared across header, footer, navigation, and shared UI labels. */
export interface SiteSharedContent {
  brand: BrandInfo;
  navigation: NavigationConfig;
  ui: UiStrings;
  stats: FarmStat[];
  footer: FooterContent;
}
