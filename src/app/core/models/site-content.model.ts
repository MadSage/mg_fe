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

export interface FarmProfileField {
  label: string;
  value: string;
}

export interface FarmStat {
  id: string;
  target: number;
  suffix: string;
  label: string;
  detail: string;
}

export interface MangoVariety {
  id: string;
  name: string;
  pricePerKg: number;
  currency: string;
  unit: string;
  boxWeightKg: number;
  shortDescription: string;
  tastingNotes: string;
  harvestWindow: string;
  originNote: string;
  badge: string;
  tags: string[];
  image: string;
  imageAlt: string;
  referenceUrl: string;
}

export interface HomePageContent {
  metaTitle: string;
  metaDescription: string;
  hero: {
    eyebrow: string;
    heading: string;
    subheading: string;
    primaryCta: string;
    secondaryCta: string;
    image: string;
    imageAlt: string;
    floatingBadgeTitle: string;
    floatingBadgeSubtitle: string;
    whatsappGreeting: string;
  };
  statsHeading: string;
  statsSubheading: string;
  aboutPreview: {
    eyebrow: string;
    heading: string;
    description: string;
    ctaLabel: string;
    image: string;
    imageAlt: string;
    highlights: { title: string; description: string }[];
  };
  featuredMangoes: {
    eyebrow: string;
    heading: string;
    subheading: string;
    viewAllLabel: string;
  };
  practicesTeaser: {
    eyebrow: string;
    heading: string;
    description: string;
    image: string;
    imageAlt: string;
    points: string[];
    ctaPrimary: string;
    ctaSecondary: string;
  };
  bulkBanner: {
    eyebrow: string;
    heading: string;
    description: string;
    ctaPrimary: string;
    ctaSecondary: string;
  };
}

export interface AboutMilestone {
  year: string;
  title: string;
  description: string;
}

export interface AboutPillar {
  title: string;
  description: string;
}

export interface AboutPageContent {
  metaTitle: string;
  metaDescription: string;
  eyebrow: string;
  heading: string;
  lead: string;
  storyHeading: string;
  storyParagraphs: string[];
  storyImage: string;
  storyImageAlt: string;
  profileHeading: string;
  profileSubheading: string;
  profileDisclaimer: string;
  farmProfile: FarmProfileField[];
  milestonesHeading: string;
  milestones: AboutMilestone[];
  pillarsHeading: string;
  pillars: AboutPillar[];
}

export interface MangoesPageContent {
  metaTitle: string;
  metaDescription: string;
  eyebrow: string;
  heading: string;
  lead: string;
  filters: string[];
  calculator: {
    heading: string;
    subheading: string;
    varietyLabel: string;
    quantityLabel: string;
    presetBoxes: number[];
    estimatedTotalLabel: string;
    proceedToBulkLabel: string;
    whatsappOrderLabel: string;
  };
  varietyLabels: {
    harvestWindow: string;
    packOption: string;
    origin: string;
    enquireVariety: string;
    bulkOrderVariety: string;
  };
}

export interface OrchardPhoto {
  id: string;
  title: string;
  category: string;
  caption: string;
  locationNote: string;
  image: string;
  imageAlt: string;
}

export interface OrchardVideo {
  id: string;
  title: string;
  duration: string;
  category: string;
  description: string;
  videoUrl: string;
  posterUrl: string;
  highlights: string[];
}

export interface OrchardsPageContent {
  metaTitle: string;
  metaDescription: string;
  eyebrow: string;
  heading: string;
  lead: string;
  photosHeading: string;
  photosSubheading: string;
  categories: string[];
  photos: OrchardPhoto[];
  videosHeading: string;
  videosSubheading: string;
  videos: OrchardVideo[];
}

export interface FarmingStep {
  stepNumber: string;
  season: string;
  title: string;
  description: string;
  detail: string;
  image: string;
  imageAlt: string;
}

export interface HarvestCalendarEntry {
  variety: string;
  months: { month: string; status: 'early' | 'peak' | 'late' | 'off'; label: string }[];
  notes: string;
}

export interface FarmingStandard {
  title: string;
  description: string;
}

export interface FarmingPracticesPageContent {
  metaTitle: string;
  metaDescription: string;
  eyebrow: string;
  heading: string;
  lead: string;
  stepsHeading: string;
  stepsSubheading: string;
  steps: FarmingStep[];
  calendarHeading: string;
  calendarSubheading: string;
  calendar: HarvestCalendarEntry[];
  standardsHeading: string;
  standards: FarmingStandard[];
}

export type EnquiryStatus = 'New' | 'Quoted' | 'Confirmed';
export type BuyerType = 'Retail' | 'Wholesale';

export interface EnquiryItem {
  id: string;
  customer: string;
  requirement: string;
  quantityKg: number;
  quantityDisplay: string;
  buyerType: BuyerType;
  phone: string;
  city: string;
  notes: string;
  status: EnquiryStatus;
  createdAt: string;
}

export interface BulkOrdersPageContent {
  metaTitle: string;
  metaDescription: string;
  eyebrow: string;
  heading: string;
  lead: string;
  form: {
    heading: string;
    subheading: string;
    customerLabel: string;
    customerPlaceholder: string;
    phoneLabel: string;
    phonePlaceholder: string;
    cityLabel: string;
    cityPlaceholder: string;
    buyerTypeLabel: string;
    buyerTypes: { value: BuyerType; label: string }[];
    varietyLabel: string;
    varietyOptions: string[];
    quantityLabel: string;
    quantityPresetsKg: number[];
    notesLabel: string;
    notesPlaceholder: string;
    estimatedNote: string;
    submitLabel: string;
    whatsappSendLabel: string;
    successTitle: string;
    successMessage: string;
    validationError: string;
  };
  management: {
    heading: string;
    subheading: string;
    demoNote: string;
    filterOptions: ('All' | BuyerType)[];
    statusOptions: EnquiryStatus[];
    resetDemoLabel: string;
    whatsappReplyLabel: string;
    emptyState: string;
    columns: {
      customer: string;
      requirement: string;
      quantity: string;
      type: string;
      status: string;
      actions: string;
    };
  };
  sampleEnquiries: EnquiryItem[];
}

export interface ContactDetails {
  phone: string;
  phoneHref: string;
  whatsapp: string;
  whatsappDigits: string;
  email: string;
  instagram: string;
  instagramUrl: string;
  address: string;
  fullAddress: string;
  workingHours: string;
  placeholderNote: string;
}

export interface ContactPageContent {
  metaTitle: string;
  metaDescription: string;
  eyebrow: string;
  heading: string;
  lead: string;
  cardsHeading: string;
  cardLabels: {
    phone: string;
    whatsapp: string;
    email: string;
    instagram: string;
    address: string;
    workingHours: string;
  };
  whatsappCardCta: string;
  form: {
    heading: string;
    subheading: string;
    nameLabel: string;
    namePlaceholder: string;
    phoneLabel: string;
    phonePlaceholder: string;
    subjectLabel: string;
    subjectPlaceholder: string;
    messageLabel: string;
    messagePlaceholder: string;
    submitLabel: string;
    whatsappSubmitLabel: string;
    successTitle: string;
    successMessage: string;
  };
  location: {
    heading: string;
    subheading: string;
    regionBadge: string;
    corridors: { city: string; distance: string; driveTime: string }[];
    directionsNote: string;
  };
}

export interface FooterContent {
  summary: string;
  quickLinksTitle: string;
  varietiesTitle: string;
  contactTitle: string;
  demoNotice: string;
  copyright: string;
}

export interface SiteContent {
  brand: BrandInfo;
  navigation: NavigationConfig;
  ui: UiStrings;
  stats: FarmStat[];
  varieties: MangoVariety[];
  home: HomePageContent;
  about: AboutPageContent;
  mangoes: MangoesPageContent;
  orchards: OrchardsPageContent;
  farmingPractices: FarmingPracticesPageContent;
  bulkOrders: BulkOrdersPageContent;
  contact: ContactPageContent;
  contactDetails: ContactDetails;
  footer: FooterContent;
}
